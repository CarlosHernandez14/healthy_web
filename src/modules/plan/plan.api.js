// src/modules/plan/plan.api.js
import api from "../../api/axios";
import { mapPlanFromApi, mapPageResponse } from "./types";

// Obtener planes con paginación y filtro por cita
export async function fetchPlans({ page = 1, citaId = "" }) {
  const params = { page };
  if (citaId) params.cita = citaId;

  const response = await api.get("/plan/", { params });
  return mapPageResponse(response.data, mapPlanFromApi);
}

// Obtener plan por id
export async function fetchPlanById(id) {
  const response = await api.get(`/plan/${id}/`);
  return mapPlanFromApi(response.data);
}

// Crear plan
export async function createPlan(data) {
  const payload = {
    cita: data.cita,
    titulo: data.titulo ?? "",
    descripcion: data.descripcion ?? "",
    carbohidratos_g: data.carbohidratos_g ?? null,
    proteinas_g: data.proteinas_g ?? null,
    verduras_porciones: data.verduras_porciones ?? null,
    frutas_porciones: data.frutas_porciones ?? null,
    grasas_g: data.grasas_g ?? null,
    recomendaciones: data.recomendaciones ?? "",
  };
  const response = await api.post("/plan/", payload);
  return mapPlanFromApi(response.data);
}

// Actualizar plan
export async function updatePlan(id, data) {
  const payload = {
    cita: data.cita,
    titulo: data.titulo ?? "",
    descripcion: data.descripcion ?? "",
    carbohidratos_g: data.carbohidratos_g ?? null,
    proteinas_g: data.proteinas_g ?? null,
    verduras_porciones: data.verduras_porciones ?? null,
    frutas_porciones: data.frutas_porciones ?? null,
    grasas_g: data.grasas_g ?? null,
    recomendaciones: data.recomendaciones ?? "",
  };
  const response = await api.put(`/plan/${id}/`, payload);
  return mapPlanFromApi(response.data);
}

// Eliminar plan
export async function deletePlan(id) {
  await api.delete(`/plan/${id}/`);
}
