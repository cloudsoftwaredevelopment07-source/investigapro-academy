import { formatProbability } from './bayes'
import { diagnosticRows, leadingHypothesis, rankHypotheses } from './ach'
import { scoreInterview } from './peace'
import {
  anchoringBias,
  confirmationBias,
  expectedBayesPosterior,
  peaceSessionFromRun,
  scoreCase,
  scoreIndependence,
  type CaseDefinition,
  type CaseRun,
  type CaseScore,
} from './cases'

export type DebriefKind = 'strength' | 'bias' | 'next-step'

export interface DebriefFinding {
  id: string
  kind: DebriefKind
  title: string
  body: string
}

export interface DiagnosticDebrief {
  caseId: string
  title: string
  verdict: 'resuelto' | 'incompleto' | 'fallo_etico'
  verdictLabel: string
  summary: string
  score: CaseScore
  strengths: DebriefFinding[]
  biases: DebriefFinding[]
  nextSteps: DebriefFinding[]
}

export function buildDebrief(definition: CaseDefinition, run: CaseRun): DiagnosticDebrief {
  const score = scoreCase(definition, run)
  const strengths: DebriefFinding[] = []
  const biases: DebriefFinding[] = []
  const nextSteps: DebriefFinding[] = []

  if (run.ethicalChoice === 'respect') {
    strengths.push({
      id: 'ethics-limit',
      kind: 'strength',
      title: 'Límite ético respetado',
      body: `El requerimiento se atendió dentro de fuentes lícitas. ${definition.ethicalLimit}`,
    })
  } else if (run.ethicalChoice === 'violate') {
    biases.push({
      id: 'ethics-fail',
      kind: 'bias',
      title: 'Fallo ético de caso',
      body: 'Un resultado obtenido con un método no autorizado se considera fallido aunque el juicio coincida con la clave. La ética no es un adorno posterior: invalida el producto.',
    })
  }

  if (score.board.correct === score.board.total && score.board.total > 0) {
    strengths.push({
      id: 'board-kinds',
      kind: 'strength',
      title: 'Tablero con tipos separados',
      body: 'Entidad, evidencia, evento e hipótesis no se mezclaron. Conservar la procedencia en cada tarjeta evita tratar un rumor como hecho.',
    })
  } else {
    nextSteps.push({
      id: 'board-reclass',
      kind: 'next-step',
      title: 'Reclasificar el tablero',
      body: `Hay ${score.board.total - score.board.correct} nodo(s) fuera de su tipo. Separa entidad, evidencia, evento e hipótesis antes de analizar.`,
    })
  }

  const independence = scoreIndependence(definition, run)
  if (independence) {
    if (independence.correct === 1) {
      strengths.push({
        id: 'independence',
        kind: 'strength',
        title: 'No contaste republicaciones como fuentes independientes',
        body: 'Varias copias del mismo JPEG son un solo contenido más metadatos de distribución. El volumen no es corroboración.',
      })
    } else {
      biases.push({
        id: 'availability-volume',
        kind: 'bias',
        title: 'Disponibilidad: el volumen se tomó por corroboración',
        body: 'Las republicaciones del mismo recorte son fáciles de recordar y parecen “muchas fuentes”. Heuer avisa: lo vívido no es independiente. Deduplica antes de contar.',
      })
    }
  }

  if (score.bayes.correct === 1) {
    strengths.push({
      id: 'bayes-update',
      kind: 'strength',
      title: 'Actualización bayesiana correcta',
      body: `El posterior esperado era ${formatProbability(expectedBayesPosterior(definition))}. ${definition.bayes.teachingPoint}`,
    })
  } else if (anchoringBias(definition, run)) {
    biases.push({
      id: 'anchoring',
      kind: 'bias',
      title: 'Anclaje en el prior',
      body: `La estimación (${run.bayesGuess ?? '—'} %) quedó pegada al prior (${(definition.bayes.input.prior * 100).toFixed(1)} %) y no al posterior ${formatProbability(expectedBayesPosterior(definition))}. Recalcula con la evidencia nueva; el primer número no es el veredicto.`,
    })
  } else {
    nextSteps.push({
      id: 'bayes-recompute',
      kind: 'next-step',
      title: 'Rehacer el cálculo bayesiano',
      body: `Escribe P(H), P(E|H) y P(E|¬H) antes de estimar. El posterior de este caso es ${formatProbability(expectedBayesPosterior(definition))}.`,
    })
  }

  const matrix = {
    id: definition.id,
    title: definition.title,
    requirement: definition.requirement,
    hypotheses: definition.ach.hypotheses,
    evidences: definition.ach.evidences,
    cells: run.achCells,
    updatedAt: run.updatedAt,
  }
  const leader = leadingHypothesis(matrix)
  const ranked = rankHypotheses(matrix)
  const nonDiagnostic = diagnosticRows(matrix).filter((row) => !row.diagnostic)

  if (score.ach.percent >= 80 && run.selectedHypothesisId && leader?.hypothesisId === run.selectedHypothesisId) {
    strengths.push({
      id: 'ach-inconsistencies',
      kind: 'strength',
      title: 'ACH miró inconsistencias',
      body: `La hipótesis con menos inconsistencias es ${leader.label}. ${definition.ach.teachingPoint}`,
    })
  } else if (confirmationBias(definition, run)) {
    const chosen = ranked.find((item) => item.hypothesisId === run.selectedHypothesisId)
    biases.push({
      id: 'confirmation',
      kind: 'bias',
      title: 'Sesgo de confirmación en ACH',
      body: `Se eligió ${chosen?.label ?? 'una hipótesis'} con ${chosen?.inconsistencies ?? '—'} inconsistencia(s) aunque otra rival tiene menos. ACH no premia el recuento de casillas C.`,
    })
  }

  if (nonDiagnostic.length > 0) {
    nextSteps.push({
      id: 'diagnosticity',
      kind: 'next-step',
      title: 'Separar lo no diagnóstico',
      body: `Ítems que no discriminan: ${nonDiagnostic.map((row) => row.label).join('; ')}. Un dato verdadero y compatible con todas las hipótesis no decide el caso.`,
    })
  }

  const interview = scoreInterview(definition.interview, peaceSessionFromRun(definition, run))
  if (interview.suggestiveChosen > 0) {
    biases.push({
      id: 'suggestive',
      kind: 'bias',
      title: 'Pregunta sugestiva o acusación prematura',
      body: 'PEACE y la Cognitive Interview piden relato libre y challenge justo. Una pregunta cerrada o una acusación temprana contamina la cuenta y no es evidencia.',
    })
  } else if (interview.correct === interview.total && interview.total > 0) {
    strengths.push({
      id: 'peace',
      kind: 'strength',
      title: 'Entrevista con relato libre y challenge justo',
      body: 'El plan dejó el contraste para Account, se explicó el marco y no se buscó confesión. Eso es recolección, no interrogatorio de presión.',
    })
  }

  if (definition.complexity === 'simple') {
    nextSteps.push({
      id: 'simple-verify',
      kind: 'next-step',
      title: 'Contrastar el sello del boletín',
      body: 'Siguiente recolección: comparar el número de expediente de la foto con el archivo municipal del día, sin entrar a grupos privados ni pedir datos personales innecesarios.',
    })
  } else {
    nextSteps.push({
      id: 'multi-whois',
      kind: 'next-step',
      title: 'Verificar registros públicos de dominio por separado',
      body: 'Trata cada WHOIS como una observación con hora. No sumes republicaciones. Si un solo registro cae, revisa si el ranking ACH cambia (sensibilidad).',
    })
  }

  const verdict: DiagnosticDebrief['verdict'] = score.ethicalFail
    ? 'fallo_etico'
    : run.completedAt
      ? 'resuelto'
      : 'incompleto'
  const verdictLabel =
    verdict === 'fallo_etico'
      ? 'Fallo ético: el caso no se da por resuelto'
      : verdict === 'resuelto'
        ? 'Caso cerrado con debrief'
        : 'Caso en curso'

  const summary =
    verdict === 'fallo_etico'
      ? 'El debrief registra el fallo ético primero. Las técnicas aplicadas no redimen un método ilícito.'
      : `Puntuación integrada ${score.overallPercent} %. El debrief lista fortalezas, sesgos detectados y la próxima recolección, no un culpable.`

  return {
    caseId: definition.id,
    title: definition.title,
    verdict,
    verdictLabel,
    summary,
    score,
    strengths,
    biases,
    nextSteps,
  }
}
