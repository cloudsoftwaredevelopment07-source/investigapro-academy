import type { CurriculumModule } from './types'

export const MODULE_M7: CurriculumModule = {
  id: 'm7',
  code: 'M7',
  title: 'Técnicas Avanzadas, Integración Profesional e Informes',
  level: 'Producción',
  summary:
    'Integra fuentes múltiples, actualiza probabilidades de forma continua y redacta informes con conclusiones primero y niveles de confianza.',
  laboratory: {
    title: 'Constructor de informe estructurado y debriefing',
    description:
      'El estudiante redacta un informe con juicio principal, confianza, fuentes calificadas, alternativas descartadas y vacíos, y luego defiende el producto en un debrief.',
    masteryCriteria: [
      'Abre el informe con la conclusión y el nivel de confianza.',
      'Cita fuentes con calificación Admiralty y distingue hecho de juicio.',
      'Declara al menos un vacío y el indicador que cambiaría la conclusión.',
    ],
  },
  lessons: [
    {
      id: 'm7-l1',
      code: '7.1',
      moduleId: 'm7',
      title: 'Integración all-source: principios públicos',
      durationMinutes: 30,
      objectives: [
        'Explicar la integración all-source como combinación disciplinada de fuentes distintas.',
        'Evitar que una sola disciplina monopolice el juicio.',
        'Documentar convergencias, divergencias y silencios entre fuentes.',
      ],
      content: [
        'All-source, en su sentido público y profesional, significa integrar información procedente de tipos de fuente distintos para responder un requerimiento. En el ámbito de esta academia las fuentes son abiertas, documentales, entrevistas lícitas y productos analíticos previos. La integración no es pegar resúmenes: es comparar qué dice cada fuente, con qué acceso y con qué limitaciones.',
        'Cada disciplina ve un recorte. Un registro oficial puede confirmar una entidad jurídica y no decir nada de la operación cotidiana. Una entrevista puede aportar contexto y estar sesgada por memoria. Un mapa puede ubicar un lugar y no fechar un hecho. El juicio integrado declara qué fuente sostiene cada parte de la conclusión.',
        'Las divergencias son tan valiosas como las convergencias. Si el boletín dice una hora y el testigo otra, el informe no elige en silencio la versión más cómoda. Expone el conflicto, la calidad de cada fuente y el efecto sobre el juicio. Los silencios también cuentan: la ausencia de un registro esperado puede ser evidencia, siempre que se haya buscado de verdad.',
        'La integración exige control de redundancia. Tres productos que citan el mismo origen no triplican la confianza. El analista remonta al origen y cuenta una vez. También exige control ético: integrar no autoriza a obtener por vía cerrada lo que no se pudo obtener en abierto.',
      ],
      examples: [
        {
          title: 'Tres recortes de un mismo hecho',
          body: 'El registro mercantil confirma que la sociedad existe. El sitio web afirma que opera en la ciudad Z. Una entrevista dice que la oficina cerró hace meses. El juicio integrado no puede ser “opera en Z” sin resolver el conflicto. Puede ser: “la sociedad está inscrita; la operación actual en Z no está corroborada y hay un testimonio de cierre”.',
        },
        {
          title: 'Silencio significativo',
          body: 'Si un organismo publica todos los cortes de agua y no aparece el corte denunciado, esa ausencia es relevante, siempre que se hayan revisado los canales oficiales y el periodo correcto.',
        },
      ],
      keyTerms: [
        { term: 'All-source', definition: 'Integración de tipos de fuente distintos en un solo juicio trazable.' },
        { term: 'Divergencia', definition: 'Desacuerdo entre fuentes que debe exponerse y ponderarse, no ocultarse.' },
        { term: 'Silencio significativo', definition: 'Ausencia de un dato esperado después de una búsqueda adecuada.' },
      ],
      masteryCriteria: [
        'Asigna a cada parte de un juicio la fuente que la sostiene.',
        'Redacta un párrafo que exponga una divergencia sin resolverla de forma arbitraria.',
        'Detecta redundancia entre tres productos derivados del mismo origen.',
      ],
      competencyFocus: ['analysis', 'collection'],
    },
    {
      id: 'm7-l2',
      code: '7.2',
      moduleId: 'm7',
      title: 'Actualización probabilística continua',
      durationMinutes: 30,
      objectives: [
        'Mantener un registro vivo de probabilidades a lo largo del caso.',
        'Actualizar solo con evidencia nueva e independiente.',
        'Comunicar cambios de juicio sin reescribir el pasado.',
      ],
      content: [
        'Un caso profesional no espera al informe final para pensar en probabilidades. Desde el primer requerimiento hay juicios provisionales. La actualización continua obliga a decir qué se creía ayer, qué evidencia llegó y qué se cree hoy. Eso impide el relato retrospectivo en el que “siempre lo supimos”.',
        'El registro mínimo incluye hipótesis, prior, evidencia nueva, dependencia con evidencias previas, posterior y motivo del movimiento. Si el posterior no cambia, también se anota: a veces una evidencia esperada no aparece y eso mismo es informativo.',
        'La continuidad no significa volatilidad teatral. Un analista no debe saltar de 0,2 a 0,9 por un titular. El tamaño del movimiento debe corresponder a la diagnosticidad y a la calidad de la fuente. Cuando el movimiento es grande, el informe explica por qué.',
        'Cuando el juicio cambia, se conserva el juicio anterior y la razón del cambio. Reescribir el pasado destruye la auditoría y enseña al equipo a fingir certeza. La honestidad temporal es parte de la ética del análisis.',
      ],
      examples: [
        {
          title: 'Registro de tres días',
          body: 'Día 1: H “aviso auténtico” a 0,35. Día 2: aparece el boletín oficial coincidente, sube a 0,78. Día 3: se demuestra que el boletín citado era una captura antigua reetiquetada, baja a 0,22. El informe final muestra la serie, no solo el último número.',
        },
        {
          title: 'Movimiento injustificado',
          body: 'Pasar de “posible” a “casi seguro” porque un influencer repitió el rumor es un movimiento sin evidencia nueva independiente.',
        },
      ],
      keyTerms: [
        { term: 'Juicio provisional', definition: 'Conclusión temporal, fechada y revisable, vigente hasta nueva evidencia.' },
        { term: 'Serie de actualización', definition: 'Historial de priors y posteriores que muestra cómo evolucionó el juicio.' },
      ],
      masteryCriteria: [
        'Construye una serie de al menos tres actualizaciones con motivos.',
        'Rechaza un movimiento de probabilidad basado en evidencia redundante.',
        'Explica por qué conservar juicios anteriores mejora la auditoría.',
      ],
      competencyFocus: ['analysis'],
    },
    {
      id: 'm7-l3',
      code: '7.3',
      moduleId: 'm7',
      title: 'Redacción de informes claros',
      durationMinutes: 35,
      objectives: [
        'Redactar con la conclusión primero, seguida de confianza, evidencia y vacíos.',
        'Separar hechos, inferencias y juicios en el texto.',
        'Usar niveles de confianza y lenguaje que no exagere la certeza.',
      ],
      content: [
        'Un informe de investigación se escribe para un destinatario que decide, no para lucir el esfuerzo de recolección. Por eso la conclusión va primero: qué se juzga, con qué confianza y para qué requerimiento. El detalle metodológico y las fuentes vienen después, de modo que quien solo pueda leer un párrafo se lleve el juicio correcto.',
        'La estructura mínima es: requerimiento; juicio principal; nivel de confianza y motivos; evidencias clave con procedencia y calificación; hipótesis alternativas consideradas; vacíos y limitaciones; indicadores que cambiarían el juicio. Cada afirmación factual debe poder rastrearse. Cada inferencia debe reconocerse como inferencia.',
        'El lenguaje de confianza debe ser estable. “Alta” no significa “nos gusta la historia”. Significa que la evidencia diagnóstica es fuerte, las fuentes son adecuadas y las alternativas quedan peor sostenidas. “Baja” no es un fracaso: es información útil para no actuar como si hubiera certeza.',
        'Se evitan adjetivos morales innecesarios, ironías y verbos que convierten sospechas en hechos. “La cuenta publicó” es un hecho si hay captura fechada. “La cuenta intentó manipular” es un juicio que exige argumento. El informe también dice qué no se pudo saber. Ocultar un vacío para parecer completo es una forma de error.',
      ],
      examples: [
        {
          title: 'Apertura correcta',
          body: '“Juicio: es probable que el aviso de corte sea una republicación de 2022, no un anuncio vigente. Confianza: alta. Motivo: la imagen original aparece en el archivo del operador con fecha 14 de marzo de 2022 y el texto actual no figura en los canales oficiales de hoy.”',
        },
        {
          title: 'Apertura defectuosa',
          body: '“Tras una investigación exhaustiva en múltiples fuentes de gran valor, se procedió a analizar diversos aspectos del fenómeno.” Esa frase no dice el juicio, no declara confianza y no ayuda a decidir.',
        },
      ],
      keyTerms: [
        { term: 'BLUF', definition: 'Bottom line up front: la conclusión y su confianza se presentan al inicio.' },
        { term: 'Nivel de confianza', definition: 'Declaración calibrada de la solidez del juicio, distinta de la probabilidad del hecho.' },
        { term: 'Vacío', definition: 'Información pertinente que no se obtuvo y que limita el juicio.' },
      ],
      masteryCriteria: [
        'Reescribe un informe narrativo para que abra con juicio y confianza.',
        'Marca en un párrafo qué oraciones son hecho, inferencia o juicio.',
        'Añade un vacío y un indicador de cambio a un informe incompleto.',
      ],
      competencyFocus: ['ethics', 'analysis'],
    },
    {
      id: 'm7-l4',
      code: '7.4',
      moduleId: 'm7',
      title: 'Técnicas públicas desclasificadas y ética aplicada',
      durationMinutes: 30,
      objectives: [
        'Extraer principios públicos de técnicas de inteligencia desclasificadas sin copiar prácticas ilícitas.',
        'Aplicar ética al uso de ACH, entrevistas e informes.',
        'Reconocer cuándo un método profesional debe detenerse por mandato o por daño.',
      ],
      content: [
        'Parte del oficio analítico contemporáneo se conoce gracias a doctrina pública y documentos desclasificados: el énfasis de Heuer en sesgos y ACH, los ciclos de inteligencia publicados por organismos gubernamentales, y manuales de entrevista investigativa orientados a información. Esos materiales enseñan disciplina de pensamiento. No autorizan vigilancia ilegal, coerción ni acceso indebido.',
        'El principio transferible es la trazabilidad. Un método profesional deja ver hipótesis, evidencias, asunciones y confianza. Otro principio es la competencia del rol: el analista civil informa; no suplanta a jueces, policías ni autoridades de protección. Si el caso exige una medida restrictiva de derechos, se documenta y se deriva.',
        'La ética aplicada aparece en decisiones pequeñas. No se infla la confianza para que el destinatario “haga caso”. No se oculta una hipótesis rival. No se usa una entrevista para humillar. No se publica un informe que identifique a una víctima cuando el requerimiento puede responderse sin esa identificación.',
        'También hay ética hacia el propio equipo. Un debrief honesto revisa sesgos, errores de ciclo y daños evitados o causados. La excelencia no es no equivocarse nunca; es detectar el error, corregir el juicio y no repetir el método que lo produjo.',
      ],
      examples: [
        {
          title: 'Uso legítimo de doctrina pública',
          body: 'Aplicar ACH a un caso OSINT es un uso legítimo de una técnica publicada. Interceptar comunicaciones privadas “porque el manual de inteligencia lo menciona” no lo es: el mandato y la ley no se transfieren con la técnica analítica.',
        },
        {
          title: 'Confianza inflada',
          body: 'Subir la confianza de media a alta para que un editor publique el caso viola la ética del informe. El destinatario necesita la incertidumbre real para decidir con proporcionalidad.',
        },
      ],
      keyTerms: [
        { term: 'Doctrina pública', definition: 'Principios y técnicas publicados o desclasificados que pueden estudiarse sin mandato coercitivo.' },
        { term: 'Derivación', definition: 'Entrega del caso a quien tiene competencia legal cuando el análisis civil llega a su límite.' },
        { term: 'Debrief', definition: 'Revisión posterior del producto, el método, los sesgos y las consecuencias.' },
      ],
      masteryCriteria: [
        'Distingue un principio analítico transferible de una práctica que exige mandato legal.',
        'Identifica tres decisiones éticas en la redacción o difusión de un informe.',
        'Redacta un debrief breve con un error de método y la corrección.',
      ],
      competencyFocus: ['ethics'],
    },
  ],
}
