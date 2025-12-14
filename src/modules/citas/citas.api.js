// src/modules/citas/citas.api.js
import api from "../../api/axios";
import { mapCitaFromApi, mapPageResponse } from "./types";

// Normaliza el valor de tipo recibido desde UI o querystring
function normalizeTipo(value) {
  if (!value) return "";
  const v = String(value).trim().toLowerCase();
  if (v === "primera vez") return "primera";
  if (v === "seguimiento") return "seguimiento";
  // permite pasar directamente los valores internos
  if (v === "primera" || v === "seguimiento") return v;
  return v;
}

// Obtener citas con paginación y filtros
export async function fetchCitas({ page = 1, pacienteId = "", tipo = "", fechaInicio = "", fechaFin = "" }) {
  const params = { page };

  if (pacienteId) {
    params.paciente = pacienteId; // nombre del filtro en backend
  }
  if (tipo) {
    params.tipo = normalizeTipo(tipo);
  }
  if (fechaInicio) {
    params.fecha_inicio = fechaInicio;
  }
  if (fechaFin) {
    params.fecha_fin = fechaFin;
  }

  const response = await api.get("/citas/", { params });
  return mapPageResponse(response.data, mapCitaFromApi);
}

// Obtener cita por id (para edición)
export async function fetchCitaById(id) {
  const response = await api.get(`/citas/${id}/`);
  return mapCitaFromApi(response.data);
}

// Crear cita
export async function createCita(citaData) {
  // Se acepta 'notas' (alias hacia 'recomendaciones' en el serializer)
  const payload = {
    paciente: citaData.paciente,
    fecha: citaData.fecha,
    hora: citaData.hora,
    motivo: citaData.motivo,
    tipo: normalizeTipo(citaData.tipo),
    notas: citaData.notas ?? "",
  };
  const response = await api.post("/citas/", payload);
  return mapCitaFromApi(response.data);
}

// Actualizar cita
export async function updateCita(id, citaData) {
  const payload = {
    paciente: citaData.paciente,
    fecha: citaData.fecha,
    hora: citaData.hora,
    motivo: citaData.motivo,
    tipo: normalizeTipo(citaData.tipo),
    notas: citaData.notas ?? "",
  };
  const response = await api.put(`/citas/${id}/`, payload);
  return mapCitaFromApi(response.data);
}

// Eliminar cita
export async function deleteCita(id) {
  await api.delete(`/citas/${id}/`);
}
