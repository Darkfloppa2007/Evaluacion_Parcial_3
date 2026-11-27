import { Link } from "react-router";
import IndicadorCard from "../components/IndicadorCard";
import CandidatoCard from "../components/CandidatoCard";
import SolicitudesPanel from "../components/SolicitudesPanel";
import { SOLICITUDES_INICIALES } from "../data/acuachileData";

const BADGE_ESTADO = {
  Pendiente: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
  "En proceso": "bg-primary-subtle text-primary-emphasis border border-primary-subtle",
  Finalizada: "bg-success-subtle text-success-emphasis border border-success-subtle"
};

function DashboardPage({ solicitudes = SOLICITUDES_INICIALES, onCambiarEstado }) {
  const totalSolicitudes = solicitudes.length;
  const pendientes = solicitudes.filter((s) => s.estado === "Pendiente").length;
  const enProceso = solicitudes.filter((s) => s.estado === "En proceso").length;
  const finalizadas = solicitudes.filter((s) => s.estado === "Finalizada").length;

  const indicadores = [
    { id: 1, valor: totalSolicitudes, titulo: "Solicitudes / Candidatos" },
    { id: 2, valor: pendientes, titulo: "Pendientes" },
    { id: 3, valor: enProceso, titulo: "En proceso" },
    { id: 4, valor: finalizadas, titulo: "Finalizadas" }
  ];

  return (
    <main className="container py-4">
      <section className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
        <div>
          <p className="text-secondary small mb-1">
            AquaChile · Evaluaciones Psicolaborales (MVP Full Stack II)
          </p>
          <h1 className="h3 fw-bold mb-0">Dashboard de Gestión</h1>
        </div>

        <Link to="/solicitudes" className="btn btn-primary">
          Gestionar solicitudes
        </Link>
      </section>

      <section className="row g-3 mb-5">
        {indicadores.map((indicador) => (
          <IndicadorCard
            key={indicador.id}
            valor={indicador.valor}
            titulo={indicador.titulo}
          />
        ))}
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-semibold mb-0">Evaluaciones recientes</h2>
          <Link to="/candidatos" className="small text-decoration-none">
            Ver todos los candidatos →
          </Link>
        </div>

        <div className="row g-3">
          {solicitudes.slice(0, 3).map((item) => (
            <div key={item.id} className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div>
                      <h3 className="h6 fw-bold mb-0">{item.candidato}</h3>
                      <small className="text-secondary">
                        {item.familiaCargo} · {item.ubicacion}
                      </small>
                    </div>
                    <span
                      className={`badge rounded-pill px-3 py-2 ${
                        BADGE_ESTADO[item.estado] || "bg-secondary-subtle text-dark"
                      }`}
                    >
                      {item.estado}
                    </span>
                  </div>

                  <p className="small mb-1">
                    <strong>Cargo:</strong> {item.cargo}
                  </p>
                  <p className="small mb-2">
                    <strong>Unidad:</strong> {item.unidad} ·{" "}
                    <strong>Resp.:</strong> {item.responsable}
                  </p>

                  <CandidatoCard
                    nombre={item.candidato}
                    cargo={item.cargo}
                    estado={item.estado}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SolicitudesPanel
        solicitudes={solicitudes}
        onCambiarEstado={onCambiarEstado}
      />
    </main>
  );
}

export default DashboardPage;