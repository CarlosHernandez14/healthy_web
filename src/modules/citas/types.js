// src/modules/citas/types.js

// Mapea una cita desde la API al formato usado en la UI.
// Incluye compatibilidad para distintos nombres de campos.
export function mapCitaFromApi(apiCita) {
  if (!apiCita || typeof apiCita !== "object") {
    return {
      id: undefined,
      pacienteId: "",
      pacienteNombre: "",
      fecha: "",
      hora: "",
      motivo: "",
      notas: "",
      tipo: "",
      tipoLabel: "",
    };
  }

  const rawTipo = apiCita.tipo ?? "";
  const tipoLabel =
    apiCita.tipo_label ??
    (rawTipo === "primera"
      ? "Primera vez"
      : rawTipo === "seguimiento"
      ? "Seguimiento"
      : typeof rawTipo === "string"
      ? rawTipo
      : "");

  return {
    id: apiCita.id,
    pacienteId: apiCita.paciente ?? apiCita.paciente_id ?? "",
    pacienteNombre: apiCita.paciente_nombre ?? "",
    fecha: apiCita.fecha ?? "",
    hora: apiCita.hora ?? "",
    motivo: apiCita.motivo ?? "",
    // Alias hacia recomendaciones si el backend expone ese nombre
    notas: apiCita.notas ?? apiCita.recomendaciones ?? "",
    // Guardamos el valor interno para enviar al backend en filtros/CRUD
    tipo: rawTipo,
    // Y además un label amigable para mostrar
    tipoLabel,
  };
}

// Estructura de respuesta paginada de DRF
export function mapPageResponse(apiResponse, mapItemFn) {
  const results = Array.isArray(apiResponse?.results) ? apiResponse.results : [];
  return {
    total: apiResponse?.count ?? results.length,
    next: apiResponse?.next ?? null,
    previous: apiResponse?.previous ?? null,
    resultados: results.map(mapItemFn),
  };
}
