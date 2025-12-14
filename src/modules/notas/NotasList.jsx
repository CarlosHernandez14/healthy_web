import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchNotas, deleteNota, fetchNotaById } from './notas.api';
import { fetchPacientes } from '../pacientes/pacientes.api';

/**
 * Lista de "Notas Psicológicas" basadas en Citas.
 * - Filtra por paciente y admite ?cita=<id> en la URL para enfocarse en una cita.
 * - Permite navegar a crear/editar la nota (la nota se guarda como campos en la Cita).
 */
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
      // opcional: log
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
    if (!citaParam) {
      alert('Selecciona una cita desde el módulo de Citas para registrar la nota (usa el botón "Registrar nota psicológica").');
      return;
    }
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
    <div style={{ maxWidth: 1000, margin: '24px auto', padding: 16 }}>
      <h2>Notas psicológicas</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Info de contexto si se llegó con ?cita= */}
      {citaParam && (
        <div style={{ padding: 8, background: '#f6f6f6', marginBottom: 12, border: '1px solid #ddd' }}>
          <strong>Cita seleccionada:</strong> {citaParam}
          <span style={{ marginLeft: 8, color: '#666' }}>
            (el botón "Nuevo registro" llenará la nota para esta cita)
          </span>
        </div>
      )}

      {/* Filtros */}
      <div style={{ marginBottom: '1rem', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <select
          value={pacienteId}
          onChange={(e) => setPacienteId(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="">Todos los pacientes</option>
          {pacientes.map((pac) => (
            <option key={pac.id} value={pac.id}>
              {pac.nombre} {pac.apellido}
            </option>
          ))}
        </select>

        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="">Todos los tipos</option>
          <option value="Primera vez">Primera vez</option>
          <option value="Seguimiento">Seguimiento</option>
        </select>

        <button onClick={handleNuevaNota} style={{ padding: '8px 12px', marginLeft: 'auto' }}>
          Nuevo registro
        </button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table border="1" cellPadding="6" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse' }}>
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
                <td colSpan="7" style={{ textAlign: 'center' }}>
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
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEditar(it.citaId)}>Editar</button>
                      <button onClick={() => handleLimpiar(it.citaId)}>Limpiar</button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      )}

      {/* Paginación */}
      <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
          Anterior
        </button>
        <span>
          Página {page} de {totalPaginas}
        </span>
        <button onClick={() => setPage((p) => p + 1)} disabled={page >= totalPaginas}>
          Siguiente
        </button>
      </div>
    </div>
  );
}
