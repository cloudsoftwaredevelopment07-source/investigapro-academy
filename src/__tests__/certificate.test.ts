import { describe, expect, it } from 'vitest'
import { buildCertificate, canIssueCertificate, normalizeHolderName } from '../core/certificate'
import { gradeExam, perfectExamAnswers } from '../core/exam'

const competency = {
  dimensions: [],
  overall: 82,
  recommendedMastery: true,
}

describe('constancia local', () => {
  it('normaliza el nombre y emite un identificador local', () => {
    expect(normalizeHolderName('  Ana  Ruiz  ')).toBe('Ana Ruiz')
    const grade = gradeExam(perfectExamAnswers())
    expect(canIssueCertificate(grade)).toBe(true)
    const certificate = buildCertificate('Ana Ruiz', grade, competency, '2026-03-12T21:04:00.000Z')
    expect(certificate.id).toMatch(/^IPA-20260312-/)
    expect(certificate.examPercent).toBe(100)
    expect(certificate.competencyOverall).toBe(82)
    expect(certificate.disclaimer).toMatch(/No es un título oficial/)
  })

  it('rechaza emitir si hay fallo ético o el nombre está vacío', () => {
    const failed = gradeExam({ ...perfectExamAnswers(), 'p-ethics': 'a' })
    expect(canIssueCertificate(failed)).toBe(false)
    expect(() => buildCertificate('Ana Ruiz', failed, competency)).toThrow(/fallo ético/)
    expect(() => normalizeHolderName('   ')).toThrow(/nombre/)
  })
})
