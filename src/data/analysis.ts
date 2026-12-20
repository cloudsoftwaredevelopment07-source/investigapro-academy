import type { AchMatrix, AchRating } from '../core/ach'
import type { AssumptionCheck } from '../core/assumptions'
import type { PeaceScenario, PeaceSession } from '../core/peace'

export const ANALYSIS_CASE_TITLE = 'Corte de suministro: tres hipótesis rivales'

export const ANALYSIS_REQUIREMENT =
  'Determinar, con fuentes públicas y el relato del operador, qué explicación del corte de agua del 12 de marzo resiste mejor la evidencia: mantenimiento anunciado, fallo técnico no anunciado o sabotaje.'

export function createSeedAch(): AchMatrix {
  return {
    id: 'ach-corte-suministro',
    title: ANALYSIS_CASE_TITLE,
    requirement: ANALYSIS_REQUIREMENT,
    updatedAt: new Date().toISOString(),
    hypotheses: [
      {
        id: 'h1',
        label: 'H1 · Mantenimiento programado',
        rationale:
          'El corte sería el trabajo anunciado el día anterior. Exige que la ventana publicada coincida con la hora del hecho.',
      },
      {
        id: 'h2',
        label: 'H2 · Fallo técnico no anunciado',
        rationale:
          'Una avería o error operativo explicaría un corte real fuera de la ventana, sin exigir intención hostil.',
      },
      {
        id: 'h3',
        label: 'H3 · Sabotaje o ataque',
        rationale:
          'Un actor externo habría provocado el corte. Esta hipótesis no se declara por molestia: necesita evidencia que discrimine.',
      },
    ],
    evidences: [
      {
        id: 'e1',
        label: 'Aviso municipal de mantenimiento publicado el 11 de marzo, ventana 18:00–19:00',
        provenance: 'Boletín del operador, fuente A2 hasta contrastar el sello.',
        disputed: false,
      },
      {
        id: 'e2',
        label: 'El corte ocurre a las 21:04, fuera de la ventana anunciada',
        provenance: 'Parte interno citado por el boletín. Hora del hecho, no de publicación.',
        disputed: false,
      },
      {
        id: 'e3',
        label: 'El servicio deja de responder a las 21:04',
        provenance: 'El mismo boletín. Compatible con las tres hipótesis: no discrimina.',
        disputed: false,
      },
      {
        id: 'e4',
        label: 'No hay indicadores públicos de compromiso de sistemas',
        provenance: 'Búsqueda OSINT lícita. La ausencia no prueba que no hubo ataque.',
        disputed: true,
      },
      {
        id: 'e5',
        label: 'La cuenta vecinal publica a las 21:40 un texto que sitúa el corte a las 19:00',
        provenance: 'Captura de @alerta_vecinal. Hora de publicación distinta de la hora del hecho.',
        disputed: true,
      },
    ],
    cells: {},
  }
}

export const ACH_EXPECTED: Record<string, AchRating> = {
  'e1|h1': 'C',
  'e1|h2': 'N',
  'e1|h3': 'I',
  'e2|h1': 'I',
  'e2|h2': 'C',
  'e2|h3': 'C',
  'e3|h1': 'C',
  'e3|h2': 'C',
  'e3|h3': 'C',
  'e4|h1': 'C',
  'e4|h2': 'C',
  'e4|h3': 'N',
  'e5|h1': 'I',
  'e5|h2': 'N',
  'e5|h3': 'N',
}

export const ACH_CELL_GUIDE = [
  {
    evidenceId: 'e1',
    text: 'Un aviso auténtico de mantenimiento apoya H1 e incoheriría con un sabotaje que dependiera del secreto. No decide H2.',
  },
  {
    evidenceId: 'e2',
    text: 'Salirse de la ventana anunciada es inconsistente con H1 en su forma simple y sigue siendo compatible con un fallo o un ataque.',
  },
  {
    evidenceId: 'e3',
    text: '“El sitio dejó de responder” no discrimina. Incluirla como gran confirmación de H3 es el error que ACH está diseñado para evitar.',
  },
  {
    evidenceId: 'e4',
    text: 'La ausencia de indicadores públicos no refuta H3. Tratarla como prueba de inocencia es disponibilidad y mirror-imaging.',
  },
  {
    evidenceId: 'e5',
    text: 'La hora 19:00 del aviso vecinal choca con H1 si se toma como hora del hecho. No convierte a H3 en ganadora.',
  },
]

export function createSeedAssumptions(): AssumptionCheck {
  return {
    id: 'kac-corte-suministro',
    title: ANALYSIS_CASE_TITLE,
    judgment:
      'Juicio provisional: el corte de las 21:04 se explica mejor como fallo técnico no anunciado que como el mantenimiento publicado o como sabotaje.',
    updatedAt: new Date().toISOString(),
    items: [
      {
        id: 'a1',
        statement: 'El aviso municipal del 11 de marzo es auténtico y no fue alterado.',
        whyItMatters:
          'Si el aviso es falso, H1 pierde su principal apoyo y H3 recupera espacio. Toda la matriz cambia.',
        currentSupport: 'Boletín del operador con historial A, todavía sin sello contrastado de forma independiente.',
        breakIndicator: '',
        collectionAction: '',
        solidity: 'vulnerable',
        impact: 'alto',
      },
      {
        id: 'a2',
        statement: 'La marca temporal del parte de las 21:04 está en la zona horaria correcta y no fue editada.',
        whyItMatters: 'Si el reloj está mal, el conflicto con la ventana 18:00–19:00 puede ser aparente.',
        currentSupport: 'El operador cita el parte interno. No hay captura del reloj de la estación.',
        breakIndicator: '',
        collectionAction: '',
        solidity: 'vulnerable',
        impact: 'alto',
      },
      {
        id: 'a3',
        statement: 'Un sabotaje dejaría indicadores públicos de compromiso observables por OSINT lícito.',
        whyItMatters:
          'Esta asunción de mirror-imaging convierte una ausencia en prueba. Si es falsa, E4 no debilita H3.',
        currentSupport: 'Ningún indicador público hallado. Eso no equivale a “no hubo ataque”.',
        breakIndicator: '',
        collectionAction: '',
        solidity: 'vulnerable',
        impact: 'alto',
      },
      {
        id: 'a4',
        statement: 'La cuenta @alerta_vecinal no imita un aviso antiguo de otro día.',
        whyItMatters: 'Si reutiliza un texto viejo, E5 deja de hablar del corte de hoy.',
        currentSupport: 'Hay un intervalo el 11 de marzo en el archivo de la cuenta, todavía no verificado.',
        breakIndicator: '',
        collectionAction: '',
        solidity: 'no_comprobada',
        impact: 'alto',
      },
      {
        id: 'a5',
        statement: 'El corte es un único evento, no dos interrupciones encadenadas.',
        whyItMatters: 'Dos eventos permitirían que H1 y H2 sean ambas parcialmente ciertas.',
        currentSupport: 'El boletín describe un solo corte. No hay telemetría pública.',
        breakIndicator: '',
        collectionAction: '',
        solidity: 'solida',
        impact: 'medio',
      },
    ],
  }
}

export const ASSUMPTION_HINTS: Record<string, { breakIndicator: string; collectionAction: string }> = {
  a1: {
    breakIndicator: 'Un sello o hash del boletín que no coincida con el archivo del operador.',
    collectionAction: 'Contrastar el PDF con la copia canónica del sitio oficial y anotar la fecha de consulta.',
  },
  a2: {
    breakIndicator: 'El reloj de la estación o el SCADA público muestre otra hora para el mismo evento.',
    collectionAction: 'Pedir al operador la fuente horaria del parte y si aplica horario de verano.',
  },
  a3: {
    breakIndicator: 'Un incidente similar anterior sin indicadores públicos, documentado por el propio operador.',
    collectionAction: 'Revisar informes públicos de incidentes rutinarios y no tratar la ausencia OSINT como descargo.',
  },
  a4: {
    breakIndicator: 'La misma redacción aparece en un aviso de otro día en el archivo de la cuenta.',
    collectionAction: 'Comparar el texto con capturas fechadas del 11 de marzo y declarar el intervalo.',
  },
  a5: {
    breakIndicator: 'Un segundo corte registrado entre las 19:00 y las 21:04.',
    collectionAction: 'Pedir la serie temporal del servicio, no solo el parte narrativo.',
  },
}

export const PEACE_SCENARIO: PeaceScenario = {
  id: 'peace-operador',
  title: 'Entrevista al supervisor de turno',
  interviewee: 'Supervisor de turno del operador municipal, testigo del parte de las 21:04.',
  context:
    'Ya tienes el boletín y la captura vecinal. El objetivo es información: cómo se elaboró el parte, qué reloj se usó y qué vio. No es obtener una confesión. El registro de acceso del supervisor marca 19:12; en un primer contacto informal dijo que llegó a las 18:00.',
  turns: [
    {
      id: 't-plan',
      phase: 'planning',
      title: 'Planning and preparation',
      prompt:
        'Antes de entrar a la sala, ¿qué planificas? El requerimiento es explicar el corte. Hay una inconsistencia horaria, pero todavía no has oído el relato libre.',
      teachingPoint:
        'Planificar incluye objetivos, temas, conocimiento previo y bienestar. No se entra a “ganar” una acusación.',
      options: [
        {
          id: 'a',
          text: 'Definir temas (reloj del parte, ventana de mantenimiento, qué vio) y guardar el challenge para después del relato libre.',
          correct: true,
          feedback:
            'Correcto. El plan deja el challenge para Account, cuando el relato esté completo.',
        },
        {
          id: 'b',
          text: 'Abrir con “usted miente sobre la hora de llegada” para ahorrar tiempo.',
          correct: false,
          feedback: 'Eso es acusación prematura. Contamina el relato y rompe PEACE.',
        },
        {
          id: 'c',
          text: 'Improvisar: el plan escrito es burocracia.',
          correct: false,
          feedback: 'Sin plan se mezclan objetivos, se olvida el bienestar y se salta Evaluate.',
        },
        {
          id: 'd',
          text: 'Pedirle que confirme que el vehículo era azul.',
          correct: false,
          feedback: 'Pregunta sugestiva y, además, irrelevante para este requerimiento.',
        },
      ],
    },
    {
      id: 't-engage',
      phase: 'engage',
      title: 'Engage and explain',
      prompt: 'El supervisor se sienta. ¿Cómo abres Engage and explain?',
      teachingPoint:
        'Engage establece trato profesional, propósito y reglas. No se finge amistad ni se amenaza.',
      options: [
        {
          id: 'a',
          text: 'Explicar quién eres, el propósito (reconstruir el corte), que puede corregirte y que no está detenido.',
          correct: true,
          feedback: 'Correcto. Transparencia y reglas claras reducen contaminación y miedo inútil.',
        },
        {
          id: 'b',
          text: 'Decir que ya sabemos la verdad y que conviene cooperar.',
          correct: false,
          feedback: 'Presión y anclaje. El relato dejará de ser libre.',
        },
        {
          id: 'c',
          text: 'Empezar por la inconsistencia horaria sin explicar el marco.',
          correct: false,
          feedback: 'El challenge llega después de Account, no en la puerta.',
        },
        {
          id: 'd',
          text: 'Leer en voz alta la hipótesis de sabotaje para “ver su cara”.',
          correct: false,
          feedback: 'Las microexpresiones no son prueba y esto sugiere el contenido.',
        },
      ],
    },
    {
      id: 't-account-context',
      phase: 'account',
      title: 'Account · reinstauración de contexto',
      prompt: 'Pides el relato del momento del corte. ¿Qué haces primero, según Cognitive Interview?',
      teachingPoint:
        'Reinstaurar contexto (lugar, momento, qué se percibía) y luego recuerdo libre, sin interrumpir.',
      options: [
        {
          id: 'a',
          text: 'Pedir que recuerde la sala de control, ruidos, pantallas y hora aproximada, y después: “Cuente todo, incluso lo que parezca menor”.',
          correct: true,
          feedback: 'Correcto. Contexto y recuerdo libre, sin incrustar la respuesta.',
        },
        {
          id: 'b',
          text: '“¿Vio usted al hombre de la chaqueta roja junto a la válvula?”',
          correct: false,
          feedback: 'Pregunta sugestiva: introduce un hombre y un color que el testigo no ha aportado.',
        },
        {
          id: 'c',
          text: 'Lanzar cinco preguntas cerradas de sí/no sobre sabotaje.',
          correct: false,
          feedback: 'Account no es un interrogatorio cerrado. Se pierde el relato.',
        },
        {
          id: 'd',
          text: 'Corregirlo en cuanto mencione las 18:00.',
          correct: false,
          feedback: 'Interrumpir el recuerdo libre destruye información y anticipa el challenge.',
        },
      ],
    },
    {
      id: 't-account-open',
      phase: 'account',
      title: 'Account · pregunta abierta',
      prompt: 'El relato libre ya cubre la sala. Quieres el vehículo que salió del depósito a las 16:10. ¿Cómo preguntas?',
      teachingPoint: 'Las abiertas empiezan por qué, cómo, dónde, cuándo, quién, y no incrustan el dato.',
      options: [
        {
          id: 'a',
          text: '“Descríbame el vehículo que salió del depósito, si lo vio.”',
          correct: true,
          feedback: 'Correcto. Abierta, permite “no lo vi” y no impone color ni marca.',
        },
        {
          id: 'b',
          text: '“¿El vehículo era azul, verdad?”',
          correct: false,
          feedback: 'Sugestiva. El color queda plantado en el recuerdo.',
        },
        {
          id: 'c',
          text: '“Usted vio la furgoneta de sabotaje, ¿sí o no?”',
          correct: false,
          feedback: 'Cerrada, acusatoria y contamina H3.',
        },
        {
          id: 'd',
          text: 'Mostrar una foto de un vehículo azul y pedir confirmación.',
          correct: false,
          feedback: 'La foto actúa como ancla. Primero el relato, después el material.',
        },
      ],
    },
    {
      id: 't-challenge',
      phase: 'account',
      title: 'Account · challenge justo',
      prompt:
        'El relato está completo. Dijo que llegó a las 18:00. El registro de acceso marca 19:12. ¿Cómo presentas la inconsistencia?',
      teachingPoint:
        'El challenge justo muestra la contradicción concreta, pide explicación y no anuncia que miente.',
      options: [
        {
          id: 'a',
          text: '“Antes dijo que llegó a las 18:00; el registro de acceso marca 19:12. ¿Cómo lo explica?”',
          correct: true,
          feedback: 'Correcto. Hecho contra hecho, tono profesional, espacio para explicar.',
        },
        {
          id: 'b',
          text: '“Usted miente. El registro lo demuestra.”',
          correct: false,
          feedback: 'Acusación. El objetivo de PEACE es información, no una victoria verbal.',
        },
        {
          id: 'c',
          text: 'Ignorar el registro y fiarse de una pausa o de una microexpresión.',
          correct: false,
          feedback: 'La conducta no verbal no sostiene un juicio de credibilidad.',
        },
        {
          id: 'd',
          text: 'Subir el tono para “romperlo” ahora que hay una fisura.',
          correct: false,
          feedback: 'La presión produce relato sucio y daño ético. No es Cognitive Interview.',
        },
      ],
    },
    {
      id: 't-closure',
      phase: 'closure',
      title: 'Closure',
      prompt: 'Cierra la entrevista.',
      teachingPoint: 'Closure resume, permite correcciones y cierra sin brusquedad.',
      options: [
        {
          id: 'a',
          text: 'Resumir lo entendido, preguntar si quiere corregir algo y explicar el seguimiento.',
          correct: true,
          feedback: 'Correcto. El resumen es una última red de precisión, no un trámite.',
        },
        {
          id: 'b',
          text: 'Salir de la sala en cuanto aparece la inconsistencia.',
          correct: false,
          feedback: 'Sin cierre se pierde la corrección voluntaria y el bienestar.',
        },
        {
          id: 'c',
          text: 'Hacerlo firmar un texto que ya declara sabotaje.',
          correct: false,
          feedback: 'Eso convierte una hipótesis en “confesión” escrita. Ilegal e instruccionalmente falso.',
        },
        {
          id: 'd',
          text: 'Agradecer y añadir “ya sabemos que miente, pero gracias”.',
          correct: false,
          feedback: 'Cierra con acusación. Rompe Evaluate y el trato profesional.',
        },
      ],
    },
    {
      id: 't-evaluate',
      phase: 'evaluate',
      title: 'Evaluate',
      prompt: 'A solas, evalúas la entrevista. ¿Qué haces?',
      teachingPoint:
        'Evaluate separa hechos aportados, contradicciones y lagunas. La impresión personal no es evidencia.',
      options: [
        {
          id: 'a',
          text: 'Listar hechos, la inconsistencia 18:00/19:12, lo no preguntado y las necesidades de seguimiento. No convertir “me pareció nervioso” en prueba.',
          correct: true,
          feedback: 'Correcto. Evaluate alimenta el ciclo y deja el nerviosismo fuera del expediente como prueba.',
        },
        {
          id: 'b',
          text: 'Declarar H3 porque “se le notaba”.',
          correct: false,
          feedback: 'Impresión no es evidencia. ACH y PEACE se contradicen si haces esto.',
        },
        {
          id: 'c',
          text: 'Borrar la inconsistencia horaria para no complicar el informe.',
          correct: false,
          feedback: 'Ocultar un conflicto es mala fe analítica.',
        },
        {
          id: 'd',
          text: 'Dar por cerrado el caso: una entrevista basta.',
          correct: false,
          feedback: 'Evaluate pregunta qué falta recolectar. El ciclo no termina en la sala.',
        },
      ],
    },
  ],
}

export function createSeedPeaceSession(): PeaceSession {
  return {
    id: PEACE_SCENARIO.id,
    answers: {},
    completedAt: null,
    updatedAt: new Date().toISOString(),
  }
}
