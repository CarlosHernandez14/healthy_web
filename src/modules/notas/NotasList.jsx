import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchNotas, deleteNota, fetchNotaById } from './notas.api';
import { fetchPacientes } from '../pacientes/pacientes.api';


export default function NotasList() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const citaParam = searchParams.get('cita') || '';

  const [pacientes, setPacientes] = useState([]);
  const [pacienteId, setPacienteId] = useState('');
  const [tipo, setTipo] = useState('');
  const [page, setPage] = useState(1);

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const pageSize = 10; // alineado con backend
  const totalPaginas = useMemo(() => Math.ceil(total / pageSize) || 1, [total, pageSize]);

  async function cargarPacientes() {
    try {
      const data = await fetchPacientes({ page: 1, search: '' });
      setPacientes(data.resultados);
    } catch {
      setPacientes([]);
    }
  }

  async function cargarNotas() {
    setLoading(true);
    setError('');
    try {
      if (citaParam) {
        const item = await fetchNotaById(citaParam);
        setItems(item ? [item] : []);
        setTotal(item ? 1 : 0);
      } else {
        const data = await fetchNotas({ page, pacienteId, tipo });
        setItems(data.resultados);
        setTotal(data.total);
      }
    } catch {
      setError('No se pudieron cargar las notas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarPacientes();
  }, []);

  useEffect(() => {
    setPage(1); // si cambian filtros, reiniciar página
  }, [pacienteId, tipo]);

  useEffect(() => {
    cargarNotas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pacienteId, tipo, citaParam]);

  function handleNuevaNota() {
    if (!citaParam) return;
    navigate(`/notas/nueva?cita=${citaParam}`);
  }

  function handleEditar(citaId) {
    navigate(`/notas/${citaId}/editar`);
  }

  async function handleLimpiar(citaId) {
    const confirmar = window.confirm('Esto limpiará los campos de la nota psicológica en la cita. ¿Continuar?');
    if (!confirmar) return;
    try {
      await deleteNota(citaId);
      cargarNotas();
    } catch {
      alert('No se pudo limpiar la nota.');
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">Notas psicológicas</h2>
        <span className="badge">Módulo especializado</span>
      </div>

      {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}

      <div className="card">
        {/* Info de contexto si se llegó con ?cita= */}
        {citaParam && (
          <div className="muted" style={{ padding: 8, background: '#f9fafb', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 12 }}>
            Cita seleccionada: <strong>#{citaParam}</strong>. El botón "Nuevo registro" creará/editará la nota de esta cita.
          </div>
        )}

        {/* Filtros */}
        <div className="form-grid">
          <div className="form-row">
            <label className="label" htmlFor="paciente">Paciente</label>
            <select
              id="paciente"
              className="select"
              value={pacienteId}
              onChange={(e) => setPacienteId(e.target.value)}
              disabled={Boolean(citaParam)}
              title={citaParam ? 'Filtro deshabilitado cuando hay una cita seleccionada' : undefined}
            >
              <option value="">Todos los pacientes</option>
              {pacientes.map((pac) => (
                <option key={pac.id} value={pac.id}>
                  {pac.nombre} {pac.apellido}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label className="label" htmlFor="tipo">Tipo de cita</label>
            <select
              id="tipo"
              className="select"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              disabled={Boolean(citaParam)}
              title={citaParam ? 'Filtro deshabilitado cuando hay una cita seleccionada' : undefined}
            >
              <option value="">Todos</option>
              <option value="Primera vez">Primera vez</option>
              <option value="Seguimiento">Seguimiento</option>
            </select>
          </div>
        </div>

        <div className="toolbar mt-16">
          <button
            className="btn primary"
            onClick={handleNuevaNota}
            disabled={!citaParam || loading}
            title={!citaParam ? 'Selecciona una cita desde el módulo Citas para registrar la nota' : undefined}
          >
            Nuevo registro
          </button>
          <span className="muted right">{loading ? 'Cargando...' : `${total} registro(s)`}</span>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-wrap mt-16">
        <table className="table">
          <thead>
            <tr>
              <th>Cita</th>
              <th>Paciente</th>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Objetivo terapéutico</th>
              <th>Notas/Tareas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={7} className="muted">
                  No hay registros para mostrar.
                </td>
              </tr>
            ) : (
              items.map((it) => {
                const resaltar = citaParam && String(it.citaId) === String(citaParam);
                return (
                  <tr key={it.id} style={resaltar ? { background: '#fff8e1' } : undefined}>
                    <td>#{it.citaId}</td>
                    <td>{it.pacienteNombre}</td>
                    <td>{it.fecha}</td>
                    <td>{it.tipo}</td>
                    <td style={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {it.objetivo_terapeutico}
                    </td>
                    <td style={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {it.tareas_iniciales}
                    </td>
                    <td>
                      <div className="toolbar">
                        <button className="btn secondary" onClick={() => handleEditar(it.citaId)}>Editar</button>
                        <button className="btn danger" onClick={() => handleLimpiar(it.citaId)}>Limpiar</button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación (oculta si hay citaParam) */}
      {!citaParam && (
        <div className="toolbar mt-16">
          <button className="btn secondary" onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
            Anterior
          </button>
          <span className="muted">
            Página {page} de {totalPaginas}
          </span>
          <button className="btn secondary" onClick={() => setPage((p) => p + 1)} disabled={page >= totalPaginas}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
