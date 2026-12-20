import type { CurriculumModule } from './types'

export const MODULE_M1: CurriculumModule = {
  id: 'm1',
  code: 'M1',
  title: 'Fundamentos de la Investigación y el Ciclo de Inteligencia',
  level: 'Nivel cero',
  summary:
    'Distingue investigación, información e inteligencia; recorre el ciclo completo y fija límites éticos y legales desde el primer día.',
  laboratory: {
    title: 'Mapa interactivo del ciclo y checklist ético inicial',
    description:
      'El estudiante recorre las seis fases del ciclo sobre un requerimiento concreto, identifica qué producto sale de cada fase y aplica un checklist ético antes de recolectar cualquier dato.',
    masteryCriteria: [
      'Ordena las fases del ciclo sin omitir evaluación y feedback.',
      'Distingue un requerimiento de inteligencia de una pregunta vaga.',
      'Rechaza al menos una acción de recolección por motivo ético o legal explícito.',
    ],
  },
  lessons: [
    {
      id: 'm1-l1',
      code: '1.1',
      moduleId: 'm1',
      title: 'Qué es investigación, información e inteligencia',
      durationMinutes: 25,
      objectives: [
        'Distinguir dato, información e inteligencia con criterios operativos.',
        'Explicar qué convierte una indagación cotidiana en investigación profesional.',
        'Formular un requerimiento que un analista pueda responder con evidencia.',
      ],
      content: [
        'Un dato es una observación aislada: una hora, un nombre, una captura, una cifra. Por sí solo no dice qué ocurrió ni qué conviene hacer. La información aparece cuando esos datos se ordenan, se contextualizan y se vuelven comprensibles para alguien. La inteligencia es información analizada en función de un requerimiento de decisión: reduce incertidumbre, declara límites y permite actuar o abstenerse con fundamento.',
        'Investigar no es acumular enlaces ni confirmar una corazonada. Es un procedimiento disciplinado para responder una pregunta con evidencia trazable. El investigador profesional registra el origen de cada elemento, separa hecho de inferencia y deja constancia de lo que no pudo comprobar. Esa trazabilidad es lo que permite auditar el trabajo después.',
        'La diferencia práctica se ve en el producto. Un listado de publicaciones es información. Un juicio que dice qué hipótesis resisten esas publicaciones, con qué confianza y qué vacío queda abierto, es inteligencia. Si el destinatario no puede usar el producto para decidir, el ciclo todavía no ha producido inteligencia.',
        'Toda investigación seria empieza por un requerimiento. Un requerimiento útil nombra al destinatario, la decisión que debe apoyar, el plazo, el alcance geográfico o temporal y el criterio de éxito. “Averiguar todo sobre la empresa” no es un requerimiento. “Determinar, con fuentes públicas y en 72 horas, si la empresa X opera el dominio Y y qué evidencia sostiene o debilita esa atribución” sí lo es.',
      ],
      examples: [
        {
          title: 'De captura a juicio',
          body: 'Una fotografía muestra un camión frente a un almacén a las 06:14. Eso es un dato. Si se confirma que la imagen no está manipulada y que el lugar corresponde a la calle declarada, pasa a ser información. Si el requerimiento era saber si el almacén recibió mercancía esa mañana, el analista produce inteligencia solo cuando relaciona la imagen con registros de acceso, testimonios y horarios, y declara el grado de confianza.',
        },
        {
          title: 'Pregunta vaga frente a requerimiento',
          body: '“¿Quién está detrás de la cuenta?” es demasiado abierta. Un requerimiento profesional sería: “Establecer si la cuenta @faro_norte y el sitio faronorte.example están operados por la misma persona, usando únicamente fuentes públicas, y reportar evidencia a favor, en contra y faltante.”',
        },
      ],
      keyTerms: [
        { term: 'Dato', definition: 'Observación o registro aislado que aún no ha sido interpretado.' },
        { term: 'Información', definition: 'Datos organizados y contextualizados que resultan comprensibles.' },
        { term: 'Inteligencia', definition: 'Información analizada para reducir incertidumbre ante un requerimiento de decisión.' },
        { term: 'Requerimiento', definition: 'Pregunta de decisión con destinatario, alcance, plazo y criterio de éxito.' },
      ],
      masteryCriteria: [
        'Clasifica correctamente tres elementos como dato, información o inteligencia y justifica cada clasificación.',
        'Reescribe una pregunta vaga como requerimiento con destinatario, alcance y plazo.',
        'Explica por qué un listado de fuentes no equivale todavía a un producto de inteligencia.',
      ],
      competencyFocus: ['theory'],
    },
    {
      id: 'm1-l2',
      code: '1.2',
      moduleId: 'm1',
      title: 'Ciclo completo de inteligencia',
      durationMinutes: 35,
      objectives: [
        'Describir las fases de planificación, recolección, procesamiento, análisis, diseminación y evaluación.',
        'Identificar el producto y el error típico de cada fase.',
        'Explicar por qué el ciclo es iterativo y no una tubería lineal.',
      ],
      content: [
        'El ciclo de inteligencia es un modelo de gestión, no un ritual. Sirve para que el trabajo no salte de la curiosidad a la conclusión. Las fases habituales son: requerimientos y planificación; recolección; procesamiento y explotación; análisis y producción; diseminación; evaluación y feedback. En la práctica las fases se solapan, pero omitir cualquiera degrada el producto.',
        'En planificación se traduce la necesidad del destinatario en requerimientos, se definen fuentes permitidas, plazos, riesgos y criterios de calidad. Recolectar sin plan produce volumen, no respuestas. La recolección obtiene datos por medios autorizados: fuentes abiertas, entrevistas lícitas, registros entregados voluntariamente o material ya publicado. Cada ítem debe conservar procedencia, fecha y condiciones de obtención.',
        'El procesamiento convierte material bruto en algo usable: transcribir, traducir, extraer metadatos, deduplicar, georreferenciar o indexar. Un audio sin transcripción o un PDF sin OCR todavía no está listo para análisis. El análisis interpreta el material procesado, confronta hipótesis, pondera fuentes y produce juicios. Aquí se separa lo observado de lo inferido y se declara la confianza.',
        'La diseminación entrega el producto al destinatario correcto, en el formato y el momento útiles. Un informe brillante que llega tarde o a quien no decide es un fallo de ciclo. La evaluación cierra el bucle: ¿respondió el requerimiento?, ¿qué faltó?, ¿qué sesgo apareció?, ¿qué nuevo requerimiento surge? Sin feedback, el equipo repite los mismos errores con más datos.',
      ],
      examples: [
        {
          title: 'Ciclo sobre un dominio sospechoso',
          body: 'Requerimiento: determinar si el dominio noticias-alerta.example publica avisos falsos de cortes de agua. Planificación: solo fuentes públicas, 48 horas, sin contacto con operadores. Recolección: capturas fechadas, WHOIS público, archivo web. Procesamiento: línea de tiempo de publicaciones. Análisis: comparar afirmaciones con boletines municipales. Diseminación: nota de una página con juicio y confianza. Evaluación: el destinatario pide ahora el alcance geográfico de los avisos, y el ciclo se reabre.',
        },
        {
          title: 'Error de fase',
          body: 'Un equipo empieza a entrevistar vecinos antes de definir el requerimiento. Obtiene anécdotas interesantes, pero no puede decir qué pregunta responden. El fallo no está en la entrevista: está en haber recolectado sin planificación.',
        },
      ],
      keyTerms: [
        { term: 'Planificación', definition: 'Traducción del requerimiento en alcance, fuentes permitidas, plazos y riesgos.' },
        { term: 'Procesamiento', definition: 'Transformación del material bruto en un formato analizable y trazable.' },
        { term: 'Diseminación', definition: 'Entrega del producto al destinatario adecuado, a tiempo y en forma usable.' },
        { term: 'Feedback', definition: 'Evaluación del producto y reapertura del ciclo cuando el requerimiento cambia o queda incompleto.' },
      ],
      masteryCriteria: [
        'Ordena las seis fases y nombra el producto de cada una.',
        'Detecta en un relato de caso en qué fase se rompió el ciclo.',
        'Explica por qué un nuevo requerimiento del destinatario reabre la planificación.',
      ],
      competencyFocus: ['theory'],
    },
    {
      id: 'm1-l3',
      code: '1.3',
      moduleId: 'm1',
      title: 'Ética, legalidad básica y límites de la investigación',
      durationMinutes: 30,
      objectives: [
        'Aplicar un filtro ético y legal antes de cualquier acto de recolección.',
        'Distinguir fuente pública lícita de acceso no autorizado.',
        'Reconocer daños posibles: privacidad, seguridad de terceros y contaminación de evidencia.',
      ],
      content: [
        'La competencia técnica no autoriza cualquier método. Una investigación profesional se detiene cuando el medio es ilícito, desproporcionado o pone en riesgo injustificado a terceros. El primer control no es “¿puedo obtenerlo?”, sino “¿estoy autorizado a obtenerlo y el daño potencial es aceptable?”.',
        'Fuente pública no significa “cualquier cosa visible en internet”. Significa información publicada o accesible sin eludir autenticación, controles técnicos, secretos profesionales o restricciones legales. Entrar a una cuenta ajena, usar credenciales filtradas, saltarse un muro de pago mediante acceso indebido o instalar software de vigilancia queda fuera del OSINT ético, aunque el dato sea útil.',
        'La proporcionalidad importa. Recolectar la vida privada de familiares, menores o terceros no relacionados con el requerimiento suele ser excesivo. También lo es conservar datos sensibles sin necesidad. El investigador minimiza: toma lo pertinente, documenta por qué es pertinente y evita difundir identificadores que no aportan al juicio.',
        'La ética incluye no fabricar, no alterar y no ocultar evidencia adversa. Un hallazgo que debilita la hipótesis favorita se registra igual que uno que la apoya. Si una fuente pide anonimato lícito, se protege. Si una acción puede alertar a un agresor o exponer a una víctima, se detiene y se escala a quien tenga mandato legal para actuar.',
      ],
      examples: [
        {
          title: 'Límite en una red social',
          body: 'Un perfil público muestra el horario de un comercio. Eso puede consultarse. Enviar una solicitud de amistad con identidad falsa para ver fotos privadas es engaño y acceso no autorizado al círculo restringido. El segundo acto no se justifica porque el primero fuera lícito.',
        },
        {
          title: 'Minimización',
          body: 'El requerimiento es verificar si un comunicado municipal es auténtico. Descargar el boletín oficial y contrastarlo con el sitio del ayuntamiento es proporcional. Recopilar domicilios de empleados municipales que compartieron el boletín no lo es.',
        },
      ],
      keyTerms: [
        { term: 'Fuente pública', definition: 'Información accesible sin eludir autenticación, controles técnicos ni restricciones legales.' },
        { term: 'Proporcionalidad', definition: 'Ajuste entre el dato recolectado, el requerimiento y el daño potencial a terceros.' },
        { term: 'Minimización', definition: 'Recoger y conservar solo lo pertinente para responder el requerimiento.' },
        { term: 'Cadena de integridad', definition: 'Registro de origen, fecha y manipulación de cada elemento para que pueda auditarse.' },
      ],
      masteryCriteria: [
        'Clasifica cinco acciones de recolección como lícitas, dudosas o prohibidas y da la razón.',
        'Reescribe un plan de recolección para eliminar datos personales no pertinentes.',
        'Explica por qué un dato útil obtenido de forma ilícita no debe entrar al análisis.',
      ],
      competencyFocus: ['ethics'],
    },
    {
      id: 'm1-l4',
      code: '1.4',
      moduleId: 'm1',
      title: 'Mentalidad de hipótesis abiertas y primeros sesgos',
      durationMinutes: 30,
      objectives: [
        'Formular al menos dos hipótesis rivales antes de recolectar en profundidad.',
        'Separar observación, inferencia y juicio.',
        'Reconocer confirmación, anclaje y cierre prematuro en un caso inicial.',
      ],
      content: [
        'La mente busca coherencia rápida. En investigación, esa velocidad es un riesgo. La mentalidad profesional mantiene hipótesis abiertas: no pregunta “¿cómo demuestro que A es culpable?”, sino “¿qué explicaciones rivales podrían producir estos hechos y qué evidencia las distinguiría?”.',
        'Una hipótesis útil es falsable. “Alguien miente” no lo es. “El comunicado fue publicado por la cuenta oficial antes de las 09:00” sí lo es, porque un registro horario puede refutarla. Trabajar con hipótesis rivales obliga a buscar evidencia diagnóstica, no solo evidencia compatible con la primera idea.',
        'Conviene escribir tres capas. Observación: lo que un tercero podría verificar. Inferencia: la lectura que hacemos de esa observación. Juicio: la conclusión provisional para el requerimiento. Mezclar las capas produce informes que suenan seguros y no pueden auditarse.',
        'Tres sesgos aparecen desde el primer día. El sesgo de confirmación empuja a buscar lo que encaja con la idea inicial. El anclaje fija la primera cifra, el primer sospechoso o el primer titular como referencia. El cierre prematuro declara el caso resuelto cuando todavía hay hipótesis vivas. El antídoto inicial es simple y exigente: escribir las alternativas, anotar qué las debilitaría y registrar la evidencia adversa con el mismo cuidado que la favorable.',
      ],
      examples: [
        {
          title: 'Dos hipótesis sobre un aviso',
          body: 'Un mensaje anónimo afirma que un puente cerrará mañana. Hipótesis A: es un aviso ciudadano basado en una filtración real. Hipótesis B: es un rumor para desviar tráfico hacia un comercio. Hipótesis C: es una republicación de un aviso antiguo. Cada una predice rastros distintos: fuente original, fecha, cuentas que lo amplifican y confirmación oficial.',
        },
        {
          title: 'Observación frente a juicio',
          body: 'Observación: la cuenta se creó hace seis días y no tiene historial. Inferencia: podría ser oportunista. Juicio prematuro: “es una cuenta falsa que busca estafar”. El juicio salta pasos: la antigüedad baja es compatible con una cuenta nueva legítima. Hay que buscar más indicadores antes de concluir.',
        },
      ],
      keyTerms: [
        { term: 'Hipótesis falsable', definition: 'Explicación que puede ser debilitada o refutada por evidencia observable.' },
        { term: 'Evidencia diagnóstica', definition: 'Dato que favorece unas hipótesis y perjudica otras, en lugar de ser compatible con todas.' },
        { term: 'Sesgo de confirmación', definition: 'Tendencia a buscar, interpretar y recordar lo que apoya la creencia previa.' },
        { term: 'Cierre prematuro', definition: 'Dar por resuelto un problema antes de examinar alternativas viables.' },
      ],
      masteryCriteria: [
        'Formula tres hipótesis rivales y una evidencia que debilitaría cada una.',
        'Reescribe un párrafo mezclado separando observación, inferencia y juicio.',
        'Identifica confirmación, anclaje o cierre prematuro en un mini-caso y propone la corrección.',
      ],
      competencyFocus: ['theory', 'analysis'],
    },
  ],
}
