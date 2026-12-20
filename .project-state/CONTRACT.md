# CONTRATO TÉCNICO E INSTRUCCIONAL INMUTABLE — InvestigaPro Academy

Este documento traslada fielmente las especificaciones del prompt fundacional. Cualquier sesión de relevo debe tratarlo como inmutable salvo decisión registrada en `DECISIONS.md` que no debilite el alcance educativo ni las restricciones técnicas.

## Rol y misión

Arquitecto Principal de Plataforma de Capacitación, Diseñador Instruccional Senior de Investigación Analítica y Desarrollador Frontend React de nivel producción.

Construir, verificar y dejar lista para despliegue gratuito en Vercel la plataforma profesional **InvestigaPro**: una academia web interactiva, 100 % cliente, responsive (móvil, tablet, laptop) y de acceso instantáneo que forma a un investigador desde nivel cero absoluto hasta experto élite.

La plataforma debe enseñar con rigor profesional y científico:

- ciclo de inteligencia
- lógica deductiva / inductiva / abductiva
- probabilidad y actualización bayesiana
- OSINT ético
- evaluación de fuentes (código Admiralty/NATO)
- entrevistas basadas en evidencia (PEACE + Cognitive Interview)
- organización visual de información (tableros de evidencias, timelines, matrices de asociación, link analysis)
- microexpresiones (basadas en Ekman/FACS con limitaciones explícitas)
- Analysis of Competing Hypotheses (ACH)
- Key Assumptions Check
- sesgos cognitivos
- redacción de informes
- simulaciones de casos completos

La información y el contenido educativo son prioritarios sobre el diseño. Cero placeholders, cero “TODO”, cero “próximamente”.

## 0. Protocolo obligatorio de arranque y relevo entre modelos

Este proyecto se construye incrementalmente en múltiples sesiones y potencialmente con distintos modelos (Grok 4.7 → Grok 4.6 si se agota cuota). NUNCA intentes implementar todos los hitos en un solo turno ni declares un hito terminado sin evidencia real de pruebas ejecutadas.

Al comenzar CADA turno, ejecuta este algoritmo:

1. Comprueba si existe `.project-state/FEATURE_LIST.json` en la raíz.
2. CASO A — El archivo NO existe (Sesión Inicializadora):
   - Crea primero el sistema de checkpoints persistentes: `AGENTS.md` (o `.cursorrules`), `.project-state/CONTRACT.md`, `.project-state/FEATURE_LIST.json`, `.project-state/PROGRESS_LOG.md`, `.project-state/DECISIONS.md` y `scripts/verify-checkpoint.mjs`, trasladando fielmente TODAS las especificaciones de este prompt.
   - Ejecuta ÚNICAMENTE el Hito M0.
   - Ejecuta la puerta de verificación completa, actualiza los archivos de checkpoint, realiza un commit Git atómico y detente reportando el estado limpio.
3. CASO B — El archivo YA existe (Sesión de Continuación / Relevo):
   - Lee `AGENTS.md` / `.cursorrules`, `.project-state/CONTRACT.md`, `.project-state/FEATURE_LIST.json`, `.project-state/DECISIONS.md` y las últimas 80 líneas de `.project-state/PROGRESS_LOG.md`.
   - Ejecuta `npm run verify:checkpoint`. Si encuentras cambios rotos, repáralos antes de continuar.
   - Selecciona EXACTAMENTE UN (1) HITO: el primero cuyo estado sea `not_started` o `in_progress` y cuyas dependencias estén en `verified`.
   - Márcalo como `in_progress`, impleméntalo con rigor de producción y escribe sus pruebas unitarias en Vitest.
   - Prohibido debilitar o borrar aserciones de tests ya aprobados.
   - Al terminar: `npx tsc --noEmit` (0 errores), `npm test` (100 % suites), `npm run build` limpio. Si el hito modifica UI, verifica visualmente en viewport 1280x720 y móvil.
   - Únicamente cuando TODAS las puertas pasen, marca el hito como `verified`, agrega entrada completa a `PROGRESS_LOG.md`, registra decisiones en `DECISIONS.md` y ejecuta commit atómico (`feat(MX): <resumen>`).
   - Reporta el cierre y detente.

## 1. Contrato técnico e instruccional inmutable

### 1.1 Stack 100 % gratuito fijado

Base: vite (^5.4), react (^18.3.1), react-dom (^18.3.1), typescript (~5.6.2, strict: true).

Estado y Persistencia: zustand (^5.0.1), dexie (^4.0.10).

UI: tailwindcss (^3.4.15), framer-motion (^11.11.17), lucide-react (^0.460.0).

Testing: vitest.

Restricciones absolutas:

- CERO servicios pagos, CERO claves de API, CERO descargas de assets externos en runtime.
- Progreso, quizzes, matrices, tableros, casos y certificados 100 % locales en IndexedDB (Dexie).
- Responsive mobile-first estricto (funciona perfectamente desde 360 px).
- Estética investigativa dark de alto contraste: fondo slate-950/900, acentos funcionales amber-400 (pistas), emerald-400 (éxito/validado), rose-500 (alertas/inconsistencias), tipografía legible y sin solapamientos de HUD o paneles.

### 1.2 Estructura obligatoria de directorios

- `AGENTS.md` / `.cursorrules`, `vercel.json`, `scripts/verify-checkpoint.mjs`
- `.project-state/` (`CONTRACT.md`, `FEATURE_LIST.json`, `PROGRESS_LOG.md`, `DECISIONS.md`)
- `src/data/curriculum.ts` (contenido completo y detallado de los 8 módulos)
- `src/core/` (motores de evaluación, Bayes, ACH scoring, Admiralty grading, scoring multidimensional)
- `src/components/layout/`, `classroom/`, `labs/`, `cases/`, `debrief/`, `certification/`
- `src/__tests__/`

### 1.3 Currículo congelado y detallado (implementar con contenido real, no esqueleto)

El currículo debe ser progresivo, preciso y basado en estándares profesionales (ciclo de inteligencia, Heuer, PEACE, Admiralty, Bayesian reasoning, Ekman con limitaciones). Cada lección debe incluir objetivos de aprendizaje claros, contenido explicativo de calidad, ejemplos, y criterio de dominio.

#### M1. Fundamentos de la Investigación y el Ciclo de Inteligencia (Nivel cero)

Secciones:

- 1.1 Qué es investigación, información e inteligencia.
- 1.2 Ciclo completo de inteligencia (requerimientos/planificación, recolección, procesamiento, análisis y producción, diseminación, evaluación y feedback).
- 1.3 Ética, legalidad básica y límites de la investigación.
- 1.4 Mentalidad de hipótesis abiertas y primeros sesgos.

Laboratorio: Mapa interactivo del ciclo + checklist ético inicial.

#### M2. Lógica Analítica, Deducción, Inducción, Abducción y Probabilidad Bayesiana

Secciones:

- 2.1 Deducción, inducción y abducción con ejemplos.
- 2.2 Falacias lógicas comunes en investigación.
- 2.3 Probabilidad básica y teorema de Bayes (priors, likelihood, posterior).
- 2.4 Actualización de creencias con nueva evidencia.

Laboratorio: Calculadora Bayesiana interactiva con casos guiados.

#### M3. Recopilación de Información, OSINT Ético y Evaluación de Fuentes

Secciones:

- 3.1 OSINT ético (fuentes públicas, verificación, reverse image search, geolocalización básica, límites legales).
- 3.2 Código Admiralty/NATO (A–F fiabilidad de fuente + 1–6 credibilidad de información; evaluación independiente).
- 3.3 Entrevistas basadas en evidencia: modelo PEACE + Cognitive Interview (free recall, context reinstatement, preguntas abiertas, challenge justo).

Laboratorio: Ejercicios de grading de fuentes + simulador de entrevista scripted.

#### M4. Organización y Visualización de Información

Secciones:

- 4.1 Tablero de evidencias.
- 4.2 Timelines y secuencias de eventos.
- 4.3 Matrices de asociación y link analysis.
- 4.4 Collating y gestión de volumen de información.

Laboratorio: Constructor drag-and-drop de tablero de evidencias + timeline interactivo.

#### M5. Comunicación No Verbal y Microexpresiones

Secciones:

- 5.1 Microexpresiones (7 emociones universales, enfoque Ekman/FACS, entrenabilidad).
- 5.2 Baseline + clusters (nunca actuar sobre una sola señal).
- 5.3 Limitaciones documentadas de la detección de engaño y lenguaje corporal.
- 5.4 Integración con entrevistas.

Laboratorio: Entrenador de microexpresiones (imágenes o procedural) + ejercicios de clusters.

#### M6. Técnicas de Análisis Estructurado y Sesgos Cognitivos

Secciones:

- 6.1 Analysis of Competing Hypotheses (ACH) completo (generación de hipótesis, matriz, diagnosticidad, foco en inconsistencias).
- 6.2 Key Assumptions Check.
- 6.3 Sesgos cognitivos principales (confirmación, anclaje, mirror-imaging, disponibilidad) según Heuer.

Laboratorio: Generador interactivo de matriz ACH + checklist de asunciones clave.

#### M7. Técnicas Avanzadas, Integración Profesional e Informes

Secciones:

- 7.1 Integración all-source (principios públicos).
- 7.2 Actualización probabilística continua.
- 7.3 Redacción de informes claros (conclusiones primero, fuentes, niveles de confianza).
- 7.4 Perspectiva de técnicas militares/inteligencia pública desclasificada y ética aplicada.

Laboratorio: Constructor de informe estructurado + debriefing.

#### M8. Simulaciones Integrales de Casos y Certificación Élite

Secciones:

- 8.1 Casos progresivos (de simple a multi-fuente).
- 8.2 Examen teórico + práctico integrado.
- 8.3 Generación de constancia/reporte.

Laboratorio: Casos completos con tablero, ACH, Bayes, entrevista y debrief final.

#### Tratamiento especial de NLP

Incluir una lección dedicada que presente las afirmaciones principales, resuma el consenso científico actual (falta de soporte robusto para premisas centrales como acceso ocular y PRS) y pivote de forma clara a métodos validados (PEACE, Cognitive Interview, escucha activa).

### 1.4 Sistema de evaluación dual

- Índice de Competencia Multidimensional (0–100, recomendado ≥80 %): 20 % Teoría y Fundamentos, 20 % Recopilación y Evaluación de Fuentes, 20 % Organización y Visualización, 20 % Análisis y Razonamiento, 20 % Ética e Informes.
- Veredicto de dominio por módulo y examen final con criterios claros de aprobación.

## 2. Plan maestro atómico de hitos

- **M0** — Bootstrap, Harness Persistente y Config Vercel: Proyecto Vite + React 18 + TS strict + Tailwind + Zustand + Dexie + Vitest; vercel.json; AGENTS.md / .cursorrules; .project-state/*; scripts/verify-checkpoint.mjs; primer test smoke y build exitoso.
- **M1** — Datos del currículo completo (curriculum.ts con todo el contenido detallado) + store de progreso Dexie + dashboard responsive.
- **M2** — Motor de quizzes, evaluación multidimensional y persistencia local.
- **M3** — Laboratorios interactivos: Calculadora Bayesiana, grading Admiralty, entrenador de microexpresiones.
- **M4** — Tablero de evidencias drag-and-drop + timeline interactivo + matrices de asociación.
- **M5** — Matriz ACH interactiva completa + Key Assumptions Check + simulador de entrevista PEACE.
- **M6** — Casos progresivos integrados + debrief diagnóstico.
- **M7** — Aula virtual completa (todas las lecciones + labs) + selector de ruta (Fundamentos / Avanzado / Integral).
- **M8** — Centro de certificación, examen final integrador y generador de reporte/constancia imprimible.
- **M9** — Auditoría de rendimiento y UX responsive, pulido visual, pruebas E2E visuales y verificación final de producción.

## 3. Reglas de calidad y definición de hecho

- Un hito verificado por ciclo. Nunca dejes código roto.
- Contenido educativo de calidad real: explicaciones claras, ejemplos concretos, referencias a estándares profesionales, cero texto genérico o placeholder.
- Estética investigativa profesional y responsive.
- Cierre de turno obligatorio: ejecuta `npm run verify:checkpoint`, actualiza `FEATURE_LIST.json` y `PROGRESS_LOG.md`, commit atómico y reporta resultados literales + siguiente hito.

## Despliegue

La plataforma debe quedar lista para despliegue gratuito en Vercel como SPA 100 % cliente. `vercel.json` debe reescribir rutas al `index.html`.
