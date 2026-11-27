import { useState } from "react";
import { Routes, Route } from "react-router";
import AppNavbar from "./components/AppNavbar";
import DashboardPage from "./pagues/DashboardPage";
import CandidatosPage from "./pagues/CandidatosPage";
import NuevaSolicitudPage from "./pagues/NuevaSolicitudPage";
import SolicitudesPage from "./pagues/SolicitudesPage";
import DetalleSolicitudPage from "./pagues/DetalleSolicitudPage";
import { SOLICITUDES_INICIALES } from "./data/acuachileData";

const SIGUIENTE_ESTADO = {
  Pendiente: "En proceso",
  "En proceso": "Finalizada",
  Finalizada: "Finalizada"
};

function App() {
  const [solicitudes, setSolicitudes] = useState(SOLICITUDES_INICIALES);

  const agregarSolicitud = (nueva) => {
    setSolicitudes((prev) => [
      ...prev,
      {
        id: Date.now(),
        candidato: nueva.candidato.trim(),
        origen: nueva.origen || "Externa",
        familiaCargo: nueva.familiaCargo || "Profesional B C",
        cargo: nueva.cargo.trim(),
        ubicacion: nueva.ubicacion || "Planta Calbuco",
        unidad: nueva.unidad || "Industrial",
        responsable: nueva.responsable || "Laura Pérez",
        fechaSolicitud: new Date().toISOString().slice(0, 10),
        estado: "Pendiente",
        resultado: "Pendiente",
        observaciones: nueva.observaciones || "Solicitud registrada en MVP."
      }
    ]);
  };

  const cambiarEstadoSolicitud = (id) => {
    setSolicitudes((prev) =>
      prev.map((solicitud) => {
        if (solicitud.id !== id) return solicitud;
        const nuevoEstado = SIGUIENTE_ESTADO[solicitud.estado];
        return {
          ...solicitud,
          estado: nuevoEstado,
          resultado:
            nuevoEstado === "Finalizada" && solicitud.resultado === "Pendiente"
              ? "Recomendado"
              : nuevoEstado === "En proceso" && solicitud.resultado === "Pendiente"
              ? "En evaluación"
              : solicitud.resultado
        };
      })
    );
  };

  return (
    <>
      <AppNavbar />
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              solicitudes={solicitudes}
              onCambiarEstado={cambiarEstadoSolicitud}
            />
          }
        />
        <Route path="/candidatos" element={<CandidatosPage />} />
        <Route
          path="/nueva-solicitud"
          element={<NuevaSolicitudPage onAgregar={agregarSolicitud} />}
        />
        <Route
          path="/solicitudes"
          element={
            <SolicitudesPage
              solicitudes={solicitudes}
              onAgregar={agregarSolicitud}
              onCambiarEstado={cambiarEstadoSolicitud}
            />
          }
        />
        <Route
          path="/solicitudes/:id"
          element={<DetalleSolicitudPage solicitudes={solicitudes} />}
        />
      </Routes>
    </>
  );
}

export default App;