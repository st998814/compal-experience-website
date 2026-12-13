export type HardwareComponent = {
  id: string
  label: string
  shortLabel: string
  summary: string
  whatIDid: string[]
  tools: string[]
}

export const hardwareComponents: HardwareComponent[] = [
  {
    id: 'cpu-gpu',
    label: 'CPU / GPU',
    shortLabel: 'CPU/GPU',
    summary:
      'Validated system stability and CPU/GPU behaviour under functional and stress workloads.',
    whatIDid: [
      'I ran stability and performance-related test cases on prepared units.',
      'I watched thermal and power-state behaviour during long-duration runs.',
      'I recorded failure symptoms with configuration context for engineering follow-up.',
    ],
    tools: ['WinPVT', 'Stability / stress suites', 'Performance observation'],
  },
  {
    id: 'ram',
    label: 'RAM',
    shortLabel: 'RAM',
    summary:
      'Managed RAM configurations across units and cross-validated to isolate hardware-related failures.',
    whatIDid: [
      'I disassembled and reassembled notebooks to swap RAM modules.',
      'I verified hardware recognition and boot behaviour after each change.',
      'I kept comparable configurations across units for reproducible results.',
    ],
    tools: ['Module swap', 'Configuration baselines', 'Multi-unit comparison'],
  },
  {
    id: 'ssd',
    label: 'SSD',
    shortLabel: 'SSD',
    summary:
      'Swapped SSDs, redeployed images and cross-checked behaviour to isolate storage versus software issues.',
    whatIDid: [
      'I prepared storage configurations for provisioning workflows.',
      'I validated boot and imaging after hardware changes.',
      'I documented unit and version differences when isolating failures.',
    ],
    tools: ['Drive replacement', 'Image redeployment', 'Boot path validation'],
  },
  {
    id: 'bios',
    label: 'BIOS',
    shortLabel: 'BIOS',
    summary:
      'Flashed BIOS builds, configured UEFI options and ran pre-release validation with regression checks.',
    whatIDid: [
      'I flashed specified BIOS builds for pre-release validation.',
      'I adjusted UEFI boot options for network and local boot paths.',
      'I retested known issues and related features after firmware updates.',
    ],
    tools: ['BIOS flash tools', 'UEFI setup', 'Release matrices'],
  },
  {
    id: 'network',
    label: 'Wi‑Fi',
    shortLabel: 'Wi‑Fi',
    summary:
      'Validated WLAN connectivity, PXE-related NIC options and Wi‑Fi behaviour across multiple units.',
    whatIDid: [
      'I confirmed NIC and UEFI network-boot options before provisioning.',
      'I validated wireless connectivity under controlled AP conditions.',
      'I cross-checked connect and reconnect behaviour across several units.',
    ],
    tools: ['PXE / Network Boot', 'LAN / WLAN', 'IPv4 / IPv6 NIC options'],
  },
  {
    id: 'io',
    label: 'I/O',
    shortLabel: 'I/O',
    summary:
      'Validated ports, peripherals and docking behaviour after restart and power-state transitions.',
    whatIDid: [
      'I ran compatibility and functional checks on external interfaces.',
      'I verified device behaviour after resume from standby and hibernation.',
      'I captured reproduction steps when ports or peripherals misbehaved.',
    ],
    tools: ['Docking stations', 'USB / display ports', 'Peripheral checks'],
  },
  {
    id: 'power',
    label: 'Power',
    shortLabel: 'Power',
    summary:
      'Validated ACPI S3/S4, Modern Standby, restart and device behaviour after power-state transitions.',
    whatIDid: [
      'I executed sleep, hibernation and Modern Standby test cases.',
      'I compared power diagnostic timelines with observed issues.',
      'I confirmed device and port behaviour after resume and restart.',
    ],
    tools: ['ACPI S3 / S4', 'Modern Standby', 'Power diagnostic events'],
  },
]
