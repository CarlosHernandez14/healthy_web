// src/modules/plan/PlanList.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { deletePlan, fetchPlans } from "./plan.api";

export default function PlanList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const citaParam = searchParams.get("cita") || "";

  const [plans, setPlans] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [citaId, setCitaId] = useState(citaParam);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const pageSize = 10;
  const totalPaginas = Math.ceil(total / pageSize);

  async function cargarPlanes() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchPlans({ page, citaId });
      setPlans(data.resultados);
      setTotal(data.total);
    } catch {
      setError("No se pudieron cargar los planes alimenticios.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarPlanes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, citaId]);

  useEffect(() => {
    // Mantener el query param en la URL sincronizado
    const nextParams = new URLSearchParams(searchParams);
    if (citaId) {
      nextParams.set("cita", citaId);
    } else {
      nextParams.delete("cita");
    }
    setSearchParams(nextParams, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [citaId]);

  function handleNuevo() {
    const suffix = citaId ? `?cita=${encodeURIComponent(citaId)}` : "";
    navigate(`/plan/nuevo${suffix}`);
  }

  function handleEditar(id) {
    navigate(`/plan/${id}/editar`);
  }

  async function handleEliminar(id) {
    const ok = window.confirm("¿Seguro que deseas eliminar este plan alimenticio?");
    if (!ok) return;
    try {
      await deletePlan(id);
      cargarPlanes();
    } catch {
      alert("Ocurrió un error al eliminar el plan.");
    }
  }

  return (
    <div style={{ maxWidth: 1100, margin: "24px auto", padding: 16 }}>
      <h2>Plan alimenticio</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Filtros */}
      <div style={{ marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="number"
          placeholder="Filtrar por ID de cita"
          value={citaId}
          onChange={(e) => {
            setPage(1);
            setCitaId(e.target.value);
          }}
          style={{ padding: 8, width: 220 }}
        />
        <button onClick={handleNuevo} style={{ marginLeft: "auto", padding: "8px 12px" }}>
          Nuevo registro
        </button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table border="1" cellPadding="6" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cita</th>
              <th>Título</th>
              <th>Carbohidratos (g)</th>
              <th>Proteínas (g)</th>
              <th>Verduras (porciones)</th>
              <th>Frutas (porciones)</th>
              <th>Grasas (g)</th>
              <th>Creado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {plans.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ textAlign: "center" }}>
                  No hay registros para mostrar.
                </td>
              </tr>
            ) : (
              plans.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.citaId}</td>
                  <td>{p.titulo}</td>
                  <td>{p.carbohidratos_g ?? "-"}</td>
                  <td>{p.proteinas_g ?? "-"}</td>
                  <td>{p.verduras_porciones ?? "-"}</td>
                  <td>{p.frutas_porciones ?? "-"}</td>
                  <td>{p.grasas_g ?? "-"}</td>
                  <td>{p.createdAt?.slice(0, 19).replace("T", " ")}</td>
                  <td style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => handleEditar(p.id)}>Editar</button>
                    <button onClick={() => handleEliminar(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* Paginación */}
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <button disabled={page === 1} onClick={() => setPage((v) => Math.max(v - 1, 1))}>
          Anterior
        </button>
        <span>
          Página {page} de {totalPaginas || 1}
        </span>
        <button disabled={page >= totalPaginas} onClick={() => setPage((v) => v + 1)}>
          Siguiente
        </button>
      </div>

      {/* Acceso general */}
      <div style={{ marginTop: 16 }}>
        <Link to="/citas">Volver a Citas</Link>
      </div>
    </div>
  );
}
