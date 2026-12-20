export const ACH_RATINGS = ['C', 'I', 'N'] as const
export type AchRating = (typeof ACH_RATINGS)[number]

export const ACH_RATING_LABELS: Record<AchRating, string> = {
  C: 'Consistente',
  I: 'Inconsistente',
  N: 'Irrelevante o no aplicable',
}

export interface AchHypothesis {
  id: string
  label: string
  rationale: string
}

export interface AchEvidence {
  id: string
  label: string
  provenance: string
  disputed: boolean
}

export interface AchMatrix {
  id: string
  title: string
  requirement: string
  hypotheses: AchHypothesis[]
  evidences: AchEvidence[]
  cells: Record<string, AchRating>
  updatedAt: string
}

export interface RankedHypothesis {
  hypothesisId: string
  label: string
  inconsistencies: number
  consistencies: number
  rank: number
  tied: boolean
}

export interface DiagnosticRow {
  evidenceId: string
  label: string
  diagnostic: boolean
  ratings: AchRating[]
  reason: string
}

export function cellKey(evidenceId: string, hypothesisId: string): string {
  return `${evidenceId}|${hypothesisId}`
}

export function getRating(matrix: AchMatrix, evidenceId: string, hypothesisId: string): AchRating | null {
  return matrix.cells[cellKey(evidenceId, hypothesisId)] ?? null
}

export function setRating(
  matrix: AchMatrix,
  evidenceId: string,
  hypothesisId: string,
  rating: AchRating,
): AchMatrix {
  const evidence = matrix.evidences.some((item) => item.id === evidenceId)
  const hypothesis = matrix.hypotheses.some((item) => item.id === hypothesisId)
  if (!evidence || !hypothesis) {
    throw new Error('La celda ACH apunta a una hipótesis o evidencia inexistente')
  }
  return {
    ...matrix,
    cells: { ...matrix.cells, [cellKey(evidenceId, hypothesisId)]: rating },
    updatedAt: new Date().toISOString(),
  }
}

export function filledCellCount(matrix: AchMatrix): { filled: number; total: number } {
  const total = matrix.evidences.length * matrix.hypotheses.length
  const filled = Object.keys(matrix.cells).length
  return { filled, total }
}

export function inconsistencyCount(matrix: AchMatrix, hypothesisId: string): number {
  return matrix.evidences.filter((evidence) => getRating(matrix, evidence.id, hypothesisId) === 'I').length
}

export function consistencyCount(matrix: AchMatrix, hypothesisId: string): number {
  return matrix.evidences.filter((evidence) => getRating(matrix, evidence.id, hypothesisId) === 'C').length
}

export function rankHypotheses(matrix: AchMatrix): RankedHypothesis[] {
  const scored = matrix.hypotheses.map((hypothesis) => ({
    hypothesisId: hypothesis.id,
    label: hypothesis.label,
    inconsistencies: inconsistencyCount(matrix, hypothesis.id),
    consistencies: consistencyCount(matrix, hypothesis.id),
    rank: 0,
    tied: false,
  }))
  scored.sort((left, right) => left.inconsistencies - right.inconsistencies)
  scored.forEach((item, index) => {
    const previous = scored[index - 1]
    item.rank = previous && previous.inconsistencies === item.inconsistencies ? previous.rank : index + 1
  })
  for (const item of scored) {
    item.tied = scored.filter((other) => other.rank === item.rank).length > 1
  }
  return scored
}

export function leadingHypothesis(matrix: AchMatrix): RankedHypothesis | null {
  const ranked = rankHypotheses(matrix)
  const first = ranked[0]
  if (!first || first.tied) return null
  return first
}

export function diagnosticity(matrix: AchMatrix, evidenceId: string): DiagnosticRow {
  const evidence = matrix.evidences.find((item) => item.id === evidenceId)
  if (!evidence) {
    throw new Error(`Evidencia desconocida: ${evidenceId}`)
  }
  const ratings = matrix.hypotheses.map((hypothesis) => getRating(matrix, evidenceId, hypothesis.id) ?? 'N')
  const unique = new Set(ratings)
  const diagnostic = unique.has('C') && unique.has('I')
  return {
    evidenceId,
    label: evidence.label,
    diagnostic,
    ratings,
    reason: diagnostic
      ? 'Discrimina: es consistente con unas hipótesis e inconsistente con otras.'
      : 'No discrimina: el mismo tipo de juicio se aplica a todas las hipótesis o falta inconsistencia frente a consistencia.',
  }
}

export function diagnosticRows(matrix: AchMatrix): DiagnosticRow[] {
  return matrix.evidences.map((evidence) => diagnosticity(matrix, evidence.id))
}

export function sensitivityWithout(
  matrix: AchMatrix,
  droppedEvidenceId: string,
): { rankingChanged: boolean; beforeId: string | null; afterId: string | null } {
  const before = leadingHypothesis(matrix)
  const reduced: AchMatrix = {
    ...matrix,
    evidences: matrix.evidences.filter((evidence) => evidence.id !== droppedEvidenceId),
  }
  const after = leadingHypothesis(reduced)
  return {
    rankingChanged: before?.hypothesisId !== after?.hypothesisId,
    beforeId: before?.hypothesisId ?? null,
    afterId: after?.hypothesisId ?? null,
  }
}

export function compareToExpected(
  matrix: AchMatrix,
  expected: Record<string, AchRating>,
): { correct: number; total: number; mismatches: string[] } {
  const keys = Object.keys(expected)
  const mismatches = keys.filter((key) => matrix.cells[key] !== expected[key])
  return {
    correct: keys.length - mismatches.length,
    total: keys.length,
    mismatches,
  }
}
