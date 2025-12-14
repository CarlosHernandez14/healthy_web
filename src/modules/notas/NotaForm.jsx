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
      <div style={{ maxWidth: 720, margin: '24px auto', padding: 16 }}>
        <h2>Nueva nota</h2>
        <p style={{ color: 'red' }}>
          No se detectó un ID de cita. Usa el flujo: Citas → "Registrar nota psicológica".
        </p>
      </div>
    );
  }

  if (cargandoInicial) {
    return <p style={{ padding: 16 }}>Cargando información...</p>;
  }

  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: 16 }}>
      <h2>{esEdicion ? `Editar nota (Cita #${citaId})` : `Nueva nota (Cita #${citaId})`}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'grid', gap: 4 }}>
          <label>Objetivo terapéutico</label>
          <textarea
            name="objetivo_terapeutico"
            value={form.objetivo_terapeutico}
            onChange={handleChange}
            rows={3}
          />
        </div>

        <div style={{ display: 'grid', gap: 4 }}>
          <label>Enfoque terapéutico</label>
          <input
            type="text"
            name="enfoque_terapeutico"
            value={form.enfoque_terapeutico}
            onChange={handleChange}
          />
        </div>

        <div style={{ display: 'grid', gap: 4 }}>
          <label>Plan de intervención</label>
          <textarea
            name="plan_intervencion"
            value={form.plan_intervencion}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <div style={{ display: 'grid', gap: 4 }}>
          <label>Notas / Tareas iniciales</label>
          <textarea
            name="notas"
            value={form.notas}
            onChange={handleChange}
            rows={3}
            placeholder="Alias para tareas_iniciales en backend"
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
          <button type="button" onClick={() => navigate('/notas')}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
