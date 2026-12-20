import { ACADEMY_NAME } from '../data/program'
import type { CompetencyIndex } from './scoring'
import type { ExamGrade } from './exam'

export interface Certificate {
  id: string
  holderName: string
  issuedAt: string
  examPercent: number
  theoryPercent: number
  practicalPercent: number
  competencyOverall: number
  recommendedMastery: boolean
  verdictLabel: string
  disclaimer: string
}

export const CERTIFICATE_DISCLAIMER =
  'Esta constancia es un reporte local de desempeño en InvestigaPro Academy. Acredita umbrales alcanzados en este dispositivo. No es un título oficial, no sustituye habilitaciones legales y no autoriza funciones reservadas ni métodos ilícitos.'

export function normalizeHolderName(raw: string): string {
  const name = raw.trim().replace(/\s+/g, ' ')
  if (!name) {
    throw new Error('Declara un nombre para la constancia. Permanece en este dispositivo.')
  }
  if (name.length > 80) {
    throw new Error('El nombre de la constancia no puede superar 80 caracteres.')
  }
  if (/[<>]/.test(name)) {
    throw new Error('El nombre no puede incluir caracteres de marcado.')
  }
  return name
}

export function canIssueCertificate(grade: ExamGrade): boolean {
  return grade.passed && !grade.ethicsFail
}

export function buildCertificate(
  holderName: string,
  grade: ExamGrade,
  competency: CompetencyIndex,
  issuedAt = new Date().toISOString(),
): Certificate {
  if (!canIssueCertificate(grade)) {
    throw new Error('No se emite constancia: el examen no está aprobado o hay un fallo ético.')
  }
  const name = normalizeHolderName(holderName)
  const day = issuedAt.slice(0, 10).replace(/-/g, '')
  const suffix = issuedAt.replace(/\D/g, '').slice(-6)
  return {
    id: `IPA-${day}-${suffix}`,
    holderName: name,
    issuedAt,
    examPercent: grade.percent,
    theoryPercent: grade.theoryPercent,
    practicalPercent: grade.practicalPercent,
    competencyOverall: competency.overall,
    recommendedMastery: competency.recommendedMastery,
    verdictLabel: grade.verdictLabel,
    disclaimer: CERTIFICATE_DISCLAIMER,
  }
}

export function certificateSummary(certificate: Certificate): string {
  return `${ACADEMY_NAME} certifica que ${certificate.holderName} aprobó el examen integrado con ${certificate.examPercent} % (teoría ${certificate.theoryPercent} %, práctica ${certificate.practicalPercent} %). Índice multidimensional: ${certificate.competencyOverall}/100.`
}
