export type ModuleStatus = 'planned'

export interface AcademyModule {
  id: string
  code: string
  title: string
  level: string
  summary: string
  sections: string[]
  laboratory: string
  status: ModuleStatus
}

export const ACADEMY_NAME = 'InvestigaPro Academy'

export const ACADEMY_MISSION =
  'Formar a un investigador desde nivel cero hasta criterio profesional: ciclo de inteligencia, lógica, Bayes, OSINT ético, evaluación de fuentes, entrevistas basadas en evidencia, organización visual, análisis estructurado e informes.'

export const COMPETENCY_DIMENSIONS = [
  { id: 'theory', label: 'Teoría y Fundamentos', weight: 0.2 },
  { id: 'collection', label: 'Recopilación y Evaluación de Fuentes', weight: 0.2 },
  { id: 'organization', label: 'Organización y Visualización', weight: 0.2 },
  { id: 'analysis', label: 'Análisis y Razonamiento', weight: 0.2 },
  { id: 'ethics', label: 'Ética e Informes', weight: 0.2 },
] as const

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'm1',
    code: 'M1',
    title: 'Fundamentos de la Investigación y el Ciclo de Inteligencia',
    level: 'Nivel cero',
    summary:
      'Distingue investigación, información e inteligencia; recorre el ciclo completo y fija límites éticos y legales desde el primer día.',
    sections: [
      'Qué es investigación, información e inteligencia',
      'Ciclo completo de inteligencia',
      'Ética, legalidad básica y límites',
      'Hipótesis abiertas y primeros sesgos',
    ],
    laboratory: 'Mapa interactivo del ciclo y checklist ético inicial',
    status: 'planned',
  },
  {
    id: 'm2',
    code: 'M2',
    title: 'Lógica Analítica, Deducción, Inducción, Abducción y Probabilidad Bayesiana',
    level: 'Fundamentos analíticos',
    summary:
      'Entrena el razonamiento deductivo, inductivo y abductivo, detecta falacias y actualiza creencias con el teorema de Bayes.',
    sections: [
      'Deducción, inducción y abducción',
      'Falacias lógicas comunes en investigación',
      'Probabilidad básica y teorema de Bayes',
      'Actualización de creencias con nueva evidencia',
    ],
    laboratory: 'Calculadora Bayesiana interactiva con casos guiados',
    status: 'planned',
  },
  {
    id: 'm3',
    code: 'M3',
    title: 'Recopilación de Información, OSINT Ético y Evaluación de Fuentes',
    level: 'Recolección',
    summary:
      'Aplica OSINT ético, califica fuentes con el código Admiralty/NATO y conduce entrevistas PEACE con Cognitive Interview.',
    sections: [
      'OSINT ético y límites legales',
      'Código Admiralty/NATO A–F y 1–6',
      'Entrevistas PEACE y Cognitive Interview',
    ],
    laboratory: 'Grading de fuentes y simulador de entrevista scripted',
    status: 'planned',
  },
  {
    id: 'm4',
    code: 'M4',
    title: 'Organización y Visualización de Información',
    level: 'Organización',
    summary:
      'Ordena volumen de información con tableros de evidencias, timelines, matrices de asociación y link analysis.',
    sections: [
      'Tablero de evidencias',
      'Timelines y secuencias de eventos',
      'Matrices de asociación y link analysis',
      'Collating y gestión de volumen',
    ],
    laboratory: 'Constructor de tablero de evidencias y timeline interactivo',
    status: 'planned',
  },
  {
    id: 'm5',
    code: 'M5',
    title: 'Comunicación No Verbal y Microexpresiones',
    level: 'Observación',
    summary:
      'Estudia microexpresiones con enfoque Ekman/FACS, exige baseline y clusters, y documenta las limitaciones de la detección de engaño.',
    sections: [
      'Siete emociones universales y FACS',
      'Baseline y clusters',
      'Limitaciones de la detección de engaño',
      'Integración con entrevistas',
    ],
    laboratory: 'Entrenador de microexpresiones y ejercicios de clusters',
    status: 'planned',
  },
  {
    id: 'm6',
    code: 'M6',
    title: 'Técnicas de Análisis Estructurado y Sesgos Cognitivos',
    level: 'Análisis',
    summary:
      'Construye matrices ACH, revisa asunciones clave y mitiga sesgos de confirmación, anclaje, mirror-imaging y disponibilidad según Heuer.',
    sections: [
      'Analysis of Competing Hypotheses',
      'Key Assumptions Check',
      'Sesgos cognitivos principales según Heuer',
    ],
    laboratory: 'Generador de matriz ACH y checklist de asunciones clave',
    status: 'planned',
  },
  {
    id: 'm7',
    code: 'M7',
    title: 'Técnicas Avanzadas, Integración Profesional e Informes',
    level: 'Producción',
    summary:
      'Integra fuentes múltiples, actualiza probabilidades de forma continua y redacta informes con conclusiones primero y niveles de confianza.',
    sections: [
      'Integración all-source',
      'Actualización probabilística continua',
      'Redacción de informes claros',
      'Técnicas públicas desclasificadas y ética aplicada',
    ],
    laboratory: 'Constructor de informe estructurado y debriefing',
    status: 'planned',
  },
  {
    id: 'm8',
    code: 'M8',
    title: 'Simulaciones Integrales de Casos y Certificación Élite',
    level: 'Integración',
    summary:
      'Resuelve casos progresivos multi-fuente, rinde el examen teórico-práctico y genera una constancia local de competencia.',
    sections: [
      'Casos progresivos de simple a multi-fuente',
      'Examen teórico y práctico integrado',
      'Generación de constancia y reporte',
    ],
    laboratory: 'Casos completos con tablero, ACH, Bayes, entrevista y debrief',
    status: 'planned',
  },
]
