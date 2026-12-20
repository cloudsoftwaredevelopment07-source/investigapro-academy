import { db, type LessonProgressRecord, type LessonProgressStatus } from './db'
import { getAllLessons, getLessonById, getModuleById } from '../data/curriculum'

export interface ModuleProgressSummary {
  moduleId: string
  totalLessons: number
  completedLessons: number
  inProgressLessons: number
  percent: number
}

export async function listLessonProgress(): Promise<LessonProgressRecord[]> {
  return db.lessonProgress.toArray()
}

export async function getLessonProgress(lessonId: string): Promise<LessonProgressRecord | undefined> {
  return db.lessonProgress.get(lessonId)
}

export async function markLessonStarted(lessonId: string): Promise<LessonProgressRecord> {
  const lesson = getLessonById(lessonId)
  if (!lesson) {
    throw new Error(`Lección desconocida: ${lessonId}`)
  }

  const existing = await db.lessonProgress.get(lessonId)
  if (existing?.status === 'completed') {
    return existing
  }

  const record: LessonProgressRecord = {
    lessonId,
    moduleId: lesson.moduleId,
    status: 'in_progress',
    updatedAt: new Date().toISOString(),
    completedAt: existing?.completedAt ?? null,
  }
  await db.lessonProgress.put(record)
  return record
}

export async function markLessonCompleted(lessonId: string): Promise<LessonProgressRecord> {
  const lesson = getLessonById(lessonId)
  if (!lesson) {
    throw new Error(`Lección desconocida: ${lessonId}`)
  }

  const now = new Date().toISOString()
  const record: LessonProgressRecord = {
    lessonId,
    moduleId: lesson.moduleId,
    status: 'completed',
    updatedAt: now,
    completedAt: now,
  }
  await db.lessonProgress.put(record)
  return record
}

export function summarizeModuleProgress(
  moduleId: string,
  records: LessonProgressRecord[],
): ModuleProgressSummary {
  const curriculumModule = getModuleById(moduleId)
  const totalLessons = curriculumModule?.lessons.length ?? 0
  const moduleRecords = records.filter((record) => record.moduleId === moduleId)
  const completedLessons = moduleRecords.filter((record) => record.status === 'completed').length
  const inProgressLessons = moduleRecords.filter((record) => record.status === 'in_progress').length
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)

  return {
    moduleId,
    totalLessons,
    completedLessons,
    inProgressLessons,
    percent,
  }
}

export function summarizeOverallProgress(records: LessonProgressRecord[]): {
  totalLessons: number
  completedLessons: number
  percent: number
} {
  const totalLessons = getAllLessons().length
  const completedLessons = records.filter((record) => record.status === 'completed').length
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)
  return { totalLessons, completedLessons, percent }
}

export function statusForLesson(
  lessonId: string,
  records: LessonProgressRecord[],
): LessonProgressStatus {
  return records.find((record) => record.lessonId === lessonId)?.status ?? 'unread'
}
