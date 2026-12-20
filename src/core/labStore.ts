import { db, type LabId, type LabResultRecord } from './db'

export async function listLabResults(): Promise<LabResultRecord[]> {
  return db.labResults.orderBy('completedAt').reverse().toArray()
}

export async function saveLabResult(
  labId: LabId,
  scorePercent: number,
  summary: string,
): Promise<LabResultRecord> {
  const record: LabResultRecord = {
    id: `${labId}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    labId,
    scorePercent,
    completedAt: new Date().toISOString(),
    summary,
  }
  await db.labResults.put(record)
  return record
}

export function bestLabScore(results: LabResultRecord[], labId: LabId): number | null {
  const scores = results.filter((result) => result.labId === labId).map((result) => result.scorePercent)
  if (scores.length === 0) return null
  return Math.max(...scores)
}
