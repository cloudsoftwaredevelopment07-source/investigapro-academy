import { db } from './db'
import type { Certificate } from './certificate'
import type { ExamGrade } from './exam'

export async function saveExamAttempt(grade: ExamGrade): Promise<ExamGrade> {
  const submittedAt = new Date().toISOString()
  await db.examAttempts.put({
    id: `exam-${submittedAt}-${Math.random().toString(36).slice(2, 8)}`,
    percent: grade.percent,
    passed: grade.passed,
    ethicsFail: grade.ethicsFail,
    submittedAt,
    payload: JSON.stringify(grade),
  })
  return grade
}

export async function loadExamAttempts(): Promise<ExamGrade[]> {
  const rows = await db.examAttempts.orderBy('submittedAt').reverse().toArray()
  return rows.map((row) => JSON.parse(row.payload) as ExamGrade)
}

export async function saveCertificate(certificate: Certificate): Promise<Certificate> {
  await db.certificates.put({
    id: certificate.id,
    issuedAt: certificate.issuedAt,
    payload: JSON.stringify(certificate),
  })
  return certificate
}

export async function loadCertificates(): Promise<Certificate[]> {
  const rows = await db.certificates.orderBy('issuedAt').reverse().toArray()
  return rows.map((row) => JSON.parse(row.payload) as Certificate)
}

export async function loadHolderName(): Promise<string> {
  return (await db.meta.get('certificate-holder'))?.value ?? ''
}

export async function saveHolderName(name: string): Promise<void> {
  await db.meta.put({
    id: 'certificate-holder',
    value: name,
    updatedAt: new Date().toISOString(),
  })
}
