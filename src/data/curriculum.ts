import { MODULE_M1 } from './curriculum/m1'
import { MODULE_M2 } from './curriculum/m2'
import { MODULE_M3 } from './curriculum/m3'
import { MODULE_M4 } from './curriculum/m4'
import { MODULE_M5 } from './curriculum/m5'
import { MODULE_M6 } from './curriculum/m6'
import { MODULE_M7 } from './curriculum/m7'
import { MODULE_M8 } from './curriculum/m8'
import type { CurriculumModule, Lesson } from './curriculum/types'

export type {
  CompetencyDimensionId,
  CurriculumLaboratory,
  CurriculumModule,
  Lesson,
  LessonExample,
  LessonTerm,
} from './curriculum/types'

export const CURRICULUM: CurriculumModule[] = [
  MODULE_M1,
  MODULE_M2,
  MODULE_M3,
  MODULE_M4,
  MODULE_M5,
  MODULE_M6,
  MODULE_M7,
  MODULE_M8,
]

export const REQUIRED_LESSON_CODES = [
  '1.1',
  '1.2',
  '1.3',
  '1.4',
  '2.1',
  '2.2',
  '2.3',
  '2.4',
  '3.1',
  '3.2',
  '3.3',
  '4.1',
  '4.2',
  '4.3',
  '4.4',
  '5.1',
  '5.2',
  '5.3',
  '5.4',
  '5.5',
  '6.1',
  '6.2',
  '6.3',
  '7.1',
  '7.2',
  '7.3',
  '7.4',
  '8.1',
  '8.2',
  '8.3',
] as const

export function getAllLessons(): Lesson[] {
  return CURRICULUM.flatMap((module) => module.lessons)
}

export function getModuleById(moduleId: string): CurriculumModule | undefined {
  return CURRICULUM.find((module) => module.id === moduleId)
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return getAllLessons().find((lesson) => lesson.id === lessonId)
}

export function getNlpLesson(): Lesson {
  const lesson = getLessonById('m5-l5')
  if (!lesson) {
    throw new Error('La lección dedicada de PNL no está en el currículo')
  }
  return lesson
}
