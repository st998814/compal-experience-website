export type HardwareComponent = {
  id: string
  label: string
  shortLabel: string
  experience: string
  technologies: string[]
  responsibilities: string[]
}

export const hardwareComponents: HardwareComponent[] = [
  {
    id: 'cpu-gpu',
    label: 'CPU / GPU',
    shortLabel: 'CPU/GPU',
    experience:
      'Validated system stability and CPU/GPU behaviour under functional and stress workloads as part of notebook system-level testing.',
    technologies: ['WinPVT', 'Stability / stress suites', 'Performance observation'],
    responsibilities: [
      'Executed stability and performance-related test cases',
      'Observed thermal and power-state behaviour during long-duration runs',
      'Recorded failure symptoms with configuration context for engineering follow-up',
    ],
  },
  {
    id: 'ram',
    label: 'RAM',
    shortLabel: 'RAM',
    experience:
      'Managed different hardware configurations, replaced RAM modules and performed cross-validation to isolate potential hardware-related failures.',
    technologies: ['Module swap', 'Configuration baselines', 'Multi-unit comparison'],
    responsibilities: [
      'Disassembled and reassembled notebooks for RAM changes',
      'Verified post-change hardware recognition and boot behaviour',
      'Kept comparable configurations across test units for reproducible results',
    ],
  },
  {
    id: 'ssd',
    label: 'SSD',
    shortLabel: 'SSD',
    experience:
      'Swapped SSDs across test units, redeployed images and cross-checked behaviour to isolate storage-related versus software-related issues.',
    technologies: ['Drive replacement', 'Image redeployment', 'Boot path validation'],
    responsibilities: [
      'Prepared storage configurations for provisioning workflows',
      'Validated boot and imaging after hardware changes',
      'Documented unit and version differences when isolating failures',
    ],
  },
  {
    id: 'bios',
    label: 'BIOS / UEFI',
    shortLabel: 'BIOS',
    experience:
      'Performed BIOS flashing, firmware configuration, version comparisons, pre-release validation and regression testing.',
    technologies: ['BIOS flash tools', 'UEFI setup', 'Release matrices'],
    responsibilities: [
      'Flashed specified BIOS builds for pre-release validation',
      'Adjusted UEFI boot options for network and local boot paths',
      'Retested known issues and related features after firmware updates',
    ],
  },
  {
    id: 'network',
    label: 'Network Interface',
    shortLabel: 'NIC',
    experience:
      'Validated LAN and WLAN connectivity, IPv4/IPv6 PXE network boot and Wi-Fi behaviour across multiple test units.',
    technologies: ['PXE / Network Boot', 'LAN / WLAN', 'IPv4 / IPv6 NIC options'],
    responsibilities: [
      'Confirmed NIC and UEFI network-boot options before provisioning',
      'Validated wired and wireless connectivity under controlled conditions',
      'Cross-checked connect/reconnect behaviour across several units',
    ],
  },
  {
    id: 'io',
    label: 'External I/O',
    shortLabel: 'I/O',
    experience:
      'Validated peripheral and docking-station behaviour, including device and port functionality after restart or resume from standby and hibernation.',
    technologies: ['Docking stations', 'USB / display ports', 'Peripheral checks'],
    responsibilities: [
      'Ran compatibility and functional checks on external interfaces',
      'Verified device behaviour following power-state transitions',
      'Captured reproduction steps when ports or peripherals misbehaved',
    ],
  },
  {
    id: 'power',
    label: 'Power Management',
    shortLabel: 'Power',
    experience:
      'Validated ACPI S3 sleep, S4 hibernation, Modern Standby, system restart and device functionality following power-state transitions.',
    technologies: ['ACPI S3 / S4', 'Modern Standby', 'Power diagnostic events'],
    responsibilities: [
      'Executed sleep, hibernation and Modern Standby test cases',
      'Compared power diagnostic timelines (Sleep, Active, Bugcheck) with observed issues',
      'Confirmed device and port behaviour after resume and restart',
    ],
  },
]
