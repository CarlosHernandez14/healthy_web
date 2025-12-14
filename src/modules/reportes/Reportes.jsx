import { useEffect, useMemo, useState } from 'react';
import { fetchReportes, fetchCitaMeta } from './reportes.api';
import { fetchPacientes } from '../pacientes/pacientes.api';

function exportToCSV(data, filename = 'reporte_citas.csv') {
  const headers = ['Paciente', 'Fecha', 'Hora', 'Tipo', 'Motivo'];
  const rows = data.map((r) =>
    [r.paciente, r.fecha, r.hora, r.tipo, r.motivo]
      .map((cell) => {
        const s = (cell ?? '').toString().replaceAll('"', '""');
        // wrap with quotes to guard commas
        return `"${s}"`;
      })
      .join(',')
  );
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function Reportes() {
  const [pacientes, setPacientes] = useState([]);
  const [tipos, setTipos] = useState([]);

  const [pacienteId, setPacienteId] = useState('');
  const [tipo, setTipo] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  const [loading, setLoading] = useState(false);
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    // cargar pacientes (primera página suficiente para selector simple; podría paginarse o buscarse)
    fetchPacientes({ page: 1 })
      .then((data) => setPacientes(data.resultados || []))
      .catch(() => setPacientes([]));

    // cargar catálogos de tipos desde /citas/meta
    fetchCitaMeta()
      .then((meta) => {
        const list = Array.isArray(meta?.tipos) ? meta.tipos : [];
        setTipos(list);
      })
      .catch(() => setTipos([]));
  }, []);

  const canExport = useMemo(() => resultados.length > 0, [resultados]);

  async function handleGenerar(e) {
    e?.preventDefault?.();
    setLoading(true);
    setError('');
    try {
      const data = await fetchReportes({ pacienteId, tipo, fechaInicio, fechaFin });
      setResultados(data);
    } catch {
      setError('Error al generar el reporte. Intenta nuevamente.');
      setResultados([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="h2">Reportes de Citas (Psicología)</h2>
        <span className="badge">Exportable CSV</span>
      </div>

      <div className="card">
        <form onSubmit={handleGenerar}>
          <div className="form-grid">
            <div className="form-row">
              <label className="label" htmlFor="paciente">Paciente</label>
              <select
                id="paciente"
                className="select"
                value={pacienteId}
                onChange={(e) => setPacienteId(e.target.value)}
              >
                <option value="">Todos</option>
                {pacientes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} {p.apellido}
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
              >
                <option value="">Todos</option>
                {tipos.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label className="label" htmlFor="fechaInicio">Fecha inicio</label>
              <input
                id="fechaInicio"
                type="date"
                className="input"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label className="label" htmlFor="fechaFin">Fecha fin</label>
              <input
                id="fechaFin"
                type="date"
                className="input"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
              />
            </div>
          </div>

          <div className="toolbar mt-16">
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Generando...' : 'Generar reporte'}
            </button>
            <button
              className="btn secondary"
              type="button"
              disabled={!canExport}
              onClick={() => exportToCSV(resultados)}
            >
              Exportar CSV
            </button>
            <span className="muted">{resultados.length} resultado(s)</span>
          </div>

          {error && <p className="muted mt-12" style={{ color: '#b91c1c' }}>{error}</p>}
        </form>
      </div>

      <div className="table-wrap mt-16">
        <table className="table">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Tipo</th>
              <th>Motivo</th>
            </tr>
          </thead>
          <tbody>
            {resultados.map((item) => (
              <tr key={item.id}>
                <td>{item.paciente}</td>
                <td>{item.fecha}</td>
                <td>{item.hora}</td>
                <td>{item.tipo}</td>
                <td>{item.motivo}</td>
              </tr>
            ))}
            {resultados.length === 0 && (
              <tr>
                <td colSpan={5} className="muted">
                  No hay datos. Ajusta filtros y genera el reporte.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
