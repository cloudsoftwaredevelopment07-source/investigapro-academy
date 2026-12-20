import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpenCheck,
  Database,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react'
import {
  ACADEMY_MISSION,
  ACADEMY_MODULES,
  ACADEMY_NAME,
  COMPETENCY_DIMENSIONS,
} from '../../data/program'
import { CURRICULUM, getAllLessons, getLessonById, getModuleById } from '../../data/curriculum'
import { getQuizByModuleId } from '../../data/quizzes'
import { summarizeModuleProgress, summarizeOverallProgress, statusForLesson } from '../../core/progress'
import { bestAttemptsByModule, computeCompetencyIndex, moduleMasteryVerdict } from '../../core/scoring'
import { useAcademyStore } from '../../store/academyStore'
import { useProgressStore } from '../../store/progressStore'
import { useQuizStore } from '../../store/quizStore'
import { useLabStore } from '../../store/labStore'
import type { LabId } from '../../core/db'
import { LessonReader } from '../classroom/LessonReader'
import { ModuleLessons } from '../classroom/ModuleLessons'
import { ModuleQuiz } from '../classroom/ModuleQuiz'
import { LabsHub } from '../labs/LabsHub'
import { BayesLab } from '../labs/BayesLab'
import { AdmiraltyLab } from '../labs/AdmiraltyLab'
import { MicroexpressionLab } from '../labs/MicroexpressionLab'
import { OrganizationHub, type OrganizationTool } from '../labs/OrganizationHub'
import { EvidenceBoardLab } from '../labs/EvidenceBoardLab'
import { TimelineLab } from '../labs/TimelineLab'
import { AssociationMatrixLab } from '../labs/AssociationMatrixLab'
import { useOrganizationStore } from '../../store/organizationStore'
import { AnalysisHub, type AnalysisTool } from '../labs/AnalysisHub'
import { AchLab } from '../labs/AchLab'
import { AssumptionsLab } from '../labs/AssumptionsLab'
import { PeaceLab } from '../labs/PeaceLab'
import { useAnalysisStore } from '../../store/analysisStore'
import { useCaseStore } from '../../store/caseStore'
import { CasesHub } from '../cases/CasesHub'
import { CaseRunner } from '../cases/CaseRunner'
import { getCaseById } from '../../data/cases'
import { usePathStore } from '../../store/pathStore'
import { Classroom } from '../classroom/Classroom'
import { CycleMapLab } from '../labs/CycleMapLab'
import { CLASSROOM_LABS, type ClassroomDestination } from '../../core/paths'
import { getStudyPath } from '../../data/paths'
import { useCertificationStore } from '../../store/certificationStore'
import { CertificationCenter } from '../certification/CertificationCenter'
import { FinalExam } from '../certification/FinalExam'

function persistenceLabel(status: ReturnType<typeof useAcademyStore.getState>['persistence']): string {
  if (status === 'ready') return 'Almacén local listo'
  if (status === 'opening') return 'Abriendo IndexedDB'
  if (status === 'error') return 'Fallo del almacén local'
  return 'Almacén local en espera'
}

type View =
  | { name: 'dashboard' }
  | { name: 'module'; moduleId: string }
  | { name: 'lesson'; moduleId: string; lessonId: string }
  | { name: 'quiz'; moduleId: string }
  | { name: 'labs' }
  | { name: 'lab'; labId: LabId }
  | { name: 'organization' }
  | { name: 'org-tool'; tool: OrganizationTool }
  | { name: 'analysis' }
  | { name: 'analysis-tool'; tool: AnalysisTool }
  | { name: 'cases' }
  | { name: 'case-run'; caseId: string }
  | { name: 'classroom' }
  | { name: 'certification' }
  | { name: 'final-exam' }

const MODULE_LABS: Record<string, { labId: LabId; label: string }> = {
  m1: { labId: 'cycle', label: 'Abrir mapa del ciclo y checklist ético' },
  m2: { labId: 'bayes', label: 'Abrir calculadora Bayesiana' },
  m3: { labId: 'admiralty', label: 'Abrir grading Admiralty' },
  m5: { labId: 'microexpressions', label: 'Abrir entrenador de microexpresiones' },
}

export function AppShell() {
  const persistence = useAcademyStore((state) => state.persistence)
  const errorMessage = useAcademyStore((state) => state.errorMessage)
  const initializeLocalAcademy = useAcademyStore((state) => state.initializeLocalAcademy)
  const records = useProgressStore((state) => state.records)
  const lastLessonId = useProgressStore((state) => state.lastLessonId)
  const loadProgress = useProgressStore((state) => state.loadProgress)
  const startLesson = useProgressStore((state) => state.startLesson)
  const completeLesson = useProgressStore((state) => state.completeLesson)
  const attempts = useQuizStore((state) => state.attempts)
  const loadAttempts = useQuizStore((state) => state.loadAttempts)
  const submitQuiz = useQuizStore((state) => state.submitQuiz)
  const labResults = useLabStore((state) => state.results)
  const loadLabResults = useLabStore((state) => state.loadResults)
  const recordLabResult = useLabStore((state) => state.recordResult)
  const board = useOrganizationStore((state) => state.board)
  const timeline = useOrganizationStore((state) => state.timeline)
  const matrix = useOrganizationStore((state) => state.matrix)
  const loadOrganization = useOrganizationStore((state) => state.loadAll)
  const persistBoard = useOrganizationStore((state) => state.persistBoard)
  const persistTimeline = useOrganizationStore((state) => state.persistTimeline)
  const persistMatrix = useOrganizationStore((state) => state.persistMatrix)
  const ach = useAnalysisStore((state) => state.ach)
  const assumptions = useAnalysisStore((state) => state.assumptions)
  const peace = useAnalysisStore((state) => state.peace)
  const loadAnalysis = useAnalysisStore((state) => state.loadAll)
  const persistAch = useAnalysisStore((state) => state.persistAch)
  const persistAssumptions = useAnalysisStore((state) => state.persistAssumptions)
  const persistPeace = useAnalysisStore((state) => state.persistPeace)
  const caseRuns = useCaseStore((state) => state.runs)
  const loadCases = useCaseStore((state) => state.loadAll)
  const persistCaseRun = useCaseStore((state) => state.persistRun)
  const pathId = usePathStore((state) => state.pathId)
  const loadPath = usePathStore((state) => state.loadPath)
  const selectPath = usePathStore((state) => state.selectPath)
  const examAttempts = useCertificationStore((state) => state.attempts)
  const certificates = useCertificationStore((state) => state.certificates)
  const holderName = useCertificationStore((state) => state.holderName)
  const loadCertification = useCertificationStore((state) => state.loadAll)
  const submitExam = useCertificationStore((state) => state.submitExam)
  const issueCertificate = useCertificationStore((state) => state.issueCertificate)
  const setHolderName = useCertificationStore((state) => state.setHolderName)
  const [view, setView] = useState<View>({ name: 'dashboard' })
  const [fromClassroom, setFromClassroom] = useState(false)

  useEffect(() => {
    void initializeLocalAcademy().then(() =>
      Promise.all([
        loadProgress(),
        loadAttempts(),
        loadLabResults(),
        loadOrganization(),
        loadAnalysis(),
        loadCases(),
        loadPath(),
        loadCertification(),
      ]),
    )
  }, [
    initializeLocalAcademy,
    loadAttempts,
    loadAnalysis,
    loadCases,
    loadCertification,
    loadLabResults,
    loadOrganization,
    loadPath,
    loadProgress,
  ])

  const overall = useMemo(() => summarizeOverallProgress(records), [records])
  const nextLesson = useMemo(() => {
    const lessons = getAllLessons()
    const unfinished = lessons.find((lesson) => statusForLesson(lesson.id, records) !== 'completed')
    if (unfinished) return unfinished
    return lastLessonId ? getLessonById(lastLessonId) : undefined
  }, [lastLessonId, records])

  async function openLesson(moduleId: string, lessonId: string) {
    setView({ name: 'lesson', moduleId, lessonId })
    await startLesson(lessonId)
  }

  function openClassroomDestination(destination: ClassroomDestination) {
    if (destination.type === 'lab') {
      setView({ name: 'lab', labId: destination.labId })
      return
    }
    if (destination.type === 'organization') {
      setView({ name: 'organization' })
      return
    }
    if (destination.type === 'analysis') {
      setView({ name: 'analysis' })
      return
    }
    setView({ name: 'cases' })
  }

  const classroomBack = fromClassroom ? { name: 'classroom' as const } : null

  const activeModule =
    view.name === 'module' || view.name === 'lesson' || view.name === 'quiz'
      ? getModuleById(view.moduleId)
      : undefined
  const activeLesson = view.name === 'lesson' ? getLessonById(view.lessonId) : undefined
  const activeQuiz = view.name === 'quiz' ? getQuizByModuleId(view.moduleId) : undefined
  const moduleLab = activeModule ? MODULE_LABS[activeModule.id] : undefined
  const competency = useMemo(() => computeCompetencyIndex(attempts), [attempts])
  const bestAttempts = useMemo(() => bestAttemptsByModule(attempts), [attempts])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/95 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
              Academia de investigación analítica
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {ACADEMY_NAME}
            </h1>
          </div>
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
              persistence === 'ready'
                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400'
                : persistence === 'error'
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
                  : 'border-amber-400/40 bg-amber-400/10 text-amber-400'
            }`}
            role="status"
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>{persistenceLabel(persistence)}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
        {view.name === 'dashboard' ? (
          <>
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <Target className="h-5 w-5 shrink-0 text-amber-400 sm:mt-1" aria-hidden="true" />
                <div>
                  <h2 className="text-xl font-semibold text-white">Misión formativa</h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">{ACADEMY_MISSION}</p>
                </div>
              </div>
              {errorMessage ? (
                <p className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-500">
                  {errorMessage}
                </p>
              ) : null}
            </motion.section>

            <section
              aria-labelledby="progreso-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="progreso-heading" className="text-xl font-semibold text-white">
                Tablero de progreso
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {overall.completedLessons} de {overall.totalLessons} lecciones completadas · {overall.percent} %
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{ width: `${overall.percent}%` }}
                />
              </div>
              {nextLesson && records.length > 0 ? (
                <button
                  type="button"
                  onClick={() => void openLesson(nextLesson.moduleId, nextLesson.id)}
                  className="mt-4 rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm text-amber-400"
                >
                  Continuar: {nextLesson.code} {nextLesson.title}
                </button>
              ) : (
                <p className="mt-4 text-sm text-slate-400">
                  Abre un módulo para leer la primera lección. El progreso se guarda en este dispositivo.
                </p>
              )}
            </section>

            <section
              aria-labelledby="labs-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="labs-heading" className="text-xl font-semibold text-white">
                Laboratorios interactivos
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Practica la calculadora Bayesiana, el grading Admiralty/NATO y el entrenador de
                microexpresiones. Los resultados se guardan en este dispositivo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(false)
                  setView({ name: 'labs' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir laboratorios
              </button>
            </section>

            <section
              aria-labelledby="organizacion-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="organizacion-heading" className="text-xl font-semibold text-white">
                Organización de información
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Construye el tablero de evidencias, el timeline y la matriz de asociación del caso del
                aviso vecinal. El trabajo se guarda en este dispositivo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(false)
                  setView({ name: 'organization' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir herramientas de organización
              </button>
            </section>

            <section
              aria-labelledby="analisis-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="analisis-heading" className="text-xl font-semibold text-white">
                Análisis estructurado y entrevista
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Compara hipótesis con ACH, revisa asunciones clave y conduce una entrevista PEACE con
                Cognitive Interview. El trabajo se guarda en este dispositivo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(false)
                  setView({ name: 'analysis' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir ACH, asunciones y PEACE
              </button>
            </section>

            <section
              aria-labelledby="casos-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="casos-heading" className="text-xl font-semibold text-white">
                Casos progresivos y debrief
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Integra tablero, ACH, Bayes y entrevista en un caso simple y en uno multi-fuente. El
                debrief nombra fortalezas, sesgos y la próxima recolección. El trabajo se guarda en este
                dispositivo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(false)
                  setView({ name: 'cases' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir casos progresivos
              </button>
            </section>

            <section
              aria-labelledby="aula-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="aula-heading" className="text-xl font-semibold text-white">
                Aula virtual y selector de ruta
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Ruta activa: {getStudyPath(pathId).title}. Fundamentos, Avanzado e Integral comparten el
                mismo progreso; el aula desbloquea el siguiente módulo al completar lecciones o aprobar
                el quiz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(true)
                  setView({ name: 'classroom' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir aula virtual
              </button>
            </section>

            <section
              aria-labelledby="certificacion-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <h2 id="certificacion-heading" className="text-xl font-semibold text-white">
                Centro de certificación
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                Rinde el examen teórico-práctico, consulta el veredicto de dominio y genera una
                constancia imprimible. Todo permanece en este dispositivo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromClassroom(false)
                  setView({ name: 'certification' })
                }}
                className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Abrir centro de certificación
              </button>
            </section>

            <section aria-labelledby="programa-heading" className="space-y-4">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <h2 id="programa-heading" className="text-xl font-semibold text-white">
                  Programa de ocho módulos
                </h2>
              </div>
              <p className="max-w-3xl text-sm leading-6 text-slate-400">
                El currículo avanza de nivel cero a certificación élite. Cada módulo combina lecciones
                con criterio de dominio y un laboratorio aplicado.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {ACADEMY_MODULES.map((module) => {
                  const summary = summarizeModuleProgress(module.id, records)
                  const curriculumModule = CURRICULUM.find((item) => item.id === module.id)
                  return (
                    <article
                      key={module.id}
                      className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                          {module.code} · {module.level}
                        </p>
                        <span className="font-mono text-xs text-emerald-400">{summary.percent} %</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold leading-6 text-white">{module.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{module.summary}</p>
                      <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
                        {module.sections.map((section) => (
                          <li key={section} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                            <span>{section}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 border-t border-slate-800 pt-3 text-sm text-emerald-400">
                        Laboratorio: {module.laboratory}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        {curriculumModule?.lessons.length ?? 0} lecciones · {summary.completedLessons} completadas
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFromClassroom(false)
                          setView({ name: 'module', moduleId: module.id })
                        }}
                        className="mt-4 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
                      >
                        Estudiar {module.code}
                      </button>
                    </article>
                  )
                })}
              </div>
            </section>

            <section
              aria-labelledby="evaluacion-heading"
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8"
            >
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <h2 id="evaluacion-heading" className="text-xl font-semibold text-white">
                  Índice de competencia multidimensional
                </h2>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                El dominio se mide de 0 a 100. El umbral recomendado es 80 %. Cada dimensión pesa un 20 %.
              </p>
              <p className="mt-3 text-sm text-emerald-400">
                Índice actual: {competency.overall} / 100
                {competency.recommendedMastery ? ' · umbral recomendado alcanzado' : ''}
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {COMPETENCY_DIMENSIONS.map((dimension) => {
                  const score = competency.dimensions.find((item) => item.id === dimension.id)
                  return (
                    <li
                      key={dimension.id}
                      className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-sm text-slate-200"
                    >
                      <span className="block font-medium text-white">{dimension.label}</span>
                      <span className="mt-1 block font-mono text-amber-400">20 %</span>
                      <span className="mt-1 block text-slate-300">
                        Puntuación: {score?.percent ?? 0} %
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400 sm:mt-1" aria-hidden="true" />
                <div>
                  <h2 className="text-xl font-semibold text-white">Compromiso ético y técnico</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                    La academia enseña investigación lícita, OSINT ético y límites legales. El progreso,
                    los quizzes, las matrices, los tableros, los casos y las constancias permanecen en el
                    dispositivo, en IndexedDB. No hay claves de API ni servicios de pago.
                  </p>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {view.name === 'module' && activeModule ? (
          <ModuleLessons
            module={activeModule}
            records={records}
            masteryLabel={
              moduleMasteryVerdict(
                bestAttempts.get(activeModule.id)?.percent ?? null,
                getQuizByModuleId(activeModule.id)?.passPercent ?? 80,
              ).label
            }
            bestQuizPercent={bestAttempts.get(activeModule.id)?.percent ?? null}
            onBack={() => setView(classroomBack ?? { name: 'dashboard' })}
            backLabel={fromClassroom ? 'Volver al aula' : 'Volver al tablero'}
            onOpenLesson={(lessonId) => void openLesson(activeModule.id, lessonId)}
            onOpenQuiz={() => setView({ name: 'quiz', moduleId: activeModule.id })}
            onOpenLab={
              CLASSROOM_LABS[activeModule.id]
                ? () => openClassroomDestination(CLASSROOM_LABS[activeModule.id].destination)
                : moduleLab
                  ? () => setView({ name: 'lab', labId: moduleLab.labId })
                  : undefined
            }
            labButtonLabel={CLASSROOM_LABS[activeModule.id]?.label ?? moduleLab?.label}
          />
        ) : null}

        {view.name === 'quiz' && activeQuiz ? (
          <ModuleQuiz
            quiz={activeQuiz}
            lastAttempt={bestAttempts.get(activeQuiz.moduleId) ?? null}
            onBack={() =>
              setView(classroomBack ?? { name: 'module', moduleId: activeQuiz.moduleId })
            }
            backLabel={fromClassroom ? 'Volver al aula' : 'Volver al módulo'}
            onSubmit={(answers) => submitQuiz(activeQuiz.moduleId, answers)}
          />
        ) : null}

        {view.name === 'lesson' && activeLesson ? (
          <LessonReader
            lesson={activeLesson}
            status={statusForLesson(activeLesson.id, records)}
            onBack={() =>
              setView(classroomBack ?? { name: 'module', moduleId: activeLesson.moduleId })
            }
            backLabel={fromClassroom ? 'Volver al aula' : 'Volver al módulo'}
            onComplete={() => void completeLesson(activeLesson.id)}
          />
        ) : null}

        {view.name === 'labs' ? (
          <LabsHub
            results={labResults}
            onBack={() => setView(classroomBack ?? { name: 'dashboard' })}
            onOpenLab={(labId) => setView({ name: 'lab', labId })}
          />
        ) : null}

        {view.name === 'lab' && view.labId === 'cycle' ? (
          <CycleMapLab
            onBack={() => setView(classroomBack ?? { name: 'labs' })}
            onComplete={async (scorePercent, summary) => {
              await recordLabResult('cycle', scorePercent, summary)
            }}
          />
        ) : null}

        {view.name === 'lab' && view.labId === 'bayes' ? (
          <BayesLab
            onBack={() => setView(classroomBack ?? { name: 'labs' })}
            onComplete={async (scorePercent, summary) => {
              await recordLabResult('bayes', scorePercent, summary)
            }}
          />
        ) : null}

        {view.name === 'lab' && view.labId === 'admiralty' ? (
          <AdmiraltyLab
            onBack={() => setView(classroomBack ?? { name: 'labs' })}
            onComplete={async (scorePercent, summary) => {
              await recordLabResult('admiralty', scorePercent, summary)
            }}
          />
        ) : null}

        {view.name === 'lab' && view.labId === 'microexpressions' ? (
          <MicroexpressionLab
            onBack={() => setView(classroomBack ?? { name: 'labs' })}
            onComplete={async (scorePercent, summary) => {
              await recordLabResult('microexpressions', scorePercent, summary)
            }}
          />
        ) : null}

        {view.name === 'organization' ? (
          <OrganizationHub
            onBack={() => setView(classroomBack ?? { name: 'dashboard' })}
            onOpenTool={(tool) => setView({ name: 'org-tool', tool })}
          />
        ) : null}

        {view.name === 'org-tool' && view.tool === 'board' && board ? (
          <EvidenceBoardLab
            board={board}
            onBack={() => setView({ name: 'organization' })}
            onChange={persistBoard}
          />
        ) : null}

        {view.name === 'org-tool' && view.tool === 'timeline' && timeline ? (
          <TimelineLab
            timeline={timeline}
            onBack={() => setView({ name: 'organization' })}
            onChange={persistTimeline}
          />
        ) : null}

        {view.name === 'org-tool' && view.tool === 'matrix' && matrix ? (
          <AssociationMatrixLab
            matrix={matrix}
            onBack={() => setView({ name: 'organization' })}
            onChange={persistMatrix}
          />
        ) : null}

        {view.name === 'analysis' ? (
          <AnalysisHub
            onBack={() => setView(classroomBack ?? { name: 'dashboard' })}
            onOpenTool={(tool) => setView({ name: 'analysis-tool', tool })}
          />
        ) : null}

        {view.name === 'analysis-tool' && view.tool === 'ach' && ach ? (
          <AchLab matrix={ach} onBack={() => setView({ name: 'analysis' })} onChange={persistAch} />
        ) : null}

        {view.name === 'analysis-tool' && view.tool === 'assumptions' && assumptions ? (
          <AssumptionsLab
            check={assumptions}
            onBack={() => setView({ name: 'analysis' })}
            onChange={persistAssumptions}
          />
        ) : null}

        {view.name === 'analysis-tool' && view.tool === 'peace' && peace ? (
          <PeaceLab
            session={peace}
            onBack={() => setView({ name: 'analysis' })}
            onChange={persistPeace}
          />
        ) : null}

        {view.name === 'certification' ? (
          <CertificationCenter
            competency={competency}
            lastAttempt={examAttempts[0] ?? null}
            certificate={certificates[0] ?? null}
            holderName={holderName}
            onBack={() => setView({ name: 'dashboard' })}
            onOpenExam={() => setView({ name: 'final-exam' })}
            onHolderName={setHolderName}
            onIssue={async (certificate) => {
              await issueCertificate(certificate)
            }}
          />
        ) : null}

        {view.name === 'final-exam' ? (
          <FinalExam
            lastAttempt={examAttempts[0] ?? null}
            onBack={() => setView({ name: 'certification' })}
            onSubmit={async (grade) => {
              await submitExam(grade)
            }}
          />
        ) : null}

        {view.name === 'classroom' ? (
          <Classroom
            pathId={pathId}
            records={records}
            attempts={attempts}
            onBack={() => {
              setFromClassroom(false)
              setView({ name: 'dashboard' })
            }}
            onSelectPath={(next) => void selectPath(next)}
            onOpenLesson={(moduleId, lessonId) => {
              setFromClassroom(true)
              void openLesson(moduleId, lessonId)
            }}
            onOpenQuiz={(moduleId) => {
              setFromClassroom(true)
              setView({ name: 'quiz', moduleId })
            }}
            onOpenLab={(destination) => {
              setFromClassroom(true)
              openClassroomDestination(destination)
            }}
          />
        ) : null}

        {view.name === 'cases' ? (
          <CasesHub
            runs={caseRuns}
            onBack={() => setView(classroomBack ?? { name: 'dashboard' })}
            onOpenCase={(caseId) => setView({ name: 'case-run', caseId })}
          />
        ) : null}

        {view.name === 'case-run' ? (
          (() => {
            const definition = getCaseById(view.caseId)
            const run = caseRuns.find((item) => item.caseId === view.caseId)
            if (!definition || !run) return null
            return (
              <CaseRunner
                definition={definition}
                run={run}
                onBack={() => setView({ name: 'cases' })}
                onChange={persistCaseRun}
              />
            )
          })()
        ) : null}
      </main>
    </div>
  )
}
