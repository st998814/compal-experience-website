export type WorkflowStep = {
  id: number
  title: string
  task: string
  responsibilities: string[]
  tools: string[]
  relevance: string
  branch?: 'pass' | 'issue'
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    title: 'Receive Test Equipment',
    task: 'Intake assigned notebook units and confirm identity against the test plan.',
    responsibilities: [
      'Identify units and match them to assigned test scope',
      'Note initial hardware and software condition',
    ],
    tools: ['Test plan', 'Unit labels / asset records'],
    relevance: 'Equipment intake and inventory discipline in a data centre floor.',
  },
  {
    id: 2,
    title: 'Prepare Hardware Configuration',
    task: 'Set RAM, SSD and related hardware to the required baseline for comparable testing.',
    responsibilities: [
      'Disassemble / reassemble as needed',
      'Swap modules to match configuration requirements',
      'Record changes for reproducibility',
    ],
    tools: ['Hand tools', 'Spare modules', 'Configuration checklist'],
    relevance: 'Server component preparation and change control.',
  },
  {
    id: 3,
    title: 'Deploy OS Image via PXE / WinPE',
    task: 'Network-boot into WinPE and deploy the Windows image from the imaging server.',
    responsibilities: [
      'Confirm NIC and UEFI network-boot options',
      'Enter WinPE and deploy the required image',
      'Diagnose failures by provisioning stage',
    ],
    tools: ['PXE / Network Boot', 'WinPE', 'Network image server'],
    relevance: 'Infrastructure provisioning and PXE-based deployment workflows.',
  },
  {
    id: 4,
    title: 'Configure BIOS and Drivers',
    task: 'Flash BIOS where required, set UEFI options and install or update drivers.',
    responsibilities: [
      'Apply specified BIOS builds',
      'Adjust boot and power-related UEFI settings',
      'Install drivers to the test baseline',
    ],
    tools: ['BIOS flash utilities', 'UEFI setup', 'Driver packages'],
    relevance: 'Firmware and driver management on server platforms.',
  },
  {
    id: 5,
    title: 'Execute Manual and Automated Tests',
    task: 'Run functional, compatibility, power-state and automated suites against the prepared unit.',
    responsibilities: [
      'Execute manual test cases',
      'Launch WinPVT and CPS audit runs',
      'Use PowerShell to collect results where required',
    ],
    tools: ['WinPVT', 'HP CPS Audit Tool', 'PowerShell', 'Test cases'],
    relevance: 'Structured operational checks and automated health validation.',
  },
  {
    id: 6,
    title: 'Analyse Results',
    task: 'Compare tool output, logs and observed behaviour to decide pass or issue.',
    responsibilities: [
      'Review automated result packages',
      'Inspect Event Viewer and power diagnostic timelines',
      'Decide whether behaviour meets expected criteria',
    ],
    tools: ['Test logs', 'Event Viewer', 'Power diagnostic events'],
    relevance: 'Log-driven triage before escalation.',
    branch: 'pass',
  },
  {
    id: 7,
    title: 'Identify and Reproduce Issues',
    task: 'When behaviour fails expectations, capture symptoms and reproduce under controlled conditions.',
    responsibilities: [
      'Document symptoms, configuration and frequency',
      'Reproduce with the same baseline where possible',
      'Narrow the failing stage or feature area',
    ],
    tools: ['Reproduction checklist', 'Logs', 'Baseline images'],
    relevance: 'Incident reproduction before change or escalation.',
    branch: 'issue',
  },
  {
    id: 8,
    title: 'Perform Cross-validation and Fault Isolation',
    task: 'Compare across units and versions; change one variable at a time.',
    responsibilities: [
      'Retest on additional units under the same conditions',
      'Compare hardware / software versions',
      'Isolate hardware versus software contributors',
    ],
    tools: ['Multi-unit matrix', 'Version records', 'Controlled AP / lab settings'],
    relevance: 'Systematic incident investigation across a fleet.',
  },
  {
    id: 9,
    title: 'Document and Report Defects',
    task: 'Write clear tickets with evidence for engineering follow-up.',
    responsibilities: [
      'Record expected vs actual results',
      'Attach logs and configuration details',
      'Note failure frequency and impact',
    ],
    tools: ['Bug tracking system', 'Log packages'],
    relevance: 'Incident documentation and escalation quality.',
  },
  {
    id: 10,
    title: 'Collaborate with Engineering Teams',
    task: 'Discuss findings with internal R&D and HP engineers and agree next steps.',
    responsibilities: [
      'Present reproduction evidence',
      'Clarify scope and suspected area',
      'Align on retest expectations for new builds',
    ],
    tools: ['Tickets', 'Meeting / engineering sync'],
    relevance: 'Cross-team operational escalation and handover.',
  },
  {
    id: 11,
    title: 'Validate Fixes and Perform Regression Testing',
    task: 'Retest on updated BIOS, drivers or images and confirm related areas still pass.',
    responsibilities: [
      'Redeploy baseline and apply updated components',
      'Retest known issues and related features',
      'Close the loop with regression evidence',
    ],
    tools: ['Updated BIOS / drivers / images', 'Regression checklist'],
    relevance: 'Post-update validation after firmware or configuration change.',
  },
]

export const workflowBranches = {
  pass: {
    label: 'Pass',
    description: 'Results meet expected criteria → complete the assigned test scope and retain configuration records.',
  },
  issue: {
    label: 'Issue found',
    description: 'Unexpected behaviour → enter troubleshooting, cross-validation and defect workflow.',
  },
} as const
