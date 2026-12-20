import { describe, expect, it } from 'vitest'
import {
  CURRICULUM,
  REQUIRED_LESSON_CODES,
  getAllLessons,
  getNlpLesson,
} from '../data/curriculum'

const FORBIDDEN = [/\bTODO\b/, /placeholder/i, /próximamente/i, /lorem ipsum/i]

describe('currículo completo', () => {
  it('cubre los ocho módulos y todas las secciones congeladas', () => {
    expect(CURRICULUM).toHaveLength(8)
    expect(CURRICULUM.map((module) => module.id)).toEqual([
      'm1',
      'm2',
      'm3',
      'm4',
      'm5',
      'm6',
      'm7',
      'm8',
    ])

    const codes = getAllLessons().map((lesson) => lesson.code)
    expect(codes).toEqual([...REQUIRED_LESSON_CODES])
  })

  it('cada lección tiene objetivos, contenido real, ejemplos y criterio de dominio', () => {
    for (const lesson of getAllLessons()) {
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(3)
      expect(lesson.content.length).toBeGreaterThanOrEqual(4)
      expect(lesson.examples.length).toBeGreaterThanOrEqual(2)
      expect(lesson.masteryCriteria.length).toBeGreaterThanOrEqual(3)
      expect(lesson.keyTerms.length).toBeGreaterThanOrEqual(2)
      expect(lesson.content.join(' ').length).toBeGreaterThan(600)

      const blob = [
        lesson.title,
        ...lesson.objectives,
        ...lesson.content,
        ...lesson.examples.map((example) => `${example.title} ${example.body}`),
        ...lesson.masteryCriteria,
      ].join(' ')

      for (const pattern of FORBIDDEN) {
        expect(blob).not.toMatch(pattern)
      }
    }
  })

  it('incluye la lección de PNL con consenso científico y pivote a métodos validados', () => {
    const lesson = getNlpLesson()
    const text = [...lesson.content, ...lesson.examples.map((example) => example.body)].join(' ')

    expect(lesson.title).toMatch(/Programación Neurolingüística/)
    expect(text).toMatch(/acceso ocular/i)
    expect(text).toMatch(/PRS|sistema representacional preferido/i)
    expect(text).toMatch(/soporte robusto|no han encontrado soporte|insuficiencia/i)
    expect(text).toMatch(/PEACE/)
    expect(text).toMatch(/Cognitive Interview/)
    expect(text).toMatch(/escucha activa/i)
  })
})
