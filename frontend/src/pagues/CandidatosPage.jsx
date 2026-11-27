import { useEffect, useState } from "react";

const CANDIDATOS_INICIALES = [
  {
    id: 1,
    nombre: "Ana Torres",
    edad: 27,
    rut: "19.842.310-5",
    cargo: "Analista",
    estado: "Pendiente",
    correo: "ana.torres@correo.cl",
    telefono: "+56 9 8412 3390",
    ciudad: "Puerto Montt",
    experiencia: "3 años en análisis de procesos y gestión de datos",
    formacion: "Ingeniería en Administración de Empresas",
    cvNombre: null,
    cvTipo: null,
    cvUrl: null
  },
  {
    id: 2,
    nombre: "Diego Soto",
    edad: 34,
    rut: "17.654.892-1",
    cargo: "Supervisor",
    estado: "En proceso",
    correo: "diego.soto@correo.cl",
    telefono: "+56 9 7320 1184",
    ciudad: "Puerto Varas",
    experiencia: "6 años liderando equipos operativos y control de turnos",
    formacion: "Ingeniería Industrial",
    cvNombre: null,
    cvTipo: null,
    cvUrl: null
  },
  {
    id: 3,
    nombre: "Camila Rojas",
    edad: 25,
    rut: "20.319.445-8",
    cargo: "Operador",
    estado: "Finalizada",
    correo: "camila.rojas@correo.cl",
    telefono: "+56 9 6198 4421",
    ciudad: "Llanquihue",
    experiencia: "2 años en operación logística y control de calidad",
    formacion: "Técnico en Logística y Operaciones",
    cvNombre: null,
    cvTipo: null,
    cvUrl: null
  },
  {
    id: 4,
    nombre: "Matías Paredes",
    edad: 31,
    rut: "18.490.112-K",
    cargo: "Analista",
    estado: "En proceso",
    correo: "matias.paredes@correo.cl",
    telefono: "+56 9 9123 7740",
    ciudad: "Puerto Montt",
    experiencia: "4 años en evaluación psicolaboral y selección",
    formacion: "Psicología Laboral",
    cvNombre: null,
    cvTipo: null,
    cvUrl: null
  }
];

const BADGE_ESTADO = {
  Pendiente: "bg-warning text-dark",
  "En proceso": "bg-primary",
  Finalizada: "bg-success"
};

function CandidatosPage() {
  const [candidatos, setCandidatos] = useState(CANDIDATOS_INICIALES);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionadoId, setSeleccionadoId] = useState(null);
  const [zoom, setZoom] = useState(0.65); // Empieza minimizado (65%)
  const [pantallaCompleta, setPantallaCompleta] = useState(false);

  const candidatoActivo =
    candidatos.find((c) => c.id === seleccionadoId) || null;

  useEffect(() => {
    setZoom(0.65);
    setPantallaCompleta(false);
  }, [seleccionadoId]);

  const filtrados = candidatos.filter(
    (c) =>
      c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.cargo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleSubirCV = (id, e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const urlTemporal = URL.createObjectURL(archivo);

    setCandidatos((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        if (c.cvUrl) URL.revokeObjectURL(c.cvUrl);
        return {
          ...c,
          cvNombre: archivo.name,
          cvTipo: archivo.type,
          cvUrl: urlTemporal
        };
      })
    );
    setZoom(0.65);
  };

  const cambiarZoom = (delta) => {
    setZoom((prev) => {
      const siguiente = Math.round((prev + delta) * 100) / 100;
      return Math.min(2, Math.max(0.4, siguiente));
    });
  };

  const renderVisorCV = (candidato) => {
    if (!candidato.cvUrl) {
      return (
        <div className="text-center py-5 text-muted">
          No hay un CV cargado para este candidato. Sube un PDF o imagen para
          ver la vista previa con zoom.
        </div>
      );
    }

    const esImagen = candidato.cvTipo?.startsWith("image/");
    const esPdf =
      candidato.cvTipo === "application/pdf" ||
      candidato.cvNombre?.toLowerCase().endsWith(".pdf");

    return (
      <div className="border rounded bg-dark bg-opacity-10 p-2">
        {/* Barra de controles de zoom */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 bg-white border rounded px-3 py-2 mb-2">
          <span className="small fw-semibold text-truncate">
            {candidato.cvNombre}
          </span>

          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => cambiarZoom(-0.15)}
              title="Alejar"
            >
              -
            </button>
            <span className="badge bg-light text-dark border px-2 py-2">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => cambiarZoom(0.15)}
              title="Acercar"
            >
              +
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary ms-1"
              onClick={() => setZoom(0.65)}
            >
              Miniatura (65%)
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => setZoom(1)}
            >
              100%
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-dark ms-1"
              onClick={() => setPantallaCompleta((prev) => !prev)}
            >
              {pantallaCompleta ? "Vista normal" : "Pantalla amplia"}
            </button>
          </div>
        </div>

        {/* Contenedor minimizado con scroll y zoom */}
        <div
          className="overflow-auto bg-secondary bg-opacity-25 rounded d-flex justify-content-center align-items-start p-3"
          style={{ height: pantallaCompleta ? "75vh" : "340px" }}
        >
          <div
            style={{
              width: "760px",
              height: "980px",
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
              transition: "transform 0.15s ease"
            }}
          >
            {esImagen && (
              <img
                src={candidato.cvUrl}
                alt={`CV de ${candidato.nombre}`}
                className="w-100 h-100 bg-white shadow rounded"
                style={{ objectFit: "contain" }}
              />
            )}

            {esPdf && (
              <iframe
                src={candidato.cvUrl}
                title={`CV de ${candidato.nombre}`}
                className="w-100 h-100 bg-white shadow rounded border-0"
              />
            )}

            {!esImagen && !esPdf && (
              <div className="bg-white shadow rounded p-5 text-center h-100 d-flex flex-column justify-content-center align-items-center">
                <p className="h6 mb-2">
                  Vista previa directa no disponible para este formato
                </p>
                <p className="text-muted small mb-3">
                  Los archivos Word (.doc/.docx) no se renderizan dentro del
                  navegador sin un visor externo. Sube un <strong>PDF</strong> o{" "}
                  <strong>imagen</strong> para hacer zoom aquí mismo, o abre el
                  archivo:
                </p>
                <a
                  href={candidato.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-success"
                >
                  Abrir archivo ({candidato.cvNombre})
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
        <div>
          <h1 className="h3 mb-1">Candidatos</h1>
          <p className="text-secondary mb-0">
            Gestión de perfiles, antecedentes y vista previa de CV con zoom
          </p>
        </div>

        <div className="w-100" style={{ maxWidth: "320px" }}>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre o cargo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-3">
        {filtrados.map((candidato) => (
          <div key={candidato.id} className="col-12 col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h2 className="h5 mb-0">{candidato.nombre}</h2>
                      <small className="text-secondary">
                        {candidato.edad} años · {candidato.ciudad}
                      </small>
                    </div>
                    <span
                      className={`badge ${
                        BADGE_ESTADO[candidato.estado] || "bg-secondary"
                      }`}
                    >
                      {candidato.estado}
                    </span>
                  </div>

                  <p className="mb-1">
                    <strong>Cargo:</strong> {candidato.cargo}
                  </p>
                  <p className="mb-1">
                    <strong>Correo:</strong> {candidato.correo}
                  </p>
                  <p className="mb-3">
                    <strong>CV:</strong>{" "}
                    {candidato.cvNombre ? (
                      <span className="text-success fw-semibold">
                        {candidato.cvNombre}
                      </span>
                    ) : (
                      <span className="text-muted">Sin archivo adjunto</span>
                    )}
                  </p>
                </div>

                <div className="d-flex flex-wrap gap-2 pt-2 border-top">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => setSeleccionadoId(candidato.id)}
                  >
                    Ver ficha y CV
                  </button>

                  <label className="btn btn-sm btn-outline-secondary mb-0">
                    {candidato.cvNombre ? "Cambiar CV" : "Subir CV"}
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
                      hidden
                      onChange={(e) => handleSubirCV(candidato.id, e)}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {candidatoActivo && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div
              className={`modal-dialog modal-dialog-centered ${
                pantallaCompleta ? "modal-fullscreen" : "modal-xl"
              }`}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    Ficha del candidato · {candidatoActivo.nombre}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setSeleccionadoId(null)}
                  />
                </div>

                <div className="modal-body">
                  <div className="row g-3 mb-3">
                    <div className="col-md-4">
                      <p className="mb-1">
                        <strong>RUT:</strong> {candidatoActivo.rut}
                      </p>
                      <p className="mb-1">
                        <strong>Edad:</strong> {candidatoActivo.edad} años
                      </p>
                      <p className="mb-1">
                        <strong>Ciudad:</strong> {candidatoActivo.ciudad}
                      </p>
                    </div>
                    <div className="col-md-4">
                      <p className="mb-1">
                        <strong>Cargo postulado:</strong>{" "}
                        {candidatoActivo.cargo}
                      </p>
                      <p className="mb-1">
                        <strong>Teléfono:</strong> {candidatoActivo.telefono}
                      </p>
                      <p className="mb-1">
                        <strong>Correo:</strong> {candidatoActivo.correo}
                      </p>
                    </div>
                    <div className="col-md-4 d-flex flex-column justify-content-center align-items-md-end">
                      <label className="btn btn-sm btn-outline-primary mb-0">
                        {candidatoActivo.cvNombre
                          ? "Reemplazar archivo CV"
                          : "Adjuntar CV (PDF / Imagen)"}
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
                          hidden
                          onChange={(e) =>
                            handleSubirCV(candidatoActivo.id, e)
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <p className="mb-1">
                    <strong>Formación académica:</strong>{" "}
                    {candidatoActivo.formacion}
                  </p>
                  <p className="mb-3">
                    <strong>Experiencia:</strong> {candidatoActivo.experiencia}
                  </p>

                  {renderVisorCV(candidatoActivo)}
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSeleccionadoId(null)}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={() => setSeleccionadoId(null)}
          />
        </>
      )}
    </main>
  );
}

export default CandidatosPage;
