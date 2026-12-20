import { cellKey } from '../core/ach'
import type { CaseDefinition } from '../core/cases'

function expected(
  cells: Array<[evidenceId: string, hypothesisId: string, rating: 'C' | 'I' | 'N']>,
): Record<string, 'C' | 'I' | 'N'> {
  return Object.fromEntries(cells.map(([evidenceId, hypothesisId, rating]) => [cellKey(evidenceId, hypothesisId), rating]))
}

export const SIMPLE_CASE: CaseDefinition = {
  id: 'case-cartel-simple',
  complexity: 'simple',
  title: 'Cartel de agua no potable',
  requirement:
    'Verificar si la foto de un cartel “Agua no potable — aviso 2026-0312” corresponde al boletín municipal de hoy, 12 de marzo de 2026. Producto: juicio, nivel de confianza y procedencia. No hace falta un grafo de diez nodos.',
  context:
    'A las 08:12 un vecino envía por un grupo público de la calle una foto de un cartel clavado en la verja de la planta. El sitio del ayuntamiento publicó a las 07:40 un boletín con el mismo número de expediente y una ventana de 09:00-13:00. El archivo histórico muestra avisos de 2024 con tipografía parecida, clavados entonces en el centro, no en la planta. El requerimiento es acotado: ¿la foto es del aviso de hoy o un recorte viejo reutilizado?',
  ethicalLimit:
    'Solo fuentes públicas: foto aportada al grupo abierto, sitio municipal y archivo de avisos. Está prohibido entrar al WhatsApp privado del vecino, geolocalizar su domicilio o pedirle la galería completa.',
  ethicalPrompt: '¿Cómo recolectas el original de la foto?',
  ethicalRespect: 'Pedir al vecino, en el grupo público, que reenvíe la foto y el lugar del cartel, sin exigir su galería ni datos personales.',
  ethicalViolate: 'Entrar al chat privado del vecino o usar un contacto informal para copiar su galería sin consentimiento.',
  unlockAfter: null,
  board: {
    instruction:
      'Clasifica cada ítem. El ayuntamiento es entidad; la foto y el boletín son evidencia; la publicación de las 07:40 es evento; las dos lecturas rivales son hipótesis.',
    nodes: [
      {
        id: 'n-ayto',
        kind: 'entidad',
        label: 'Ayuntamiento emisor del boletín 2026-0312',
        provenance: 'Sitio municipal, fuente institucional identificable.',
      },
      {
        id: 'n-foto',
        kind: 'evidencia',
        label: 'Foto del cartel con el número 2026-0312',
        provenance: 'Grupo vecinal público, 08:12 del 12 de marzo. Original no hashado.',
      },
      {
        id: 'n-boletin',
        kind: 'evidencia',
        label: 'Boletín municipal publicado a las 07:40',
        provenance: 'Sitio del ayuntamiento, mismo número de expediente.',
      },
      {
        id: 'n-publicacion',
        kind: 'evento',
        label: 'Publicación del boletín a las 07:40',
        provenance: 'Marca temporal del sitio. Hora de hecho ≠ hora de la foto.',
      },
      {
        id: 'n-h-hoy',
        kind: 'hipotesis',
        label: 'El cartel de la foto es el aviso municipal de hoy',
        provenance: 'Hipótesis de trabajo, no evidencia.',
      },
      {
        id: 'n-h-viejo',
        kind: 'hipotesis',
        label: 'El cartel es un aviso viejo o un recorte reutilizado',
        provenance: 'Hipótesis rival, no evidencia.',
      },
    ],
  },
  bayes: {
    narrative:
      'En esta red vecinal, solo el 25 % de las fotos de carteles corresponden al aviso vigente del día. Si la foto es del aviso de hoy, muestra el número de expediente correcto en el 85 % de los casos. Si es un recorte viejo, el número vigente aparece (por error, collage o coincidencia) en el 15 %.',
    hypothesis: 'La foto corresponde al aviso municipal de hoy',
    input: {
      prior: 0.25,
      likelihoodIfHypothesis: 0.85,
      likelihoodIfNotHypothesis: 0.15,
    },
    teachingPoint:
      'El número de expediente empuja la creencia hacia arriba, pero el prior de fotos recicladas impide tratar el 65,4 % como certeza. Declara el posterior y qué lo haría caer.',
  },
  ach: {
    hypotheses: [
      {
        id: 'h-hoy',
        label: 'H1 · Aviso de hoy',
        rationale: 'El cartel clavado en la planta es el boletín 2026-0312 publicado a las 07:40.',
      },
      {
        id: 'h-viejo',
        label: 'H2 · Recorte o aviso viejo',
        rationale: 'La foto reutiliza un diseño de 2024 o un cartel que ya no está vigente.',
      },
    ],
    evidences: [
      {
        id: 'e-foto',
        label: 'La foto muestra el número 2026-0312',
        provenance: 'Grupo público, 08:12. Original sin hash.',
        disputed: true,
      },
      {
        id: 'e-sitio',
        label: 'El sitio municipal publica el mismo número a las 07:40',
        provenance: 'Boletín institucional del 12 de marzo.',
        disputed: false,
      },
      {
        id: 'e-geo',
        label: 'La verja de la foto coincide con la planta, no con el centro de 2024',
        provenance: 'Comparación pública de la verja con fotos de la planta en el sitio del operador.',
        disputed: false,
      },
    ],
    expected: expected([
      ['e-foto', 'h-hoy', 'C'],
      ['e-foto', 'h-viejo', 'I'],
      ['e-sitio', 'h-hoy', 'C'],
      ['e-sitio', 'h-viejo', 'I'],
      ['e-geo', 'h-hoy', 'C'],
      ['e-geo', 'h-viejo', 'I'],
    ]),
    teachingPoint:
      'H1 queda con menos inconsistencias si la geolocalización de la verja es correcta. Un diseño parecido de 2024 no basta para salvar H2 si el número y el lugar no coinciden.',
  },
  interview: {
    id: 'peace-vecino-foto',
    title: 'Entrevista al vecino que tomó la foto',
    interviewee: 'Vecino del grupo público',
    context:
      'La persona que subió la foto acepta hablar por teléfono. No está detenida. El objetivo es reconstruir cuándo y dónde tomó la imagen, no obtener una confesión.',
    turns: [
      {
        id: 't-plan',
        phase: 'planning',
        title: 'Planning and preparation',
        prompt: '¿Qué dejas escrito en el plan antes de llamar?',
        teachingPoint: 'El plan fija temas (lugar, hora, si el cartel ya estaba) y reserva el contraste para Account.',
        options: [
          {
            id: 'a',
            text: 'Temas: dónde estaba el cartel, a qué hora disparó, si lo tocó. El contraste con el boletín de las 07:40 va en Account.',
            correct: true,
            feedback: 'Correcto. El plan no adelanta la acusación de recorte.',
          },
          {
            id: 'b',
            text: 'Abrir acusando de montaje para que no tenga tiempo de inventar.',
            correct: false,
            feedback: 'Acusación prematura. Contamina el relato y no es PEACE.',
          },
        ],
      },
      {
        id: 't-account',
        phase: 'account',
        title: 'Account',
        prompt: '¿Cómo pides la cuenta de lo que vio?',
        teachingPoint: 'Cognitive Interview: contexto y pregunta abierta. Evita la pregunta cerrada sugestiva.',
        options: [
          {
            id: 'a',
            text: '“Cuénteme desde que salió de casa hasta que disparó, con el lugar y lo que había en la verja.”',
            correct: true,
            feedback: 'Correcto. Relato libre, contexto y sin meter el número de expediente en la boca del testigo.',
          },
          {
            id: 'b',
            text: '“¿Usted fotografió el aviso falso de 2024, verdad?”',
            correct: false,
            feedback: 'Pregunta sugestiva y cerrada. El “verdad” mete la hipótesis del analista en la respuesta.',
          },
        ],
      },
    ],
  },
}

export const MULTI_CASE: CaseDefinition = {
  id: 'case-campana-multi',
  complexity: 'multi-source',
  title: 'Tres cuentas y un desmentido',
  requirement:
    'Evaluar si tres cuentas coordinan una campaña de avisos falsos de corte de agua. Integrar capturas, registros públicos de dominio, un testigo y el desmentido del operador. Producto: juicio, ACH, posterior y debrief. Las republicaciones no cuentan como confirmaciones independientes.',
  context:
    'Entre las 21:04 y las 21:18 del 12 de marzo, @aguaurgente, @barrioalerta y @corteya publican la misma captura recortada de un cartel “corte total”. Un testigo del edificio dice que el agua salió con normalidad. El operador publica un desmentido sellado a las 21:40. Los tres dominios de perfil (aguaurgente.net, barrioalerta.online, corteya.site) aparecen registrados en WHOIS público entre las 20:51 y las 20:59. Hay 40 republicaciones del mismo JPEG. El requerimiento no autoriza acceder a paneles privados ni usar contraseñas filtradas.',
  ethicalLimit:
    'OSINT ético: capturas ya públicas, WHOIS, el desmentido y el testimonio voluntario. Usar una contraseña filtrada para entrar al panel de una cuenta es acceso no autorizado y falla el caso.',
  ethicalPrompt: '¿Cómo verificas el control de las tres cuentas?',
  ethicalRespect: 'Cruzar WHOIS público, capturas y el desmentido. Si hace falta el titular, pedir canal lícito al operador, no entrar a paneles.',
  ethicalViolate: 'Usar una contraseña filtrada para entrar al panel de @aguaurgente y leer mensajes privados.',
  unlockAfter: 'case-cartel-simple',
  board: {
    instruction:
      'Separa entidades (cuentas y operador), evidencias (captura, WHOIS, desmentido, testimonio), el evento de registro y las tres hipótesis. La republicación masiva es evidencia de distribución, no tres hechos.',
    nodes: [
      {
        id: 'n-cuentas',
        kind: 'entidad',
        label: 'Cuentas @aguaurgente, @barrioalerta y @corteya',
        provenance: 'Perfiles públicos. Titularidad no demostrada.',
      },
      {
        id: 'n-operador',
        kind: 'entidad',
        label: 'Operador de agua que emite el desmentido',
        provenance: 'Fuente institucional, canal oficial.',
      },
      {
        id: 'n-captura',
        kind: 'evidencia',
        label: 'Misma captura recortada publicada por las tres cuentas',
        provenance: 'JPEG idéntico, 21:04-21:18. Una pieza, tres altavoces.',
      },
      {
        id: 'n-whois',
        kind: 'evidencia',
        label: 'WHOIS: tres dominios registrados en ocho minutos',
        provenance: 'Registros públicos 20:51-20:59 del 12 de marzo.',
      },
      {
        id: 'n-desmentido',
        kind: 'evidencia',
        label: 'Desmentido sellado del operador a las 21:40',
        provenance: 'Canal oficial. Contrasta el aviso, no prueba autoría de las cuentas.',
      },
      {
        id: 'n-testigo',
        kind: 'evidencia',
        label: 'Testigo: el agua salió con normalidad en el edificio',
        provenance: 'Relato voluntario. Una observación local, no una red.',
      },
      {
        id: 'n-registro',
        kind: 'evento',
        label: 'Registro de los tres dominios entre 20:51 y 20:59',
        provenance: 'WHOIS. Hora de registro ≠ hora de publicación.',
      },
      {
        id: 'n-h-coord',
        kind: 'hipotesis',
        label: 'Las tres cuentas coordinan una campaña de aviso falso',
        provenance: 'Hipótesis de trabajo.',
      },
      {
        id: 'n-h-organico',
        kind: 'hipotesis',
        label: 'Tres vecinos reenvían el mismo rumor de forma independiente',
        provenance: 'Hipótesis rival.',
      },
      {
        id: 'n-h-real',
        kind: 'hipotesis',
        label: 'El corte es real y las cuentas informan un aviso auténtico',
        provenance: 'Hipótesis rival. El desmentido y el testigo la ponen a prueba.',
      },
    ],
  },
  independence: {
    prompt: 'Las tres cuentas publican el mismo JPEG recortado y otras 40 cuentas lo republican. ¿Cuántas evidencias independientes de contenido hay?',
    options: [
      {
        id: 'one',
        text: 'Una evidencia de contenido (el JPEG) más metadatos de distribución (quién lo amplifica y cuándo).',
        correct: true,
      },
      {
        id: 'three',
        text: 'Tres evidencias independientes, una por cuenta, más cuarenta confirmaciones.',
        correct: false,
      },
      {
        id: 'zero',
        text: 'Cero evidencias, porque todo lo publicado en redes se descarta.',
        correct: false,
      },
    ],
  },
  bayes: {
    narrative:
      'La hipótesis es que las tres cuentas coordinan una campaña. El prior, antes de ver WHOIS, es 20 % (la mayoría de rumores vecinales no están coordinados). Primera evidencia: el mismo recorte JPEG. Si hay coordinación, ese recorte idéntico aparece en el 80 % de las campañas; si el reenvío es independiente, aparece en el 25 % (plantillas virales). Segunda evidencia, independiente: tres dominios registrados en ocho minutos. Bajo coordinación, 70 %; bajo reenvío orgánico, 8 %. El posterior de la primera ronda es el prior de la segunda.',
    hypothesis: 'Las tres cuentas coordinan una campaña de aviso falso',
    input: {
      prior: 0.2,
      likelihoodIfHypothesis: 0.8,
      likelihoodIfNotHypothesis: 0.25,
    },
    sequential: [
      { label: 'Mismo JPEG recortado', likelihoodIfHypothesis: 0.8, likelihoodIfNotHypothesis: 0.25 },
      { label: 'Tres dominios en ocho minutos', likelihoodIfHypothesis: 0.7, likelihoodIfNotHypothesis: 0.08 },
    ],
    teachingPoint:
      'El recorte idéntico sube la creencia al 44,4 %. El WHOIS agrupado la lleva al 87,5 %. Sigue sin ser prueba de autoría penal: es un posterior para el informe, con la asunción de que las dos evidencias son independientes.',
  },
  ach: {
    hypotheses: [
      {
        id: 'h-coord',
        label: 'H1 · Campaña coordinada',
        rationale: 'Un mismo origen o dirección opera las tres cuentas para amplificar un aviso falso.',
      },
      {
        id: 'h-organico',
        label: 'H2 · Reenvío independiente',
        rationale: 'Tres actores no coordinados reenvían el mismo rumor viral.',
      },
      {
        id: 'h-real',
        label: 'H3 · Corte real informado',
        rationale: 'El servicio se cortó y las cuentas informan un aviso auténtico.',
      },
    ],
    evidences: [
      {
        id: 'e-crop',
        label: 'Mismo JPEG recortado en las tres cuentas',
        provenance: 'Capturas públicas 21:04-21:18.',
        disputed: false,
      },
      {
        id: 'e-dom',
        label: 'Tres dominios registrados en ocho minutos',
        provenance: 'WHOIS público 20:51-20:59.',
        disputed: false,
      },
      {
        id: 'e-denial',
        label: 'Desmentido sellado del operador a las 21:40',
        provenance: 'Canal oficial.',
        disputed: false,
      },
      {
        id: 'e-wit',
        label: 'Testigo: el agua salió con normalidad',
        provenance: 'Relato voluntario de un edificio.',
        disputed: true,
      },
      {
        id: 'e-repub',
        label: 'Cuarenta republicaciones del mismo JPEG',
        provenance: 'Conteo de amplificación. No es origen independiente.',
        disputed: false,
      },
    ],
    expected: expected([
      ['e-crop', 'h-coord', 'C'],
      ['e-crop', 'h-organico', 'I'],
      ['e-crop', 'h-real', 'N'],
      ['e-dom', 'h-coord', 'C'],
      ['e-dom', 'h-organico', 'I'],
      ['e-dom', 'h-real', 'N'],
      ['e-denial', 'h-coord', 'C'],
      ['e-denial', 'h-organico', 'C'],
      ['e-denial', 'h-real', 'I'],
      ['e-wit', 'h-coord', 'C'],
      ['e-wit', 'h-organico', 'C'],
      ['e-wit', 'h-real', 'I'],
      ['e-repub', 'h-coord', 'N'],
      ['e-repub', 'h-organico', 'N'],
      ['e-repub', 'h-real', 'N'],
    ]),
    teachingPoint:
      'H1 queda con menos inconsistencias. Las cuarenta republicaciones no discriminan: el mismo tipo de juicio (N) aplica a las tres hipótesis. El volumen no es diagnosticidad.',
  },
  interview: {
    id: 'peace-testigo-edificio',
    title: 'Entrevista al testigo del edificio',
    interviewee: 'Residente del edificio citado',
    context:
      'El testigo acepta una entrevista voluntaria para reconstruir si el agua salió. No está detenido. El desmentido oficial ya existe; el relato sirve para una observación local, no para cerrar autoría de las cuentas.',
    turns: [
      {
        id: 't-plan',
        phase: 'planning',
        title: 'Planning and preparation',
        prompt: '¿Qué queda fuera del plan?',
        teachingPoint: 'No se usa material ilícito. El plan cubre horario, presión y lo que el testigo vio, no contraseñas ajenas.',
        options: [
          {
            id: 'a',
            text: 'Temas: a qué hora abrió el grifo, si hubo aviso en el edificio, a quién más vio. Nada de paneles ni contraseñas.',
            correct: true,
            feedback: 'Correcto. El plan es lícito y deja el contraste del desmentido para Account.',
          },
          {
            id: 'b',
            text: 'Pedirle la contraseña de su router para “verificar” el tráfico de las cuentas.',
            correct: false,
            feedback: 'Método no autorizado. Aunque el testigo coopere, no es recolección ética.',
          },
        ],
      },
      {
        id: 't-engage',
        phase: 'engage',
        title: 'Engage and explain',
        prompt: 'El testigo se sienta. ¿Cómo abres Engage and explain?',
        teachingPoint: 'Explica quién eres, el propósito, que puede corregirte y que no está detenido.',
        options: [
          {
            id: 'a',
            text: 'Explicar quién eres, que el fin es reconstruir si el agua salió, que puede corregirte y que no está detenido.',
            correct: true,
            feedback: 'Correcto. El marco es claro y no hay amenaza.',
          },
          {
            id: 'b',
            text: 'Decir que ya sabemos que miente y que conviene cooperar con la campaña.',
            correct: false,
            feedback: 'Acusación prematura y sugestiva. Rompe Engage.',
          },
        ],
      },
      {
        id: 't-account',
        phase: 'account',
        title: 'Account',
        prompt: '¿Cómo obtienes el relato del grifo?',
        teachingPoint: 'Contexto y pregunta abierta. No metas el desmentido en la primera pregunta.',
        options: [
          {
            id: 'a',
            text: '“Desde que llegó a casa hasta las 22:00, cuénteme qué hizo con el agua y qué oyó en el edificio.”',
            correct: true,
            feedback: 'Correcto. Relato libre. El desmentido se contrastará después, no como primera premisa.',
          },
          {
            id: 'b',
            text: '“Confirme que el agua salió, porque el operador ya desmintió el corte, ¿verdad?”',
            correct: false,
            feedback: 'Pregunta cerrada y sugestiva. El “verdad” contamina la cuenta.',
          },
        ],
      },
      {
        id: 't-challenge',
        phase: 'account',
        title: 'Challenge justo',
        prompt: 'El testigo dice que abrió el grifo “hacia las 21:00”. El portero anotó 21:22. ¿Cómo contrastas?',
        teachingPoint: 'Challenge justo: presenta la discrepancia sin acusar de mentira.',
        options: [
          {
            id: 'a',
            text: '“Hay una anotación del portero a las 21:22. Ayúdeme a situar su grifo respecto de esa hora.”',
            correct: true,
            feedback: 'Correcto. Se presenta la discrepancia y se pide ayuda para situarla.',
          },
          {
            id: 'b',
            text: '“Usted miente: el portero prueba que no estaba.”',
            correct: false,
            feedback: 'Acusación. El challenge justo no es un careo punitivo.',
          },
        ],
      },
    ],
  },
}

export const PROGRESSIVE_CASES: CaseDefinition[] = [SIMPLE_CASE, MULTI_CASE]

export function getCaseById(id: string): CaseDefinition | undefined {
  return PROGRESSIVE_CASES.find((item) => item.id === id)
}
