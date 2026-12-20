import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { moveNode, setCell } from '../core/organization'
import { loadBoard, loadMatrix, loadTimeline, saveBoard, saveMatrix, saveTimeline } from '../core/organizationStore'
import { createSeedBoard, createSeedMatrix, createSeedTimeline } from '../data/organization'

describe('persistencia local de organización', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('guarda el tablero, el timeline y la matriz en Dexie v5', async () => {
    const board = moveNode(createSeedBoard(), 'evi-boletin', 'evidencia')
    await saveBoard(board)
    const timeline = createSeedTimeline()
    timeline.gapNotes['gap-tl-salida-tl-corte'] = 'Pedir peajes y cámaras públicas entre 16:10 y 21:04.'
    await saveTimeline(timeline)
    const matrix = setCell(createSeedMatrix(), 'cuenta', 'clon', 'coincidencia')
    await saveMatrix(matrix)

    await expect(loadBoard()).resolves.toMatchObject({
      nodes: expect.arrayContaining([expect.objectContaining({ id: 'evi-boletin', zone: 'evidencia' })]),
    })
    await expect(loadTimeline()).resolves.toMatchObject({
      gapNotes: { 'gap-tl-salida-tl-corte': 'Pedir peajes y cámaras públicas entre 16:10 y 21:04.' },
    })
    await expect(loadMatrix()).resolves.toMatchObject({
      cells: expect.objectContaining({ 'cuenta|clon': 'coincidencia' }),
    })
  })
})
