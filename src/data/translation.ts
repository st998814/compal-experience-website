export type TranslationMapping = {
  from: string
  to: string
  kind: 'transferable'
}

export const translationIntro = {
  title: 'From Notebook Validation to Data Centre Operations',
  body: 'Compal FIT work was notebook system validation — not production data centre operations. The mapping below highlights transferable methods and discipline, not equivalent platform experience. It does not claim management of production GPU clusters, enterprise switches, InfiniBand fabrics or Linux server fleets.',
} as const

export const translationMappings: TranslationMapping[] = [
  { from: 'Test Unit Management', to: 'Server Equipment Management', kind: 'transferable' },
  { from: 'RAM / SSD Replacement', to: 'Server Component Maintenance', kind: 'transferable' },
  { from: 'PXE / WinPE Deployment', to: 'Infrastructure Provisioning', kind: 'transferable' },
  { from: 'BIOS Flashing', to: 'Server Firmware Management', kind: 'transferable' },
  { from: 'Driver Validation', to: 'GPU / NIC Driver Management', kind: 'transferable' },
  { from: 'Log Analysis', to: 'Infrastructure Diagnostics', kind: 'transferable' },
  { from: 'Multi-device Cross-validation', to: 'Systematic Incident Investigation', kind: 'transferable' },
  { from: 'Stability Testing', to: 'Infrastructure Reliability Validation', kind: 'transferable' },
  { from: 'Bug Tracking', to: 'Incident Documentation and Escalation', kind: 'transferable' },
  { from: 'Regression Testing', to: 'Post-update Validation', kind: 'transferable' },
]
