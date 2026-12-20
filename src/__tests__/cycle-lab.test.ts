import { describe, expect, it } from 'vitest'
import { CYCLE_PHASES } from '../data/cycle'
import {
  currentCyclePhase,
  cycleComplete,
  emptyCycleProgress,
  recordCycleAnswer,
  scoreCycle,
  toggleEthic,
} from '../core/cycle'

describe('mapa del ciclo de inteligencia', () => {
  it('avanza fase a fase y exige el checklist ético para cerrar', () => {
    let progress = emptyCycleProgress()
    expect(currentCyclePhase(progress)?.id).toBe('planning')
    for (const phase of CYCLE_PHASES) {
      progress = recordCycleAnswer(progress, phase.id, 'a')
    }
    expect(currentCyclePhase(progress)).toBeNull()
    expect(scoreCycle(progress).percent).toBe(100)
    expect(cycleComplete(progress)).toBe(false)

    for (const item of ['public-only', 'minimize', 'stop', 'reject-gallery']) {
      progress = toggleEthic(progress, item, true)
    }
    expect(scoreCycle(progress).illicitRejected).toBe(true)
    expect(cycleComplete(progress)).toBe(true)
  })

  it('penaliza saltarse el requerimiento en planificación', () => {
    const progress = recordCycleAnswer(emptyCycleProgress(), 'planning', 'b')
    expect(scoreCycle(progress).correct).toBe(0)
  })
})
