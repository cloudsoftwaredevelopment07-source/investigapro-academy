import { create } from 'zustand'
import type { Certificate } from '../core/certificate'
import type { ExamGrade } from '../core/exam'
import {
  loadCertificates,
  loadExamAttempts,
  loadHolderName,
  saveCertificate,
  saveExamAttempt,
  saveHolderName,
} from '../core/certificationStore'

interface CertificationState {
  attempts: ExamGrade[]
  certificates: Certificate[]
  holderName: string
  loaded: boolean
  loadAll: () => Promise<void>
  submitExam: (grade: ExamGrade) => Promise<ExamGrade>
  issueCertificate: (certificate: Certificate) => Promise<Certificate>
  setHolderName: (name: string) => Promise<void>
}

export const useCertificationStore = create<CertificationState>((set, get) => ({
  attempts: [],
  certificates: [],
  holderName: '',
  loaded: false,
  loadAll: async () => {
    const [attempts, certificates, holderName] = await Promise.all([
      loadExamAttempts(),
      loadCertificates(),
      loadHolderName(),
    ])
    set({ attempts, certificates, holderName, loaded: true })
  },
  submitExam: async (grade) => {
    const saved = await saveExamAttempt(grade)
    set({ attempts: [saved, ...get().attempts] })
    return saved
  },
  issueCertificate: async (certificate) => {
    const saved = await saveCertificate(certificate)
    set({ certificates: [saved, ...get().certificates.filter((item) => item.id !== saved.id)] })
    return saved
  },
  setHolderName: async (name) => {
    await saveHolderName(name)
    set({ holderName: name })
  },
}))
