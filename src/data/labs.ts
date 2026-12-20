import type { AdmiraltyExercise } from '../core/admiralty'
import type { ClusterExercise, FaceStimulus } from '../core/microexpressions'
import type { BayesInput } from '../core/bayes'

export interface BayesGuidedCase {
  id: string
  title: string
  narrative: string
  hypothesis: string
  input: BayesInput
  teachingPoint: string
}

export const BAYES_CASES: BayesGuidedCase[] = [
  {
    id: 'bayes-aviso',
    title: 'Aviso con número de expediente',
    narrative:
      'Solo el 10 % de los avisos de una red vecinal resultan auténticos. Si un aviso es auténtico, cita el número de expediente correcto en el 90 % de los casos. Si es falso, lo cita en el 20 %.',
    hypothesis: 'El aviso es auténtico',
    input: {
      prior: 0.1,
      likelihoodIfHypothesis: 0.9,
      likelihoodIfNotHypothesis: 0.2,
    },
    teachingPoint:
      'Aunque el indicador es fuerte, el prior bajo deja un posterior cercano al 33 %. Un dato llamativo no convierte la hipótesis en certeza.',
  },
  {
    id: 'bayes-tasa-base',
    title: 'Negligencia de la tasa base',
    narrative:
      'Una herramienta OSINT marca como “sospechoso” al 95 % de los dominios maliciosos y también al 10 % de los dominios legítimos. En el universo revisado, solo el 2 % de los dominios son maliciosos.',
    hypothesis: 'El dominio es malicioso',
    input: {
      prior: 0.02,
      likelihoodIfHypothesis: 0.95,
      likelihoodIfNotHypothesis: 0.1,
    },
    teachingPoint:
      'La mayoría de las alertas seguirán siendo falsos positivos porque la tasa base es baja. El analista debe declarar el prior antes de interpretar la alerta.',
  },
  {
    id: 'bayes-segunda-ronda',
    title: 'Actualización con una segunda evidencia',
    narrative:
      'Tras la primera actualización, el posterior se convierte en prior. Una segunda evidencia independiente debe poder subir o bajar la creencia. Aquí la segunda evidencia es una coartada documental compatible con la hipótesis rival.',
    hypothesis: 'La cuenta pertenece a la organización X',
    input: {
      prior: 0.55,
      likelihoodIfHypothesis: 0.25,
      likelihoodIfNotHypothesis: 0.7,
    },
    teachingPoint:
      'Si la evidencia es más esperable cuando la hipótesis es falsa, el posterior baja. Un sistema que solo sabe subir probabilidades no es bayesiano.',
  },
]

export interface BayesSequentialStep {
  label: string
  likelihoodIfHypothesis: number
  likelihoodIfNotHypothesis: number
}

export interface BayesSequentialCase {
  id: string
  title: string
  narrative: string
  hypothesis: string
  prior: number
  steps: BayesSequentialStep[]
  teachingPoint: string
}

export const BAYES_SEQUENTIAL: BayesSequentialCase = {
  id: 'bayes-secuencia',
  title: 'Dos evidencias independientes sobre el mismo aviso',
  narrative:
    'La hipótesis es que el aviso vecinal es auténtico. El prior de partida es 10 %. Primero aparece el número de expediente correcto. Después, un vecino que no vio el aviso confirma de forma independiente el sello del organismo emisor. El posterior de la primera ronda se convierte en prior de la segunda.',
  hypothesis: 'El aviso es auténtico',
  prior: 0.1,
  steps: [
    {
      label: 'Primera evidencia: cita el número de expediente correcto',
      likelihoodIfHypothesis: 0.9,
      likelihoodIfNotHypothesis: 0.2,
    },
    {
      label: 'Segunda evidencia: confirmación independiente del sello emisor',
      likelihoodIfHypothesis: 0.8,
      likelihoodIfNotHypothesis: 0.15,
    },
  ],
  teachingPoint:
    'Cada evidencia independiente actualiza la creencia. Si la segunda confirmación es más esperable cuando el aviso es auténtico, el posterior sube otra vez. No se reutiliza el prior original.',
}

export const ADMIRALTY_EXERCISES: AdmiraltyExercise[] = [
  {
    id: 'adm-registro',
    title: 'Registro oficial sin corroboración independiente',
    sourceDescription:
      'Extracto de un registro mercantil oficial, históricamente exacto y con acceso directo al dato societario.',
    informationDescription:
      'El extracto de hoy muestra un domicilio que todavía no se ha contrastado con otra fuente independiente.',
    expected: { reliability: 'A', credibility: '2' },
    rationale:
      'La fuente es A por su historial y acceso. El ítem puede ser probablemente cierto (2), pero no es 1 mientras falte corroboración independiente.',
  },
  {
    id: 'adm-anonima',
    title: 'Cuenta anónima y expediente confirmado',
    sourceDescription:
      'Cuenta anónima creada hace seis días, sin historial evaluable.',
    informationDescription:
      'Publica un número de expediente que después aparece en el boletín oficial del organismo competente.',
    expected: { reliability: 'F', credibility: '1' },
    rationale:
      'No se puede juzgar la fiabilidad de la fuente (F). El ítem queda confirmado por una fuente independiente (1). El par correcto es F1, no “fuente mala, dato inútil”.',
  },
  {
    id: 'adm-copia',
    title: 'Cinco portales, un solo origen',
    sourceDescription:
      'Portal secundario que reproduce notas de otros medios y rara vez cita el documento primario.',
    informationDescription:
      'Repite una frase atribuida a “fuentes”, idéntica a la de otros cuatro portales, sin documento de respaldo.',
    expected: { reliability: 'D', credibility: '4' },
    rationale:
      'La fuente no es usualmente fiable para este tipo de dato (D). La información es dudosa (4) porque no hay origen primario ni corroboración independiente.',
  },
  {
    id: 'adm-testigo',
    title: 'Testigo directo con detalle no verificado',
    sourceDescription:
      'Testigo presencial habitualmente preciso en horarios, entrevistado con preguntas abiertas.',
    informationDescription:
      'Afirma que un vehículo salió a las 19:12. Aún no hay registro de acceso ni otra fuente que lo confirme o lo desmienta.',
    expected: { reliability: 'B', credibility: '3' },
    rationale:
      'El testigo es usualmente fiable (B). El horario concreto es posiblemente cierto (3) hasta contrastarlo. B3 no se promedia ni se convierte en nota escolar.',
  },
]

export const FACE_STIMULI: FaceStimulus[] = [
  {
    id: 'face-alegria',
    emotion: 'alegria',
    description: 'Comisuras elevadas y mejillas ligeramente alzadas.',
    facsHint: 'Configuración compatible con alegría: elevación de comisuras. No indica sinceridad.',
  },
  {
    id: 'face-tristeza',
    emotion: 'tristeza',
    description: 'Parte interna de las cejas elevada y comisuras descendidas.',
    facsHint: 'Configuración compatible con tristeza. Puede aparecer sin engaño.',
  },
  {
    id: 'face-miedo',
    emotion: 'miedo',
    description: 'Cejas elevadas y juntas, ojos más abiertos y boca tensa.',
    facsHint: 'Configuración compatible con miedo. El miedo no equivale a mentira.',
  },
  {
    id: 'face-ira',
    emotion: 'ira',
    description: 'Cejas descendidas y juntas, mirada tensa y labios apretados.',
    facsHint: 'Configuración compatible con ira. Describe emoción, no culpabilidad.',
  },
  {
    id: 'face-sorpresa',
    emotion: 'sorpresa',
    description: 'Cejas elevadas, ojos muy abiertos y mandíbula descendida.',
    facsHint: 'Configuración compatible con sorpresa. Es breve y contextual.',
  },
  {
    id: 'face-asco',
    emotion: 'asco',
    description: 'Nariz arrugada y labio superior elevado.',
    facsHint: 'Configuración compatible con asco. No es un detector de falsedad.',
  },
  {
    id: 'face-desprecio',
    emotion: 'desprecio',
    description: 'Una sola comisura elevada de forma asimétrica.',
    facsHint: 'Configuración compatible con desprecio. La asimetría no prueba intención oculta.',
  },
]

export const CLUSTER_EXERCISES: ClusterExercise[] = [
  {
    id: 'cluster-fecha',
    baseline: 'Durante temas neutros responde con frases largas y gesticula poco.',
    observation:
      'Al preguntar por una fecha concreta, acorta las respuestas y mira sus notas. No hay contradicción documental todavía.',
    options: [
      { id: 'a', text: 'Concluir que miente porque desvió la mirada.' },
      { id: 'b', text: 'Pedir que precise la fecha con una pregunta abierta y contrastarla después.' },
      { id: 'c', text: 'Cerrar la entrevista: una sola señal basta.' },
      { id: 'd', text: 'Aplicar la regla de acceso ocular de la PNL.' },
    ],
    correctOptionId: 'b',
    explanation:
      'Hay una desviación respecto de la baseline, no un veredicto. La acción correcta es obtener más relato y corroborar. Una sola señal no autoriza a actuar.',
  },
  {
    id: 'cluster-frio',
    baseline: 'La sala está fría. La persona acaba de entrar.',
    observation: 'Se frota las manos al sentarse y todavía no se ha formulado ninguna pregunta del caso.',
    options: [
      { id: 'a', text: 'Anotar nerviosismo culpable.' },
      { id: 'b', text: 'Registrar el gesto y considerar la explicación ambiental antes de interpretar.' },
      { id: 'c', text: 'Confrontar de inmediato.' },
      { id: 'd', text: 'Asignar una puntuación de sinceridad.' },
    ],
    correctOptionId: 'b',
    explanation:
      'El frío explica el gesto. Sin baseline comparable y sin cluster asociado a un tema, no hay inferencia de engaño.',
  },
  {
    id: 'cluster-limite',
    baseline: 'Relato libre ya obtenido. Aparece una contradicción horaria con un registro de acceso.',
    observation:
      'Al mencionar la hora, hace una pausa. El registro marca 19:12 y antes dijo 18:00.',
    options: [
      { id: 'a', text: 'Decir “usted miente” porque hubo una pausa.' },
      { id: 'b', text: 'Presentar la inconsistencia horaria con respeto y pedir explicación.' },
      { id: 'c', text: 'Ignorar el registro y fiarse solo de la cara.' },
      { id: 'd', text: 'Usar microexpresiones como prueba de credibilidad.' },
    ],
    correctOptionId: 'b',
    explanation:
      'El challenge justo se apoya en la inconsistencia de contenido, no en la pausa. Las microexpresiones no sostienen un juicio de credibilidad.',
  },
]
