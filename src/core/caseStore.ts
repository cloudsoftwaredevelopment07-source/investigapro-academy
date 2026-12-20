import { db } from './db'
import { createEmptyRun, type CaseRun } from './cases'
import { PROGRESSIVE_CASES } from '../data/cases'

function parsePayload<T>(payload: string): T {
  return JSON.parse(payload) as T
}

export async function loadCaseRun(caseId: string): Promise<CaseRun> {
  const stored = await db.caseRuns.get(caseId)
  if (!stored) return createEmptyRun(caseId)
  return parsePayload<CaseRun>(stored.payload)
}

export async function saveCaseRun(run: CaseRun): Promise<CaseRun> {
  const next = { ...run, updatedAt: new Date().toISOString() }
  await db.caseRuns.put({
    id: next.caseId,
    updatedAt: next.updatedAt,
    payload: JSON.stringify(next),
  })
  return next
}

export async function loadAllCaseRuns(): Promise<CaseRun[]> {
  const stored = await db.caseRuns.toArray()
  if (stored.length === 0) {
    return PROGRESSIVE_CASES.map((item) => createEmptyRun(item.id))
  }
  const byId = new Map(stored.map((record) => [record.id, parsePayload<CaseRun>(record.payload)]))
  return PROGRESSIVE_CASES.map((item) => byId.get(item.id) ?? createEmptyRun(item.id))
}
