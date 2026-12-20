import { db } from './db'
import type { AchMatrix } from './ach'
import type { AssumptionCheck } from './assumptions'
import type { PeaceSession } from './peace'
import { createSeedAch, createSeedAssumptions, createSeedPeaceSession } from '../data/analysis'

function parsePayload<T>(payload: string): T {
  return JSON.parse(payload) as T
}

export async function loadAch(): Promise<AchMatrix> {
  const stored = await db.analysisAch.get('ach-corte-suministro')
  if (!stored) return createSeedAch()
  return parsePayload<AchMatrix>(stored.payload)
}

export async function saveAch(matrix: AchMatrix): Promise<AchMatrix> {
  const next = { ...matrix, updatedAt: new Date().toISOString() }
  await db.analysisAch.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}

export async function loadAssumptions(): Promise<AssumptionCheck> {
  const stored = await db.analysisAssumptions.get('kac-corte-suministro')
  if (!stored) return createSeedAssumptions()
  return parsePayload<AssumptionCheck>(stored.payload)
}

export async function saveAssumptions(check: AssumptionCheck): Promise<AssumptionCheck> {
  const next = { ...check, updatedAt: new Date().toISOString() }
  await db.analysisAssumptions.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}

export async function loadPeace(): Promise<PeaceSession> {
  const stored = await db.analysisInterviews.get('peace-operador')
  if (!stored) return createSeedPeaceSession()
  return parsePayload<PeaceSession>(stored.payload)
}

export async function savePeace(session: PeaceSession): Promise<PeaceSession> {
  const next = { ...session, updatedAt: new Date().toISOString() }
  await db.analysisInterviews.put({
    id: next.id,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}
