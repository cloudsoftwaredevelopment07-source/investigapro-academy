import { db } from './db'
import type { AssociationMatrix, EvidenceBoard, TimelineBoard } from './organization'
import { createSeedBoard, createSeedMatrix, createSeedTimeline } from '../data/organization'

function parsePayload<T>(payload: string): T {
  return JSON.parse(payload) as T
}

export async function loadBoard(): Promise<EvidenceBoard> {
  const stored = await db.organizationBoards.get('board-aviso-vecinal')
  if (!stored) return createSeedBoard()
  return parsePayload<EvidenceBoard>(stored.payload)
}

export async function saveBoard(board: EvidenceBoard): Promise<EvidenceBoard> {
  const next = { ...board, updatedAt: new Date().toISOString() }
  await db.organizationBoards.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}

export async function loadTimeline(): Promise<TimelineBoard> {
  const stored = await db.organizationTimelines.get('timeline-aviso-vecinal')
  if (!stored) return createSeedTimeline()
  return parsePayload<TimelineBoard>(stored.payload)
}

export async function saveTimeline(timeline: TimelineBoard): Promise<TimelineBoard> {
  const next = { ...timeline, updatedAt: new Date().toISOString() }
  await db.organizationTimelines.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}

export async function loadMatrix(): Promise<AssociationMatrix> {
  const stored = await db.organizationMatrices.get('matrix-aviso-vecinal')
  if (!stored) return createSeedMatrix()
  return parsePayload<AssociationMatrix>(stored.payload)
}

export async function saveMatrix(matrix: AssociationMatrix): Promise<AssociationMatrix> {
  const next = { ...matrix, updatedAt: new Date().toISOString() }
  await db.organizationMatrices.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}
