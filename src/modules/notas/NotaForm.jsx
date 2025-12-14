import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { fetchNotaById, saveNota } from './notas.api';

export default function NotaForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // si existe -> edición; representa el ID de la cita
  const esEdicion = Boolean(id);
  const [searchParams] = useSearchParams();
  const citaParam = searchParams.get('cita'); // para ruta /notas/nueva?cita=<id>

  // Determinar el citaId a trabajar
  const citaId = esEdicion ? id : citaParam;

  const [cargandoInicial, setCargandoInicial] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Campos especializados de psicología que existen en el backend (en Cita)
  const [form, setForm] = useState({
    objetivo_terapeutico: '',
    enfoque_terapeutico: '',
    plan_intervencion: '',
    notas: '', // alias aceptado por el backend para tareas_iniciales
  });

  useEffect(() => {
    // Validar que haya citaId
    if (!citaId) {
      setError('No hay un ID de cita válido. Abre el formulario desde el módulo de Citas.');
      return;
    }
    // Cargar datos existentes cuando es edición (ruta /notas/:id/editar)
    async function cargar() {
      setCargandoInicial(true);
      try {
        // Trae la Cita y mapea a nota
        const data = await fetchNotaById(citaId);
        // Pre-cargar si ya existen valores
        setForm({
          objetivo_terapeutico: data.objetivo_terapeutico ?? '',
          enfoque_terapeutico: data.enfoque_terapeutico ?? '',
          plan_intervencion: data.plan_intervencion ?? '',
          notas: data.tareas_iniciales ?? '',
        });
      } catch {
        // Si no existe la cita o no hay permisos, mostrar error
        setError('No se pudo cargar la información de la cita/nota.');
      } finally {
        setCargandoInicial(false);
      }
    }
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [citaId, esEdicion]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!citaId) {
      setError('Falta ID de cita. No se puede guardar.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // PATCH parcial de la Cita con los campos especializados
      await saveNota(citaId, form);
      // Al guardar, regresar al listado de notas
      navigate('/notas');
    } catch {
      setError('Ocurrió un error al guardar la nota.');
    } finally {
      setLoading(false);
    }
  }

  if (!citaId) {
    return (
      <div className="container">
        <div className="page-header">
          <h2 className="h2">Nueva nota</h2>
          <span className="badge">Validación</span>
        </div>
        <div className="card">
          <p className="muted" style={{ color: '#b91c1c' }}>
            No se detectó un ID de cita. Usa el flujo: Citas → "Registrar nota psicológica".
          </p>
          <div className="toolbar mt-16">
            <button type="button" className="btn secondary" onClick={() => navigate('/citas')}>
              Ir a Citas
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cargandoInicial) {
    return <p className="container">Cargando información...</p>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">{esEdicion ? `Editar nota (Cita #${citaId})` : `Nueva nota (Cita #${citaId})`}</h2>
        <span className="badge">Psicología</span>
      </div>

      {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}

      <div className="card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-row">
            <label className="label" htmlFor="objetivo_terapeutico">Objetivo terapéutico</label>
            <textarea
              id="objetivo_terapeutico"
              name="objetivo_terapeutico"
              className="textarea"
              rows={3}
              value={form.objetivo_terapeutico}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="enfoque_terapeutico">Enfoque terapéutico</label>
            <input
              id="enfoque_terapeutico"
              name="enfoque_terapeutico"
              className="input"
              value={form.enfoque_terapeutico}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="plan_intervencion">Plan de intervención</label>
            <textarea
              id="plan_intervencion"
              name="plan_intervencion"
              className="textarea"
              rows={4}
              value={form.plan_intervencion}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="notas">Notas / Tareas iniciales</label>
            <textarea
              id="notas"
              name="notas"
              className="textarea"
              rows={3}
              placeholder="Alias para tareas_iniciales en backend"
              value={form.notas}
              onChange={handleChange}
            />
          </div>

          <div className="toolbar mt-16">
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate('/notas')}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
