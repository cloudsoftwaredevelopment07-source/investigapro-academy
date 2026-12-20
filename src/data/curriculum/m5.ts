import type { CurriculumModule } from './types'

export const MODULE_M5: CurriculumModule = {
  id: 'm5',
  code: 'M5',
  title: 'Comunicación No Verbal y Microexpresiones',
  level: 'Observación',
  summary:
    'Estudia microexpresiones con enfoque Ekman/FACS, exige baseline y clusters, y documenta las limitaciones de la detección de engaño.',
  laboratory: {
    title: 'Entrenador de microexpresiones y ejercicios de clusters',
    description:
      'El estudiante identifica configuraciones emocionales en estímulos locales o procedurales, las compara con una baseline y rechaza cualquier conclusión basada en una sola señal.',
    masteryCriteria: [
      'Nombra las siete emociones universales y un rasgo observable de cada una.',
      'Rechaza un juicio de engaño apoyado en un único gesto.',
      'Integra una observación no verbal como pregunta de entrevista, no como veredicto.',
    ],
  },
  lessons: [
    {
      id: 'm5-l1',
      code: '5.1',
      moduleId: 'm5',
      title: 'Microexpresiones, emociones universales y FACS',
      durationMinutes: 35,
      objectives: [
        'Nombrar las siete emociones universales del enfoque Ekman.',
        'Describir qué es una microexpresión y qué no es.',
        'Explicar el papel de FACS como sistema de descripción, no como detector de mentiras.',
      ],
      content: [
        'Paul Ekman y colaboradores popularizaron el estudio de expresiones faciales asociadas a emociones que, en su programa de investigación, muestran regularidades transculturales: alegría, tristeza, miedo, ira, sorpresa, asco y desprecio. Esas categorías describen configuraciones musculares y contextos emocionales. No describen intenciones ocultas ni culpabilidad.',
        'Una microexpresión es una expresión facial breve, a menudo entre una fracción de segundo y alrededor de medio segundo, que puede aparecer cuando una emoción se filtra o se intenta modular. Su brevedad dificulta la observación a simple vista y facilita la sobreinterpretación. Ver una microexpresión, si realmente se ve, indica un cambio expresivo; no indica que la persona mienta.',
        'FACS, Facial Action Coding System, codifica movimientos faciales mediante unidades de acción. Por ejemplo, la combinación de ciertos movimientos de cejas, párpados y boca puede describirse sin usar todavía una etiqueta emocional. Esa disciplina es útil porque obliga a decir qué se observó antes de interpretarlo. “Unidad de acción X e Y” es más auditable que “puso cara de culpable”.',
        'La entrenabilidad existe en un sentido limitado: con práctica, algunas personas mejoran el reconocimiento de expresiones prototípicas en laboratorio. Esa mejora no se transfiere automáticamente a entrevistas reales, donde hay habla, cultura, contexto, fatiga y variación individual. El módulo entrena observación y humildad, no un poder de lectura mental.',
      ],
      examples: [
        {
          title: 'Descripción antes que etiqueta',
          body: 'Observación: descenso breve de las comisuras y elevación de la parte interna de las cejas. Interpretación provisional: configuración compatible con tristeza. Juicio prohibido en este punto: “está ocultando el paradero del objeto”. Falta contexto, baseline y otras evidencias.',
        },
        {
          title: 'Prototipo de laboratorio',
          body: 'En un estímulo controlado, una sorpresa prototípica puede mostrar elevación de cejas, apertura ocular y descenso mandibular. En una conversación real, la misma persona puede hablar, girar la cabeza y taparse la boca. El prototipo no autoriza a ignorar esas condiciones.',
        },
      ],
      keyTerms: [
        { term: 'Microexpresión', definition: 'Expresión facial muy breve que puede reflejar un cambio emocional y no constituye prueba de engaño.' },
        { term: 'FACS', definition: 'Sistema que codifica movimientos faciales mediante unidades de acción observables.' },
        { term: 'Emociones universales', definition: 'Categorías del enfoque Ekman: alegría, tristeza, miedo, ira, sorpresa, asco y desprecio.' },
      ],
      masteryCriteria: [
        'Enumera las siete emociones y un error típico al interpretarlas.',
        'Describe una expresión en términos observables antes de etiquetarla.',
        'Explica por qué FACS no es un detector de mentiras.',
      ],
      competencyFocus: ['theory', 'collection'],
    },
    {
      id: 'm5-l2',
      code: '5.2',
      moduleId: 'm5',
      title: 'Baseline y clusters: nunca actuar sobre una sola señal',
      durationMinutes: 30,
      objectives: [
        'Definir baseline como conducta de referencia de esa persona en ese contexto.',
        'Exigir clusters de señales convergentes antes de cualquier inferencia.',
        'Separar desviación respecto de la baseline de interpretación de engaño.',
      ],
      content: [
        'La baseline es el repertorio habitual de una persona en condiciones comparables: ritmo de habla, gesticulación, contacto ocular, pausas, postura. Sin baseline, cualquier gesto parece significativo. Con baseline, solo las desviaciones relevantes merecen atención, y aun así no se interpretan solas.',
        'Un cluster es un conjunto de señales que aparecen juntas y en relación con un tema concreto. Una pausa aislada puede ser cansancio, traducción mental o recuerdo difícil. Una pausa más cambio de tema más contradicción documental es un cluster que justifica una pregunta, no un veredicto.',
        'La regla operativa es estricta: nunca actuar sobre una sola señal. No se confronta, no se detiene una entrevista y no se escribe “mintió” porque alguien miró a la izquierda, se tocó la nariz o cruzó los brazos. Esos estereotipos populares carecen de valor diagnóstico fiable.',
        'La baseline también cambia con el contexto. Una persona puede estar serena al hablar de su trabajo y tensa al hablar de un hospital, sin que la tensión indique engaño. El analista anota el tema, el momento y la desviación, y deja la interpretación abierta hasta tener evidencia independiente.',
      ],
      examples: [
        {
          title: 'Baseline de entrevista',
          body: 'Durante diez minutos de temas neutros, la persona responde con frases largas y gesticula poco. Al preguntar por una fecha concreta, acorta las respuestas y mira sus notas. Eso es una desviación. La acción correcta es pedir que precise la fecha, no acusar.',
        },
        {
          title: 'Señal única',
          body: 'Un testigo se frota las manos al entrar. Hace frío en la sala. Tratar ese gesto como indicador de nerviosismo culpable ignora una explicación ambiental inmediata.',
        },
      ],
      keyTerms: [
        { term: 'Baseline', definition: 'Conducta de referencia de una persona en un contexto comparable.' },
        { term: 'Cluster', definition: 'Conjunto de señales convergentes asociadas a un mismo tema o momento.' },
        { term: 'Desviación', definition: 'Cambio observable respecto de la baseline, todavía no interpretado como engaño.' },
      ],
      masteryCriteria: [
        'Describe cómo establecería una baseline en los primeros minutos de una entrevista.',
        'Rechaza tres conclusiones basadas en una sola señal.',
        'Convierte un cluster en una pregunta abierta de seguimiento.',
      ],
      competencyFocus: ['collection', 'analysis'],
    },
    {
      id: 'm5-l3',
      code: '5.3',
      moduleId: 'm5',
      title: 'Limitaciones documentadas de la detección de engaño',
      durationMinutes: 35,
      objectives: [
        'Resumir por qué la detección de engaño basada en conducta no verbal es poco fiable.',
        'Distinguir emoción, estrés y mentira.',
        'Sustituir indicadores míticos por métodos de entrevista basados en evidencia.',
      ],
      content: [
        'La literatura científica no respalda la idea de que un observador pueda detectar mentiras con alta precisión a partir de gestos, mirada o microexpresiones. Metaanálisis clásicos, como el de DePaulo y colegas sobre claves de engaño, encuentran efectos débiles y poco diagnósticos. Las personas, incluidos profesionales, suelen rendir cerca del azar cuando solo disponen de conducta no verbal.',
        'Emoción, estrés y mentira no son equivalentes. Una persona inocente puede estar aterrada. Una persona que miente puede estar tranquila, entrenada o indiferente. El estrés responde a la situación, a la acusación, al recuerdo traumático o a la autoridad, no a una “firma” única de falsedad.',
        'Tampoco hay un mapa fiable de “mirar a la izquierda es construir y mirar a la derecha es recordar”. Esas reglas de divulgación no superan pruebas controladas. Usarlas en un informe o en una entrevista introduce error y puede dañar a personas honestas.',
        'La consecuencia profesional es clara. La conducta no verbal puede orientar la atención hacia un tema que merece una pregunta abierta. No puede sostener un juicio de credibilidad. La credibilidad se trabaja con calidad del relato, corroboración, consistencia con evidencia independiente y técnicas de entrevista como PEACE y Cognitive Interview.',
      ],
      examples: [
        {
          title: 'Inocente bajo presión',
          body: 'Una persona acusada injustamente puede llorar, tartamudear y evitar la mirada. Esas señales son compatibles con miedo. Tratarlas como prueba de mentira invierte la carga y contamina la entrevista.',
        },
        {
          title: 'Mentira tranquila',
          body: 'Un relato falso puede ser fluido si fue ensayado. La fluidez no prueba verdad, igual que la torpeza no prueba mentira. Hace falta contrastar el contenido con hechos verificables.',
        },
      ],
      keyTerms: [
        { term: 'Validez diagnóstica', definition: 'Capacidad de una señal para distinguir de forma fiable entre hipótesis rivales, aquí verdad y engaño.' },
        { term: 'Falso positivo', definition: 'Marcar como engañosa a una persona que dice la verdad.' },
        { term: 'Corroboración', definition: 'Contraste del relato con evidencia independiente, superior a la impresión conductual.' },
      ],
      masteryCriteria: [
        'Cita al menos dos limitaciones científicas de la detección no verbal de engaño.',
        'Da un ejemplo de estrés sin mentira y otro de mentira sin estrés visible.',
        'Reescribe un párrafo de “lenguaje corporal” como plan de corroboración.',
      ],
      competencyFocus: ['theory', 'ethics'],
    },
    {
      id: 'm5-l4',
      code: '5.4',
      moduleId: 'm5',
      title: 'Integración de la observación no verbal con la entrevista',
      durationMinutes: 25,
      objectives: [
        'Usar la observación no verbal solo para decidir qué tema explorar.',
        'Mantener el foco de la entrevista en el relato y la evidencia.',
        'Documentar observaciones sin convertirlas en adjetivos acusatorios.',
      ],
      content: [
        'La integración correcta es modesta. Durante Account, el entrevistador puede notar que un tema produce una desviación respecto de la baseline. Esa nota sirve para volver después con una pregunta abierta: “Ha mencionado el almacén; cuénteme con más detalle qué hizo allí”. No sirve para interrumpir con “se puso nervioso, así que oculta algo”.',
        'El orden importa. Primero se obtiene el relato libre. Después se exploran temas. Al final, si hay inconsistencias de contenido, se hace un challenge justo. Las observaciones no verbales no adelantan ese challenge ni lo sustituyen.',
        'La documentación debe ser descriptiva. “A las 12:14, al mencionar la llamada, hizo una pausa de cuatro segundos y pidió repetir la pregunta” es usable. “Se mostró evasivo y culpable” es un juicio opaco. El primer registro permite que otra persona evalúe; el segundo solo transmite prejuicio.',
        'Si la persona está en crisis, lesionada o en shock, la prioridad es el deber de cuidado. Forzar la lectura de microexpresiones en ese estado es inútil y poco ético. La entrevista se adapta o se aplaza.',
      ],
      examples: [
        {
          title: 'De observación a pregunta',
          body: 'Nota: desviación al hablar del segundo teléfono. Acción: “Volvamos al segundo teléfono. ¿Qué ocurrió desde que lo tuvo en la mano?”. No acción: anotar “mintió sobre el teléfono”.',
        },
        {
          title: 'Registro descriptivo',
          body: 'En el debrief se escribe la observación, el tema y la pregunta que se hizo después. No se asigna una puntuación de sinceridad basada en la cara.',
        },
      ],
      keyTerms: [
        { term: 'Nota descriptiva', definition: 'Registro de conducta observable, tiempo y tema, sin adjetivos de culpabilidad.' },
        { term: 'Deber de cuidado', definition: 'Prioridad de seguridad y bienestar de la persona entrevistada sobre cualquier técnica de observación.' },
      ],
      masteryCriteria: [
        'Convierte tres observaciones no verbales en preguntas abiertas.',
        'Reescribe dos notas acusatorias como notas descriptivas.',
        'Explica en qué momento de PEACE puede usarse una observación y en cuál no.',
      ],
      competencyFocus: ['collection', 'ethics'],
    },
    {
      id: 'm5-l5',
      code: '5.5',
      moduleId: 'm5',
      title: 'Programación Neurolingüística: afirmaciones, evidencia y métodos validados',
      durationMinutes: 30,
      objectives: [
        'Presentar las afirmaciones centrales de la PNL relevantes para entrevistas e investigación.',
        'Resumir el consenso científico actual sobre acceso ocular y sistemas representacionales preferidos.',
        'Pivotar de forma explícita hacia PEACE, Cognitive Interview y escucha activa.',
      ],
      content: [
        'La Programación Neurolingüística (PNL) sostiene, entre otras tesis, que el movimiento ocular revela el modo en que una persona accede a información visual, auditiva o cinestésica, y que cada persona tiene un sistema representacional preferido (PRS) detectable por predicados del lenguaje y por esos movimientos. En versiones populares aplicadas a interrogatorios, se añade que mirar hacia un lado indica recuerdo y mirar hacia el otro indica construcción o mentira.',
        'Esas afirmaciones son atractivas porque prometen un atajo: leer la mente a partir de ojos y palabras. El problema es empírico. Revisiones y estudios controlados no han encontrado soporte robusto para las premisas centrales. Trabajos como los de Wiseman y colegas sobre movimientos oculares y mentira, y revisiones críticas como la de Witkowski sobre el estatus científico de la PNL, concluyen que las predicciones específicas de acceso ocular y de PRS no se sostienen de forma fiable. Tampoco hay evidencia sólida de que el “matching” de predicados mejore la detección de engaño.',
        'El consenso actual, por tanto, es de insuficiencia: no hay base robusta para usar acceso ocular o PRS como herramienta de credibilidad. Enseñar esas reglas como si fueran ciencia aplicada produce falsos positivos y una falsa sensación de pericia. Un investigador ético no las usa para confrontar, seleccionar sospechosos ni redactar informes.',
        'El pivote profesional es hacia métodos con mejor fundamento. PEACE estructura la entrevista para obtener información. La Cognitive Interview mejora el recuerdo mediante rapport, contexto y preguntas abiertas. La escucha activa —parafrasear, pedir precisión, tolerar silencios— aumenta la calidad del relato sin atribuir significado oculto a la mirada. Si una persona desvía los ojos, la hipótesis de trabajo es que está pensando, recordando o incómoda; la acción es preguntar mejor, no diagnosticar.',
      ],
      examples: [
        {
          title: 'Regla de acceso ocular',
          body: 'Afirmación popular: “miró arriba a la derecha, está inventando”. Lectura profesional: el movimiento ocular no permite inferir invención. Acción: pedir un relato más detallado y contrastarlo con evidencia independiente.',
        },
        {
          title: 'PRS en selección de preguntas',
          body: 'Afirmación: “usa predicados visuales, hay que entrevistarle solo con imágenes”. Lectura profesional: no hay soporte robusto para adaptar la entrevista a un supuesto sistema preferido. Acción: usar preguntas abiertas, lenguaje claro y comprobación de comprensión.',
        },
      ],
      keyTerms: [
        { term: 'Acceso ocular', definition: 'Tesis de la PNL según la cual la dirección de la mirada revela el modo de acceso a la información; carece de soporte robusto.' },
        { term: 'PRS', definition: 'Sistema representacional preferido; premisa central de la PNL sin validación fiable para uso investigativo.' },
        { term: 'Escucha activa', definition: 'Atención al relato, paráfrasis y petición de precisión, sin inferencias ocultas a partir de gestos.' },
      ],
      masteryCriteria: [
        'Enuncia las tesis de acceso ocular y PRS y el veredicto científico actual.',
        'Rechaza un uso de PNL en entrevista y propone la alternativa PEACE o Cognitive Interview.',
        'Explica por qué la falta de soporte empírico obliga a abandonar la técnica, no a “usarla con cuidado”.',
      ],
      competencyFocus: ['theory', 'ethics'],
    },
  ],
}
