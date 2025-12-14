/**
 * Adaptado para psicología: las "notas" vienen como tareas_iniciales en el serializer de Cita.
 * Agrega campos útiles para reporte sin romper el backend existente.
 */
export function mapReporteFromApi(apiCita) {
  return {
    id: apiCita.id,
    paciente: apiCita.paciente_nombre || apiCita.paciente || '',
    fecha: apiCita.fecha || '',
    hora: apiCita.hora || '',
    tipo: apiCita.tipo || '',
    motivo: apiCita.motivo || '',
    notas: apiCita.tareas_iniciales || '', // alias leído desde tareas_iniciales

    // Campos especializados (psicología) por si se desean exportar
    objetivo_terapeutico: apiCita.objetivo_terapeutico || '',
    enfoque_terapeutico: apiCita.enfoque_terapeutico || '',
    plan_intervencion: apiCita.plan_intervencion || '',

    // Campo fijo de especialidad (este proyecto es solo Psicología)
    especialidad: 'Psicología',
  };
}
