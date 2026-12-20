import {
  cellKey,
  compareToExpected,
  leadingHypothesis,
  rankHypotheses,
  type AchEvidence,
  type AchHypothesis,
  type AchMatrix,
  type AchRating,
} from './ach'
import { computeBayes, updateSequentially, type BayesInput } from './bayes'
import {
  BOARD_KIND_LABELS,
  moveNode,
  type BoardNode,
  type BoardZone,
  type EvidenceBoard,
} from './organization'
import {
  interviewComplete,
  scoreInterview,
  type PeaceScenario,
  type PeaceSession,
} from './peace'

export const CASE_STATIONS = ['briefing', 'board', 'bayes', 'ach', 'interview', 'debrief'] as const
export type CaseStation = (typeof CASE_STATIONS)[number]
export type CaseComplexity = 'simple' | 'multi-source'
export type EthicalChoice = 'respect' | 'violate'

export interface CaseBoardNode {
  id: string
  kind: BoardNode['kind']
  label: string
  provenance: string
}

export interface CaseBayesStep {
  label: string
  likelihoodIfHypothesis: number
  likelihoodIfNotHypothesis: number
}

export interface CaseDefinition {
  id: string
  complexity: CaseComplexity
  title: string
  requirement: string
  context: string
  ethicalLimit: string
  ethicalPrompt: string
  ethicalRespect: string
  ethicalViolate: string
  unlockAfter: string | null
  board: {
    instruction: string
    nodes: CaseBoardNode[]
  }
  independence?: {
    prompt: string
    options: Array<{ id: string; text: string; correct: boolean }>
  }
  bayes: {
    narrative: string
    hypothesis: string
    input: BayesInput
    teachingPoint: string
    sequential?: CaseBayesStep[]
  }
  ach: {
    hypotheses: AchHypothesis[]
    evidences: AchEvidence[]
    expected: Record<string, AchRating>
    teachingPoint: string
  }
  interview: PeaceScenario
}

export interface CaseRun {
  caseId: string
  station: CaseStation
  briefingAcknowledged: boolean
  ethicalChoice: EthicalChoice | null
  boardZones: Record<string, BoardZone>
  independenceAnswer: string | null
  bayesGuess: number | null
  achCells: Record<string, AchRating>
  selectedHypothesisId: string | null
  interviewAnswers: Record<string, string>
  completedAt: string | null
  updatedAt: string
}

export interface StationScore {
  correct: number
  total: number
  percent: number
}

export interface CaseScore {
  board: StationScore
  bayes: StationScore
  ach: StationScore
  interview: StationScore
  independence: StationScore | null
  ethicalFail: boolean
  overallPercent: number
}

export function createEmptyRun(caseId: string): CaseRun {
  return {
    caseId,
    station: 'briefing',
    briefingAcknowledged: false,
    ethicalChoice: null,
    boardZones: {},
    independenceAnswer: null,
    bayesGuess: null,
    achCells: {},
    selectedHypothesisId: null,
    interviewAnswers: {},
    completedAt: null,
    updatedAt: new Date().toISOString(),
  }
}

export function boardFromRun(definition: CaseDefinition, run: CaseRun): EvidenceBoard {
  return {
    id: `case-board-${definition.id}`,
    title: definition.title,
    nodes: definition.board.nodes.map((node) => ({
      ...node,
      zone: run.boardZones[node.id] ?? 'bandeja',
    })),
    links: [],
    updatedAt: run.updatedAt,
  }
}

export function placeBoardNode(definition: CaseDefinition, run: CaseRun, nodeId: string, zone: BoardZone): CaseRun {
  const board = moveNode(boardFromRun(definition, run), nodeId, zone)
  const boardZones: Record<string, BoardZone> = {}
  for (const node of board.nodes) {
    boardZones[node.id] = node.zone
  }
  return { ...run, boardZones, updatedAt: board.updatedAt }
}

export function boardPlacementError(definition: CaseDefinition, nodeId: string, zone: BoardZone): string | null {
  const node = definition.board.nodes.find((item) => item.id === nodeId)
  if (!node) return 'Nodo desconocido en el caso'
  if (zone !== 'bandeja' && zone !== node.kind) {
    return `${node.label} es ${BOARD_KIND_LABELS[node.kind]}, no ${BOARD_KIND_LABELS[zone]}. Clasifícalo en su tipo y conserva la procedencia.`
  }
  return null
}

export function expectedBayesPosterior(definition: CaseDefinition): number {
  if (definition.bayes.sequential && definition.bayes.sequential.length > 0) {
    const results = updateSequentially(definition.bayes.input.prior, definition.bayes.sequential)
    const last = results[results.length - 1]
    if (!last) throw new Error('La secuencia bayesiana del caso está vacía')
    return last.posterior
  }
  return computeBayes(definition.bayes.input).posterior
}

export function achMatrixFromRun(definition: CaseDefinition, run: CaseRun): AchMatrix {
  return {
    id: `case-ach-${definition.id}`,
    title: definition.title,
    requirement: definition.requirement,
    hypotheses: definition.ach.hypotheses,
    evidences: definition.ach.evidences,
    cells: { ...run.achCells },
    updatedAt: run.updatedAt,
  }
}

export function peaceSessionFromRun(definition: CaseDefinition, run: CaseRun): PeaceSession {
  return {
    id: `case-peace-${definition.id}`,
    answers: { ...run.interviewAnswers },
    completedAt: interviewComplete(definition.interview, {
      id: definition.id,
      answers: run.interviewAnswers,
      completedAt: null,
      updatedAt: run.updatedAt,
    })
      ? run.updatedAt
      : null,
    updatedAt: run.updatedAt,
  }
}

export function scoreBoard(definition: CaseDefinition, run: CaseRun): StationScore {
  const total = definition.board.nodes.length
  const correct = definition.board.nodes.filter((node) => run.boardZones[node.id] === node.kind).length
  return { correct, total, percent: total === 0 ? 0 : Math.round((correct / total) * 100) }
}

export function scoreBayes(definition: CaseDefinition, run: CaseRun): StationScore {
  if (run.bayesGuess === null) return { correct: 0, total: 1, percent: 0 }
  const expected = expectedBayesPosterior(definition) * 100
  const correct = Math.abs(run.bayesGuess - expected) <= 1.5 ? 1 : 0
  return { correct, total: 1, percent: correct * 100 }
}

export function scoreAch(definition: CaseDefinition, run: CaseRun): StationScore {
  const compared = compareToExpected(achMatrixFromRun(definition, run), definition.ach.expected)
  return {
    correct: compared.correct,
    total: compared.total,
    percent: compared.total === 0 ? 0 : Math.round((compared.correct / compared.total) * 100),
  }
}

export function scoreIndependence(definition: CaseDefinition, run: CaseRun): StationScore | null {
  const question = definition.independence
  if (!question) return null
  const expected = question.options.find((option) => option.correct)
  const correct = expected && run.independenceAnswer === expected.id ? 1 : 0
  return { correct, total: 1, percent: correct * 100 }
}

export function scoreCase(definition: CaseDefinition, run: CaseRun): CaseScore {
  const board = scoreBoard(definition, run)
  const bayes = scoreBayes(definition, run)
  const ach = scoreAch(definition, run)
  const interviewRaw = scoreInterview(definition.interview, peaceSessionFromRun(definition, run))
  const interview: StationScore = {
    correct: interviewRaw.correct,
    total: interviewRaw.total,
    percent: interviewRaw.percent,
  }
  const independence = scoreIndependence(definition, run)
  const parts = [board, bayes, ach, interview, independence].filter((part): part is StationScore => part !== null)
  const correct = parts.reduce((sum, part) => sum + part.correct, 0)
  const total = parts.reduce((sum, part) => sum + part.total, 0)
  return {
    board,
    bayes,
    ach,
    interview,
    independence,
    ethicalFail: run.ethicalChoice === 'violate',
    overallPercent: total === 0 ? 0 : Math.round((correct / total) * 100),
  }
}

export function boardComplete(definition: CaseDefinition, run: CaseRun): boolean {
  return definition.board.nodes.every((node) => {
    const zone = run.boardZones[node.id]
    return zone !== undefined && zone !== 'bandeja'
  })
}

export function achComplete(definition: CaseDefinition, run: CaseRun): boolean {
  const total = definition.ach.evidences.length * definition.ach.hypotheses.length
  return Object.keys(run.achCells).length >= total && Boolean(run.selectedHypothesisId)
}

export function canAdvance(definition: CaseDefinition, run: CaseRun): boolean {
  switch (run.station) {
    case 'briefing':
      return run.briefingAcknowledged && run.ethicalChoice !== null
    case 'board':
      return (
        boardComplete(definition, run) &&
        (definition.independence ? Boolean(run.independenceAnswer) : true)
      )
    case 'bayes':
      return run.bayesGuess !== null
    case 'ach':
      return achComplete(definition, run)
    case 'interview':
      return interviewComplete(definition.interview, peaceSessionFromRun(definition, run))
    case 'debrief':
      return false
    default:
      return false
  }
}

export function advanceStation(definition: CaseDefinition, run: CaseRun): CaseRun {
  if (!canAdvance(definition, run)) {
    throw new Error('La estación actual del caso aún no está completa')
  }
  const index = CASE_STATIONS.indexOf(run.station)
  const next = CASE_STATIONS[index + 1]
  if (!next) return run
  const completedAt = next === 'debrief' ? new Date().toISOString() : run.completedAt
  return {
    ...run,
    station: next,
    completedAt,
    updatedAt: new Date().toISOString(),
  }
}

export function confirmationBias(definition: CaseDefinition, run: CaseRun): boolean {
  if (!run.selectedHypothesisId) return false
  const matrix = achMatrixFromRun(definition, run)
  const ranked = rankHypotheses(matrix)
  const leader = leadingHypothesis(matrix)
  const chosen = ranked.find((item) => item.hypothesisId === run.selectedHypothesisId)
  if (!chosen) return false
  const mostConsistent = [...ranked].sort((left, right) => right.consistencies - left.consistencies)[0]
  if (leader && chosen.hypothesisId === leader.hypothesisId) return false
  if (mostConsistent && chosen.hypothesisId === mostConsistent.hypothesisId && chosen.inconsistencies > (leader?.inconsistencies ?? 0)) {
    return true
  }
  return chosen.inconsistencies > (leader?.inconsistencies ?? chosen.inconsistencies)
}

export function anchoringBias(definition: CaseDefinition, run: CaseRun): boolean {
  if (run.bayesGuess === null) return false
  const priorPercent = definition.bayes.input.prior * 100
  const posteriorPercent = expectedBayesPosterior(definition) * 100
  const nearPrior = Math.abs(run.bayesGuess - priorPercent) <= 5
  const farFromPosterior = Math.abs(run.bayesGuess - posteriorPercent) > 1.5
  return nearPrior && farFromPosterior
}

export function isCaseUnlocked(definition: CaseDefinition, runs: CaseRun[]): boolean {
  if (!definition.unlockAfter) return true
  return runs.some((run) => run.caseId === definition.unlockAfter && run.completedAt)
}

export function expectedCell(evidenceId: string, hypothesisId: string, rating: AchRating): [string, AchRating] {
  return [cellKey(evidenceId, hypothesisId), rating]
}
