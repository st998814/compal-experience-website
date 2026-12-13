export type CaseStudy = {
  id: string
  title: string
  context: string
  responsibilities: string[]
  approach: string[]
  technologies: string[]
  transferable: string[]
  integrityNote?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'pxe',
    title: 'Case 01 — PXE & System Provisioning',
    context:
      'Notebook test units needed a reproducible Windows baseline before functional validation. Provisioning followed a staged path: NIC and UEFI network-boot options, PXE into WinPE, then Windows image deployment with BIOS and driver configuration.',
    responsibilities: [
      'Confirmed network-boot readiness on each unit',
      'Deployed images from the network imaging server via WinPE',
      'Flashed BIOS and installed drivers to the required baseline',
      'Started diagnosis at the failing provisioning stage when boot or imaging failed',
    ],
    approach: [
      'Treat provisioning as a sequence of verifiable stages',
      'Keep configurations comparable across units',
      'Retest from the same baseline after hardware or firmware changes',
      'Record hardware and software changes for reproducibility',
    ],
    technologies: ['PXE / Network Boot', 'WinPE', 'Windows image deployment', 'BIOS / UEFI', 'IPv4 / IPv6 NIC boot options'],
    transferable: [
      'Stage-based provisioning troubleshooting',
      'Baseline control for fleets of equipment',
      'Firmware and driver configuration discipline',
    ],
  },
  {
    id: 'wifi',
    title: 'Case 02 — Multi-device Wi-Fi Troubleshooting',
    context:
      'Wi-Fi connect and reconnect behaviour needed investigation across several test units. Conditions, software versions, AP settings and bands were recorded so comparisons stayed controlled.',
    responsibilities: [
      'Cross-validated Wi-Fi behaviour across multiple units',
      'Recorded unit identity, software versions, AP settings and bands',
      'Repeated tests under the same conditions',
      'Changed variables individually to narrow contributors',
    ],
    approach: [
      'Scenario A: failures connecting to a 6 GHz network after a band switch or disconnection',
      'Scenario B: a forgotten hidden SSID remaining visible in the AP list — follow-up proposed rescanning and retesting',
      'Preserve evidence packages rather than assuming a single root cause',
    ],
    technologies: ['WLAN', 'Multi-unit comparison', 'Controlled AP settings', 'Version matrices'],
    transferable: [
      'Fleet-style comparative troubleshooting',
      'Controlled-variable investigation',
      'Clear evidence capture for escalation',
    ],
    integrityNote:
      'Root cause and final fix status were not verified from available records — outcomes are not claimed here.',
  },
  {
    id: 'bios',
    title: 'Case 03 — BIOS Release Validation',
    context:
      'Pre-release BIOS builds required functional validation and regression before wider use. Validation covered flashing the specified build, preparing a clean image baseline and retesting known issues plus related features.',
    responsibilities: [
      'Flashed the assigned BIOS build',
      'Redeployed the OS image to a known baseline',
      'Retested known issues and related functional areas',
      'Recorded configuration and results against the release matrix',
    ],
    approach: [
      'Treat firmware change as a controlled configuration event',
      'Always return to a comparable software baseline before judging regressions',
      'Emphasise post-firmware validation rather than flash-and-ship',
    ],
    technologies: ['BIOS flash', 'UEFI configuration', 'Image redeployment', 'Regression checklists', 'BIOS test matrix'],
    transferable: [
      'Post-firmware validation habits',
      'Regression coverage after platform updates',
      'Release-matrix style evidence tracking',
    ],
  },
  {
    id: 'defects',
    title: 'Case 04 — Defect Management & Regression',
    context:
      'Functional failures needed clear communication to internal R&D and HP engineers. Tickets focused on reproducible conditions, logs and frequency rather than speculative conclusions.',
    responsibilities: [
      'Captured symptoms, configurations and reproduction steps',
      'Gathered logs and cross-test results',
      'Filed and tracked bug tickets',
      'Retested on updated builds as part of regression handover',
    ],
    approach: [
      'Separate observed facts from hypotheses',
      'Include expected versus actual behaviour and failure frequency',
      'Use dispositions such as Closed / Cannot Duplicate when that is the recorded outcome — without inventing successful fixes',
    ],
    technologies: ['Bug tracking', 'Event Viewer / diagnostic logs', 'Cross-unit evidence', 'Regression suites'],
    transferable: [
      'Incident documentation quality',
      'Evidence-based escalation',
      'Regression after change windows',
    ],
    integrityNote:
      'Specific defect resolution successes are not claimed beyond recorded ticket dispositions.',
  },
]
