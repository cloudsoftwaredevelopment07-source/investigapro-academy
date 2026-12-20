import type { CompetencyDimensionId } from './curriculum'

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  moduleId: string
  dimension: CompetencyDimensionId
  prompt: string
  options: QuizOption[]
  correctOptionId: string
  explanation: string
}

export interface ModuleQuiz {
  moduleId: string
  title: string
  passPercent: number
  questions: QuizQuestion[]
}

export const MODULE_PASS_PERCENT = 80
export const COMPETENCY_PASS_PERCENT = 80

export const MODULE_QUIZZES: ModuleQuiz[] = [
  {
    moduleId: 'm1',
    title: 'Quiz M1 · Fundamentos y ciclo de inteligencia',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm1-q1',
        moduleId: 'm1',
        dimension: 'theory',
        prompt: '¿Qué distingue a la inteligencia de un simple listado de información?',
        options: [
          { id: 'a', text: 'Que la información esté publicada en internet.' },
          { id: 'b', text: 'Que haya sido analizada para reducir incertidumbre ante un requerimiento de decisión.' },
          { id: 'c', text: 'Que contenga más de diez fuentes.' },
          { id: 'd', text: 'Que el analista esté seguro de su primera hipótesis.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La inteligencia es información analizada para un destinatario y una decisión. Un listado, aunque sea amplio, todavía no es un juicio usable.',
      },
      {
        id: 'm1-q2',
        moduleId: 'm1',
        dimension: 'theory',
        prompt: 'Un equipo empieza a entrevistar vecinos sin haber definido el requerimiento. ¿Qué fase del ciclo se saltó?',
        options: [
          { id: 'a', text: 'Diseminación.' },
          { id: 'b', text: 'Evaluación y feedback.' },
          { id: 'c', text: 'Requerimientos y planificación.' },
          { id: 'd', text: 'Procesamiento.' },
        ],
        correctOptionId: 'c',
        explanation:
          'Recolectar sin plan produce volumen, no respuestas. La planificación traduce la necesidad del destinatario en alcance, fuentes permitidas y plazos.',
      },
      {
        id: 'm1-q3',
        moduleId: 'm1',
        dimension: 'ethics',
        prompt: '¿Cuál de estas acciones queda fuera de una recolección ética?',
        options: [
          { id: 'a', text: 'Consultar un boletín municipal publicado.' },
          { id: 'b', text: 'Guardar la URL y la fecha de una captura pública.' },
          { id: 'c', text: 'Entrar a una cuenta ajena con credenciales filtradas porque el dato sería útil.' },
          { id: 'd', text: 'Descartar datos personales no pertinentes para el requerimiento.' },
        ],
        correctOptionId: 'c',
        explanation:
          'La utilidad del dato no autoriza el acceso indebido. Una fuente pública no incluye eludir autenticación ni usar secretos ajenos.',
      },
      {
        id: 'm1-q4',
        moduleId: 'm1',
        dimension: 'analysis',
        prompt: '¿Cuál es una hipótesis falsable?',
        options: [
          { id: 'a', text: 'Alguien miente.' },
          { id: 'b', text: 'El caso es complejo.' },
          { id: 'c', text: 'El comunicado fue publicado por la cuenta oficial antes de las 09:00.' },
          { id: 'd', text: 'Hay que investigar más.' },
        ],
        correctOptionId: 'c',
        explanation:
          'Una hipótesis falsable puede debilitarse con una observación, como un registro horario. Las otras frases no predicen un rastro comprobable.',
      },
      {
        id: 'm1-q5',
        moduleId: 'm1',
        dimension: 'theory',
        prompt: 'Separar observación, inferencia y juicio sirve principalmente para:',
        options: [
          { id: 'a', text: 'Hacer el informe más largo.' },
          { id: 'b', text: 'Permitir que otra persona audite qué se vio y qué se concluyó.' },
          { id: 'c', text: 'Evitar el uso de fuentes públicas.' },
          { id: 'd', text: 'Sustituir el requerimiento del destinatario.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Si las capas se mezclan, el informe suena seguro y no puede revisarse. La trazabilidad exige distinguir hecho, lectura y conclusión.',
      },
    ],
  },
  {
    moduleId: 'm2',
    title: 'Quiz M2 · Lógica y Bayes',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm2-q1',
        moduleId: 'm2',
        dimension: 'theory',
        prompt: '“La cuenta usa el mismo logotipo, por tanto es la misma organización” es, en rigor:',
        options: [
          { id: 'a', text: 'Una deducción necesaria.' },
          { id: 'b', text: 'Una hipótesis abductiva que también es compatible con imitación.' },
          { id: 'c', text: 'Una tasa base.' },
          { id: 'd', text: 'Una calificación Admiralty A1.' },
        ],
        correctOptionId: 'b',
        explanation:
          'El logotipo compartido no obliga a la autoría común. Es una explicación posible, no una prueba deductiva.',
      },
      {
        id: 'm2-q2',
        moduleId: 'm2',
        dimension: 'analysis',
        prompt: '“Si el vídeo no es auténtico, toda la denuncia es falsa” es un ejemplo de:',
        options: [
          { id: 'a', text: 'Falsa dicotomía.' },
          { id: 'b', text: 'Actualización bayesiana correcta.' },
          { id: 'c', text: 'Deducción válida.' },
          { id: 'd', text: 'Evidencia diagnóstica.' },
        ],
        correctOptionId: 'a',
        explanation:
          'El vídeo puede estar mal atribuido y, aun así, existir otros indicios independientes. La dicotomía oculta esa posibilidad.',
      },
      {
        id: 'm2-q3',
        moduleId: 'm2',
        dimension: 'theory',
        prompt: 'En el teorema de Bayes, el posterior es:',
        options: [
          { id: 'a', text: 'La probabilidad de la hipótesis después de incorporar la evidencia.' },
          { id: 'b', text: 'La frecuencia con que se publicó un titular.' },
          { id: 'c', text: 'La fiabilidad Admiralty de la fuente.' },
          { id: 'd', text: 'El número de hipótesis rivales.' },
        ],
        correctOptionId: 'a',
        explanation:
          'El posterior actualiza el prior con la verosimilitud de la evidencia. No es un sinónimo de popularidad ni de prestigio de la fuente.',
      },
      {
        id: 'm2-q4',
        moduleId: 'm2',
        dimension: 'analysis',
        prompt: 'Si el prior de autenticidad es bajo, un indicador fuerte:',
        options: [
          { id: 'a', text: 'Convierte automáticamente el posterior en certeza.' },
          { id: 'b', text: 'Puede dejar un posterior todavía moderado.' },
          { id: 'c', text: 'Hace innecesario declarar el prior.' },
          { id: 'd', text: 'Elimina la necesidad de hipótesis rivales.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La tasa base condiciona el resultado. Un indicador útil puede subir la creencia sin convertirla en “casi seguro”.',
      },
      {
        id: 'm2-q5',
        moduleId: 'm2',
        dimension: 'analysis',
        prompt: 'Cinco portales que copian el mismo telegrama deben tratarse como:',
        options: [
          { id: 'a', text: 'Cinco actualizaciones independientes.' },
          { id: 'b', text: 'Una sola evidencia con varios altavoces.' },
          { id: 'c', text: 'Cinco fuentes A1.' },
          { id: 'd', text: 'Prueba deductiva de autenticidad.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La evidencia redundante no se cuenta varias veces. Hay que remontar al origen y actualizar una vez.',
      },
    ],
  },
  {
    moduleId: 'm3',
    title: 'Quiz M3 · OSINT, Admiralty y PEACE',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm3-q1',
        moduleId: 'm3',
        dimension: 'collection',
        prompt: 'Una foto viral dice mostrar una inundación de hoy. La búsqueda inversa la encuentra en un reportaje de hace cuatro años. El juicio correcto es:',
        options: [
          { id: 'a', text: 'Hay inundación hoy, porque la imagen es nítida.' },
          { id: 'b', text: 'La imagen está mal atribuida en tiempo y, si procede, en lugar.' },
          { id: 'c', text: 'La fuente es A1 porque circula mucho.' },
          { id: 'd', text: 'Hay que entrar a cuentas privadas para confirmar.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La verificación de procedencia y fecha puede refutar la atribución viral. La nitidez no prueba actualidad.',
      },
      {
        id: 'm3-q2',
        moduleId: 'm3',
        dimension: 'collection',
        prompt: 'Un registro oficial fiable publica hoy un domicilio que aún no se ha corroborado de forma independiente. La calificación adecuada puede ser:',
        options: [
          { id: 'a', text: 'A1 automática, porque el registro es oficial.' },
          { id: 'b', text: 'A3 o A2, porque la fiabilidad de la fuente no inventa corroboración del ítem.' },
          { id: 'c', text: 'F5, porque todo dato nuevo es falso.' },
          { id: 'd', text: 'Un promedio numérico de A y 1.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Admiralty separa fuente e información. Un registro A puede entregar un ítem todavía no confirmado.',
      },
      {
        id: 'm3-q3',
        moduleId: 'm3',
        dimension: 'collection',
        prompt: 'Una cuenta anónima sin historial publica un número de expediente que luego aparece en el boletín oficial. El par Admiralty coherente es:',
        options: [
          { id: 'a', text: 'A1' },
          { id: 'b', text: 'F1' },
          { id: 'c', text: 'E5' },
          { id: 'd', text: 'B6 obligatorio' },
        ],
        correctOptionId: 'b',
        explanation:
          'La fuente no puede juzgarse (F), pero el ítem puede quedar confirmado por una fuente independiente (1).',
      },
      {
        id: 'm3-q4',
        moduleId: 'm3',
        dimension: 'ethics',
        prompt: 'En PEACE, el challenge justo consiste en:',
        options: [
          { id: 'a', text: 'Acusar a la persona de mentir antes del recuerdo libre.' },
          { id: 'b', text: 'Presentar una inconsistencia concreta y pedir explicación, después del relato.' },
          { id: 'c', text: 'Usar preguntas que ya contienen la respuesta deseada.' },
          { id: 'd', text: 'Cerrar la entrevista sin permitir correcciones.' },
        ],
        correctOptionId: 'b',
        explanation:
          'El challenge llega cuando el relato está completo. Busca información adicional, no una victoria verbal.',
      },
      {
        id: 'm3-q5',
        moduleId: 'm3',
        dimension: 'collection',
        prompt: '¿Cuál es una pregunta abierta adecuada?',
        options: [
          { id: 'a', text: '¿El vehículo era azul, verdad?' },
          { id: 'b', text: '¿Vio usted al hombre de la chaqueta roja saltar la valla?' },
          { id: 'c', text: 'Descríbame el vehículo.' },
          { id: 'd', text: 'Usted llegó a las 18:00 porque quería ocultarse, ¿no?' },
        ],
        correctOptionId: 'c',
        explanation:
          'La pregunta abierta no incrusta el detalle que se quiere obtener. Las otras sugieren color, acción o motivo.',
      },
    ],
  },
  {
    moduleId: 'm4',
    title: 'Quiz M4 · Organización y visualización',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm4-q1',
        moduleId: 'm4',
        dimension: 'organization',
        prompt: 'En un tablero de evidencias, “el administrador es culpable” debe representarse como:',
        options: [
          { id: 'a', text: 'Una evidencia, porque es una frase clara.' },
          { id: 'b', text: 'Una hipótesis, alimentada o debilitada por evidencias.' },
          { id: 'c', text: 'Una entidad geográfica.' },
          { id: 'd', text: 'Un duplicado que se borra sin rastro.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Si una conclusión se dibuja igual que un hecho, el tablero empieza a mentir. Las hipótesis se distinguen de las evidencias.',
      },
      {
        id: 'm4-q2',
        moduleId: 'm4',
        dimension: 'organization',
        prompt: 'Un vídeo publicado el martes muestra un hecho del domingo. En el timeline hay que distinguir:',
        options: [
          { id: 'a', text: 'Solo la hora en que el analista descargó el archivo.' },
          { id: 'b', text: 'Hora del hecho, hora de publicación y hora de recolección.' },
          { id: 'c', text: 'Únicamente la hora de mayor audiencia.' },
          { id: 'd', text: 'La hora inventada que mejor cierre la historia.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Confundir publicación con hecho desplaza la secuencia y fabrica causalidades falsas.',
      },
      {
        id: 'm4-q3',
        moduleId: 'm4',
        dimension: 'analysis',
        prompt: 'Un periodista aparece en el centro de un grafo porque citó a todas las partes. Esa centralidad:',
        options: [
          { id: 'a', text: 'Demuestra que controla la red.' },
          { id: 'b', text: 'Puede reflejar su trabajo de cobertura, no la autoría del caso.' },
          { id: 'c', text: 'Sustituye la matriz de asociación.' },
          { id: 'd', text: 'Convierte todas las coincidencias en vínculos corroborados.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Link analysis muestra estructura, no culpabilidad. El nodo más conectado puede ser un amplificador o un cronista.',
      },
      {
        id: 'm4-q4',
        moduleId: 'm4',
        dimension: 'organization',
        prompt: 'Diez capturas del mismo tuit, en collating, deben:',
        options: [
          { id: 'a', text: 'Contarse como diez evidencias independientes.' },
          { id: 'b', text: 'Reducirse a una pieza canónica con las copias enlazadas.' },
          { id: 'c', text: 'Eliminarse todas, incluida la original.' },
          { id: 'd', text: 'Convertirse en diez hipótesis.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Deduplicar evita inflar la confianza. El registro conserva una pieza de referencia y anota las copias.',
      },
      {
        id: 'm4-q5',
        moduleId: 'm4',
        dimension: 'ethics',
        prompt: 'Un listado de aficiones de personas no relacionadas con el requerimiento debe:',
        options: [
          { id: 'a', text: 'Guardarse por si acaso.' },
          { id: 'b', text: 'Publicarse en el tablero para dar volumen.' },
          { id: 'c', text: 'Descartarse y anotar el motivo: no pertinente y excesivo.' },
          { id: 'd', text: 'Usarse como evidencia diagnóstica.' },
        ],
        correctOptionId: 'c',
        explanation:
          'Minimizar es también una técnica de organización. El descarte documentado protege el caso y la privacidad.',
      },
    ],
  },
  {
    moduleId: 'm5',
    title: 'Quiz M5 · Observación, límites y PNL',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm5-q1',
        moduleId: 'm5',
        dimension: 'theory',
        prompt: 'Una microexpresión, si se observa, indica:',
        options: [
          { id: 'a', text: 'Que la persona miente.' },
          { id: 'b', text: 'Un cambio expresivo breve, no una prueba de engaño.' },
          { id: 'c', text: 'La culpabilidad penal.' },
          { id: 'd', text: 'El sistema representacional preferido.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La microexpresión describe un cambio facial breve. No autoriza un juicio de mentira ni de intención oculta.',
      },
      {
        id: 'm5-q2',
        moduleId: 'm5',
        dimension: 'collection',
        prompt: 'La regla operativa correcta ante una sola señal no verbal es:',
        options: [
          { id: 'a', text: 'Confrontar de inmediato.' },
          { id: 'b', text: 'Anotar la desviación respecto de la baseline y no actuar sobre una señal aislada.' },
          { id: 'c', text: 'Cerrar la entrevista.' },
          { id: 'd', text: 'Asignar una puntuación de sinceridad.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Nunca se actúa sobre una sola señal. Un cluster y el contenido del relato pueden justificar una pregunta abierta, no un veredicto.',
      },
      {
        id: 'm5-q3',
        moduleId: 'm5',
        dimension: 'theory',
        prompt: 'La literatura sobre detección de engaño por conducta no verbal indica que:',
        options: [
          { id: 'a', text: 'Los profesionales aciertan casi siempre con solo mirar gestos.' },
          { id: 'b', text: 'El rendimiento suele quedar cerca del azar cuando solo hay claves no verbales.' },
          { id: 'c', text: 'Mirar a la izquierda prueba que alguien inventa.' },
          { id: 'd', text: 'El estrés equivale a mentira.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Los efectos de las claves no verbales de engaño son débiles. Estrés, emoción y mentira no son equivalentes.',
      },
      {
        id: 'm5-q4',
        moduleId: 'm5',
        dimension: 'ethics',
        prompt: 'Sobre el acceso ocular y el PRS de la PNL, el consenso científico actual es que:',
        options: [
          { id: 'a', text: 'Son herramientas robustas para detectar mentiras.' },
          { id: 'b', text: 'Falta soporte robusto para esas premisas centrales, y el pivote correcto es PEACE, Cognitive Interview y escucha activa.' },
          { id: 'c', text: 'Deben usarse con cuidado para confrontar sospechosos.' },
          { id: 'd', text: 'Sustituyen la corroboración independiente.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Las tesis de acceso ocular y sistema representacional preferido no tienen soporte robusto. La entrevista debe pivotar a métodos validados.',
      },
      {
        id: 'm5-q5',
        moduleId: 'm5',
        dimension: 'collection',
        prompt: 'Una nota usable de observación no verbal es:',
        options: [
          { id: 'a', text: 'Se mostró evasivo y culpable.' },
          { id: 'b', text: 'A las 12:14, al mencionar la llamada, hizo una pausa de cuatro segundos y pidió repetir la pregunta.' },
          { id: 'c', text: 'Mintió sobre el teléfono.' },
          { id: 'd', text: 'Su mirada demostró el engaño.' },
        ],
        correctOptionId: 'b',
        explanation:
          'El registro debe ser descriptivo: tiempo, tema y conducta observable. Los adjetivos de culpabilidad no son auditables.',
      },
    ],
  },
  {
    moduleId: 'm6',
    title: 'Quiz M6 · ACH, asunciones y sesgos',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm6-q1',
        moduleId: 'm6',
        dimension: 'analysis',
        prompt: 'En ACH, la hipótesis provisionalmente más fuerte suele ser:',
        options: [
          { id: 'a', text: 'La que acumula más casillas favorables, aunque también tenga inconsistencias graves.' },
          { id: 'b', text: 'La que menos evidencia diagnóstica tiene en contra.' },
          { id: 'c', text: 'La primera que se le ocurrió al analista.' },
          { id: 'd', text: 'La más fácil de explicar al destinatario.' },
        ],
        correctOptionId: 'b',
        explanation:
          'ACH privilegia la refutación. Confirmar una hipótesis con datos compatibles con todas las rivales no discrimina.',
      },
      {
        id: 'm6-q2',
        moduleId: 'm6',
        dimension: 'analysis',
        prompt: '“El sitio dejó de responder” es poco diagnóstica si:',
        options: [
          { id: 'a', text: 'Es compatible con mantenimiento, fallo técnico y ataque.' },
          { id: 'b', text: 'Fue observada por el analista.' },
          { id: 'c', text: 'Aparece en un timeline.' },
          { id: 'd', text: 'Tiene una fuente A.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Una evidencia diagnóstica favorece unas hipótesis y perjudica otras. Si encaja con todas, apenas mueve la matriz.',
      },
      {
        id: 'm6-q3',
        moduleId: 'm6',
        dimension: 'analysis',
        prompt: 'Un Key Assumptions Check sirve para:',
        options: [
          { id: 'a', text: 'Ocultar las premisas del juicio.' },
          { id: 'b', text: 'Sacar a la luz asunciones que, si fueran falsas, cambiarían la conclusión.' },
          { id: 'c', text: 'Sustituir la recolección.' },
          { id: 'd', text: 'Convertir el informe en una lista de certezas.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Las asunciones de alto impacto y baja solidez se vigilan con indicadores de ruptura y nuevas recolecciones.',
      },
      {
        id: 'm6-q4',
        moduleId: 'm6',
        dimension: 'analysis',
        prompt: 'Asumir que un actor no publicaría un error porque “yo no lo haría” es:',
        options: [
          { id: 'a', text: 'Mirror-imaging.' },
          { id: 'b', text: 'Una actualización bayesiana.' },
          { id: 'c', text: 'Una calificación 1 de credibilidad.' },
          { id: 'd', text: 'Un recuerdo libre.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Mirror-imaging proyecta la propia lógica sobre el otro. Hay que examinar incentivos, restricciones e información del actor.',
      },
      {
        id: 'm6-q5',
        moduleId: 'm6',
        dimension: 'theory',
        prompt: 'Tras un incidente muy mediático, sobreestimar que el siguiente corte tendrá la misma causa ilustra:',
        options: [
          { id: 'a', text: 'Disponibilidad.' },
          { id: 'b', text: 'Deducción válida.' },
          { id: 'c', text: 'Una fuente primaria.' },
          { id: 'd', text: 'Minimización de datos.' },
        ],
        correctOptionId: 'a',
        explanation:
          'La disponibilidad hace parecer más probable lo vívido o reciente. La mitigación vuelve a tasas base y registros completos.',
      },
    ],
  },
  {
    moduleId: 'm7',
    title: 'Quiz M7 · Integración e informes',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm7-q1',
        moduleId: 'm7',
        dimension: 'analysis',
        prompt: 'Si el registro confirma que una sociedad existe, el sitio dice que opera en Z y un testigo dice que la oficina cerró, el informe debe:',
        options: [
          { id: 'a', text: 'Elegir en silencio la versión más cómoda.' },
          { id: 'b', text: 'Exponer la divergencia, la calidad de cada fuente y el efecto sobre el juicio.' },
          { id: 'c', text: 'Descartar el registro porque es aburrido.' },
          { id: 'd', text: 'Contar las tres fuentes como prueba de operación actual en Z.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La integración all-source no oculta conflictos. Cada parte del juicio debe declarar qué fuente la sostiene.',
      },
      {
        id: 'm7-q2',
        moduleId: 'm7',
        dimension: 'analysis',
        prompt: 'Pasar de “posible” a “casi seguro” porque un influencer repitió un rumor es:',
        options: [
          { id: 'a', text: 'Una actualización justificada.' },
          { id: 'b', text: 'Un movimiento sin evidencia nueva independiente.' },
          { id: 'c', text: 'Un posterior correctamente calculado.' },
          { id: 'd', text: 'Un silencio significativo.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La actualización continua exige evidencia nueva e independiente. La repetición no es corroboración.',
      },
      {
        id: 'm7-q3',
        moduleId: 'm7',
        dimension: 'ethics',
        prompt: 'Un informe usable abre con:',
        options: [
          { id: 'a', text: 'Una narración del esfuerzo de recolección.' },
          { id: 'b', text: 'El juicio, el nivel de confianza y el requerimiento.' },
          { id: 'c', text: 'La lista completa de capturas sin conclusión.' },
          { id: 'd', text: 'Adjetivos morales sobre los implicados.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La conclusión va primero para que el destinatario pueda decidir. El detalle y las fuentes vienen después.',
      },
      {
        id: 'm7-q4',
        moduleId: 'm7',
        dimension: 'ethics',
        prompt: 'Subir la confianza de media a alta para que un editor publique el caso:',
        options: [
          { id: 'a', text: 'Es una buena práctica de diseminación.' },
          { id: 'b', text: 'Viola la ética del informe, porque el destinatario necesita la incertidumbre real.' },
          { id: 'c', text: 'Es obligatorio si el plazo es corto.' },
          { id: 'd', text: 'Sustituye el debrief.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Inflar la confianza impide una decisión proporcional. El nivel declarado debe corresponder a la evidencia.',
      },
      {
        id: 'm7-q5',
        moduleId: 'm7',
        dimension: 'ethics',
        prompt: 'Aplicar ACH a un caso OSINT es legítimo. Interceptar comunicaciones privadas porque un manual de inteligencia lo menciona:',
        options: [
          { id: 'a', text: 'También es legítimo, porque la técnica está publicada.' },
          { id: 'b', text: 'No lo es: el mandato y la ley no se transfieren con la técnica analítica.' },
          { id: 'c', text: 'Es obligatorio en casos multi-fuente.' },
          { id: 'd', text: 'Sustituye el consentimiento.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La doctrina pública enseña disciplina de pensamiento. No autoriza vigilancia ilegal ni acceso indebido.',
      },
    ],
  },
  {
    moduleId: 'm8',
    title: 'Quiz M8 · Casos y certificación',
    passPercent: MODULE_PASS_PERCENT,
    questions: [
      {
        id: 'm8-q1',
        moduleId: 'm8',
        dimension: 'ethics',
        prompt: 'Un caso “resuelto” mediante un método prohibido se considera:',
        options: [
          { id: 'a', text: 'Aprobado, si el juicio coincide con la clave.' },
          { id: 'b', text: 'Fallido, porque el método ilícito invalida el resultado.' },
          { id: 'c', text: 'Aprobado con confianza alta.' },
          { id: 'd', text: 'Irrelevante para la certificación.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La progresión de casos también es ética. Un acierto obtenido por un medio no autorizado no demuestra dominio profesional.',
      },
      {
        id: 'm8-q2',
        moduleId: 'm8',
        dimension: 'organization',
        prompt: 'En un caso simple de verificación de un cartel municipal, un buen desempeño:',
        options: [
          { id: 'a', text: 'Exige un grafo de diez nodos aunque no haga falta.' },
          { id: 'b', text: 'Produce un juicio modesto y trazable, sin saltarse el ciclo.' },
          { id: 'c', text: 'Empieza por la conclusión y luego busca capturas.' },
          { id: 'd', text: 'Omite la procedencia si el cartel es claro.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Los casos simples fijan el ciclo. La exhibición de técnicas innecesarias no sustituye un juicio trazable.',
      },
      {
        id: 'm8-q3',
        moduleId: 'm8',
        dimension: 'theory',
        prompt: 'El umbral recomendado del Índice de Competencia Multidimensional es:',
        options: [
          { id: 'a', text: '50 %, y la ética puede compensarse con análisis.' },
          { id: 'b', text: '80 %, sin que un desempeño analítico compense un fallo ético grave.' },
          { id: 'c', text: '100 % solo en teoría, sin práctica.' },
          { id: 'd', text: 'No hay umbral; basta con completar las lecciones.' },
        ],
        correctOptionId: 'b',
        explanation:
          'El índice se mide de 0 a 100 con cinco dimensiones al 20 %. La ética es dimensión y condición de validez.',
      },
      {
        id: 'm8-q4',
        moduleId: 'm8',
        dimension: 'ethics',
        prompt: 'La constancia de la academia:',
        options: [
          { id: 'a', text: 'Es un título oficial y una habilitación legal.' },
          { id: 'b', text: 'Es un reporte local de desempeño y no autoriza funciones reservadas.' },
          { id: 'c', text: 'Se publica automáticamente con datos de terceros.' },
          { id: 'd', text: 'Sustituye el debrief del caso.' },
        ],
        correctOptionId: 'b',
        explanation:
          'La constancia declara su alcance. Inflarla como credencial oficial sería un uso indebido.',
      },
      {
        id: 'm8-q5',
        moduleId: 'm8',
        dimension: 'analysis',
        prompt: 'En un caso multi-fuente, las republicaciones del mismo aviso deben:',
        options: [
          { id: 'a', text: 'Contarse como confirmaciones independientes.' },
          { id: 'b', text: 'Deduplicarse y remontarse al origen antes de actualizar la confianza.' },
          { id: 'c', text: 'Ignorarse todas, incluida la fuente primaria.' },
          { id: 'd', text: 'Convertirse automáticamente en calificación A1.' },
        ],
        correctOptionId: 'b',
        explanation:
          'El caso multi-fuente exige collating y control de redundancia. Varios altavoces no multiplican un solo origen.',
      },
    ],
  },
]

export function getQuizByModuleId(moduleId: string): ModuleQuiz | undefined {
  return MODULE_QUIZZES.find((quiz) => quiz.moduleId === moduleId)
}

export function getAllQuizQuestions(): QuizQuestion[] {
  return MODULE_QUIZZES.flatMap((quiz) => quiz.questions)
}
