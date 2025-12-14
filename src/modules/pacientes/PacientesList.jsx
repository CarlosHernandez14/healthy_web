import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPacientes, deletePaciente } from './pacientes.api';

export default function PacientesList() {
  const [pacientes, setPacientes] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [genero, setGenero] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function cargarPacientes() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPacientes({ page, search, genero });
      setPacientes(data.resultados);
      setTotal(data.total);
    } catch {
      setError('No se pudieron cargar los pacientes.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarPacientes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, genero]);

  function handleNuevo() {
    navigate('/pacientes/nuevo');
  }

  async function handleEliminar(id) {
    const confirmar = window.confirm('¿Seguro que deseas eliminar este paciente?');
    if (!confirmar) return;

    try {
      await deletePaciente(id);
      cargarPacientes();
    } catch {
      alert('Ocurrió un error al eliminar el paciente.');
    }
  }

  function handleVerCitas(id) {
    navigate(`/pacientes/${id}/citas`);
  }

  function handleEditar(id) {
    navigate(`/pacientes/${id}/editar`);
  }

  const pageSize = 10; // alinea con el page_size del backend
  const totalPaginas = Math.ceil(total / pageSize) || 1;

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">Pacientes</h2>
        <span className="badge">CRUD</span>
      </div>

      {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}

      {/* Filtros */}
      <div className="card">
        <div className="form-grid">
          <div className="form-row">
            <label className="label" htmlFor="search">Buscar</label>
            <input
              id="search"
              className="input"
              type="text"
              placeholder="Nombre o apellido"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="genero">Género</label>
            <select
              id="genero"
              className="select"
              value={genero}
              onChange={(e) => {
                setPage(1);
                setGenero(e.target.value);
              }}
            >
              <option value="">Todos</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
        </div>

        <div className="toolbar mt-16">
          <button className="btn primary" onClick={handleNuevo}>
            Nuevo paciente
          </button>
          <span className="muted right">{loading ? 'Cargando...' : `${total} registro(s)`}</span>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-wrap mt-16">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Género</th>
              <th>Edad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.length === 0 ? (
              <tr>
                <td colSpan={5} className="muted">
                  No hay pacientes para mostrar.
                </td>
              </tr>
            ) : (
              pacientes.map((paciente) => (
                <tr key={paciente.id}>
                  <td>{paciente.nombre}</td>
                  <td>{paciente.apellido}</td>
                  <td>{paciente.genero}</td>
                  <td>{paciente.edad}</td>
                  <td>
                    <div className="toolbar">
                      <button className="btn secondary" onClick={() => handleVerCitas(paciente.id)}>Citas</button>
                      <button className="btn secondary" onClick={() => handleEditar(paciente.id)}>Editar</button>
                      <button className="btn danger" onClick={() => handleEliminar(paciente.id)}>Eliminar</button>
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
        <button
          className="btn secondary"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Anterior
        </button>

        <span className="muted">
          Página {page} de {totalPaginas}
        </span>

        <button
          className="btn secondary"
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= totalPaginas}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
