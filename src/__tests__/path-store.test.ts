import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { loadStudyPath, saveStudyPath } from '../core/pathStore'

describe('persistencia de la ruta de estudio', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('guarda Fundamentos en Dexie v8 y lo recupera', async () => {
    await expect(loadStudyPath()).resolves.toBe('integral')
    await saveStudyPath('fundamentos')
    await expect(loadStudyPath()).resolves.toBe('fundamentos')
    const stored = await db.studyPreferences.get('current')
    expect(stored?.pathId).toBe('fundamentos')
  })
})
