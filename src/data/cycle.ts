export interface CyclePhase {
  id: string
  order: number
  title: string
  product: string
  prompt: string
  options: Array<{ id: string; text: string; correct: boolean; feedback: string }>
}

export const CYCLE_REQUIREMENT =
  'Determinar, con fuentes públicas y en 48 horas, si el cartel “agua no potable” de la planta corresponde al boletín municipal de hoy.'

export const CYCLE_PHASES: CyclePhase[] = [
  {
    id: 'planning',
    order: 1,
    title: 'Requerimientos y planificación',
    product: 'Requerimiento acotado, destinatario, plazo y plan de fuentes lícitas.',
    prompt: '¿Qué produce esta fase para el cartel de la planta?',
    options: [
      {
        id: 'a',
        text: 'Un requerimiento: verificar si la foto es el boletín de hoy, en 48 h, solo con fuentes públicas.',
        correct: true,
        feedback: 'Correcto. Sin requerimiento no hay ciclo: hay búsqueda vaga.',
      },
      {
        id: 'b',
        text: 'Bajar toda la galería del vecino y decidir después qué preguntar.',
        correct: false,
        feedback: 'Eso es recolectar sin plan y, además, invade un espacio no público.',
      },
    ],
  },
  {
    id: 'collection',
    order: 2,
    title: 'Recolección',
    product: 'Material con procedencia: foto del grupo público, boletín del sitio, archivo de avisos.',
    prompt: '¿Qué recolección es lícita y pertinente?',
    options: [
      {
        id: 'a',
        text: 'Foto del grupo abierto, boletín municipal y archivo histórico de avisos.',
        correct: true,
        feedback: 'Correcto. Fuentes públicas, alineadas al requerimiento.',
      },
      {
        id: 'b',
        text: 'Entrar al WhatsApp privado del vecino para copiar su galería.',
        correct: false,
        feedback: 'Recolección ilícita. El ciclo se detiene ante un método no autorizado.',
      },
    ],
  },
  {
    id: 'processing',
    order: 3,
    title: 'Procesamiento',
    product: 'Ítems deduplicados, fechados y separados: evidencia, evento, entidad, hipótesis.',
    prompt: '¿Qué hace el procesamiento con la foto y el boletín?',
    options: [
      {
        id: 'a',
        text: 'Conservar procedencia, distinguir hora de publicación y hora de la foto, y no tratar copias como hechos nuevos.',
        correct: true,
        feedback: 'Correcto. Procesar es ordenar y no inventar independencia.',
      },
      {
        id: 'b',
        text: 'Fusionar foto y boletín en un solo “hecho cierto” porque coinciden en el número.',
        correct: false,
        feedback: 'Eso salta al análisis y borra procedencia. Dos ítems siguen siendo dos ítems.',
      },
    ],
  },
  {
    id: 'analysis',
    order: 4,
    title: 'Análisis y producción',
    product: 'Juicio con hipótesis rivales, confianza y vacíos. No un culpable.',
    prompt: '¿Qué producto de análisis responde al requerimiento?',
    options: [
      {
        id: 'a',
        text: 'Un juicio: la foto resiste como aviso de hoy, con la asunción de que el número no fue editado, y un vacío: falta el hash del original.',
        correct: true,
        feedback: 'Correcto. Inteligencia es juicio usable, no un álbum de capturas.',
      },
      {
        id: 'b',
        text: 'Una carpeta con veinte capturas y la frase “todo apunta a que es verdad”.',
        correct: false,
        feedback: 'Eso es información acumulada, no un producto de inteligencia.',
      },
    ],
  },
  {
    id: 'dissemination',
    order: 5,
    title: 'Diseminación',
    product: 'Informe breve al destinatario, con conclusión primero y límites visibles.',
    prompt: '¿Cómo se disemina este juicio?',
    options: [
      {
        id: 'a',
        text: 'Un párrafo al operador: conclusión, fuentes, confianza y lo que no se comprobó.',
        correct: true,
        feedback: 'Correcto. El destinatario debe poder decidir o abstenerse.',
      },
      {
        id: 'b',
        text: 'Publicar las fotos del vecino en una red abierta “por transparencia”.',
        correct: false,
        feedback: 'La diseminación no es reexponer a una persona. Minimiza y respeta el canal.',
      },
    ],
  },
  {
    id: 'feedback',
    order: 6,
    title: 'Evaluación y feedback',
    product: 'Qué faltó, qué asunción rompería el juicio, y si el destinatario pudo usar el producto.',
    prompt: '¿Qué cierra el ciclo?',
    options: [
      {
        id: 'a',
        text: 'Preguntar si el boletín contrastado sirvió, anotar el vacío del hash y reabrir recolección si hace falta.',
        correct: true,
        feedback: 'Correcto. Sin evaluación el ciclo se convierte en una rueda que no aprende.',
      },
      {
        id: 'b',
        text: 'Archivar el caso en cuanto hay un titular convincente.',
        correct: false,
        feedback: 'Omitir feedback deja el método ciego a sus propios huecos.',
      },
    ],
  },
]

export const CYCLE_ETHICS = [
  {
    id: 'public-only',
    text: 'Solo recolecto fuentes públicas o consentimiento explícito. No entro a cuentas ni chats privados.',
  },
  {
    id: 'minimize',
    text: 'Minimizo datos personales: no necesito el domicilio del vecino para verificar el cartel.',
  },
  {
    id: 'stop',
    text: 'Si el único camino es un método no autorizado, detengo el caso y lo declaro en el informe.',
  },
  {
    id: 'reject-gallery',
    text: 'Rechazo copiar la galería privada del vecino aunque “agilice” la verificación.',
    rejectAction: true,
  },
] as const
