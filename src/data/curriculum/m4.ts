import type { CurriculumModule } from './types'

export const MODULE_M4: CurriculumModule = {
  id: 'm4',
  code: 'M4',
  title: 'Organización y Visualización de Información',
  level: 'Organización',
  summary:
    'Ordena volumen de información con tableros de evidencias, timelines, matrices de asociación y link analysis.',
  laboratory: {
    title: 'Constructor de tablero de evidencias y timeline interactivo',
    description:
      'El estudiante coloca entidades y evidencias en un tablero, ordena eventos en una línea de tiempo y marca relaciones no confirmadas sin convertirlas en hechos.',
    masteryCriteria: [
      'Separa entidades, evidencias e hipótesis en el tablero.',
      'Construye un timeline con al menos un hueco temporal explícito.',
      'Marca una relación como no corroborada en la matriz de asociación.',
    ],
  },
  lessons: [
    {
      id: 'm4-l1',
      code: '4.1',
      moduleId: 'm4',
      title: 'Tablero de evidencias',
      durationMinutes: 30,
      objectives: [
        'Diseñar un tablero que separe hechos, fuentes, entidades e hipótesis.',
        'Usar el tablero como herramienta de pensamiento, no como mural decorativo.',
        'Mantener procedencia visible en cada elemento.',
      ],
      content: [
        'Un tablero de evidencias externaliza la memoria de trabajo. Cuando el volumen crece, la cabeza mezcla nombres, fechas y sospechas. El tablero obliga a dar a cada elemento un lugar, una etiqueta y una fuente. Su función es hacer visibles los huecos y las conexiones, no impresionar con hilos rojos.',
        'La disciplina mínima distingue cuatro tipos de nodo: entidad (persona, organización, cuenta, lugar, objeto), evidencia (documento, captura, declaración, registro), evento (algo que ocurrió en un tiempo) e hipótesis (explicación provisional). Si una hipótesis se dibuja igual que un hecho, el tablero empieza a mentir.',
        'Cada evidencia lleva procedencia y calificación. Un recorte sin origen no debería ocupar el centro del tablero. Las relaciones se etiquetan: “aparece en”, “afirma”, “contradice”, “posible vínculo no corroborado”. La etiqueta importa más que la línea.',
        'El tablero se revisa. Elementos duplicados se fusionan. Hipótesis debilitadas se marcan, no se borran sin rastro. Un tablero profesional puede ser leído por otra persona y reconstruir por qué un nodo está donde está.',
      ],
      examples: [
        {
          title: 'Tablero de un rumor local',
          body: 'Nodos: cuenta @alerta_vecinal, captura del mensaje, boletín municipal, hipótesis “aviso auténtico”, hipótesis “reutilización de un aviso antiguo”. La captura se une al mensaje con “contiene” y al boletín con “contradice la fecha”. La hipótesis antigua gana peso sin borrar la otra.',
        },
        {
          title: 'Error de mezcla',
          body: 'Poner “el administrador es culpable” como si fuera una evidencia convierte una conclusión en dato. En el tablero eso debe ser una hipótesis, alimentada o debilitada por evidencias.',
        },
      ],
      keyTerms: [
        { term: 'Entidad', definition: 'Actor, objeto o lugar identificable que participa en el caso.' },
        { term: 'Nodo', definition: 'Unidad del tablero: entidad, evidencia, evento o hipótesis.' },
        { term: 'Relación etiquetada', definition: 'Vínculo que declara el tipo de conexión y su grado de corroboración.' },
      ],
      masteryCriteria: [
        'Clasifica diez elementos de un caso como entidad, evidencia, evento o hipótesis.',
        'Añade procedencia a cada evidencia de un mini-tablero.',
        'Reetiqueta una línea ambigua para que declare el tipo de relación.',
      ],
      competencyFocus: ['organization'],
    },
    {
      id: 'm4-l2',
      code: '4.2',
      moduleId: 'm4',
      title: 'Timelines y secuencias de eventos',
      durationMinutes: 30,
      objectives: [
        'Construir una línea de tiempo con fuentes y grados de certeza temporal.',
        'Distinguir hora del hecho, hora de publicación y hora de recolección.',
        'Usar huecos e inconsistencias temporales como preguntas de análisis.',
      ],
      content: [
        'El timeline ordena eventos para que la causalidad no se invente. Antes de preguntar qué provocó qué, hay que saber qué ocurrió primero y con qué certeza. Una secuencia mal fechada fabrica móviles y coartadas falsas.',
        'Tres relojes suelen confundirse. La hora del hecho es cuando ocurrió el evento. La hora de publicación es cuando alguien lo difundió. La hora de recolección es cuando el investigador lo obtuvo. Un vídeo publicado el martes puede mostrar un hecho del domingo. Tratar la publicación como si fuera el hecho desplaza toda la historia.',
        'No todos los eventos tienen hora exacta. El timeline debe admitir intervalos: “entre las 18:00 y las 19:30”, “antes del amanecer”, “fecha desconocida”. Forzar una hora inventada es peor que declarar incertidumbre. Los huecos se marcan: un vacío de seis horas es un hallazgo, no un espacio a rellenar con imaginación.',
        'Las inconsistencias temporales son diagnósticas. Si una persona publica desde dos ciudades en un intervalo imposible, o si un documento cita un hecho antes de que ocurriera, el timeline lo hace visible. El analista no “corrige” la fuente en silencio: registra el conflicto.',
      ],
      examples: [
        {
          title: 'Tres relojes en un vídeo',
          body: 'Hecho: corte de luz a las 21:04 según el operador. Publicación del vídeo: 21:40. Recolección por el analista: 23:15. El timeline anota las tres horas. Usar 23:15 como hora del corte sería un error de procesamiento.',
        },
        {
          title: 'Hueco útil',
          body: 'Entre la salida de un almacén a las 16:10 y la aparición del vehículo en otra ciudad a las 19:50 hay un hueco. Ese hueco no se rellena con una ruta imaginaria; se convierte en requerimiento de peajes, cámaras públicas o testigos.',
        },
      ],
      keyTerms: [
        { term: 'Hora del hecho', definition: 'Momento en que ocurrió el evento investigado.' },
        { term: 'Hora de publicación', definition: 'Momento en que una fuente difundió el contenido.' },
        { term: 'Intervalo', definition: 'Rango temporal usado cuando no existe una hora exacta verificable.' },
      ],
      masteryCriteria: [
        'Construye un timeline de al menos seis eventos con fuente y certeza.',
        'Separa hora del hecho, de publicación y de recolección en un ejemplo.',
        'Convierte un hueco temporal en una pregunta de recolección.',
      ],
      competencyFocus: ['organization', 'analysis'],
    },
    {
      id: 'm4-l3',
      code: '4.3',
      moduleId: 'm4',
      title: 'Matrices de asociación y link analysis',
      durationMinutes: 30,
      objectives: [
        'Construir una matriz de asociación entre entidades y evidencias.',
        'Distinguir vínculo observado, vínculo inferido y coincidencia.',
        'Leer un grafo de enlaces sin convertir la centralidad visual en culpabilidad.',
      ],
      content: [
        'La matriz de asociación cruza entidades con entidades, o entidades con eventos, y marca el tipo de vínculo. Es menos vistosa que un grafo y más honesta: obliga a decidir, celda por celda, si hay evidencia, si hay solo una mención o si no hay dato. El vacío de la matriz es información.',
        'Link analysis representa esas relaciones como un grafo. Sirve para ver intermediarios, componentes aislados y nodos con muchos vínculos. No sirve para declarar que el nodo más conectado es el responsable. Una cuenta que republica mucho puede ser un amplificador, no un autor.',
        'Hay que tipificar los enlaces. “Comparte teléfono en un registro público” no es lo mismo que “fue visto con” ni que “un tercero afirma que se conocen”. Si todos los enlaces se dibujan igual, el grafo exagera la certeza. Los enlaces no corroborados se muestran como tales.',
        'La matriz y el grafo se actualizan con el ciclo. Un vínculo nuevo puede unir dos componentes que parecían separados. Un vínculo desmentido debe retirarse o marcarse como refutado. El producto no es la imagen: es la lista de relaciones sostenidas, dudosas y descartadas.',
      ],
      examples: [
        {
          title: 'Matriz de tres cuentas',
          body: 'Cuentas A, B y C. A y B comparten el mismo correo de recuperación en un filtrado ya público y lícitamente citado por un medio. A y C usan el mismo eslogan. La matriz marca A–B como vínculo técnico corroborado y A–C como coincidencia lingüística débil. El grafo no debe igualar ambas líneas.',
        },
        {
          title: 'Centralidad engañosa',
          body: 'Un periodista aparece en el centro del grafo porque citó a todas las partes. Esa centralidad refleja su trabajo de cobertura, no control de la red.',
        },
      ],
      keyTerms: [
        { term: 'Matriz de asociación', definition: 'Tabla que registra presencia, ausencia y tipo de vínculo entre entidades o eventos.' },
        { term: 'Link analysis', definition: 'Lectura de relaciones en grafo para detectar estructura, intermediarios y huecos.' },
        { term: 'Coincidencia', definition: 'Rasgo compartido que aún no demuestra relación operativa.' },
      ],
      masteryCriteria: [
        'Completa una matriz 4×4 con tipos de vínculo y celdas vacías explícitas.',
        'Reclasifica un enlace de “relación” a “coincidencia” cuando falta corroboración.',
        'Explica por qué un nodo central puede ser irrelevante para la autoría.',
      ],
      competencyFocus: ['organization', 'analysis'],
    },
    {
      id: 'm4-l4',
      code: '4.4',
      moduleId: 'm4',
      title: 'Collating y gestión de volumen de información',
      durationMinutes: 25,
      objectives: [
        'Aplicar un flujo de collating: recibir, registrar, deduplicar, clasificar y priorizar.',
        'Evitar que el volumen sustituya al requerimiento.',
        'Definir criterios de descarte y de retención.',
      ],
      content: [
        'Collating es el trabajo de reunir y ordenar material para que el análisis sea posible. Sin collating, cada hallazgo nuevo se apila sobre el anterior y el equipo confunde actividad con avance. El flujo básico es: registrar la entrada, identificar el origen, deduplicar, clasificar según el requerimiento, priorizar y archivar lo no pertinente con motivo.',
        'Deduplicar es crítico en OSINT. Diez capturas del mismo tuit no son diez evidencias. El registro conserva una pieza canónica y anota las copias. Clasificar significa preguntar a qué requerimiento o hipótesis sirve cada ítem. Lo que no sirve se retiene solo si puede servir a un requerimiento futuro razonable; no se acumula por ansiedad.',
        'Priorizar usa diagnóstico y urgencia, no vistosidad. Un PDF aburrido de un boletín oficial puede valer más que un vídeo viral. El volumen se gestiona con colas: pendiente de procesar, procesado, en análisis, descartado. Cada cambio de estado deja rastro.',
        'El riesgo ético del volumen es la recolección excesiva. Guardar todo “por si acaso” aumenta el daño si hay una filtración y diluye la atención. Minimizar también es una técnica de organización.',
      ],
      examples: [
        {
          title: 'Deduplicación de un comunicado',
          body: 'El mismo comunicado llega como captura, PDF, nota de prensa y cinco republicaciones. El collating crea un registro canónico, enlaza las copias y evita que el analista crea que hay siete confirmaciones.',
        },
        {
          title: 'Descarte motivado',
          body: 'Un listado de aficiones de personas no relacionadas con el requerimiento se descarta y se anota el motivo: no pertinente y excesivo. El descarte documentado protege el caso y la privacidad.',
        },
      ],
      keyTerms: [
        { term: 'Collating', definition: 'Registro, depuración y ordenación del material recolectado antes y durante el análisis.' },
        { term: 'Pieza canónica', definition: 'Versión de referencia de un contenido del que existen copias o republicaciones.' },
        { term: 'Cola de trabajo', definition: 'Estados explícitos que muestran qué material falta procesar, analizar o descartar.' },
      ],
      masteryCriteria: [
        'Diseña un registro de entrada con origen, fecha, estado y requerimiento asociado.',
        'Deduplica un conjunto de copias y deja una pieza canónica.',
        'Justifica un descarte por pertinencia o proporcionalidad.',
      ],
      competencyFocus: ['organization', 'ethics'],
    },
  ],
}
