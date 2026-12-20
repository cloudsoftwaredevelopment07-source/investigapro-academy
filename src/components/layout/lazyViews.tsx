import { lazy } from 'react'

export const LabsHub = lazy(() =>
  import('../labs/LabsHub').then((module) => ({ default: module.LabsHub })),
)
export const CycleMapLab = lazy(() =>
  import('../labs/CycleMapLab').then((module) => ({ default: module.CycleMapLab })),
)
export const BayesLab = lazy(() =>
  import('../labs/BayesLab').then((module) => ({ default: module.BayesLab })),
)
export const AdmiraltyLab = lazy(() =>
  import('../labs/AdmiraltyLab').then((module) => ({ default: module.AdmiraltyLab })),
)
export const MicroexpressionLab = lazy(() =>
  import('../labs/MicroexpressionLab').then((module) => ({ default: module.MicroexpressionLab })),
)
export const OrganizationHub = lazy(() =>
  import('../labs/OrganizationHub').then((module) => ({ default: module.OrganizationHub })),
)
export const EvidenceBoardLab = lazy(() =>
  import('../labs/EvidenceBoardLab').then((module) => ({ default: module.EvidenceBoardLab })),
)
export const TimelineLab = lazy(() =>
  import('../labs/TimelineLab').then((module) => ({ default: module.TimelineLab })),
)
export const AssociationMatrixLab = lazy(() =>
  import('../labs/AssociationMatrixLab').then((module) => ({ default: module.AssociationMatrixLab })),
)
export const AnalysisHub = lazy(() =>
  import('../labs/AnalysisHub').then((module) => ({ default: module.AnalysisHub })),
)
export const AchLab = lazy(() =>
  import('../labs/AchLab').then((module) => ({ default: module.AchLab })),
)
export const AssumptionsLab = lazy(() =>
  import('../labs/AssumptionsLab').then((module) => ({ default: module.AssumptionsLab })),
)
export const PeaceLab = lazy(() =>
  import('../labs/PeaceLab').then((module) => ({ default: module.PeaceLab })),
)
export const CasesHub = lazy(() =>
  import('../cases/CasesHub').then((module) => ({ default: module.CasesHub })),
)
export const CaseRunner = lazy(() =>
  import('../cases/CaseRunner').then((module) => ({ default: module.CaseRunner })),
)
export const Classroom = lazy(() =>
  import('../classroom/Classroom').then((module) => ({ default: module.Classroom })),
)
export const CertificationCenter = lazy(() =>
  import('../certification/CertificationCenter').then((module) => ({
    default: module.CertificationCenter,
  })),
)
export const FinalExam = lazy(() =>
  import('../certification/FinalExam').then((module) => ({ default: module.FinalExam })),
)
