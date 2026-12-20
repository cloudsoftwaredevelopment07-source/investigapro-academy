import Dexie, { type Table } from 'dexie'

export interface AcademyMetaRecord {
  id: string
  value: string
  updatedAt: string
}

export type LessonProgressStatus = 'unread' | 'in_progress' | 'completed'

export interface LessonProgressRecord {
  lessonId: string
  moduleId: string
  status: LessonProgressStatus
  updatedAt: string
  completedAt: string | null
}

export interface QuizAttemptDetail {
  questionId: string
  selectedOptionId: string | null
  correct: boolean
  explanation: string
}

export interface QuizAttemptRecord {
  id: string
  moduleId: string
  percent: number
  correct: number
  total: number
  passed: boolean
  submittedAt: string
  details: QuizAttemptDetail[]
}

export type LabId = 'bayes' | 'admiralty' | 'microexpressions' | 'cycle'

export interface LabResultRecord {
  id: string
  labId: LabId
  scorePercent: number
  completedAt: string
  summary: string
}

export interface OrganizationBoardRecord {
  id: string
  updatedAt: string
  payload: string
}

export interface OrganizationTimelineRecord {
  id: string
  updatedAt: string
  payload: string
}

export interface OrganizationMatrixRecord {
  id: string
  updatedAt: string
  payload: string
}

export interface AnalysisRecord {
  id: string
  updatedAt: string
  payload: string
}

export interface CaseRunRecord {
  id: string
  updatedAt: string
  payload: string
}

export interface StudyPreferencesRecord {
  id: string
  pathId: string
  updatedAt: string
}

export interface ExamAttemptRecord {
  id: string
  percent: number
  passed: boolean
  ethicsFail: boolean
  submittedAt: string
  payload: string
}

export interface CertificateRecord {
  id: string
  issuedAt: string
  payload: string
}

export class InvestigaProDB extends Dexie {
  meta!: Table<AcademyMetaRecord, string>
  lessonProgress!: Table<LessonProgressRecord, string>
  quizAttempts!: Table<QuizAttemptRecord, string>
  labResults!: Table<LabResultRecord, string>
  organizationBoards!: Table<OrganizationBoardRecord, string>
  organizationTimelines!: Table<OrganizationTimelineRecord, string>
  organizationMatrices!: Table<OrganizationMatrixRecord, string>
  analysisAch!: Table<AnalysisRecord, string>
  analysisAssumptions!: Table<AnalysisRecord, string>
  analysisInterviews!: Table<AnalysisRecord, string>
  caseRuns!: Table<CaseRunRecord, string>
  studyPreferences!: Table<StudyPreferencesRecord, string>
  examAttempts!: Table<ExamAttemptRecord, string>
  certificates!: Table<CertificateRecord, string>

  constructor() {
    super('investigaProAcademy')
    this.version(1).stores({
      meta: 'id, updatedAt',
    })
    this.version(2).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
    })
    this.version(3).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
    })
    this.version(4).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
    })
    this.version(5).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
      organizationBoards: 'id, updatedAt',
      organizationTimelines: 'id, updatedAt',
      organizationMatrices: 'id, updatedAt',
    })
    this.version(6).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
      organizationBoards: 'id, updatedAt',
      organizationTimelines: 'id, updatedAt',
      organizationMatrices: 'id, updatedAt',
      analysisAch: 'id, updatedAt',
      analysisAssumptions: 'id, updatedAt',
      analysisInterviews: 'id, updatedAt',
    })
    this.version(7).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
      organizationBoards: 'id, updatedAt',
      organizationTimelines: 'id, updatedAt',
      organizationMatrices: 'id, updatedAt',
      analysisAch: 'id, updatedAt',
      analysisAssumptions: 'id, updatedAt',
      analysisInterviews: 'id, updatedAt',
      caseRuns: 'id, updatedAt',
    })
    this.version(8).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
      organizationBoards: 'id, updatedAt',
      organizationTimelines: 'id, updatedAt',
      organizationMatrices: 'id, updatedAt',
      analysisAch: 'id, updatedAt',
      analysisAssumptions: 'id, updatedAt',
      analysisInterviews: 'id, updatedAt',
      caseRuns: 'id, updatedAt',
      studyPreferences: 'id, pathId, updatedAt',
    })
    this.version(9).stores({
      meta: 'id, updatedAt',
      lessonProgress: 'lessonId, moduleId, status, updatedAt',
      quizAttempts: 'id, moduleId, submittedAt, passed',
      labResults: 'id, labId, completedAt',
      organizationBoards: 'id, updatedAt',
      organizationTimelines: 'id, updatedAt',
      organizationMatrices: 'id, updatedAt',
      analysisAch: 'id, updatedAt',
      analysisAssumptions: 'id, updatedAt',
      analysisInterviews: 'id, updatedAt',
      caseRuns: 'id, updatedAt',
      studyPreferences: 'id, pathId, updatedAt',
      examAttempts: 'id, submittedAt, passed',
      certificates: 'id, issuedAt',
    })
  }
}

export const db = new InvestigaProDB()

export async function openLocalStore(): Promise<void> {
  await db.open()
}

export async function writeMeta(id: string, value: string): Promise<void> {
  await db.meta.put({
    id,
    value,
    updatedAt: new Date().toISOString(),
  })
}

export async function readMeta(id: string): Promise<string | undefined> {
  const record = await db.meta.get(id)
  return record?.value
}
