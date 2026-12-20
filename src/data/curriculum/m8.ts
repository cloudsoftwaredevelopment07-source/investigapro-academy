import type { CurriculumModule } from './types'

export const MODULE_M8: CurriculumModule = {
  id: 'm8',
  code: 'M8',
  title: 'Simulaciones Integrales de Casos y Certificación Élite',
  level: 'Integración',
  summary:
    'Resuelve casos progresivos multi-fuente, rinde el examen teórico-práctico y genera una constancia local de competencia.',
  laboratory: {
    title: 'Casos completos con tablero, ACH, Bayes, entrevista y debrief',
    description:
      'El estudiante integra el ciclo completo sobre casos de complejidad creciente y cierra con un debrief que evalúa juicio, ética y calidad del informe.',
    masteryCriteria: [
      'Resuelve un caso simple y uno multi-fuente sin saltarse el requerimiento.',
      'Integra al menos tres técnicas: por ejemplo Admiralty, ACH y Bayes.',
      'Entrega un debrief con fortalezas, sesgos detectados y vacíos.',
    ],
  },
  lessons: [
    {
      id: 'm8-l1',
      code: '8.1',
      moduleId: 'm8',
      title: 'Casos progresivos: de lo simple a lo multi-fuente',
      durationMinutes: 35,
      objectives: [
        'Aplicar el ciclo completo a un caso simple con pocas fuentes.',
        'Escalar el mismo método a un caso multi-fuente con conflictos.',
        'Elegir técnicas según el requerimiento, no por exhibición.',
      ],
      content: [
        'La simulación no es un juego de acertar al culpable. Es un ensayo del oficio: recibir un requerimiento, planificar, recolectar con límites, organizar, analizar, informar y debriefar. Los casos progresivos aumentan el volumen, la ambigüedad y el conflicto entre fuentes, no el dramatismo.',
        'En un caso simple hay pocas entidades, un intervalo temporal corto y una o dos fuentes primarias. El objetivo es no saltarse fases. Un buen desempeño produce un juicio modesto y bien trazado. Un mal desempeño produce una historia atractiva sin procedencia.',
        'En un caso multi-fuente aparecen copias, testigos divergentes, huecos temporales y al menos una evidencia diagnóstica. Aquí se exige Admiralty, timeline, ACH y, cuando hay incertidumbre cuantificable, actualización bayesiana. No todas las técnicas se usan siempre: se usan las que el requerimiento necesita.',
        'La progresión también es ética. A medida que el caso toca personas reales ficticias o datos sensibles simulados, el estudiante debe minimizar, anonimizar cuando baste y detenerse ante acciones no autorizadas. Un caso “resuelto” mediante un método prohibido se considera fallido.',
      ],
      examples: [
        {
          title: 'Caso simple',
          body: 'Requerimiento: verificar si un cartel de “agua no potable” corresponde al aviso municipal de hoy. Fuentes: foto del cartel, sitio del ayuntamiento, archivo de avisos. Producto: juicio, confianza y timeline de publicación. No hace falta un grafo de diez nodos.',
        },
        {
          title: 'Caso multi-fuente',
          body: 'Requerimiento: evaluar si tres cuentas coordinan una campaña de avisos falsos. Aparecen capturas, registros de dominio públicos, un testigo y un desmentido oficial. El estudiante debe deduplicar, calificar fuentes, construir ACH y no tratar las republicaciones como confirmaciones independientes.',
        },
      ],
      keyTerms: [
        { term: 'Caso simple', definition: 'Simulación con pocas fuentes y un requerimiento acotado, usada para fijar el ciclo.' },
        { term: 'Caso multi-fuente', definition: 'Simulación con orígenes diversos, conflictos y necesidad de integración.' },
        { term: 'Fallo ético de caso', definition: 'Resultado inválido porque se usó un método no autorizado, aunque el juicio coincida con la clave.' },
      ],
      masteryCriteria: [
        'Planifica un caso simple con fases del ciclo y productos de cada fase.',
        'Selecciona técnicas pertinentes para un caso multi-fuente y justifica las que deja fuera.',
        'Declara un límite ético que invalidaría la resolución.',
      ],
      competencyFocus: ['analysis', 'organization', 'ethics'],
    },
    {
      id: 'm8-l2',
      code: '8.2',
      moduleId: 'm8',
      title: 'Examen teórico y práctico integrado',
      durationMinutes: 30,
      objectives: [
        'Conocer los criterios de aprobación del examen teórico y del práctico.',
        'Preparar un desempeño que cubra las cinco dimensiones de competencia.',
        'Distinguir dominio real de memorización de etiquetas.',
      ],
      content: [
        'La certificación élite no premia la velocidad ni el vocabulario. Evalúa si el estudiante puede razonar como investigador: formular requerimientos, evitar métodos ilícitos, calificar fuentes, organizar evidencia, comparar hipótesis, actualizar creencias y escribir un juicio usable. El examen combina teoría y práctica porque saber definir ACH no equivale a construir una matriz.',
        'El umbral recomendado del Índice de Competencia Multidimensional es 80 sobre 100, con cinco dimensiones al 20 %: teoría y fundamentos; recopilación y evaluación de fuentes; organización y visualización; análisis y razonamiento; ética e informes. Un desempeño brillante en análisis no compensa un fallo ético grave. La ética es dimensión y también condición de validez.',
        'En la parte teórica se espera precisión: fases del ciclo, Bayes, Admiralty, PEACE, limitaciones de la detección de engaño, ACH y sesgos. En la parte práctica se espera un producto: tablero o timeline coherente, matriz o actualización, y un informe con conclusión primero. Las respuestas deben mostrar criterio, no solo la palabra clave.',
        'La preparación correcta es recuperar lecciones, rehacer laboratorios y revisar errores de debrief. Memorizar definiciones sin ejemplos deja al estudiante indefenso cuando el caso cambia los nombres y conserva la estructura.',
      ],
      examples: [
        {
          title: 'Respuesta teórica insuficiente',
          body: '“Admiralty sirve para ver si una fuente es buena.” Falta la separación A–F y 1–6, la independencia de ambas escalas y un ejemplo F1 o A3.',
        },
        {
          title: 'Respuesta práctica suficiente',
          body: 'El estudiante entrega un juicio BLUF, confianza media, dos fuentes calificadas, una hipótesis rival no eliminada y un vacío. Aunque no alcance certeza, demuestra dominio del método.',
        },
      ],
      keyTerms: [
        { term: 'Índice de Competencia', definition: 'Puntuación 0–100 formada por cinco dimensiones iguales del 20 %.' },
        { term: 'Umbral recomendado', definition: '80 % como referencia de dominio, sin compensar un fallo ético grave.' },
        { term: 'Examen integrado', definition: 'Evaluación que combina precisión conceptual y producto práctico trazable.' },
      ],
      masteryCriteria: [
        'Enumera las cinco dimensiones y el umbral recomendado.',
        'Distingue una respuesta memorística de una respuesta con criterio.',
        'Describe qué producto práctico demostraría dominio de organización y de análisis.',
      ],
      competencyFocus: ['theory', 'ethics'],
    },
    {
      id: 'm8-l3',
      code: '8.3',
      moduleId: 'm8',
      title: 'Constancia, reporte y cierre profesional',
      durationMinutes: 25,
      objectives: [
        'Explicar qué acredita una constancia local y qué no acredita.',
        'Incluir en el reporte juicio, confianza, dimensiones y límites.',
        'Cerrar el ciclo con debrief y un requerimiento de mejora.',
      ],
      content: [
        'La constancia de InvestigaPro Academy es un reporte local de desempeño, generado en el dispositivo a partir del progreso y de las evaluaciones. Acredita que, en esta plataforma, el estudiante alcanzó determinados umbrales. No es un título oficial, no sustituye habilitaciones legales y no autoriza a ejercer funciones reservadas.',
        'Un reporte útil incluye identidad declarada por el estudiante, fecha, módulos completados, índice multidimensional, veredicto de dominio, fortalezas, debilidades y límites éticos observados. También declara que los datos permanecen en el almacenamiento local del navegador. La transparencia del alcance evita que la constancia se use como credencial inflada.',
        'El cierre profesional incluye debrief. ¿Qué hipótesis se sostuvo? ¿Qué sesgo apareció? ¿Qué evidencia se sobrevaloró? ¿Qué haría distinto el estudiante en el siguiente caso? Sin esa revisión, la certificación se convierte en un sello y no en un punto de mejora.',
        'El último acto del ciclo es el feedback. Si el destinatario simulado no puede decidir con el informe, el trabajo no ha terminado, aunque la constancia muestre una nota alta. La élite, en esta academia, significa criterio, trazabilidad y restraint: saber concluir y saber detenerse.',
      ],
      examples: [
        {
          title: 'Constancia honesta',
          body: '“Índice 84. Dominio recomendado alcanzado. Dimensión más débil: organización y visualización, 76. Límite: esta constancia es un reporte local de la academia y no una habilitación oficial.”',
        },
        {
          title: 'Cierre sin debrief',
          body: 'Entregar solo la nota impide aprender del caso. El debrief debe nombrar al menos un error de método, aunque el juicio final haya sido correcto.',
        },
      ],
      keyTerms: [
        { term: 'Constancia local', definition: 'Reporte generado en el dispositivo que resume el desempeño en la academia.' },
        { term: 'Alcance de la acreditación', definition: 'Límite explícito: la constancia no es un título oficial ni una habilitación legal.' },
        { term: 'Restraint', definition: 'Disciplina de no afirmar más de lo que la evidencia y el mandato permiten.' },
      ],
      masteryCriteria: [
        'Enumera los campos mínimos de una constancia honesta.',
        'Explica por qué la constancia no autoriza funciones reservadas.',
        'Redacta un debrief de cierre con un error, una corrección y un vacío.',
      ],
      competencyFocus: ['ethics', 'theory'],
    },
  ],
}
