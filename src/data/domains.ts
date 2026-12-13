export type ExperienceDomain = {
  id: string
  title: string
  summary: string
  details: string[]
  note?: string
}

export const experienceDomains: ExperienceDomain[] = [
  {
    id: 'hardware',
    title: 'Hardware & Equipment Management',
    summary:
      'Hands-on ownership of multiple notebook test units — configuration control, component swaps and reproducible test environments.',
    details: [
      'Managed multiple test units concurrently',
      'Notebook disassembly and reassembly',
      'RAM and SSD replacement',
      'Hardware, BIOS, driver and OS image configuration verification',
      'Test environment preparation and baseline control',
      'Documentation of unit and version changes for comparable results',
    ],
  },
  {
    id: 'provisioning',
    title: 'System Provisioning',
    summary:
      'End-to-end image deployment from network boot through WinPE to a configured Windows baseline with BIOS and drivers.',
    details: [
      'PXE / network boot into WinPE',
      'Windows image deployment from network servers',
      'BIOS flashing and UEFI boot configuration',
      'Driver installation and updates',
      'Stage-based diagnosis when NIC, WinPE or image steps failed',
    ],
    note: 'Worked within existing PXE and imaging infrastructure — did not independently design or administer those servers.',
  },
  {
    id: 'firmware',
    title: 'Firmware & System Validation',
    summary:
      'System-level functional validation covering BIOS releases, power states, drivers, peripherals and stability.',
    details: [
      'BIOS functionality, compatibility and release validation',
      'ACPI S3 sleep and S4 hibernation checks',
      'Modern Standby and power-state transition validation',
      'Boot, restart and shutdown behaviour',
      'Driver compatibility and peripheral / docking validation',
      'Stability and CPU/GPU performance-related testing',
    ],
  },
  {
    id: 'automation',
    title: 'Automated Testing',
    summary:
      'Executed long-duration automated suites and driver audits, then compared tool output with observed behaviour.',
    details: [
      'WinPVT automated functional and stress testing',
      'HP CPS Audit Tool for driver audit and compliance checks',
      'PowerShell script execution to run tests and collect results',
      'Long-duration automated runs with result and log analysis',
      'Correlation of automated output with manual observation',
    ],
    note: 'Executed and analysed results from established tools — did not develop the WinPVT or CPS frameworks.',
  },
  {
    id: 'network',
    title: 'Network & Fault Isolation',
    summary:
      'Systematic connectivity validation and multi-unit cross-checking to isolate hardware versus software variables.',
    details: [
      'LAN and WLAN connectivity validation',
      'IPv4 / IPv6 PXE network boot testing',
      'Wi-Fi troubleshooting under controlled AP settings and bands',
      'Multi-device cross-validation and version comparisons',
      'Event Viewer and diagnostic log review',
      'Changing one variable at a time to isolate faults',
    ],
  },
  {
    id: 'collaboration',
    title: 'Engineering Collaboration',
    summary:
      'Clear defect communication with internal R&D and HP engineers — reproduction, evidence and regression handover.',
    details: [
      'Test case design and revision contributions',
      'Bug tickets with reproduction steps, expected vs actual and frequency',
      'Log collection and cross-test evidence packages',
      'Defect tracking and regression testing on new builds',
      'Discussion of next steps with internal R&D and HP engineers',
    ],
  },
]
