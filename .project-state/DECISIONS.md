# DECISIONS — InvestigaPro Academy

Registro de decisiones técnicas e instruccionales. No debilitar el contrato.

## 2026-12-20 — Arranque

1. **Protocolo de un hito por turno.** La sesión inicializadora crea el harness y ejecuta solo M0. Las lecciones, labs y motores analíticos quedan para M1–M9.
2. **Idioma.** Interfaz y contenido en español, alineado con el prompt fundacional y el público de la academia.
3. **Tipografía local.** Se usan pilas de sistema (`ui-sans-serif`, `system-ui`, `Segoe UI`, `sans-serif`) para cumplir la prohibición de descargas de assets externos en runtime. No se cargan Google Fonts ni CDNs.
4. **Vitest 2.x y plugin React 4.x.** Se fijan para compatibilidad con Vite 5.4. TypeScript permanece en `~5.6.2`.
5. **Despliegue objetivo.** Vercel estático con rewrite SPA. El usuario nombró Vercel como host de producción.
6. **Estructura de directorios en M0.** Se crean `src/data`, `src/core`, `src/components/{layout,classroom,labs,cases,debrief,certification}` y `src/__tests__`. El contenido curricular real se escribe en M1; M0 no finge lecciones.
7. **Shell M0.** La portada presenta la misión, el mapa curricular de los ocho módulos y las restricciones éticas/técnicas de la academia, sin declarar módulos como disponibles antes de implementarlos.
8. **Favicon local.** Se sirve `public/favicon.svg` para evitar 404 de runtime y cumplir la prohibición de assets externos.
9. **Mapa de programa vs currículo.** `src/data/program.ts` describe el mapa de los ocho módulos en M0. El contenido lectivo completo vive en `src/data/curriculum.ts` a partir de M1.
