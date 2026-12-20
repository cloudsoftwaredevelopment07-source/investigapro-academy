export interface BayesInput {
  prior: number
  likelihoodIfHypothesis: number
  likelihoodIfNotHypothesis: number
}

export interface BayesResult {
  prior: number
  likelihoodIfHypothesis: number
  likelihoodIfNotHypothesis: number
  evidenceProbability: number
  posterior: number
  likelihoodRatio: number
}

function assertProbability(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${label} debe estar entre 0 y 1`)
  }
}

export function computeBayes(input: BayesInput): BayesResult {
  assertProbability(input.prior, 'El prior')
  assertProbability(input.likelihoodIfHypothesis, 'La verosimilitud bajo la hipótesis')
  assertProbability(input.likelihoodIfNotHypothesis, 'La verosimilitud bajo la hipótesis rival')

  const evidenceProbability =
    input.likelihoodIfHypothesis * input.prior +
    input.likelihoodIfNotHypothesis * (1 - input.prior)

  if (evidenceProbability === 0) {
    throw new Error('La probabilidad de la evidencia no puede ser 0')
  }

  const posterior = (input.likelihoodIfHypothesis * input.prior) / evidenceProbability
  const likelihoodRatio =
    input.likelihoodIfNotHypothesis === 0
      ? Number.POSITIVE_INFINITY
      : input.likelihoodIfHypothesis / input.likelihoodIfNotHypothesis

  return {
    prior: input.prior,
    likelihoodIfHypothesis: input.likelihoodIfHypothesis,
    likelihoodIfNotHypothesis: input.likelihoodIfNotHypothesis,
    evidenceProbability,
    posterior,
    likelihoodRatio,
  }
}

export function updateSequentially(prior: number, updates: Array<Omit<BayesInput, 'prior'>>): BayesResult[] {
  const results: BayesResult[] = []
  let currentPrior = prior

  for (const update of updates) {
    const result = computeBayes({ prior: currentPrior, ...update })
    results.push(result)
    currentPrior = result.posterior
  }

  return results
}

export function formatProbability(value: number): string {
  return `${(value * 100).toFixed(1)} %`
}
