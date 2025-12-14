// src/modules/plan/PlanForm.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { createPlan, fetchPlanById, updatePlan } from "./plan.api";

export default function PlanForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const [searchParams] = useSearchParams();
  const citaQuery = searchParams.get("cita") || "";

  const [form, setForm] = useState({
    cita: "",
    titulo: "",
    descripcion: "",
    carbohidratos_g: "",
    proteinas_g: "",
    verduras_porciones: "",
    frutas_porciones: "",
    grasas_g: "",
    recomendaciones: "",
  });

  const [cargandoInicial, setCargandoInicial] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const disableCitaField = useMemo(() => !esEdicion && Boolean(citaQuery), [esEdicion, citaQuery]);

  useEffect(() => {
    async function init() {
      if (esEdicion) {
        try {
          setCargandoInicial(true);
          const data = await fetchPlanById(id);
          setForm({
            cita: String(data.citaId ?? ""),
            titulo: data.titulo ?? "",
            descripcion: data.descripcion ?? "",
            carbohidratos_g: data.carbohidratos_g ?? "",
            proteinas_g: data.proteinas_g ?? "",
            verduras_porciones: data.verduras_porciones ?? "",
            frutas_porciones: data.frutas_porciones ?? "",
            grasas_g: data.grasas_g ?? "",
            recomendaciones: data.recomendaciones ?? "",
          });
        } catch {
          setError("No se pudo cargar el plan alimenticio.");
        } finally {
          setCargandoInicial(false);
        }
      } else {
        // Prefijar el ID de cita desde query param si viene en la URL
        if (citaQuery) {
          setForm((prev) => ({ ...prev, cita: String(citaQuery) }));
        }
      }
    }
    init();
  }, [id, esEdicion, citaQuery]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validación mínima: se requiere ID de cita al crear
    const citaValue = form.cita?.toString().trim();
    if (!citaValue) {
      setError("Debes seleccionar o proporcionar un ID de cita válido.");
      setLoading(false);
      return;
    }

    const payload = {
      ...form,
      cita: Number(citaValue),
      carbohidratos_g: form.carbohidratos_g === "" ? null : Number(form.carbohidratos_g),
      proteinas_g: form.proteinas_g === "" ? null : Number(form.proteinas_g),
      verduras_porciones: form.verduras_porciones === "" ? null : Number(form.verduras_porciones),
      frutas_porciones: form.frutas_porciones === "" ? null : Number(form.frutas_porciones),
      grasas_g: form.grasas_g === "" ? null : Number(form.grasas_g),
    };

    try {
      if (esEdicion) {
        await updatePlan(id, payload);
      } else {
        await createPlan(payload);
      }
      const next = payload.cita ? `/plan?cita=${encodeURIComponent(payload.cita)}` : "/plan";
      navigate(next);
    } catch {
      setError("Ocurrió un error al guardar el plan alimenticio.");
    } finally {
      setLoading(false);
    }
  }

  if (cargandoInicial) {
    return <p>Cargando información...</p>;
  }

  return (
    <div style={{ maxWidth: 720, margin: "24px auto", padding: 16 }}>
      <h2>{esEdicion ? "Editar plan alimenticio" : "Nuevo plan alimenticio"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gap: 4 }}>
          <label>ID de Cita</label>
          <input
            name="cita"
            type="number"
            value={form.cita}
            onChange={handleChange}
            required
            disabled={disableCitaField}
            placeholder="Ingresa el ID de la cita"
          />
          {!disableCitaField && (
            <small>Tip: puedes abrir Citas y usar el botón “Registrar plan alimenticio” para prefijar este valor.</small>
          )}
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Título</label>
          <input name="titulo" value={form.titulo} onChange={handleChange} placeholder="Opcional" />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Descripción</label>
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Opcional" />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Carbohidratos (g)</label>
          <input
            name="carbohidratos_g"
            type="number"
            min="0"
            value={form.carbohidratos_g}
            onChange={handleChange}
            placeholder="g"
          />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Proteínas (g)</label>
          <input
            name="proteinas_g"
            type="number"
            min="0"
            value={form.proteinas_g}
            onChange={handleChange}
            placeholder="g"
          />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Verduras (porciones)</label>
          <input
            name="verduras_porciones"
            type="number"
            min="0"
            value={form.verduras_porciones}
            onChange={handleChange}
            placeholder="porciones"
          />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Frutas (porciones)</label>
          <input
            name="frutas_porciones"
            type="number"
            min="0"
            value={form.frutas_porciones}
            onChange={handleChange}
            placeholder="porciones"
          />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Grasas (g)</label>
          <input
            name="grasas_g"
            type="number"
            min="0"
            value={form.grasas_g}
            onChange={handleChange}
            placeholder="g"
          />
        </div>

        <div style={{ display: "grid", gap: 4 }}>
          <label>Recomendaciones</label>
          <textarea
            name="recomendaciones"
            value={form.recomendaciones}
            onChange={handleChange}
            placeholder="Ej. evitar ultraprocesados, beber 2L de agua, etc."
          />
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar"}
          </button>
          <button type="button" onClick={() => navigate(form.cita ? `/plan?cita=${encodeURIComponent(form.cita)}` : "/plan")}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
