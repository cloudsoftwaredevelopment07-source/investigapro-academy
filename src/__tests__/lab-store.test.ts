import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { bestLabScore, listLabResults, saveLabResult } from '../core/labStore'
import { useLabStore } from '../store/labStore'

describe('persistencia local de laboratorios', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
    useLabStore.setState({
      results: [],
      loaded: false,
    })
  })

  it('guarda resultados de Bayes, Admiralty y microexpresiones en Dexie v4', async () => {
    await saveLabResult('bayes', 100, 'Caso aviso: posterior 33.3 %')
    await saveLabResult('admiralty', 75, 'Admiralty: 3/4 pares correctos')
    await saveLabResult('microexpressions', 80, 'Microexpresiones 86 % · clusters 67 %')

    const stored = await listLabResults()
    expect(stored).toHaveLength(3)
    expect(stored.map((item) => item.labId).sort()).toEqual(['admiralty', 'bayes', 'microexpressions'])
    expect(bestLabScore(stored, 'bayes')).toBe(100)
    expect(bestLabScore(stored, 'admiralty')).toBe(75)
  })

  it('conserva el mejor resultado por laboratorio en el store', async () => {
    await useLabStore.getState().recordResult('bayes', 40, 'primer intento')
    await useLabStore.getState().recordResult('bayes', 100, 'segundo intento')

    const state = useLabStore.getState()
    expect(state.loaded).toBe(true)
    expect(state.results).toHaveLength(2)
    expect(bestLabScore(state.results, 'bayes')).toBe(100)
    expect(bestLabScore(state.results, 'microexpressions')).toBeNull()
  })
})
