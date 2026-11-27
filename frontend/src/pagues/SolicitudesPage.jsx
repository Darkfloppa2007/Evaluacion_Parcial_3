import { useState } from "react";
import {
  CARGOS_CATALOGO,
  FAMILIAS_CARGO,
  SOLICITUDES_INICIALES
} from "../data/acuachileData";

const SIGUIENTE_ESTADO = {
  Pendiente: "En proceso",
  "En proceso": "Finalizada",
  Finalizada: "Finalizada"
};

const CARGOS_AUTORIZADOS = CARGOS_CATALOGO.map((item) => item.cargo);

const BADGE_ESTADO = {
  Pendiente: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
  "En proceso": "bg-primary-subtle text-primary-emphasis border border-primary-subtle",
  Finalizada: "bg-success-subtle text-success-emphasis border border-success-subtle"
};

const BADGE_RESULTADO = {
  Recomendado: "bg-success-subtle text-success-emphasis",
  "Recomendado con observaciones": "bg-warning-subtle text-warning-emphasis",
  "No recomendado": "bg-danger-subtle text-danger-emphasis",
  "En evaluación": "bg-primary-subtle text-primary-emphasis",
  Pendiente: "bg-secondary-subtle text-secondary-emphasis"
};

function SolicitudesPage({
  solicitudes = SOLICITUDES_INICIALES,
  onAgregar,
  onCambiarEstado
}) {
  const [candidato, setCandidato] = useState("");
  const [cargo, setCargo] = useState("");
  const [responsable, setResponsable] = useState("Laura Pérez");
  const [error, setError] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("Todos");
  const [familiaFiltro, setFamiliaFiltro] = useState("Todas");

  const [listaLocal, setListaLocal] = useState(solicitudes);
  const listaActual = onCambiarEstado ? solicitudes : listaLocal;

  const handleAgregar = (e) => {
    e.preventDefault();

    if (!candidato.trim() || !cargo.trim()) {
      setError("Ingresa el nombre del candidato y el cargo.");
      return;
    }

    const cargoEncontrado = CARGOS_CATALOGO.find(
      (item) => item.cargo.toLowerCase() === cargo.trim().toLowerCase()
    );

    if (!cargoEncontrado) {
      setError(
        `Cargo "${cargo.trim()}" no autorizado. Cargos permitidos: ${CARGOS_AUTORIZADOS.join(", ")}.`
      );
      return;
    }

    setError("");

    const nuevaSolicitud = {
      candidato: candidato.trim(),
      cargo: cargoEncontrado.cargo,
      familiaCargo: cargoEncontrado.familia,
      ubicacion: cargoEncontrado.ubicacion,
      unidad: cargoEncontrado.unidad,
      responsable: responsable.trim() || "Laura Pérez"
    };

    if (onAgregar) {
      onAgregar(nuevaSolicitud);
    } else {
      setListaLocal((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...nuevaSolicitud,
          origen: "Externa",
          fechaSolicitud: new Date().toISOString().slice(0, 10),
          estado: "Pendiente",
          resultado: "Pendiente"
        }
      ]);
    }

    setCandidato("");
    setCargo("");
  };

  const handleAvanzarEstado = (id) => {
    if (onCambiarEstado) {
      onCambiarEstado(id);
    } else {
      setListaLocal((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, estado: SIGUIENTE_ESTADO[item.estado] }
            : item
        )
      );
    }
  };

  const filtradas = listaActual.filter((solicitud) => {
    const nombreOK =
      solicitud.candidato.toLowerCase().includes(busqueda.toLowerCase()) ||
      solicitud.cargo.toLowerCase().includes(busqueda.toLowerCase());
    const estadoOK =
      estadoFiltro === "Todos" || solicitud.estado === estadoFiltro;
    const familiaOK =
      familiaFiltro === "Todas" || solicitud.familiaCargo === familiaFiltro;

    return nombreOK && estadoOK && familiaOK;
  });

  return (
    <section className="container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
        <div>
          <p className="text-secondary small mb-1">
            AquaChile · Seguimiento de Evaluaciones Psicolaborales
          </p>
          <h1 className="h3 fw-bold mb-0">Solicitudes de Evaluación</h1>
        </div>
        <span className="badge bg-light text-dark border px-3 py-2">
          {filtradas.length} resultado(s)
        </span>
      </div>

      {/* Formulario nueva solicitud */}
      <form onSubmit={handleAgregar} className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h6 fw-bold mb-3">Registrar nueva solicitud</h2>

          <div className="row g-2 align-items-end">
            <div className="col-12 col-md-4">
              <label className="form-label small fw-semibold mb-1">
                Nombre del candidato (ficticio)
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej. Camila Rojas"
                value={candidato}
                onChange={(e) => setCandidato(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label small fw-semibold mb-1">
                Cargo autorizado
              </label>
              <input
                type="text"
                list="lista-cargos-acuachile"
                className="form-control"
                placeholder="Selecciona o escribe un cargo"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
              />
              <datalist id="lista-cargos-acuachile">
                {CARGOS_AUTORIZADOS.map((nombreCargo) => (
                  <option key={nombreCargo} value={nombreCargo} />
                ))}
              </datalist>
            </div>

            <div className="col-12 col-md-2">
              <label className="form-label small fw-semibold mb-1">
                Responsable
              </label>
              <input
                type="text"
                className="form-control"
                value={responsable}
                onChange={(e) => setResponsable(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-2 d-grid">
              <button type="submit" className="btn btn-primary">
                Agregar
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger mt-3 mb-0 py-2 small">{error}</div>
          )}
        </div>
      </form>

      {/* Filtros */}
      <div className="row g-2 mb-3">
        <div className="col-12 col-md-5">
          <input
            className="form-control"
            placeholder="Buscar por candidato o cargo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-4">
          <select
            className="form-select"
            value={familiaFiltro}
            onChange={(e) => setFamiliaFiltro(e.target.value)}
          >
            <option value="Todas">Todas las familias de cargo</option>
            {FAMILIAS_CARGO.map((familia) => (
              <option key={familia} value={familia}>
                {familia}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-3">
          <select
            className="form-select"
            value={estadoFiltro}
            onChange={(e) => setEstadoFiltro(e.target.value)}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Pendiente">Pendiente</option>
            <option value="En proceso">En proceso</option>
            <option value="Finalizada">Finalizada</option>
          </select>
        </div>
      </div>

      {/* Tabla de solicitudes */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Candidato</th>
                <th>Cargo / Familia</th>
                <th>Planta / Unidad</th>
                <th>Responsable</th>
                <th>Estado</th>
                <th>Categoría</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((solicitud) => (
                <tr key={solicitud.id}>
                  <td className="fw-semibold">{solicitud.candidato}</td>
                  <td>
                    <div>{solicitud.cargo}</div>
                    <small className="text-secondary">
                      {solicitud.familiaCargo}
                    </small>
                  </td>
                  <td>
                    <div>{solicitud.ubicacion}</div>
                    <small className="text-secondary">{solicitud.unidad}</small>
                  </td>
                  <td>{solicitud.responsable}</td>
                  <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 ${
                        BADGE_ESTADO[solicitud.estado] ||
                        "bg-secondary-subtle text-dark"
                      }`}
                    >
                      {solicitud.estado}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 ${
                        BADGE_RESULTADO[solicitud.resultado] ||
                        "bg-secondary-subtle text-dark"
                      }`}
                    >
                      {solicitud.resultado || "Pendiente"}
                    </span>
                  </td>
                  <td className="text-end">
                    {solicitud.estado !== "Finalizada" ? (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleAvanzarEstado(solicitud.id)}
                      >
                        Avanzar estado
                      </button>
                    ) : (
                      <span className="text-secondary small">Completada</span>
                    )}
                  </td>
                </tr>
              ))}

              {filtradas.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-secondary">
                    No hay solicitudes que coincidan con los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default SolicitudesPage;