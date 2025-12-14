import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchCitas, deleteCita } from './citas.api';
import { fetchPacientes } from '../pacientes/pacientes.api';

export default function CitasList() {
  const navigate = useNavigate();
  const { id: pacienteRutaId } = useParams(); // para /pacientes/:id/citas

  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [pacienteId, setPacienteId] = useState(pacienteRutaId || '');
  const [tipo, setTipo] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const pageSize = 10; // ajusta a tu configuración en DRF
  const totalPaginas = Math.ceil(total / pageSize);

  async function cargarPacientes() {
    try {
      const data = await fetchPacientes({ page: 1, search: '' });
      setPacientes(data.resultados);
    } catch {
      setPacientes([]);
    }
  }

  async function cargarCitas() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCitas({
        page,
        pacienteId,
        tipo,
        fechaInicio,
        fechaFin,
      });
      setCitas(data.resultados);
      setTotal(data.total);
    } catch {
      setError('No se pudieron cargar las citas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarPacientes();
  }, []);

  useEffect(() => {
    // si la ruta trae un paciente específico, forzar ese filtro
    if (pacienteRutaId) {
      setPacienteId(pacienteRutaId);
      setPage(1);
    }
  }, [pacienteRutaId]);

  useEffect(() => {
    cargarCitas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pacienteId, tipo, fechaInicio, fechaFin]);

  function handleNuevaCita() {
    navigate('/citas/nueva');
  }

  function handleEditar(id) {
    navigate(`/citas/${id}/editar`);
  }

  async function handleEliminar(id) {
    const confirmar = window.confirm('¿Seguro que deseas eliminar esta cita?');
    if (!confirmar) return;

    try {
      await deleteCita(id);
      cargarCitas();
    } catch {
      alert('Ocurrió un error al eliminar la cita.');
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">Citas</h2>
        <span className="badge">Gestión y filtros</span>
      </div>

      {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}

      {/* Filtros */}
      <div className="card">
        <div className="form-grid">
          <div className="form-row">
            <label className="label" htmlFor="selPaciente">Paciente</label>
            <select
              id="selPaciente"
              className="select"
              value={pacienteId}
              onChange={(e) => {
                setPacienteId(e.target.value);
                setPage(1);
              }}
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
            <label className="label" htmlFor="selTipo">Tipo de cita</label>
            <select
              id="selTipo"
              className="select"
              value={tipo}
              onChange={(e) => {
                setTipo(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Todos</option>
              <option value="Primera vez">Primera vez</option>
              <option value="Seguimiento">Seguimiento</option>
            </select>
          </div>

          <div className="form-row">
            <label className="label" htmlFor="fechaInicio">Fecha inicio</label>
            <input
              id="fechaInicio"
              type="date"
              className="input"
              value={fechaInicio}
              onChange={(e) => {
                setFechaInicio(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="fechaFin">Fecha fin</label>
            <input
              id="fechaFin"
              type="date"
              className="input"
              value={fechaFin}
              onChange={(e) => {
                setFechaFin(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>

        <div className="toolbar mt-16">
          <button className="btn primary" onClick={handleNuevaCita}>
            Nueva cita
          </button>
          <span className="muted right">{loading ? 'Cargando...' : `${total} registro(s)`}</span>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-wrap mt-16">
        <table className="table">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Tipo</th>
              <th>Motivo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.length === 0 ? (
              <tr>
                <td colSpan={6} className="muted">
                  No hay citas para mostrar.
                </td>
              </tr>
            ) : (
              citas.map((cita) => (
                <tr key={cita.id}>
                  <td>{cita.pacienteNombre || cita.pacienteId}</td>
                  <td>{cita.fecha}</td>
                  <td>{cita.hora}</td>
                  <td>{cita.tipo}</td>
                  <td>{cita.motivo}</td>
                  <td>
                    <div className="toolbar">
                      <button className="btn secondary" onClick={() => handleEditar(cita.id)}>Editar</button>
                      <button className="btn danger" onClick={() => handleEliminar(cita.id)}>Eliminar</button>
                      <button className="btn primary" onClick={() => navigate(`/notas/nueva?cita=${cita.id}`)}>Registrar nota</button>
                      <button className="btn secondary" onClick={() => navigate(`/notas/${cita.id}/editar`)}>Editar nota</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="toolbar mt-16">
        <button className="btn secondary" onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
          Anterior
        </button>

        <span className="muted">
          Página {page} de {totalPaginas || 1}
        </span>

        <button className="btn secondary" onClick={() => setPage((p) => p + 1)} disabled={page >= totalPaginas}>
          Siguiente
        </button>
      </div>
    </div>
  );
}
