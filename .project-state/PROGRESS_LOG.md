# PROGRESS LOG — InvestigaPro Academy

## 2026-12-20 — Sesión inicializadora (Caso A)

- Inspección del repositorio: no existía `.project-state/FEATURE_LIST.json`.
- Rama de trabajo: `cursor/m0-bootstrap-harness-0dab`.
- Se creó el harness persistente: `AGENTS.md`, `.cursorrules`, `.project-state/CONTRACT.md`, `.project-state/FEATURE_LIST.json`, `.project-state/PROGRESS_LOG.md`, `.project-state/DECISIONS.md`, `scripts/verify-checkpoint.mjs`.
- Hito seleccionado: **M0** (único hito de esta sesión).
- Estado inicial de M0: `in_progress`.

## 2026-12-20 — Cierre de M0

Hito: **M0 — Bootstrap, Harness Persistente y Config Vercel**  
Estado final: **verified**

### Implementado

- Proyecto Vite 5 + React 18.3.1 + TypeScript ~5.6.2 `strict: true`.
- Tailwind 3.4, Zustand 5, Dexie 4, Framer Motion, Lucide, Vitest 2.
- `vercel.json` con rewrite SPA a `/index.html`.
- Shell responsive de InvestigaPro Academy: misión, mapa de 8 módulos, índice de competencia al 20 % × 5, compromiso ético/técnico.
- Persistencia local IndexedDB (`investigaProAcademy`) y store Zustand de arranque.
- Favicon SVG local (sin assets externos).
- Pruebas: `src/__tests__/smoke.test.tsx`, `src/__tests__/local-store.test.ts`.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
✓ src/__tests__/local-store.test.ts (2 tests)
✓ src/__tests__/smoke.test.tsx (2 tests)
Test Files  2 passed (2)
Tests  4 passed (4)
```

`npm run build`:

```
vite v5.4.21 building for production...
✓ 1942 modules transformed.
✓ built in 2.13s
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720: heading, almacén local listo, 8 módulos, índice de competencia, ética. Sin overflow.
- Móvil 360×740: layout de una columna, misión a ancho completo, sin overflow ni solapes.
- Tablet 768×1024: grilla de dos columnas legible.
- Favicon `/favicon.svg` responde 200.

### Siguiente hito

**M1** — Datos del currículo completo (`curriculum.ts`) + store de progreso Dexie + dashboard responsive. Dependencia M0: verified.

## 2026-12-20 — Cierre de M1

Hito: **M1 — Currículo completo, store Dexie y dashboard responsive**  
Estado final: **verified**  
Rama: `cursor/m1-curriculum-dashboard-0dab`

### Implementado

- `src/data/curriculum.ts` exporta los 8 módulos y 30 lecciones reales, incluida la lección 5.5 de PNL.
- Cada lección incluye objetivos, contenido, ejemplos, términos clave y criterio de dominio.
- Dexie versión 2 con tabla `lessonProgress`.
- Store Zustand de progreso y tablero responsive con lectura de lecciones y botón Continuar hacia la siguiente lección no completada.
- Pruebas nuevas: `curriculum.test.ts`, `progress-store.test.ts`, `dashboard.test.tsx`. Los tests de M0 se conservaron.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
✓ src/__tests__/curriculum.test.ts (3 tests)
✓ src/__tests__/progress-store.test.ts (3 tests)
✓ src/__tests__/local-store.test.ts (2 tests)
✓ src/__tests__/dashboard.test.tsx (2 tests)
✓ src/__tests__/smoke.test.tsx (2 tests)
Test Files  5 passed (5)
Tests  12 passed (12)
```

`npm run build`:

```
vite v5.4.21 building for production...
✓ 1955 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720: tablero, lectura de lección 1.1, finalización, persistencia tras recarga, lección PNL 5.5.
- Móvil 360×740: una columna, sin overflow, botón de completar alcanzable.
- Consola sin errores.
- Tras completar 1.1, Continuar abre 1.2.

### Siguiente hito

**M2** — Motor de quizzes, evaluación multidimensional y persistencia local. Dependencia M1: verified.

## 2026-12-20 — Cierre de M2

Hito: **M2 — Motor de quizzes, evaluación multidimensional y persistencia local**  
Estado final: **verified**  
Rama: `cursor/m2-quizzes-scoring-0dab`

### Implementado

- Banco de 40 preguntas reales (5 por módulo) en `src/data/quizzes.ts`.
- Motor de corrección en `src/core/quiz.ts` y persistencia de intentos en Dexie v3 (`quizAttempts`).
- Índice de Competencia Multidimensional 0–100 con cinco dimensiones al 20 %.
- Veredicto de dominio por módulo con umbral 80 %. Se conserva el mejor intento.
- UI de quiz, resultado con explicaciones y actualización del tablero.
- Pruebas nuevas: `quiz-scoring.test.ts`, `quiz-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  7 passed (7)
Tests  16 passed (16)
```

`npm run build`:

```
✓ 1961 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: quiz usable, corrección 100 % y 40 %, persistencia del índice, consola sin errores.
- Encabezados de pregunta corregidos para quedar dentro de las tarjetas.

### Siguiente hito

**M3** — Laboratorios: Calculadora Bayesiana, grading Admiralty, entrenador de microexpresiones. Dependencia M2: verified.

## 2026-12-20 — Cierre de M3

Hito: **M3 — Laboratorios: Bayes, Admiralty y microexpresiones**  
Estado final: **verified**  
Rama: `cursor/m3-interactive-labs-0dab`

### Implementado

- Motor Bayesiano en `src/core/bayes.ts`: prior, verosimilitudes, P(E), razón de verosimilitud, posterior y actualización secuencial.
- Tres casos guiados y un ejercicio de dos evidencias independientes en `src/data/labs.ts`. El posterior permanece oculto hasta comprobar la estimación.
- Grading Admiralty/NATO en `src/core/admiralty.ts` con escalas A–F y 1–6 independientes, más cuatro ejercicios reales.
- Entrenador procedural de las siete emociones universales, ejercicios de clusters con baseline y limitaciones explícitas de la detección de engaño.
- Persistencia local de resultados en Dexie v4 (`labResults`) y hub de laboratorios accesible desde el tablero y desde M2, M3 y M5.
- Pruebas nuevas: `labs-bayes.test.ts`, `labs-admiralty.test.ts`, `labs-microexpressions.test.ts`, `lab-store.test.ts`, `labs-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  12 passed (12)
Tests  32 passed (32)
```

`npm run build`:

```
✓ 1972 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: hub, calculadora Bayesiana, Admiralty y entrenador usables, sin overflow ni errores de consola.
- El posterior bayesiano no se muestra hasta comprobar la estimación. Admiralty separa las dos escalas. El entrenador bloquea los clusters hasta completar los siete rostros.

### Siguiente hito

**M4** — Tablero de evidencias drag-and-drop + timeline + matrices de asociación. Dependencia M3: verified.

## 2026-12-20 — Cierre de M4

Hito: **M4 — Tablero de evidencias, timeline y matrices de asociación**  
Estado final: **verified**  
Rama: `cursor/m4-organization-tools-0dab`

### Implementado

- Motor de organización en `src/core/organization.ts`: tablero con zonas, vínculos etiquetados, timeline ordenado, huecos temporales y matriz simétrica.
- Caso “Aviso vecinal y corte de suministro” en `src/data/organization.ts`.
- UI de tablero drag-and-drop con selector, timeline interactivo y matriz de asociación con link analysis.
- Persistencia local en Dexie v5 de tablero, timeline y matriz.
- Acceso desde el dashboard y desde el módulo M4.
- Pruebas nuevas: `organization-board.test.ts`, `organization-timeline.test.ts`, `organization-matrix.test.ts`, `organization-store.test.ts`, `organization-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  17 passed (17)
Tests  45 passed (45)
```

`npm run build`:

```
✓ 1980 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: hub, tablero, timeline y matriz usables, consola sin errores.
- La matriz ya no desborda la página en 360 px. Una clasificación incorrecta muestra el error en la tarjeta. Tablero, hueco y celda persisten tras recargar.

### Siguiente hito

**M5** — Matriz ACH + Key Assumptions Check + simulador de entrevista PEACE. Dependencia M4: verified.

## 2026-12-20 — Cierre de M5

Hito: **M5 — ACH, Key Assumptions Check y entrevista PEACE**  
Estado final: **verified**  
Rama: `cursor/m5-ach-peace-0dab`

### Implementado

- Motor ACH en `src/core/ach.ts`: consistencia/inconsistencia, diagnosticidad, ranking por inconsistencias y sensibilidad al retirar un ítem dudoso.
- Key Assumptions Check en `src/core/assumptions.ts` con solidez, impacto, indicador de ruptura y lista de vigilancia.
- Simulador PEACE + Cognitive Interview en `src/core/peace.ts` con las cinco fases, preguntas abiertas y challenge justo.
- Caso “Corte de suministro: tres hipótesis rivales” y persistencia Dexie v6.
- Acceso desde el dashboard y desde el módulo M6.
- Pruebas nuevas: `analysis-ach.test.ts`, `analysis-assumptions.test.ts`, `analysis-peace.test.ts`, `analysis-store.test.ts`, `analysis-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  22 passed (22)
Tests  58 passed (58)
```

`npm run build`:

```
✓ 1990 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: hub, ACH, asunciones y PEACE usables, consola sin errores, sin overflow de página.
- La tabla ACH hace scroll interno en 360 px. El challenge justo y el foco en inconsistencias son visibles.

### Siguiente hito

**M6** — Casos progresivos integrados + debrief diagnóstico. Dependencia M5: verified.

## 2026-12-20 — Cierre de M6

Hito: **M6 — Casos progresivos integrados y debrief diagnóstico**  
Estado final: **verified**  
Rama: `cursor/m6-progressive-cases-0dab`

### Implementado

- Motor de casos en `src/core/cases.ts`: estaciones briefing → tablero → Bayes → ACH → entrevista → debrief, desbloqueo en cadena y puntuación por estación.
- Debrief diagnóstico en `src/core/debrief.ts` con fortalezas, sesgos (confirmación, anclaje, disponibilidad, sugestivas) y siguientes pasos. El fallo ético invalida el caso.
- Casos reales: “Cartel de agua no potable” (simple) y “Tres cuentas y un desmentido” (multi-fuente, republicaciones no independientes).
- Persistencia Dexie v7 (`caseRuns`). Acceso desde el dashboard y desde el módulo M8.
- Pruebas nuevas: `cases-engine.test.ts`, `debrief.test.ts`, `case-store.test.ts`, `cases-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  26 passed (26)
Tests  69 passed (69)
```

`npm run build`:

```
✓ 1998 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: hub, briefing, tablero, Bayes, ACH, entrevista y debrief usables, consola sin errores, ancho de página igual al viewport.
- Las tarjetas clasificadas permanecen visibles en su zona con “Devolver a bandeja”. El caso multi-fuente se desbloquea al cerrar el simple.

### Siguiente hito

**M7** — Aula virtual completa + selector de ruta (Fundamentos / Avanzado / Integral). Dependencia M6: verified.

## 2026-12-20 — Cierre de M7

Hito: **M7 — Aula virtual completa y selector de ruta**  
Estado final: **verified**  
Rama: `cursor/m7-classroom-paths-0dab`

### Implementado

- Rutas Fundamentos / Avanzado / Integral en `src/data/paths.ts` con desbloqueo secuencial compartido (`src/core/paths.ts`).
- Aula virtual: sílabo de la ruta, lecciones, quizzes y laboratorios; módulos posteriores bloqueados hasta completar lecciones o quiz.
- Mapa del ciclo de inteligencia (lab M1) con checklist ético y persistencia en `labResults`.
- Dexie v8 `studyPreferences`. Acceso desde el dashboard; el tablero sigue abriendo cualquier módulo.
- Pruebas nuevas: `paths-unlock.test.ts`, `cycle-lab.test.ts`, `path-store.test.ts`, `classroom-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  30 passed (30)
Tests  77 passed (77)
```

`npm run build`:

```
✓ 2006 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: aula, selector de ruta, lección con “Volver al aula” y mapa del ciclo usables, consola sin errores, ancho igual al viewport.
- Fundamentos oculta M5–M8 del sílabo. Avanzado empieza en M5.

### Siguiente hito

**M8** — Certificación, examen final y constancia imprimible. Dependencia M7: verified.

## 2026-12-20 — Cierre de M8

Hito: **M8 — Certificación, examen final y constancia imprimible**  
Estado final: **verified**  
Rama: `cursor/m8-certification-exam-0dab`

### Implementado

- Examen integrado de 10 ítems (5 teóricos + 5 prácticos, dos por dimensión) en `src/data/exam.ts`, umbral 80 % y puerta ética en `p-ethics` (`src/core/exam.ts`).
- Centro de certificación con veredicto, índice multidimensional de quizzes y emisión de constancia local (`src/components/certification/`).
- Constancia imprimible 100 % local: `window.print()`, CSS `@media print`, disclaimer de que no es título oficial. Dexie v9 `examAttempts` / `certificates`.
- Pruebas nuevas: `exam-grade.test.ts`, `certificate.test.ts`, `certification-store.test.ts`, `certification-ui.test.tsx`. Tests previos intactos.

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  34 passed (34)
Tests  84 passed (84)
```

`npm run build`:

```
✓ 2014 modules transformed.
✓ built
```

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720 y móvil 360×740: centro, examen, constancia de Ana Ruiz e “Imprimir constancia” usables, consola sin errores, ancho igual al viewport.
- Recarga en 360 px conserva el intento aprobado y la constancia (IndexedDB).

### Siguiente hito

**M9** — Auditoría de rendimiento, UX responsive y verificación de producción. Dependencia M8: verified.

## 2026-12-20 — Cierre de M9

Hito: **M9 — Auditoría de rendimiento, UX responsive y verificación de producción**  
Estado final: **verified**  
Rama: `cursor/m9-performance-ux-0dab`

### Implementado

- Code-split con `React.lazy` de labs, organización, análisis, casos, aula y certificación; chunks de vendor `react` / `motion` / `dexie`.
- Presupuesto de 500 kB en `verify:checkpoint` (el chunk principal baja de 673 kB a 216 kB; sin aviso de Vite).
- UX: salto al contenido, `min-height` 44 px en botones, `overflow-x: clip`, `prefers-reduced-motion`, `tabIndex={-1}` en `#contenido`.
- Texto del centro de certificación distingue índice de quizzes vs examen. Pruebas nuevas: `production.test.ts`, `responsive-ui.test.tsx`. Tests previos intactos (solo `findByRole` para esperar chunks).

### Evidencia literal de puertas

`npx tsc --noEmit` → exit 0

`npm test`:

```
Test Files  36 passed (36)
Tests  88 passed (88)
```

`npm run build`:

```
✓ 2018 modules transformed.
index-BbD0XQux.js  216.12 kB
✓ built
```
verify:checkpoint OK — chunks JS ≤ 500 kB

(sin aviso de chunk >500 kB)

`npm run verify:checkpoint`:

```
verify:checkpoint PASS — harness, tipos, tests y build en verde
```

### Verificación visual

- Desktop 1280×720, tablet 768×1024 y móvil 360×740: tablero, labs, aula y certificación usables, consola sin errores, ancho igual al viewport.
- Skip-link “Saltar al contenido” presente. Botones de hub a 44 px en móvil.

### Siguiente hito

Ninguno. El plan M0–M9 está verified. La academia queda lista para Vercel.
