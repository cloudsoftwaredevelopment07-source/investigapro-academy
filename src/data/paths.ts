export const STUDY_PATH_IDS = ['fundamentos', 'avanzado', 'integral'] as const
export type StudyPathId = (typeof STUDY_PATH_IDS)[number]

export interface StudyPath {
  id: StudyPathId
  title: string
  levelLabel: string
  summary: string
  audience: string
  moduleIds: string[]
}

export const STUDY_PATHS: StudyPath[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    levelLabel: 'Nivel cero a organización',
    summary:
      'Ciclo de inteligencia, lógica y Bayes, OSINT ético con Admiralty, y organización visual. Cierra el oficio básico antes de técnicas de análisis estructurado.',
    audience: 'Quien parte de cero o necesita fijar método antes de ACH y casos.',
    moduleIds: ['m1', 'm2', 'm3', 'm4'],
  },
  {
    id: 'avanzado',
    title: 'Avanzado',
    levelLabel: 'Análisis a certificación',
    summary:
      'Microexpresiones con límites, ACH y asunciones, informes, y simulaciones de caso. Asume que el ciclo, Bayes y Admiralty ya se practicaron.',
    audience: 'Quien ya distingue requerimiento, fuente y tablero y va a análisis e integración.',
    moduleIds: ['m5', 'm6', 'm7', 'm8'],
  },
  {
    id: 'integral',
    title: 'Integral',
    levelLabel: 'Cero a élite',
    summary:
      'Los ocho módulos en orden. El progreso de Fundamentos y Avanzado cuenta aquí: las lecciones y quizzes son los mismos, cambia solo la secuencia guiada.',
    audience: 'Ruta por defecto para completar el programa y llegar a certificación.',
    moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'],
  },
]

export const DEFAULT_STUDY_PATH: StudyPathId = 'integral'

export function getStudyPath(id: StudyPathId): StudyPath {
  const path = STUDY_PATHS.find((item) => item.id === id)
  if (!path) {
    throw new Error(`Ruta desconocida: ${id}`)
  }
  return path
}

export function isStudyPathId(value: string): value is StudyPathId {
  return (STUDY_PATH_IDS as readonly string[]).includes(value)
}
