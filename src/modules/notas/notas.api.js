import api from '../../api/axios';
import { mapNotaFromApi, mapPageResponse } from './types';

/**
 * Listado de "notas" psicológicas mapeadas desde Citas.
 * Realmente consulta /citas/ y mapea los campos especializados.
 */
export async function fetchNotas({ page = 1, pacienteId = '', tipo = '' }) {
  const params = { page };
  if (pacienteId) params.paciente = pacienteId;
  if (tipo) params.tipo = tipo;

  const response = await api.get('/citas/', { params });
  return mapPageResponse(response.data, mapNotaFromApi);
}

/**
 * Obtiene la "nota" por ID de cita.
 */
export async function fetchNotaById(citaId) {
  const response = await api.get(`/citas/${citaId}/`);
  return mapNotaFromApi(response.data);
}

/**
 * Guarda (crea/actualiza) la nota especializada en una Cita existente (PATCH parcial).
 * En este backend, la nota no es una entidad separada; se actualizan campos de la Cita.
 */
export async function saveNota(citaId, data) {
  // data puede incluir los campos especializados:
  // objetivo_terapeutico, enfoque_terapeutico, plan_intervencion, notas (alias de tareas_iniciales)
  const payload = {};
  if ('objetivo_terapeutico' in data) payload.objetivo_terapeutico = data.objetivo_terapeutico;
  if ('enfoque_terapeutico' in data) payload.enfoque_terapeutico = data.enfoque_terapeutico;
  if ('plan_intervencion' in data) payload.plan_intervencion = data.plan_intervencion;
  if ('notas' in data) payload.notas = data.notas; // alias aceptado por el serializer para tareas_iniciales

  const response = await api.patch(`/citas/${citaId}/`, payload);
  return mapNotaFromApi(response.data);
}

/**
 * "Elimina" la nota, limpiando los campos especializados de la Cita.
 */
export async function deleteNota(citaId) {
  const payload = {
    objetivo_terapeutico: '',
    enfoque_terapeutico: '',
    plan_intervencion: '',
    notas: '', // limpia tareas_iniciales
  };
  const response = await api.patch(`/citas/${citaId}/`, payload);
  return mapNotaFromApi(response.data);
}
