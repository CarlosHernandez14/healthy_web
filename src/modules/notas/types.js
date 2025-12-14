/**
 * Mapea una "Nota Psicológica" desde una Cita de la API a la forma usada en el frontend.
 * En este proyecto, la nota está embebida en el modelo Cita (campos especializados).
 */
export function mapNotaFromApi(apiCita) {
  if (!apiCita || typeof apiCita !== 'object') {
    return {
      id: undefined,          // id de la cita
      citaId: undefined,      // alias del id de la cita
      pacienteId: '',
      pacienteNombre: '',
      pacienteApellido: '',
      fecha: '',
      hora: '',
      motivo: '',
      tipo: '',

      // Campos especializados (psicología)
      objetivo_terapeutico: '',
      enfoque_terapeutico: '',
      plan_intervencion: '',
      tareas_iniciales: '',
    };
  }

  return {
    id: apiCita.id,
    citaId: apiCita.id,
    pacienteId: apiCita.paciente ?? '',
    pacienteNombre: apiCita.paciente_nombre ?? '',
    pacienteApellido: apiCita.paciente_apellido ?? '',
    fecha: apiCita.fecha ?? '',
    hora: apiCita.hora ?? '',
    motivo: apiCita.motivo ?? '',
    tipo: apiCita.tipo ?? '',

    objetivo_terapeutico: apiCita.objetivo_terapeutico ?? '',
    enfoque_terapeutico: apiCita.enfoque_terapeutico ?? '',
    plan_intervencion: apiCita.plan_intervencion ?? '',
    tareas_iniciales: apiCita.tareas_iniciales ?? '',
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
