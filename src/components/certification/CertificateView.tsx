import { ACADEMY_NAME } from '../../data/program'
import { certificateSummary, type Certificate } from '../../core/certificate'

interface CertificateViewProps {
  certificate: Certificate
}

export function CertificateView({ certificate }: CertificateViewProps) {
  return (
    <article
      id="constancia-print"
      className="rounded-2xl border border-amber-400/40 bg-slate-900 p-5 shadow-panel sm:p-8"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400">Constancia local</p>
      <h3 className="mt-2 text-2xl font-semibold text-white">{ACADEMY_NAME}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-200">{certificateSummary(certificate)}</p>
      <dl className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
        <div>
          <dt className="text-slate-400">Titular</dt>
          <dd className="text-white">{certificate.holderName}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Identificador</dt>
          <dd className="font-mono text-amber-400">{certificate.id}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Fecha</dt>
          <dd>{certificate.issuedAt.slice(0, 10)}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Veredicto</dt>
          <dd className="text-emerald-400">{certificate.verdictLabel}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Examen</dt>
          <dd>
            {certificate.examPercent} % · teoría {certificate.theoryPercent} % · práctica{' '}
            {certificate.practicalPercent} %
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">Índice multidimensional</dt>
          <dd>
            {certificate.competencyOverall}/100
            {certificate.recommendedMastery ? ' · umbral recomendado' : ''}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-slate-400">{certificate.disclaimer}</p>
    </article>
  )
}
