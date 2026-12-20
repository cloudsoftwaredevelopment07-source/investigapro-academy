import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { setRating } from '../core/ach'
import { recordAnswer } from '../core/peace'
import { loadAch, loadAssumptions, loadPeace, saveAch, saveAssumptions, savePeace } from '../core/analysisStore'
import { createSeedAch, createSeedAssumptions, createSeedPeaceSession } from '../data/analysis'

describe('persistencia local de análisis y entrevista', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('guarda ACH, asunciones y la sesión PEACE en Dexie v6', async () => {
    const ach = setRating(createSeedAch(), 'e2', 'h1', 'I')
    await saveAch(ach)
    const assumptions = createSeedAssumptions()
    assumptions.items[0]!.breakIndicator = 'Un sello del boletín que no coincida con el archivo oficial.'
    await saveAssumptions(assumptions)
    const peace = recordAnswer(createSeedPeaceSession(), 't-plan', 'a')
    await savePeace(peace)

    await expect(loadAch()).resolves.toMatchObject({
      cells: expect.objectContaining({ 'e2|h1': 'I' }),
    })
    await expect(loadAssumptions()).resolves.toMatchObject({
      items: expect.arrayContaining([
        expect.objectContaining({ breakIndicator: expect.stringMatching(/sello/) }),
      ]),
    })
    await expect(loadPeace()).resolves.toMatchObject({
      answers: { 't-plan': 'a' },
    })
  })
})
