import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { COMPETENCY_DIMENSIONS } from '../../data/program'
import { buildCertificate, canIssueCertificate, normalizeHolderName, type Certificate } from '../../core/certificate'
import { examDimensionPercents, type ExamGrade } from '../../core/exam'
import type { CompetencyIndex } from '../../core/scoring'
import { CertificateView } from './CertificateView'

interface CertificationCenterProps {
  competency: CompetencyIndex
  lastAttempt: ExamGrade | null
  certificate: Certificate | null
  holderName: string
  onBack: () => void
  onOpenExam: () => void
  onHolderName: (name: string) => Promise<void>
  onIssue: (certificate: Certificate) => Promise<void>
}

export function CertificationCenter({
  competency,
  lastAttempt,
  certificate,
  holderName,
  onBack,
  onOpenExam,
  onHolderName,
  onIssue,
}: CertificationCenterProps) {
  const [draftName, setDraftName] = useState(holderName)
  const [error, setError] = useState<string | null>(null)
  const eligible = lastAttempt ? canIssueCertificate(lastAttempt) : false

  async function issue() {
    if (!lastAttempt) return
    try {
      const name = normalizeHolderName(draftName)
      await onHolderName(name)
      const next = buildCertificate(name, lastAttempt, competency)
      await onIssue(next)
      setError(null)
    } catch (issueError) {
      setError(issueError instanceof Error ? issueError.message : 'No se pudo emitir la constancia')
    }
  }

  return (
    <section className="space-y-5 print:block">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 print:hidden"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver al tablero
      </button>

      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel sm:p-8 print:hidden">
        <h2 className="text-2xl font-semibold text-white">Centro de certificación</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          El veredicto de certificación es el examen integrado (teoría + práctica, umbral 80 %) con
          puerta ética. El índice de las cinco tarjetas refleja los quizzes de módulo, no este examen,
          y no bloquea la constancia. Un fallo ético grave no se certifica. La constancia se genera en
          este dispositivo e imprime en local.
        </p>
        <p className="mt-3 text-sm text-emerald-400">
          Índice de quizzes: {competency.overall}/100
          {competency.recommendedMastery ? ' · umbral recomendado alcanzado' : ' · umbral recomendado 80 %'}
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {COMPETENCY_DIMENSIONS.map((dimension) => {
            const score = competency.dimensions.find((item) => item.id === dimension.id)
            return (
              <li key={dimension.id} className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm">
                <span className="block text-white">{dimension.label}</span>
                <span className="font-mono text-amber-400">{score?.percent ?? 0} %</span>
              </li>
            )
          })}
        </ul>
      </header>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel print:hidden">
        <h3 className="text-lg font-semibold text-white">Examen integrado</h3>
        {lastAttempt ? (
          <p className={`mt-2 text-sm ${lastAttempt.passed ? 'text-emerald-400' : 'text-rose-500'}`}>
            Último intento: {lastAttempt.verdictLabel} · {lastAttempt.percent} % · teoría{' '}
            {lastAttempt.theoryPercent} % · práctica {lastAttempt.practicalPercent} %
          </p>
        ) : (
          <p className="mt-2 text-sm text-slate-400">Aún no hay intentos. El examen está disponible.</p>
        )}
        {lastAttempt ? (
          <ul className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
            {examDimensionPercents(lastAttempt.details).map((item) => (
              <li key={item.id}>
                {item.label}: {item.percent} %
              </li>
            ))}
          </ul>
        ) : null}
        <button
          type="button"
          onClick={onOpenExam}
          className="mt-4 min-h-11 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950"
        >
          {lastAttempt ? 'Repetir examen integrado' : 'Rendir examen integrado'}
        </button>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-panel print:hidden">
        <h3 className="text-lg font-semibold text-white">Emitir constancia</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          El nombre lo declaras tú y no sale de este navegador. Sin examen aprobado no hay constancia.
        </p>
        <label className="mt-3 block text-sm text-slate-200">
          Nombre para la constancia
          <input
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            maxLength={80}
          />
        </label>
        {error ? (
          <p role="alert" className="mt-2 text-sm text-rose-500">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => void issue()}
          disabled={!eligible}
          className="mt-4 min-h-11 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          Generar constancia local
        </button>
      </article>

      {certificate ? (
        <div className="space-y-3">
          <CertificateView certificate={certificate} />
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 print:hidden"
          >
            Imprimir constancia
          </button>
        </div>
      ) : null}
    </section>
  )
}
