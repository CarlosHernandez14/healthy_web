import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPaciente, fetchPacienteById, updatePaciente } from './pacientes.api';

export default function PacienteForm() {
  const { id } = useParams(); // si existe, estamos en modo edición
  const navigate = useNavigate();

  // Alinear con el backend (modelo Paciente: nombre, apellido, genero, edad)
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    genero: '',
    edad: '',
  });

  const [loading, setLoading] = useState(false);
  const [cargandoInicial, setCargandoInicial] = useState(false);
  const [error, setError] = useState('');

  const esEdicion = Boolean(id);

  useEffect(() => {
    if (!esEdicion) return;

    async function cargarPaciente() {
      try {
        setCargandoInicial(true);
        const data = await fetchPacienteById(id);
        setForm({
          nombre: data.nombre ?? '',
          apellido: data.apellido ?? '',
          genero: data.genero ?? '',
          edad: data.edad ?? '',
        });
      } catch {
        setError('No se pudo cargar la información del paciente.');
      } finally {
        setCargandoInicial(false);
      }
    }

    cargarPaciente();
  }, [id, esEdicion]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      nombre: form.nombre,
      apellido: form.apellido,
      genero: form.genero,
      edad: form.edad === '' ? null : Number(form.edad),
    };

    try {
      if (esEdicion) {
        await updatePaciente(id, payload);
      } else {
        await createPaciente(payload);
      }
      navigate('/pacientes');
    } catch {
      setError('Ocurrió un error al guardar el paciente.');
    } finally {
      setLoading(false);
    }
  }

  if (cargandoInicial) {
    return <p className="container">Cargando información...</p>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">{esEdicion ? 'Editar paciente' : 'Nuevo paciente'}</h2>
        <span className="badge">Formulario</span>
      </div>

      {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}

      <div className="card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-row">
            <label className="label" htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              className="input"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="apellido">Apellido</label>
            <input
              id="apellido"
              name="apellido"
              className="input"
              value={form.apellido}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="genero">Género</label>
            <select
              id="genero"
              name="genero"
              className="select"
              value={form.genero}
              onChange={handleChange}
            >
              <option value="">Selecciona una opción</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>

          <div className="form-row">
            <label className="label" htmlFor="edad">Edad</label>
            <input
              id="edad"
              name="edad"
              type="number"
              className="input"
              value={form.edad}
              onChange={handleChange}
            />
          </div>

          <div className="toolbar mt-16">
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate('/pacientes')}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
