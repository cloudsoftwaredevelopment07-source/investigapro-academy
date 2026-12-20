import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { createEmptyRun, placeBoardNode } from '../core/cases'
import { loadAllCaseRuns, loadCaseRun, saveCaseRun } from '../core/caseStore'
import { SIMPLE_CASE } from '../data/cases'

describe('persistencia local de casos', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('guarda un recorrido de caso en Dexie v7 y lo recupera', async () => {
    const started = placeBoardNode(SIMPLE_CASE, createEmptyRun(SIMPLE_CASE.id), 'n-foto', 'evidencia')
    started.briefingAcknowledged = true
    started.ethicalChoice = 'respect'
    await saveCaseRun(started)

    await expect(loadCaseRun(SIMPLE_CASE.id)).resolves.toMatchObject({
      caseId: SIMPLE_CASE.id,
      ethicalChoice: 'respect',
      boardZones: { 'n-foto': 'evidencia' },
    })
    const all = await loadAllCaseRuns()
    expect(all).toHaveLength(2)
    expect(all.find((run) => run.caseId === SIMPLE_CASE.id)?.boardZones['n-foto']).toBe('evidencia')
  })
})
