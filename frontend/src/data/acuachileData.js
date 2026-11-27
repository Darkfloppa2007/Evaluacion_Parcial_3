export const FAMILIAS_CARGO = [
  "Profesional A",
  "Profesional B C",
  "Técnico A",
  "Técnico B C",
  "Supervisor B",
  "Operario Calificado",
  "Jefatura"
];

export const CARGOS_CATALOGO = [
  {
    cargo: "Líder Desarrollo Producción",
    familia: "Profesional A",
    ubicacion: "Oficina Central",
    unidad: "Corporativo"
  },
  {
    cargo: "Analista de Sistemas",
    familia: "Profesional B C",
    ubicacion: "Planta Magallanes",
    unidad: "Industrial"
  },
  {
    cargo: "Coordinador Servicios Generales",
    familia: "Profesional B C",
    ubicacion: "Planta Magallanes",
    unidad: "Industrial"
  },
  {
    cargo: "Operador Sala Control",
    familia: "Técnico B C",
    ubicacion: "Pargua PA",
    unidad: "Otros Producción"
  },
  {
    cargo: "Técnico Mantención Senior",
    familia: "Técnico A",
    ubicacion: "AM Melinka",
    unidad: "Producción AM"
  },
  {
    cargo: "Supervisor Planta",
    familia: "Supervisor B",
    ubicacion: "Planta Magallanes",
    unidad: "Industrial"
  },
  {
    cargo: "Jefe Área Piscicultura",
    familia: "Jefatura",
    ubicacion: "Codinhue",
    unidad: "Producción AD"
  },
  {
    cargo: "Gruero",
    familia: "Operario Calificado",
    ubicacion: "Planta Calbuco",
    unidad: "Industrial"
  }
];

export const SOLICITUDES_INICIALES = [
  {
    id: 1,
    candidato: "Valeria Fuentes (Demo)",
    origen: "Externa",
    familiaCargo: "Profesional A",
    cargo: "Líder Desarrollo Producción",
    ubicacion: "Oficina Central",
    unidad: "Corporativo",
    responsable: "Laura Pérez",
    fechaSolicitud: "2026-09-10",
    estado: "En proceso",
    resultado: "En evaluación",
    observaciones: "Entrevista psicolaboral agendada; revisar competencias de liderazgo."
  },
  {
    id: 2,
    candidato: "Rodrigo Cáceres (Demo)",
    origen: "Interna",
    familiaCargo: "Profesional B C",
    cargo: "Analista de Sistemas",
    ubicacion: "Planta Magallanes",
    unidad: "Industrial",
    responsable: "Carlos Díaz",
    fechaSolicitud: "2026-09-05",
    estado: "Finalizada",
    resultado: "Recomendado",
    observaciones: "Cumple perfil técnico y trabajo en equipo."
  },
  {
    id: 3,
    candidato: "Paula Maldonado (Demo)",
    origen: "Interna",
    familiaCargo: "Técnico B C",
    cargo: "Operador Sala Control",
    ubicacion: "Pargua PA",
    unidad: "Otros Producción",
    responsable: "Laura Pérez",
    fechaSolicitud: "2026-09-12",
    estado: "Pendiente",
    resultado: "Pendiente",
    observaciones: "En espera de confirmación de turno para evaluación."
  }
];