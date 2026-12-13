export type CaseStudy = {
  id: string
  title: string
  problem: string
  whatIDid: string[]
  evidence: string[]
  technologies: string[]
  transferable: string[]
  integrityNote?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'pxe',
    title: 'Case 01 — PXE & System Provisioning',
    problem:
      'Test units needed a reproducible Windows baseline before functional validation. Provisioning had to move through clear stages so failures could be diagnosed without guessing.',
    whatIDid: [
      'I confirmed NIC and UEFI network-boot options on each unit before starting.',
      'I network-booted into WinPE over PXE and deployed the Windows image from the existing imaging server.',
      'I flashed the required BIOS build, adjusted UEFI settings, and installed or updated drivers to the test baseline.',
      'When a stage failed, I started diagnosis at that stage (NIC / UEFI, WinPE, or image) rather than restarting the whole flow blindly.',
      'I used the existing PXE and image environment — I did not design or administer those servers.',
    ],
    evidence: [
      'Stage checklist: NIC / UEFI → PXE → WinPE → Windows image → BIOS / drivers.',
      'Configuration notes kept comparable across units for retest from the same baseline.',
      'Handoff to engineering included which stage failed and what had already been verified.',
    ],
    technologies: [
      'PXE / Network Boot',
      'WinPE',
      'Windows image deployment',
      'BIOS / UEFI',
      'IPv4 / IPv6 NIC boot options',
    ],
    transferable: [
      'Stage-based provisioning troubleshooting',
      'Baseline control for fleets of equipment',
      'Firmware and driver configuration discipline',
    ],
  },
  {
    id: 'wifi',
    title: 'Case 02 — Multi-device Wi-Fi Troubleshooting',
    problem:
      'Wi-Fi connect and reconnect behaviour needed investigation across several units under controlled AP settings and bands, without assuming a single root cause up front.',
    whatIDid: [
      'I cross-validated connect / reconnect behaviour across multiple test units.',
      'I recorded unit identity, software versions, AP settings and bands, then repeated tests under the same conditions.',
      'I changed one variable at a time to narrow contributors.',
      'I documented Scenario A (6 GHz connect failures after band switch or disconnection) and Scenario B (forgotten hidden SSID still listed — proposed rescanning and retesting).',
      'I packaged evidence for engineering follow-up instead of claiming an unverified fix.',
    ],
    evidence: [
      'Multi-unit comparison matrix with versions and AP conditions.',
      'Reproduction notes and observed symptoms handed to R&D / HP engineers.',
      'Root cause and final fix status were not verified from available records.',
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
    problem:
      'Pre-release BIOS builds required functional validation and regression before wider use, with a clean software baseline so regressions could be judged fairly.',
    whatIDid: [
      'I flashed the assigned BIOS build on the test unit.',
      'I redeployed the OS image to a known baseline after the firmware change.',
      'I retested known issues and related functional areas against the release matrix.',
      'I recorded configuration and results so engineering could compare builds.',
    ],
    evidence: [
      'BIOS test matrix entries and revision notes.',
      'Regression checklist covering known issues and related features.',
      'Post-firmware validation treated as required — not flash-and-ship.',
    ],
    technologies: [
      'BIOS flash',
      'UEFI configuration',
      'Image redeployment',
      'Regression checklists',
      'BIOS test matrix',
    ],
    transferable: [
      'Post-firmware validation habits',
      'Regression coverage after platform updates',
      'Release-matrix style evidence tracking',
    ],
  },
  {
    id: 'defects',
    title: 'Case 04 — Defect Management & Regression',
    problem:
      'Functional failures needed clear communication to internal R&D and HP engineers, with reproducible conditions rather than speculative conclusions.',
    whatIDid: [
      'I captured symptoms, configurations, reproduction steps and failure frequency.',
      'I gathered logs and cross-test results to support the ticket.',
      'I filed and tracked bug tickets with expected versus actual behaviour.',
      'I retested on updated builds as part of regression handover.',
    ],
    evidence: [
      'Bug tickets with reproduction packages and log attachments.',
      'Cross-unit evidence where comparison was required.',
      'Recorded dispositions such as Closed / Cannot Duplicate are stated only when that was the outcome — successful fixes are not invented.',
    ],
    technologies: [
      'Bug tracking',
      'Event Viewer / diagnostic logs',
      'Cross-unit evidence',
      'Regression suites',
    ],
    transferable: [
      'Incident documentation quality',
      'Evidence-based escalation',
      'Regression after change windows',
    ],
    integrityNote:
      'Specific defect resolution successes are not claimed beyond recorded ticket dispositions.',
  },
]
