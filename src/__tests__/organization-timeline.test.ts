import { describe, expect, it } from 'vitest'
import { findTemporalGaps, publicationUsedAsFact, sortTimeline } from '../core/organization'
import { createSeedTimeline } from '../data/organization'

describe('timeline y huecos temporales', () => {
  it('ordena por hora del hecho y deja al final la fecha desconocida', () => {
    const timeline = createSeedTimeline()
    const ordered = sortTimeline(timeline.events)
    expect(ordered[0]?.id).toBe('tl-intervalo')
    expect(ordered[ordered.length - 1]?.id).toBe('tl-desconocida')
    expect(ordered.map((event) => event.id)).toContain('tl-corte')
  })

  it('detecta el hueco entre la salida del depósito y el corte', () => {
    const gaps = findTemporalGaps(createSeedTimeline().events)
    expect(gaps.length).toBeGreaterThanOrEqual(1)
    expect(gaps.some((gap) => gap.afterEventId === 'tl-salida' && gap.beforeEventId === 'tl-corte')).toBe(true)
    expect(gaps[0]?.minutes).toBeGreaterThanOrEqual(90)
  })

  it('distingue hora de publicación y hora del hecho en el corte', () => {
    const cut = createSeedTimeline().events.find((event) => event.id === 'tl-corte')
    expect(cut).toBeDefined()
    if (!cut) return
    expect(publicationUsedAsFact(cut)).toBe(true)
    expect(cut.factAt).not.toBe(cut.collectedAt)
    expect(cut.notes).toMatch(/Tres relojes/)
  })
})
