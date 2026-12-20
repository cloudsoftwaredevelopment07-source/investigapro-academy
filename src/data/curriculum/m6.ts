import type { CurriculumModule } from './types'

export const MODULE_M6: CurriculumModule = {
  id: 'm6',
  code: 'M6',
  title: 'Técnicas de Análisis Estructurado y Sesgos Cognitivos',
  level: 'Análisis',
  summary:
    'Construye matrices ACH, revisa asunciones clave y mitiga sesgos de confirmación, anclaje, mirror-imaging y disponibilidad según Heuer.',
  laboratory: {
    title: 'Generador de matriz ACH y checklist de asunciones clave',
    description:
      'El estudiante genera hipótesis rivales, puntúa consistencia e inconsistencia de cada evidencia, identifica ítems diagnósticos y lista asunciones que, si fueran falsas, cambiarían el juicio.',
    masteryCriteria: [
      'Construye una matriz ACH con al menos tres hipótesis y cinco evidencias.',
      'Identifica la hipótesis con menos inconsistencias, no la que más confirmaciones acumula.',
      'Formula tres asunciones clave y el indicador que las refutaría.',
    ],
  },
  lessons: [
    {
      id: 'm6-l1',
      code: '6.1',
      moduleId: 'm6',
      title: 'Analysis of Competing Hypotheses (ACH)',
      durationMinutes: 40,
      objectives: [
        'Aplicar los pasos de ACH: hipótesis, evidencias, matriz, diagnosticidad e inconsistencias.',
        'Priorizar la refutación sobre la acumulación de confirmaciones.',
        'Revisar la sensibilidad del juicio ante evidencias dudosas.',
      ],
      content: [
        'ACH, formalizado por Richards Heuer, es una técnica para comparar hipótesis rivales de manera explícita. Nace de un problema conocido: los analistas tienden a elegir una explicación plausible y luego buscar apoyo. ACH invierte el hábito. Se listan hipótesis mutuamente consideradas, se listan evidencias y argumentos, y se pregunta, para cada celda, si esa evidencia es consistente, inconsistente o irrelevante respecto de cada hipótesis.',
        'Los pasos operativos son: identificar el requerimiento; generar un conjunto razonable de hipótesis, incluida la posibilidad de engaño o de error; listar evidencias y ausencias significativas; construir la matriz; evaluar la diagnosticidad de cada evidencia; refinar la matriz; extraer conclusiones tentativas fijándose en las inconsistencias; analizar sensibilidad; y reportar hitos e indicadores futuros.',
        'La diagnosticidad es la capacidad de una evidencia para discriminar. Un dato compatible con todas las hipótesis no ayuda, aunque sea verdadero. Un dato incompatible con dos hipótesis y compatible con una tercera sí ayuda. Por eso ACH pide mirar primero las inconsistencias. La hipótesis provisionalmente más fuerte suele ser la que menos evidencia diagnóstica tiene en contra, no la que más casillas favorables acumula.',
        'La sensibilidad pregunta qué pasaría si una evidencia clave fuera falsa, mal fechada o procedente de una fuente débil. Si el ranking de hipótesis cambia al retirar un solo ítem dudoso, el juicio es frágil y debe reportarse como tal. ACH no produce magia numérica: produce una disciplina visible que otro analista puede auditar.',
      ],
      examples: [
        {
          title: 'Tres hipótesis sobre un corte de servicio',
          body: 'H1 mantenimiento, H2 fallo técnico, H3 ataque. Evidencia E1: aviso de mantenimiento publicado el día anterior, consistente con H1 e inconsistente con H3 si el aviso es auténtico. E2: el servicio cae fuera de la ventana anunciada, inconsistente con H1 en su forma simple. E3: no hay indicadores públicos de compromiso. La matriz impide saltar a “ataque” solo porque el corte fue molesto.',
        },
        {
          title: 'Evidencia no diagnóstica',
          body: '“El sitio dejó de responder” es compatible con H1, H2 y H3. Incluirla como gran confirmación de H3 es un error. En ACH esa fila apenas discrimina.',
        },
      ],
      keyTerms: [
        { term: 'ACH', definition: 'Técnica que compara hipótesis rivales en una matriz y privilegia las inconsistencias.' },
        { term: 'Diagnosticidad', definition: 'Capacidad de una evidencia para apoyar unas hipótesis y debilitar otras.' },
        { term: 'Sensibilidad', definition: 'Prueba de cuánto cambia el juicio si una evidencia clave resulta falsa o débil.' },
      ],
      masteryCriteria: [
        'Enumera los pasos de ACH en orden y explica el foco en inconsistencias.',
        'Clasifica tres evidencias como diagnósticas o no diagnósticas.',
        'Describe un análisis de sensibilidad sobre un ítem dudoso.',
      ],
      competencyFocus: ['analysis'],
    },
    {
      id: 'm6-l2',
      code: '6.2',
      moduleId: 'm6',
      title: 'Key Assumptions Check',
      durationMinutes: 30,
      objectives: [
        'Identificar asunciones que sostienen el juicio aunque no se hayan escrito.',
        'Clasificar asunciones como sólidas, vulnerables o no comprobadas.',
        'Definir indicadores que obligarían a revisar el juicio.',
      ],
      content: [
        'Toda conclusión descansa en asunciones: que una fuente dice la verdad, que un reloj es correcto, que un actor es racional, que no hay un canal de información que no vemos. El Key Assumptions Check saca esas premisas a la luz antes de que fallen en silencio.',
        'El procedimiento es deliberado. Se escribe el juicio actual. Se listan las asunciones que deben ser ciertas para que el juicio se sostenga. Se pregunta qué evidencia apoya cada asunción, qué la debilitaría y qué impacto tendría descubrir que es falsa. Las asunciones de alto impacto y baja solidez se convierten en prioridades de recolección.',
        'Hay asunciones de encuadre: “este es un problema técnico, no político”. Hay asunciones de fuente: “el registro está actualizado”. Hay asunciones de continuidad: “el actor seguirá el mismo patrón”. El check no exige abandonarlas todas; exige saber cuáles son y vigilarlas.',
        'El producto es una tabla breve: asunción, por qué importa, evidencia actual, indicador de ruptura y acción si se rompe. Esa tabla alimenta el feedback del ciclo y evita que un informe suene más firme que sus cimientos.',
      ],
      examples: [
        {
          title: 'Asunción de reloj',
          body: 'Juicio: el vídeo es posterior al comunicado. Asunción: la marca temporal del archivo no fue alterada y la zona horaria está bien interpretada. Si esa asunción cae, el orden causal del informe se invierte.',
        },
        {
          title: 'Asunción de actor único',
          body: 'Juicio: una sola célula opera tres cuentas. Asunción: las coincidencias de estilo no pueden deberse a imitación. El indicador de ruptura sería una cuenta imitadora documentada en el mismo periodo.',
        },
      ],
      keyTerms: [
        { term: 'Asunción clave', definition: 'Premisa no demostrada de la que depende el juicio actual.' },
        { term: 'Indicador de ruptura', definition: 'Observación que, de aparecer, obligaría a revisar la asunción y el juicio.' },
      ],
      masteryCriteria: [
        'Lista al menos cinco asunciones de un juicio dado.',
        'Marca cuáles son de alto impacto y baja evidencia.',
        'Define un indicador de ruptura y la acción de recolección asociada.',
      ],
      competencyFocus: ['analysis'],
    },
    {
      id: 'm6-l3',
      code: '6.3',
      moduleId: 'm6',
      title: 'Sesgos cognitivos principales según Heuer',
      durationMinutes: 35,
      objectives: [
        'Explicar confirmación, anclaje, mirror-imaging y disponibilidad con ejemplos de análisis.',
        'Relacionar cada sesgo con una técnica de mitigación.',
        'Detectar sesgos en el propio borrador, no solo en el adversario.',
      ],
      content: [
        'Richards Heuer mostró que el analista no es un receptor pasivo de hechos: interpreta con expectativas, memoria y modelos mentales. Los sesgos no se eliminan por buena voluntad. Se mitigan con técnicas que fuerzan a considerar alternativas y a hacer explícito el razonamiento.',
        'El sesgo de confirmación busca y pondera lo que apoya la hipótesis favorita. Se mitiga con ACH, con la búsqueda deliberada de evidencia adversa y con la revisión por un par que no participó en la recolección. El anclaje fija la primera cifra, el primer sospechoso o el primer titular. Se mitiga generando estimaciones independientes antes de ver el ancla y revisando el juicio cuando aparece información nueva de calidad.',
        'El mirror-imaging proyecta la propia racionalidad, cultura o incentivos sobre el actor estudiado: “yo no haría eso, luego ellos tampoco”. Se mitiga preguntando qué incentivos, restricciones e información tiene el otro, y consultando fuentes con conocimiento local. La disponibilidad hace parecer más probable lo reciente, lo vívido o lo fácil de recordar. Un vídeo impactante puede pesar más que una serie estadística. Se mitiga volviendo a tasas base y a registros completos, no solo a lo memorable.',
        'Otros sesgos cercanos son la percepción de causa donde hay coincidencia, el exceso de confianza y el pensamiento de grupo. La mitigación común es escribir el razonamiento, separar evidencia de juicio y pedir que alguien intente destruir la conclusión con honestidad.',
      ],
      examples: [
        {
          title: 'Mirror-imaging',
          body: 'Un analista asume que una organización no publicaría un error porque “nadie serio haría eso”. Esa proyección ignora incentivos de propaganda, falta de control interno o desconocimiento técnico del actor.',
        },
        {
          title: 'Disponibilidad',
          body: 'Tras un incidente muy mediático, el equipo sobreestima la probabilidad de que el siguiente corte tenga la misma causa. La tasa base de fallos rutinarios no ha cambiado solo porque el último caso fue visible.',
        },
      ],
      keyTerms: [
        { term: 'Anclaje', definition: 'Influencia desproporcionada de la primera información recibida sobre el juicio posterior.' },
        { term: 'Mirror-imaging', definition: 'Atribuir al otro actor la propia lógica, valores o restricciones.' },
        { term: 'Disponibilidad', definition: 'Juzgar la probabilidad según la facilidad con que vienen ejemplos a la mente.' },
      ],
      masteryCriteria: [
        'Ilustra los cuatro sesgos con un ejemplo de investigación.',
        'Asigna una mitigación concreta a cada sesgo.',
        'Revisa un párrafo propio y marca dónde pudo operar un sesgo.',
      ],
      competencyFocus: ['analysis', 'theory'],
    },
  ],
}
