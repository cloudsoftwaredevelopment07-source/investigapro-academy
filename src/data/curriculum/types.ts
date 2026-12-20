export type CompetencyDimensionId =
  | 'theory'
  | 'collection'
  | 'organization'
  | 'analysis'
  | 'ethics'

export interface LessonExample {
  title: string
  body: string
}

export interface LessonTerm {
  term: string
  definition: string
}

export interface Lesson {
  id: string
  code: string
  moduleId: string
  title: string
  durationMinutes: number
  objectives: string[]
  content: string[]
  examples: LessonExample[]
  keyTerms: LessonTerm[]
  masteryCriteria: string[]
  competencyFocus: CompetencyDimensionId[]
}

export interface CurriculumLaboratory {
  title: string
  description: string
  masteryCriteria: string[]
}

export interface CurriculumModule {
  id: string
  code: string
  title: string
  level: string
  summary: string
  laboratory: CurriculumLaboratory
  lessons: Lesson[]
}
