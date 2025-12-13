/**
 * Mapeo de un paciente desde la API a la forma que usa el frontend.
 * Ajusta los campos según tu modelo real de Django/DRF.
 */
export function mapPacienteFromApi(apiPaciente) {
  if (!apiPaciente || typeof apiPaciente !== 'object') {
    return {
      id: undefined,
      nombre: '',
      apellido: '',
      genero: '',
      edad: null,
      telefono: '',
      email: '',
    };
  }

  return {
    id: apiPaciente.id,
    nombre: apiPaciente.nombre ?? '',
    apellido: apiPaciente.apellido ?? '',
    genero: apiPaciente.genero ?? '',
    edad: apiPaciente.edad ?? null,
    telefono: apiPaciente.telefono ?? '',
    email: apiPaciente.email ?? '',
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
