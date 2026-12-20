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

## 2026-12-20 — M1

10. **Currículo modular.** El contenido vive en `src/data/curriculum/m1.ts` … `m8.ts` y se exporta desde `src/data/curriculum.ts`, que sigue siendo el punto de entrada contractual.
11. **Lección PNL.** La lección dedicada es `5.5` dentro de M5, porque el contrato la vincula al tratamiento de comunicación, engaño y métodos validados.
12. **Progreso Dexie v2.** Se añade la tabla `lessonProgress` sin romper la tabla `meta` de M0. Completar una lección persiste en IndexedDB.
13. **Alcance del aula en M1.** El dashboard permite abrir módulos y leer lecciones. El aula completa y el selector de ruta quedan para M7. Los quizzes quedan para M2.
14. **Continuar estudio.** El botón Continuar apunta a la primera lección no completada, no a la última abierta.

## 2026-12-20 — M2

15. **Umbral de módulo.** El dominio de un módulo se declara con un quiz de 5 preguntas y umbral 80 %. Completar lecciones sigue registrándose, pero el veredicto de evaluación usa el mejor intento.
16. **Índice multidimensional.** Cada pregunta pertenece a una de las cinco dimensiones. El índice usa el mejor intento por módulo y pondera cada dimensión al 20 %.
17. **Dexie v3.** Se añade `quizAttempts` sin alterar `meta` ni `lessonProgress`.

## 2026-12-20 — M3

18. **Alcance de laboratorios M3.** Se implementan la calculadora Bayesiana, el grading Admiralty A–F / 1–6 y el entrenador procedural de microexpresiones. El simulador PEACE del laboratorio curricular de M3 queda para M5, como fija el plan de hitos.
19. **Dexie v4.** Se añade `labResults` sin alterar `meta`, `lessonProgress` ni `quizAttempts`. Cada intento recibe un id único para no pisar resultados del mismo milisegundo.
20. **Estimación antes del resultado.** La calculadora oculta P(E), la razón de verosimilitud y el posterior hasta que el estudiante comprueba su estimación.
21. **Rostros procedurales.** El entrenador dibuja las siete emociones en SVG local. No se descargan imágenes externas. El laboratorio declara que reconocer una emoción no autoriza a inferir engaño.
22. **Acceso a labs.** El tablero abre un hub de laboratorios. M2, M3 y M5 también enlazan el laboratorio correspondiente. El mapa del ciclo de M1 y el resto de labs curriculares quedan para sus hitos.

## 2026-12-20 — M4

23. **Caso de organización.** El laboratorio usa el caso realista “Aviso vecinal y corte de suministro”, con entidades, evidencias, eventos, hipótesis, tres relojes y una coincidencia de eslogan.
24. **Dexie v5.** Se añaden `organizationBoards`, `organizationTimelines` y `organizationMatrices` sin alterar las tablas anteriores.
25. **Clasificación exigente.** El selector del tablero ofrece los cuatro tipos. Colocar un nodo en un tipo ajeno muestra un error en la propia tarjeta y no cuenta como colocado.
26. **Arrastre y selector.** El tablero admite drag-and-drop y un selector por tarjeta, para que el ejercicio funcione en escritorio y desde 360 px.
27. **Huecos y celdas vacías.** El timeline convierte huecos ≥ 90 min en preguntas de recolección. La matriz trata el vacío como dato y advierte que la centralidad no prueba autoría.

## 2026-12-20 — M5

28. **Caso ACH.** La matriz usa el corte de suministro con H1 mantenimiento, H2 fallo técnico y H3 sabotaje. El ranking mira inconsistencias, no el recuento de confirmaciones. “El servicio deja de responder” es evidencia no diagnóstica.
29. **Dexie v6.** Se añaden `analysisAch`, `analysisAssumptions` y `analysisInterviews` sin alterar las tablas anteriores.
30. **PEACE scripted.** El simulador recorre Planning, Engage, Account (contexto, pregunta abierta y challenge justo), Closure y Evaluate. Las sugestivas y la acusación prematura se penalizan.
31. **Acceso.** El dashboard abre el hub de análisis. M6 enlaza ACH y asunciones. Admiralty de M3 sigue en el hub de laboratorios M3.

## 2026-12-20 — M6

32. **Dos casos en cadena.** El caso simple “Cartel de agua no potable” desbloquea el multi-fuente “Tres cuentas y un desmentido”. Cada uno integra tablero, Bayes, ACH, entrevista PEACE y debrief.
33. **Dexie v7.** Se añade `caseRuns` sin alterar las tablas anteriores. Un recorrido por caso, sobrescrito en el mismo id.
34. **Debrief diagnóstico.** Se genera a partir de las elecciones reales: fortalezas, sesgos (confirmación, anclaje, disponibilidad, sugestivas) y siguiente recolección. Un método ilícito marca fallo ético aunque el resto coincida con la clave.
35. **Acceso.** El dashboard abre el hub de casos. M8 enlaza “casos integrados”. El laboratorio de M6 sigue siendo ACH y asunciones.

## 2026-12-20 — M7

36. **Tres rutas.** Fundamentos (M1–M4), Avanzado (M5–M8) e Integral (M1–M8). El progreso de lecciones y quizzes es compartido; cambia el orden guiado y el desbloqueo.
37. **Desbloqueo en el aula.** El siguiente módulo de la ruta se abre al completar todas las lecciones del anterior o al aprobar su quiz (80 %). El tablero sigue permitiendo consultar cualquier módulo.
38. **Dexie v8.** Se añade `studyPreferences` para la ruta activa, sin alterar las tablas anteriores.
39. **Mapa del ciclo.** El laboratorio curricular de M1 queda navegable: seis fases en orden y un checklist ético que exige rechazar la recolección ilícita.

## 2026-12-20 — M8

40. **Dexie v9.** Se añaden `examAttempts` y `certificates`. El nombre del titular se guarda en `meta` con clave `certificate-holder`, sin alterar las tablas anteriores.
41. **Puerta ética.** La pregunta práctica de contraseña filtrada (`p-ethics`) es un ethics gate: un error impide certificar aunque el resto sume 90 %.
42. **Impresión local.** La constancia se imprime con `window.print()` y CSS `@media print`. No se añade librería PDF ni se sube el documento.
43. **Emisión vs índice.** El índice multidimensional se muestra en el centro y en la constancia, pero no bloquea la emisión. Solo el examen aprobado y la puerta ética habilitan la constancia.

## 2026-12-20 — M9

44. **Code-split.** Labs, organización, análisis, casos, aula y certificación se cargan con `React.lazy`. Vite parte vendors (`react`, `motion`, `dexie`). El checkpoint falla si un chunk JS supera 500 kB.
45. **Área táctil.** Los botones tienen `min-height: 2.75rem` (44 px). El HTML recorta overflow-x y respeta `prefers-reduced-motion`.
46. **Salto al contenido.** Enlace “Saltar al contenido” hacia `#contenido` con `tabIndex={-1}` en `<main>` para teclado.
