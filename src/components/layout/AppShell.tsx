import { useEffect } from 'react'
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
import { useAcademyStore } from '../../store/academyStore'

function persistenceLabel(status: ReturnType<typeof useAcademyStore.getState>['persistence']): string {
  if (status === 'ready') return 'Almacén local listo'
  if (status === 'opening') return 'Abriendo IndexedDB'
  if (status === 'error') return 'Fallo del almacén local'
  return 'Almacén local en espera'
}

export function AppShell() {
  const persistence = useAcademyStore((state) => state.persistence)
  const errorMessage = useAcademyStore((state) => state.errorMessage)
  const initializeLocalAcademy = useAcademyStore((state) => state.initializeLocalAcademy)

  useEffect(() => {
    void initializeLocalAcademy()
  }, [initializeLocalAcademy])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/95">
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
            {ACADEMY_MODULES.map((module) => (
              <article
                key={module.id}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                    {module.code} · {module.level}
                  </p>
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
              </article>
            ))}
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
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {COMPETENCY_DIMENSIONS.map((dimension) => (
              <li
                key={dimension.id}
                className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-sm text-slate-200"
              >
                <span className="block font-medium text-white">{dimension.label}</span>
                <span className="mt-1 block font-mono text-amber-400">20 %</span>
              </li>
            ))}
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
      </main>
    </div>
  )
}
