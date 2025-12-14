// src/modules/plan/types.js

// Mapea un PlanAlimenticio desde la API al formato de UI
export function mapPlanFromApi(apiItem) {
  if (!apiItem || typeof apiItem !== "object") {
    return {
      id: undefined,
      citaId: "",
      titulo: "",
      descripcion: "",
      carbohidratos_g: null,
      proteinas_g: null,
      verduras_porciones: null,
      frutas_porciones: null,
      grasas_g: null,
      recomendaciones: "",
      createdAt: "",
    };
  }

  return {
    id: apiItem.id,
    citaId: apiItem.cita ?? "",
    titulo: apiItem.titulo ?? "",
    descripcion: apiItem.descripcion ?? "",
    carbohidratos_g: apiItem.carbohidratos_g ?? null,
    proteinas_g: apiItem.proteinas_g ?? null,
    verduras_porciones: apiItem.verduras_porciones ?? null,
    frutas_porciones: apiItem.frutas_porciones ?? null,
    grasas_g: apiItem.grasas_g ?? null,
    recomendaciones: apiItem.recomendaciones ?? "",
    createdAt: apiItem.created_at ?? "",
  };
}

// Estructura paginada de DRF
export function mapPageResponse(apiResponse, mapItemFn) {
  const results = Array.isArray(apiResponse?.results) ? apiResponse.results : [];
  return {
    total: apiResponse?.count ?? results.length,
    resultados: results.map(mapItemFn),
    next: apiResponse?.next ?? null,
    previous: apiResponse?.previous ?? null,
  };
}
