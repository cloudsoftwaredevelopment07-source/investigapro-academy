import { CURRICULUM, getModuleById } from '../data/curriculum'
import { getQuizByModuleId } from '../data/quizzes'
import { DEFAULT_STUDY_PATH, getStudyPath, type StudyPath, type StudyPathId } from '../data/paths'
import { summarizeModuleProgress } from './progress'
import { bestAttemptsByModule } from './scoring'
import type { LessonProgressRecord, QuizAttemptRecord } from './db'
import type { LabId } from './db'

export type ClassroomDestination =
  | { type: 'lab'; labId: LabId }
  | { type: 'organization' }
  | { type: 'analysis' }
  | { type: 'cases' }

export interface ClassroomLabLink {
  label: string
  destination: ClassroomDestination
}

export const CLASSROOM_LABS: Record<string, ClassroomLabLink> = {
  m1: { label: 'Abrir mapa del ciclo y checklist ético', destination: { type: 'lab', labId: 'cycle' } },
  m2: { label: 'Abrir calculadora Bayesiana', destination: { type: 'lab', labId: 'bayes' } },
  m3: { label: 'Abrir grading Admiralty', destination: { type: 'lab', labId: 'admiralty' } },
  m4: { label: 'Abrir tablero, timeline y matriz', destination: { type: 'organization' } },
  m5: { label: 'Abrir entrenador de microexpresiones', destination: { type: 'lab', labId: 'microexpressions' } },
  m6: { label: 'Abrir ACH y asunciones clave', destination: { type: 'analysis' } },
  m7: { label: 'Abrir casos y debrief de informe', destination: { type: 'cases' } },
  m8: { label: 'Abrir casos integrados', destination: { type: 'cases' } },
}

export function moduleCleared(
  moduleId: string,
  records: LessonProgressRecord[],
  attempts: QuizAttemptRecord[],
): boolean {
  const summary = summarizeModuleProgress(moduleId, records)
  const lessonsDone = summary.totalLessons > 0 && summary.completedLessons === summary.totalLessons
  const quiz = getQuizByModuleId(moduleId)
  const best = bestAttemptsByModule(attempts).get(moduleId)
  const quizPassed = Boolean(quiz && best && best.passed)
  return lessonsDone || quizPassed
}

export function unlockReason(
  moduleId: string,
  path: StudyPath,
  records: LessonProgressRecord[],
  attempts: QuizAttemptRecord[],
): string | null {
  const index = path.moduleIds.indexOf(moduleId)
  if (index <= 0) return null
  const previousId = path.moduleIds[index - 1]
  if (!previousId) return null
  if (moduleCleared(previousId, records, attempts)) return null
  const previous = getModuleById(previousId)
  const code = previous?.code ?? previousId.toUpperCase()
  return `Completa las lecciones de ${code} o aprueba su quiz (80 %) para desbloquear este módulo en la ruta ${path.title}.`
}

export function isModuleUnlockedInPath(
  moduleId: string,
  pathId: StudyPathId,
  records: LessonProgressRecord[],
  attempts: QuizAttemptRecord[],
): boolean {
  const path = getStudyPath(pathId)
  if (!path.moduleIds.includes(moduleId)) return false
  return unlockReason(moduleId, path, records, attempts) === null
}

export function pathProgress(
  pathId: StudyPathId,
  records: LessonProgressRecord[],
  attempts: QuizAttemptRecord[],
): { unlocked: number; total: number; cleared: number } {
  const path = getStudyPath(pathId)
  const unlocked = path.moduleIds.filter((moduleId) =>
    isModuleUnlockedInPath(moduleId, pathId, records, attempts),
  ).length
  const cleared = path.moduleIds.filter((moduleId) => moduleCleared(moduleId, records, attempts)).length
  return { unlocked, total: path.moduleIds.length, cleared }
}

export function classroomModules(pathId: StudyPathId = DEFAULT_STUDY_PATH) {
  const path = getStudyPath(pathId)
  return path.moduleIds.map((id) => {
    const module = CURRICULUM.find((item) => item.id === id)
    if (!module) {
      throw new Error(`El módulo ${id} de la ruta no está en el currículo`)
    }
    return module
  })
}
