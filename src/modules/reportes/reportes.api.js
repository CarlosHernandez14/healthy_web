import api from '../../api/axios';
import { mapReporteFromApi } from './types';

/**
 * Descarga el reporte desde /citas/ aplicando filtros. Agrega paginación automática
 * para obtener todos los resultados (no solo la primera página) y retorna un arreglo plano.
 *
 * Filtros soportados por el backend:
 * - pacienteId -> ?paciente=<id>
 * - tipo -> acepta etiquetas humanas: "Primera vez", "Seguimiento" (el backend las normaliza)
 * - fechaInicio -> ?fecha_inicio=YYYY-MM-DD
 * - fechaFin -> ?fecha_fin=YYYY-MM-DD
 */
export async function fetchReportes({ pacienteId = '', tipo = '', fechaInicio = '', fechaFin = '' }) {
  const params = {};
  if (pacienteId) params.paciente = pacienteId;
  if (tipo) params.tipo = tipo;
  if (fechaInicio) params.fecha_inicio = fechaInicio;
  if (fechaFin) params.fecha_fin = fechaFin;
  // page_size alto para minimizar rondas (el backend tiene max_page_size=100)
  params.page_size = 100;

  let url = '/citas/';
  const acumulado = [];

  while (url) {
    const response = await api.get(url, { params });
    const data = response.data;
    const results = Array.isArray(data?.results) ? data.results : [];
    acumulado.push(...results.map(mapReporteFromApi));

    // Si 'next' es absoluto, axios lo acepta tal cual
    url = data?.next || null;

    // Evitar reenviar 'params' en páginas subsecuentes cuando 'next' ya los incluye
    params.page = undefined;
    params.paciente = undefined;
    params.tipo = undefined;
    params.fecha_inicio = undefined;
    params.fecha_fin = undefined;
    params.page_size = undefined;
  }

  return acumulado;
}

export async function fetchCitaMeta() {
  const response = await api.get('/citas/meta/');
  return response.data; // { estados: [{value,label}], tipos: [{value,label}] }
}
