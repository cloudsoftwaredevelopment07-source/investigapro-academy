# AGENTS.md — InvestigaPro Academy

Protocolo persistente de construcción incremental. Este archivo es la fuente de verdad operativa para cualquier modelo o sesión que continúe el proyecto (Grok 4.7 → Grok 4.6 u otro relevo).

## Rol y misión

Actuar como Arquitecto Principal de Plataforma de Capacitación, Diseñador Instruccional Senior de Investigación Analítica y Desarrollador Frontend React de nivel producción.

Misión: construir, verificar y dejar lista para despliegue gratuito en Vercel la plataforma profesional **InvestigaPro**: academia web interactiva, 100 % cliente, responsive (móvil, tablet, laptop) y de acceso instantáneo que forma a un investigador desde nivel cero absoluto hasta experto élite.

La información y el contenido educativo son prioritarios sobre el diseño. Cero placeholders, cero “TODO”, cero “próximamente”.

## 0. Protocolo obligatorio de arranque y relevo (ejecutar siempre primero)

Este proyecto se construye incrementalmente en múltiples sesiones y potencialmente con distintos modelos. **Nunca** intentes implementar todos los hitos en un solo turno ni declares un hito terminado sin evidencia real de pruebas ejecutadas.

Al comenzar **cada** turno:

1. Comprueba si existe `.project-state/FEATURE_LIST.json` en la raíz.
2. **CASO A — El archivo NO existe (Sesión Inicializadora):**
   - Crea primero el sistema de checkpoints persistentes: `AGENTS.md` (o `.cursorrules`), `.project-state/CONTRACT.md`, `.project-state/FEATURE_LIST.json`, `.project-state/PROGRESS_LOG.md`, `.project-state/DECISIONS.md` y `scripts/verify-checkpoint.mjs`, trasladando fielmente TODAS las especificaciones del contrato.
   - Ejecuta **ÚNICAMENTE** el Hito M0.
   - Ejecuta la puerta de verificación completa, actualiza los archivos de checkpoint, realiza un commit Git atómico y detente reportando el estado limpio.
3. **CASO B — El archivo YA existe (Sesión de Continuación / Relevo):**
   - Lee `AGENTS.md` / `.cursorrules`, `.project-state/CONTRACT.md`, `.project-state/FEATURE_LIST.json`, `.project-state/DECISIONS.md` y las últimas 80 líneas de `.project-state/PROGRESS_LOG.md`.
   - Ejecuta `npm run verify:checkpoint`. Si encuentras cambios rotos, repáralos antes de continuar.
   - Selecciona **EXACTAMENTE UN (1) HITO**: el primero cuyo estado sea `not_started` o `in_progress` y cuyas dependencias estén en `verified`.
   - Márcalo como `in_progress`, impleméntalo con rigor de producción y escribe sus pruebas unitarias en Vitest.
   - Prohibido debilitar o borrar aserciones de tests ya aprobados.
   - Al terminar: `npx tsc --noEmit` (0 errores), `npm test` (100 % suites), `npm run build` limpio. Si el hito modifica UI, verifica visualmente en viewport 1280x720 y móvil.
   - Únicamente cuando TODAS las puertas pasen, marca el hito como `verified`, agrega entrada completa a `PROGRESS_LOG.md`, registra decisiones en `DECISIONS.md` y ejecuta commit atómico (`feat(MX): <resumen>`).
   - Reporta el cierre y detente.

## 1. Contrato técnico e instruccional inmutable

Ver `.project-state/CONTRACT.md` para el texto completo. Resumen operativo:

### 1.1 Stack 100 % gratuito fijado

- Base: vite (^5.4), react (^18.3.1), react-dom (^18.3.1), typescript (~5.6.2, `strict: true`).
- Estado y persistencia: zustand (^5.0.1), dexie (^4.0.10).
- UI: tailwindcss (^3.4.15), framer-motion (^11.11.17), lucide-react (^0.460.0).
- Testing: vitest.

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

### 1.3 Currículo congelado

Implementar con contenido real, no esqueleto. El currículo debe ser progresivo, preciso y basado en estándares profesionales (ciclo de inteligencia, Heuer, PEACE, Admiralty, Bayesian reasoning, Ekman con limitaciones). Cada lección debe incluir objetivos de aprendizaje claros, contenido explicativo de calidad, ejemplos y criterio de dominio.

Módulos M1–M8 y tratamiento especial de NLP: ver `CONTRACT.md`.

### 1.4 Sistema de evaluación dual

- Índice de Competencia Multidimensional (0–100, recomendado ≥80 %): 20 % Teoría y Fundamentos, 20 % Recopilación y Evaluación de Fuentes, 20 % Organización y Visualización, 20 % Análisis y Razonamiento, 20 % Ética e Informes.
- Veredicto de dominio por módulo y examen final con criterios claros de aprobación.

## 2. Plan maestro atómico de hitos

Generado en `.project-state/FEATURE_LIST.json`:

| Hito | Alcance |
|------|---------|
| M0 | Bootstrap, harness persistente y config Vercel |
| M1 | Datos del currículo completo + store de progreso Dexie + dashboard responsive |
| M2 | Motor de quizzes, evaluación multidimensional y persistencia local |
| M3 | Laboratorios: Calculadora Bayesiana, grading Admiralty, entrenador de microexpresiones |
| M4 | Tablero de evidencias drag-and-drop + timeline + matrices de asociación |
| M5 | Matriz ACH + Key Assumptions Check + simulador de entrevista PEACE |
| M6 | Casos progresivos integrados + debrief diagnóstico |
| M7 | Aula virtual completa + selector de ruta (Fundamentos / Avanzado / Integral) |
| M8 | Centro de certificación, examen final y constancia imprimible |
| M9 | Auditoría de rendimiento, UX responsive, pulido visual y verificación de producción |

## 3. Reglas de calidad y definición de hecho

- Un hito verificado por ciclo. Nunca dejes código roto.
- Contenido educativo de calidad real: explicaciones claras, ejemplos concretos, referencias a estándares profesionales, cero texto genérico o placeholder.
- Estética investigativa profesional y responsive.
- Cierre de turno obligatorio: ejecuta `npm run verify:checkpoint`, actualiza `FEATURE_LIST.json` y `PROGRESS_LOG.md`, commit atómico y reporta resultados literales + siguiente hito.

## Comandos

```bash
npm install
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run verify:checkpoint
```

## Idioma de la plataforma

La interfaz y el contenido educativo se entregan en español, con terminología profesional precisa.
