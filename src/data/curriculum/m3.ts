import type { CurriculumModule } from './types'

export const MODULE_M3: CurriculumModule = {
  id: 'm3',
  code: 'M3',
  title: 'Recopilación de Información, OSINT Ético y Evaluación de Fuentes',
  level: 'Recolección',
  summary:
    'Aplica OSINT ético, califica fuentes con el código Admiralty/NATO y conduce entrevistas PEACE con Cognitive Interview.',
  laboratory: {
    title: 'Grading de fuentes y simulador de entrevista scripted',
    description:
      'El estudiante califica pares fuente-información con Admiralty, justifica la independencia de ambas escalas y recorre un guion PEACE con preguntas abiertas y un challenge justo.',
    masteryCriteria: [
      'Asigna A–F y 1–6 por separado y explica por qué no se promedian.',
      'Detecta una fuente fiable que entrega un dato no corroborado.',
      'Conduce un tramo de entrevista sin preguntas sugestivas ni acusación prematura.',
    ],
  },
  lessons: [
    {
      id: 'm3-l1',
      code: '3.1',
      moduleId: 'm3',
      title: 'OSINT ético: fuentes públicas, verificación y límites',
      durationMinutes: 35,
      objectives: [
        'Definir OSINT como explotación disciplinada de fuentes públicas lícitas.',
        'Aplicar verificación cruzada, procedencia y geolocalización básica sin doxxing.',
        'Reconocer límites legales y de seguridad operacional en búsquedas inversas y redes.',
      ],
      content: [
        'OSINT, inteligencia de fuentes abiertas, es la recolección y explotación de información públicamente disponible para un requerimiento definido. Incluye sitios web, boletines oficiales, registros mercantiles públicos, medios, mapas, repositorios académicos y publicaciones voluntarias en redes. El valor no está en “encontrar cosas en internet”, sino en verificar, contextualizar y documentar.',
        'La verificación mínima pregunta: ¿quién publicó esto?, ¿cuándo?, ¿es el original o una copia?, ¿hay una fuente primaria?, ¿la imagen o el vídeo corresponden al lugar y la fecha alegados? La búsqueda inversa de imágenes ayuda a localizar apariciones anteriores. La geolocalización básica compara fachadas, señalética, vegetación, sombras y cartografía pública. Ninguna de esas técnicas autoriza a publicar el domicilio de una persona privada.',
        'El método deja rastro: URL, fecha y hora de consulta, captura, hash si procede, y notas de lo que no se pudo confirmar. Un hallazgo sin procedencia no entra al análisis como hecho. Si una página cambia, el archivo o la captura fechada permiten auditar qué se vio.',
        'Los límites son parte de la técnica. No se usan credenciales ajenas, no se eluden controles de acceso, no se hostiga a personas para “completar” el cuadro y no se confunde curiosidad con requerimiento. Si la verificación exige una capacidad policial o judicial, el analista civil se detiene y documenta el vacío. La seguridad operacional también cuenta: una consulta torpe puede alertar a un actor o exponer a una víctima.',
      ],
      examples: [
        {
          title: 'Verificación de una foto viral',
          body: 'Una imagen dice mostrar una inundación “esta mañana” en la ciudad Y. La búsqueda inversa encuentra la misma foto en un reportaje de hace cuatro años sobre otra cuenca. La geolocalización coincide con aquel reportaje. El juicio correcto no es “hay inundación hoy en Y”, sino “la imagen está mal atribuida en tiempo y lugar”.',
        },
        {
          title: 'Límite de acceso',
          body: 'Un foro muestra el título de un hilo y pide iniciar sesión para leer el contenido. Copiar el título público es lícito. Usar una cuenta prestada o un bypass para leer el hilo cerrado no es OSINT ético.',
        },
      ],
      keyTerms: [
        { term: 'OSINT', definition: 'Inteligencia derivada de fuentes abiertas recolectadas y verificadas de forma lícita.' },
        { term: 'Fuente primaria', definition: 'Origen directo del dato, anterior a resúmenes, copias o comentarios.' },
        { term: 'Geolocalización', definition: 'Determinación del lugar de una imagen o vídeo mediante rasgos contrastables con cartografía o terreno.' },
        { term: 'Procedencia', definition: 'Registro de origen, momento y condiciones en que se obtuvo un elemento.' },
      ],
      masteryCriteria: [
        'Diseña un plan OSINT con fuentes, verificaciones y límites para un requerimiento dado.',
        'Documenta la procedencia de tres hallazgos con URL y fecha de consulta.',
        'Rechaza una técnica de recolección por acceso indebido o riesgo a terceros.',
      ],
      competencyFocus: ['collection', 'ethics'],
    },
    {
      id: 'm3-l2',
      code: '3.2',
      moduleId: 'm3',
      title: 'Código Admiralty/NATO: fiabilidad y credibilidad',
      durationMinutes: 35,
      objectives: [
        'Aplicar la escala A–F de fiabilidad de la fuente y la escala 1–6 de credibilidad de la información.',
        'Evaluar ambas dimensiones de forma independiente.',
        'Usar la calificación para ponderar, no para descartar de forma automática.',
      ],
      content: [
        'El código Admiralty, usado en doctrina NATO, separa dos juicios que el lenguaje cotidiano mezcla. La fiabilidad describe el historial y la competencia de la fuente: A completamente fiable, B usualmente fiable, C bastante fiable, D no usualmente fiable, E no fiable, F fiabilidad no puede juzgarse. La credibilidad describe este ítem concreto de información: 1 confirmado por otras fuentes independientes, 2 probablemente cierto, 3 posiblemente cierto, 4 dudoso, 5 improbable, 6 la verdad no puede juzgarse.',
        'Una fuente A puede entregar un dato 3 si esta vez no hay corroboración. Una fuente F puede entregar un dato 1 si el contenido queda confirmado por evidencia independiente. Por eso no se promedian las letras y los números ni se convierte B2 en una nota escolar. Se leen juntos: quién habla y qué tan sostenido está lo que dice ahora.',
        'La calificación exige criterio explícito. ¿La fuente tiene acceso directo o repite a terceros? ¿Ha acertado antes en este tipo de dato? ¿Hay sesgo de incentivo? ¿El ítem es coherente consigo mismo y con hechos ya establecidos? ¿Existe corroboración independiente, no una copia del mismo origen? Sin esas preguntas, B2 se vuelve un sello decorativo.',
        'El código no sustituye al análisis. Un dato C3 puede ser la única pista disponible y merece seguimiento. Un dato A1 puede ser irrelevante para el requerimiento. La calificación informa la confianza del juicio final y obliga a no tratar todos los insumos como si pesaran igual.',
      ],
      examples: [
        {
          title: 'Fuente fiable, dato no corroborado',
          body: 'Un registro mercantil oficial suele ser A. Si hoy el extracto muestra un domicilio que no hemos contrastado con otra fuente independiente, el ítem puede quedar A2 o A3 según el contexto, no A1 automático. La fiabilidad del registro no inventa corroboración.',
        },
        {
          title: 'Fuente desconocida, dato confirmado',
          body: 'Una cuenta anónima publica el número de un expediente. No podemos juzgar su historial: F. Si el expediente aparece después en el boletín oficial, la información puede subir a 1. El par correcto es F1, no “fuente mala, dato inútil”.',
        },
      ],
      keyTerms: [
        { term: 'Fiabilidad A–F', definition: 'Juicio sobre la fuente: historial, competencia y posibilidad de evaluarla.' },
        { term: 'Credibilidad 1–6', definition: 'Juicio sobre un ítem concreto de información y su corroboración.' },
        { term: 'Corroboración independiente', definition: 'Confirmación procedente de un origen distinto, no de una copia del mismo dato.' },
      ],
      masteryCriteria: [
        'Califica cuatro pares fuente-información y justifica letra y número por separado.',
        'Produce un ejemplo A3 y un ejemplo F1.',
        'Explica por qué promediar Admiralty destruye información útil.',
      ],
      competencyFocus: ['collection'],
    },
    {
      id: 'm3-l3',
      code: '3.3',
      moduleId: 'm3',
      title: 'Entrevistas basadas en evidencia: PEACE y Cognitive Interview',
      durationMinutes: 40,
      objectives: [
        'Describir las fases PEACE y el propósito de cada una.',
        'Aplicar principios de Cognitive Interview: rapport, reinstauración de contexto, recuerdo libre y preguntas abiertas.',
        'Distinguir un challenge justo de una acusación o una pregunta sugestiva.',
      ],
      content: [
        'PEACE es un modelo de entrevista investigativa orientado a obtener información, no a arrancar una confesión. Las fases son Planning and preparation, Engage and explain, Account, Closure y Evaluate. Planificar incluye objetivos, temas, conocimiento previo y bienestar de la persona. Engage and explain establece un trato profesional, explica el propósito y las reglas. Account recoge el relato. Closure resume, permite correcciones y cierra sin brusquedad. Evaluate revisa la información, el proceso y las necesidades de seguimiento.',
        'La Cognitive Interview complementa Account. Tras el rapport, se pide reinstaurar el contexto: lugar, momento, qué se percibía. Luego se solicita recuerdo libre: “cuente todo, incluso lo que parezca menor, en el orden que prefiera”. El entrevistador no interrumpe con preguntas cerradas. Después se exploran temas con preguntas abiertas y se pueden usar recuperaciones variadas, como cambiar el orden temporal, sin sugerir el contenido.',
        'Las preguntas abiertas empiezan por qué, cómo, dónde, cuándo, quién, y evitan incrustar la respuesta. “¿Vio usted al hombre de la chaqueta roja saltar la valla?” contamina el recuerdo. “¿Qué ocurrió junto a la valla?” deja espacio al relato. El silencio profesional, después de una pregunta abierta, suele producir más información que una ráfaga de preguntas.',
        'El challenge justo llega cuando el relato está completo y existen inconsistencias concretas. Se presenta la contradicción con respeto y se pide explicación: “Antes dijo que llegó a las 18:00; el registro de acceso marca 19:12. ¿Cómo lo explica?”. Eso no es lo mismo que “usted miente”. Evaluar después de la entrevista separa hechos aportados, contradicciones y lagunas, y evita convertir la impresión personal en evidencia.',
      ],
      examples: [
        {
          title: 'Pregunta contaminante',
          body: 'Sugestiva: “¿El vehículo era azul, verdad?” Abierta: “Descríbame el vehículo.” La primera introduce un color; la segunda permite que el testigo lo aporte o diga que no lo recuerda.',
        },
        {
          title: 'Challenge justo',
          body: 'Tras el recuerdo libre, el entrevistador muestra dos horas incompatibles y pide una explicación. No eleva el tono ni anuncia una conclusión. El objetivo es información adicional, no una victoria verbal.',
        },
      ],
      keyTerms: [
        { term: 'PEACE', definition: 'Modelo de entrevista: planificar, vincular y explicar, obtener el relato, cerrar y evaluar.' },
        { term: 'Cognitive Interview', definition: 'Técnica de recuperación basada en rapport, contexto, recuerdo libre y recuperación variada.' },
        { term: 'Pregunta abierta', definition: 'Pregunta que no sugiere el contenido de la respuesta y pide un relato o una descripción.' },
        { term: 'Challenge justo', definition: 'Presentación respetuosa de una inconsistencia concreta para pedir explicación, sin acusación.' },
      ],
      masteryCriteria: [
        'Ordena las fases PEACE y asigna una acción correcta a cada una.',
        'Reescribe tres preguntas sugestivas como preguntas abiertas.',
        'Redacta un challenge justo a partir de una inconsistencia horaria.',
      ],
      competencyFocus: ['collection', 'ethics'],
    },
  ],
}
