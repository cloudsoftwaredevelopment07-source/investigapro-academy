import { describe, expect, it } from 'vitest'
import { analyzeLinks, emptyAssociationCount, getCell, setCell } from '../core/organization'
import { createSeedMatrix } from '../data/organization'

describe('matriz de asociación y link analysis', () => {
  it('parte con celdas vacías explícitas y un vínculo corroborado de republicación', () => {
    const matrix = createSeedMatrix()
    expect(matrix.entityIds).toHaveLength(4)
    expect(getCell(matrix, 'cuenta', 'medio')).toBe('corroborado')
    expect(getCell(matrix, 'cuenta', 'clon')).toBe('vacio')
    expect(emptyAssociationCount(matrix)).toBeGreaterThan(0)
  })

  it('actualiza la matriz de forma simétrica y rechaza la diagonal', () => {
    const matrix = setCell(createSeedMatrix(), 'cuenta', 'clon', 'coincidencia')
    expect(getCell(matrix, 'cuenta', 'clon')).toBe('coincidencia')
    expect(getCell(matrix, 'clon', 'cuenta')).toBe('coincidencia')
    expect(() => setCell(matrix, 'cuenta', 'cuenta', 'corroborado')).toThrow(/diagonal/)
  })

  it('calcula grado sin tratar la centralidad como autoría', () => {
    const analysis = analyzeLinks(createSeedMatrix())
    const media = analysis.find((node) => node.entityId === 'medio')
    const clon = analysis.find((node) => node.entityId === 'clon')
    expect(media?.degree).toBeGreaterThan(clon?.degree ?? 0)
    expect(media?.corroboratedDegree).toBe(1)
  })
})
