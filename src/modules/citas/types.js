/**
 * Mapeo de una cita desde la API a la forma que usa el frontend.
 * Ajusta los campos según tu modelo real de Django/DRF.
 */
export function mapCitaFromApi(apiCita) {
  if (!apiCita || typeof apiCita !== 'object') {
    return {
      id: undefined,
      pacienteId: '',
      pacienteNombre: '',
      fecha: '',
      hora: '',
      motivo: '',
      notas: '',
      tipo: '',
    };
  }

  return {
    id: apiCita.id,
    pacienteId: apiCita.paciente ?? '',
    pacienteNombre: apiCita.paciente_nombre ?? '',
    fecha: apiCita.fecha ?? '',
    hora: apiCita.hora ?? '',
    motivo: apiCita.motivo ?? '',
    notas: apiCita.notas ?? '',
    tipo: apiCita.tipo ?? '',
  };
}

/**
 * Estructura típica de respuesta de DRF:
 * {
 *   "count": number,
 *   "next": string | null,
 *   "previous": string | null,
 *   "results": Array<any>
 * }
 */
export function mapPageResponse(apiResponse, mapItemFn) {
  const results = Array.isArray(apiResponse?.results) ? apiResponse.results : [];

  return {
    total: apiResponse?.count ?? results.length,
    next: apiResponse?.next ?? null,
    previous: apiResponse?.previous ?? null,
    resultados: results.map(mapItemFn),
  };
}
