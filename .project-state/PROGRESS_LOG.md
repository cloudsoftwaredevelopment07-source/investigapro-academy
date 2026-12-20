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
