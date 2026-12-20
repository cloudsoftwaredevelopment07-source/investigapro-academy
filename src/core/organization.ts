export const BOARD_NODE_KINDS = ['entidad', 'evidencia', 'evento', 'hipotesis'] as const
export type BoardNodeKind = (typeof BOARD_NODE_KINDS)[number]
export type BoardZone = BoardNodeKind | 'bandeja'

export const BOARD_KIND_LABELS: Record<BoardNodeKind, string> = {
  entidad: 'Entidad',
  evidencia: 'Evidencia',
  evento: 'Evento',
  hipotesis: 'Hipótesis',
}

export const LINK_STRENGTHS = [
  'corroborado',
  'inferido',
  'no_corroborado',
  'coincidencia',
  'refutado',
] as const
export type LinkStrength = (typeof LINK_STRENGTHS)[number]

export const LINK_STRENGTH_LABELS: Record<LinkStrength, string> = {
  corroborado: 'Vínculo corroborado',
  inferido: 'Vínculo inferido',
  no_corroborado: 'No corroborado',
  coincidencia: 'Coincidencia',
  refutado: 'Refutado',
}

export interface BoardNode {
  id: string
  kind: BoardNodeKind
  label: string
  provenance: string
  zone: BoardZone
}

export interface BoardLink {
  id: string
  fromId: string
  toId: string
  label: string
  strength: LinkStrength
}

export interface EvidenceBoard {
  id: string
  title: string
  nodes: BoardNode[]
  links: BoardLink[]
  updatedAt: string
}

export type TimeCertainty = 'exacta' | 'intervalo' | 'desconocida'

export interface TimelineEvent {
  id: string
  title: string
  factAt: string | null
  factEndAt: string | null
  publishedAt: string | null
  collectedAt: string | null
  certainty: TimeCertainty
  source: string
  notes: string
}

export interface TimelineBoard {
  id: string
  title: string
  events: TimelineEvent[]
  gapNotes: Record<string, string>
  updatedAt: string
}

export interface TemporalGap {
  id: string
  afterEventId: string
  beforeEventId: string
  minutes: number
  label: string
}

export const ASSOCIATION_CELLS = [
  'vacio',
  'corroborado',
  'inferido',
  'coincidencia',
  'no_corroborado',
] as const
export type AssociationCell = (typeof ASSOCIATION_CELLS)[number]

export const ASSOCIATION_CELL_LABELS: Record<AssociationCell, string> = {
  vacio: 'Sin dato',
  corroborado: 'Corroborado',
  inferido: 'Inferido',
  coincidencia: 'Coincidencia',
  no_corroborado: 'No corroborado',
}

export interface AssociationMatrix {
  id: string
  title: string
  entityIds: string[]
  entityLabels: Record<string, string>
  cells: Record<string, AssociationCell>
  updatedAt: string
}

export interface LinkAnalysisNode {
  entityId: string
  label: string
  degree: number
  corroboratedDegree: number
}

export function isBoardNodeKind(value: string): value is BoardNodeKind {
  return (BOARD_NODE_KINDS as readonly string[]).includes(value)
}

export function nodesInZone(board: EvidenceBoard, zone: BoardZone): BoardNode[] {
  return board.nodes.filter((node) => node.zone === zone)
}

export function moveNode(board: EvidenceBoard, nodeId: string, zone: BoardZone): EvidenceBoard {
  const node = board.nodes.find((item) => item.id === nodeId)
  if (!node) {
    throw new Error(`Nodo desconocido: ${nodeId}`)
  }
  if (zone !== 'bandeja' && zone !== node.kind) {
    throw new Error(
      `${node.label} es ${BOARD_KIND_LABELS[node.kind]}, no ${BOARD_KIND_LABELS[zone]}. Clasifícalo en su tipo y conserva la procedencia.`,
    )
  }
  return {
    ...board,
    nodes: board.nodes.map((item) => (item.id === nodeId ? { ...item, zone } : item)),
    updatedAt: new Date().toISOString(),
  }
}

export function addBoardLink(board: EvidenceBoard, link: Omit<BoardLink, 'id'> & { id?: string }): EvidenceBoard {
  if (link.fromId === link.toId) {
    throw new Error('Un vínculo necesita dos nodos distintos')
  }
  const ids = new Set(board.nodes.map((node) => node.id))
  if (!ids.has(link.fromId) || !ids.has(link.toId)) {
    throw new Error('El vínculo apunta a un nodo que no está en el tablero')
  }
  if (!link.label.trim()) {
    throw new Error('Todo vínculo necesita una etiqueta')
  }
  const nextLink: BoardLink = {
    id: link.id ?? `link-${board.links.length + 1}-${link.fromId}-${link.toId}`,
    fromId: link.fromId,
    toId: link.toId,
    label: link.label.trim(),
    strength: link.strength,
  }
  return {
    ...board,
    links: [...board.links, nextLink],
    updatedAt: new Date().toISOString(),
  }
}

export function boardMastery(board: EvidenceBoard): {
  placed: number
  total: number
  kindsSeparated: boolean
  unlabeledLinks: number
} {
  const placed = board.nodes.filter((node) => node.zone === node.kind).length
  const kindsSeparated = BOARD_NODE_KINDS.every((kind) =>
    board.nodes.filter((node) => node.kind === kind).every((node) => node.zone === kind),
  )
  return {
    placed,
    total: board.nodes.length,
    kindsSeparated,
    unlabeledLinks: board.links.filter((link) => !link.label.trim()).length,
  }
}

function eventSortValue(event: TimelineEvent): number {
  if (event.factAt) return Date.parse(event.factAt)
  if (event.factEndAt) return Date.parse(event.factEndAt)
  return Number.POSITIVE_INFINITY
}

export function sortTimeline(events: TimelineEvent[]): TimelineEvent[] {
  return [...events].sort((left, right) => {
    const delta = eventSortValue(left) - eventSortValue(right)
    if (delta !== 0) return delta
    return left.title.localeCompare(right.title, 'es')
  })
}

export function findTemporalGaps(events: TimelineEvent[], minGapMinutes = 90): TemporalGap[] {
  const ordered = sortTimeline(events).filter((event) => event.factAt)
  const gaps: TemporalGap[] = []
  for (let index = 0; index < ordered.length - 1; index += 1) {
    const current = ordered[index]
    const next = ordered[index + 1]
    if (!current?.factAt || !next?.factAt) continue
    const start = Date.parse(current.factEndAt ?? current.factAt)
    const end = Date.parse(next.factAt)
    const minutes = Math.round((end - start) / 60000)
    if (minutes >= minGapMinutes) {
      gaps.push({
        id: `gap-${current.id}-${next.id}`,
        afterEventId: current.id,
        beforeEventId: next.id,
        minutes,
        label: `Hueco de ${minutes} min entre “${current.title}” y “${next.title}”`,
      })
    }
  }
  return gaps
}

export function publicationUsedAsFact(event: TimelineEvent): boolean {
  return Boolean(event.publishedAt && event.factAt && event.publishedAt !== event.factAt)
}

export function cellKey(rowId: string, columnId: string): string {
  return `${rowId}|${columnId}`
}

export function getCell(matrix: AssociationMatrix, rowId: string, columnId: string): AssociationCell {
  if (rowId === columnId) return 'vacio'
  return matrix.cells[cellKey(rowId, columnId)] ?? 'vacio'
}

export function setCell(
  matrix: AssociationMatrix,
  rowId: string,
  columnId: string,
  value: AssociationCell,
): AssociationMatrix {
  if (rowId === columnId) {
    throw new Error('La diagonal de la matriz no registra un vínculo consigo misma')
  }
  if (!matrix.entityIds.includes(rowId) || !matrix.entityIds.includes(columnId)) {
    throw new Error('La celda apunta a una entidad fuera de la matriz')
  }
  return {
    ...matrix,
    cells: {
      ...matrix.cells,
      [cellKey(rowId, columnId)]: value,
      [cellKey(columnId, rowId)]: value,
    },
    updatedAt: new Date().toISOString(),
  }
}

export function analyzeLinks(matrix: AssociationMatrix): LinkAnalysisNode[] {
  return matrix.entityIds.map((entityId) => {
    let degree = 0
    let corroboratedDegree = 0
    for (const otherId of matrix.entityIds) {
      if (otherId === entityId) continue
      const cell = getCell(matrix, entityId, otherId)
      if (cell !== 'vacio') degree += 1
      if (cell === 'corroborado') corroboratedDegree += 1
    }
    return {
      entityId,
      label: matrix.entityLabels[entityId] ?? entityId,
      degree,
      corroboratedDegree,
    }
  })
}

export function emptyAssociationCount(matrix: AssociationMatrix): number {
  let empty = 0
  for (const rowId of matrix.entityIds) {
    for (const columnId of matrix.entityIds) {
      if (rowId >= columnId) continue
      if (getCell(matrix, rowId, columnId) === 'vacio') empty += 1
    }
  }
  return empty
}
