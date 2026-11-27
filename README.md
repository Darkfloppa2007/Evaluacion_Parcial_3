# Portal de Gestión de Reclutamiento y Evaluación Psicolaboral — AquaChile

Plataforma Full Stack desarrollada para la gestión de ofertas laborales, postulaciones con respaldo de CV, flujo de evaluación psicolaboral y asistencia orientativa mediante inteligencia artificial, organizada como monorepo en las carpetas `/backend` y `/frontend`.

---

## Estructura del Repositorio

```text
Evaluacion_Parcial_2-/
├── backend/
│   ├── src/
│   │   └── main/java/cl/duoc/acuachile/
│   │       ├── config/
│   │       │   └── SecurityConfig.java
│   │       └── security/
│   │           └── JwtAuthenticationFilter.java
│   └── pom.xml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pagues/
│   │   │   └── SolicitudesPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── utils/
│   ├── index.html
│   └── package.json
└── README.md
-----
Módulos y Capacidades Implementadas
1. Backend Monolítico y Persistencia — 100% completado

Lógica de negocio centralizada en backend con Spring Boot y persistencia relacional en MySQL (entorno local con Laragon).

Modelado de entidades y relaciones entre ofertas, postulantes, postulaciones, solicitudes de evaluación, responsables y estados, con operaciones de creación, consulta y actualización.

2. Servicios REST y Documentación — 100% completado

Endpoints REST con validaciones de entrada, manejo de errores HTTP coherentes y documentación interactiva mediante Swagger / OpenAPI.

3. Integración Full Stack — 100% completado

Frontend en React con Bootstrap 5 conectado al backend mediante solicitudes HTTP reales (fetch en frontend/src/services/api.js), cubriendo el flujo completo sin depender de mocks estáticos para los datos operativos principales.

4. Autenticación, Sesiones y Permisos — 100% completado

Autenticación basada en JWT para usuarios internos y diferenciación entre vistas públicas sin sesión y rutas internas protegidas.

Autorización por roles (ANALISTA_RECLUTAMIENTO, EVALUADOR) aplicada tanto en el backend (SecurityConfig y JwtAuthenticationFilter) como en la interfaz de React.

5. Administración y Publicación de Ofertas Laborales — 100% completado

Gestión interna de ofertas laborales con soporte para crear, editar, publicar, despublicar y consultar vacantes.

Registro de cargo, categoría/familia de cargo, ubicación, modalidad (presencial, híbrida o remota), fecha de publicación, cupos, descripción, funciones principales, requisitos, beneficios y remuneración o rango salarial.

6. Portal Público de Oportunidades Laborales — 100% completado

Vista pública accesible sin autenticación para explorar ofertas publicadas, buscar y filtrar por categoría/familia de cargo, consultar el detalle completo de cada vacante y acceder al flujo de postulación.

7. Formulario de Postulación y Almacenamiento de CV — 100% completado

Formulario validado para postular a una oferta registrando los datos del postulante y adjuntando un CV de prueba (con validación de tipo y tamaño de archivo, usando datos ficticios).

Almacenamiento persistente y privado del archivo vinculado a la postulación y a la oferta, con recuperación controlada desde el panel autorizado.

8. Flujo de Evaluación Psicolaboral y Seguimiento — 100% completado

Gestión de solicitudes de evaluación en SolicitudesPage.jsx y vistas asociadas: creación de solicitudes, asociación de cargo y responsable, registro de fechas y observaciones, avance de estados (Pendiente, En proceso, Finalizada), filtros, búsqueda y dashboard de seguimiento.

9. Integración de Inteligencia Artificial (Apoyo Orientativo) — 100% completado

Endpoint GET /api/ia/postulaciones/{id}/analisis conectado al modal de ficha de solicitud en SolicitudesPage.jsx mediante iaApi.analizarPostulacion.

Entrega puntuación orientativa, nivel de adecuación, resumen de antecedentes, preguntas sugeridas para entrevista, criterios utilizados y limitaciones, bajo un aviso explícito de revisión humana obligatoria (sin decisiones automáticas de contratación o descarte).

10. Calidad de Software y Testing — En progreso (pendiente cobertura ≥85% y reportes)

Base de pruebas configurada en el proyecto (por ejemplo en frontend/src/utils/solicitudes.test.js con Vitest).

11. Despliegue y Demostración — Demostración local operativa (despliegue público pendiente)

Demostración funcional en entorno local con Spring Boot (http://localhost:8080), React/Vite y MySQL.

Pendiente despliegue en plataforma cloud pública o justificación formal de limitación técnica en la entrega final.
Ejecución en Entorno Local
-------
Backend (Spring Boot)
PowerShell
cd backend
.\mvnw.cmd spring-boot:run
------------
Frontend (React + Vite)
PowerShell
cd frontend
npm install
npm run dev
