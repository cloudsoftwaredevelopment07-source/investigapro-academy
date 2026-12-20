import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../core/db'
import { buildCertificate } from '../core/certificate'
import { gradeExam, perfectExamAnswers } from '../core/exam'
import { loadCertificates, loadExamAttempts, saveCertificate, saveExamAttempt } from '../core/certificationStore'

describe('persistencia de certificación', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('guarda el examen y la constancia en Dexie v9', async () => {
    const grade = gradeExam(perfectExamAnswers())
    await saveExamAttempt(grade)
    const attempts = await loadExamAttempts()
    expect(attempts[0]?.passed).toBe(true)

    const certificate = buildCertificate('Ana Ruiz', grade, {
      dimensions: [],
      overall: 80,
      recommendedMastery: true,
    })
    await saveCertificate(certificate)
    const stored = await loadCertificates()
    expect(stored[0]?.holderName).toBe('Ana Ruiz')
    expect(stored[0]?.disclaimer).toMatch(/reporte local/)
  })
})
