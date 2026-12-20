import { describe, expect, it } from 'vitest'
import { isWatchItem, updateAssumption, watchList } from '../core/assumptions'
import { createSeedAssumptions } from '../data/analysis'

describe('Key Assumptions Check', () => {
  it('parte de un juicio escrito y asunciones de alto impacto', () => {
    const check = createSeedAssumptions()
    expect(check.judgment.length).toBeGreaterThan(40)
    expect(check.items.length).toBeGreaterThanOrEqual(5)
    expect(watchList(check).length).toBeGreaterThanOrEqual(3)
    expect(check.items.every((item) => item.whyItMatters.length > 30)).toBe(true)
  })

  it('actualiza solidez e indicador y mantiene la vigilancia de alto impacto vulnerable', () => {
    const seed = createSeedAssumptions()
    const updated = updateAssumption(seed, 'a3', {
      solidity: 'vulnerable',
      impact: 'alto',
      breakIndicator: 'Un incidente similar anterior sin indicadores públicos, documentado por el operador.',
    })
    const item = updated.items.find((entry) => entry.id === 'a3')
    expect(item?.breakIndicator.length).toBeGreaterThan(20)
    expect(isWatchItem(item!)).toBe(true)
    expect(() => updateAssumption(seed, 'missing', { solidity: 'solida' })).toThrow(/Asunción desconocida/)
  })
})
