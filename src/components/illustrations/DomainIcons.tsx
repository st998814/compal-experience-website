type IconProps = { className?: string }

export function IconHardware({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="8" y="14" width="32" height="22" rx="2" stroke="#5EEAD4" strokeWidth="1.5" />
      <rect x="14" y="20" width="10" height="8" rx="1" stroke="#94A3B8" />
      <rect x="28" y="20" width="8" height="4" rx="0.5" fill="#5EEAD4" opacity="0.6" />
      <path d="M16 36h16" stroke="#263445" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconProvisioning({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="14" cy="24" r="6" stroke="#5EEAD4" strokeWidth="1.5" />
      <rect x="26" y="14" width="14" height="20" rx="2" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M20 24h6" stroke="#5EEAD4" strokeWidth="1.5" strokeDasharray="2 2" />
      <path d="M30 22h6M30 26h6M30 30h4" stroke="#5EEAD4" strokeWidth="1" opacity="0.7" />
    </svg>
  )
}

export function IconFirmware({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="12" y="12" width="24" height="24" rx="2" stroke="#5EEAD4" strokeWidth="1.5" />
      <path d="M18 20h12M18 24h8M18 28h10" stroke="#94A3B8" strokeWidth="1.2" />
      <circle cx="34" cy="16" r="3" fill="#5EEAD4" opacity="0.7" />
    </svg>
  )
}

export function IconAutomation({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="10" y="16" width="28" height="18" rx="2" stroke="#5EEAD4" strokeWidth="1.5" />
      <path d="M16 22l4 4 8-8" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 38h20" stroke="#263445" strokeWidth="2" />
    </svg>
  )
}

export function IconNetwork({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="4" fill="#5EEAD4" />
      <circle cx="12" cy="14" r="3" stroke="#94A3B8" />
      <circle cx="36" cy="14" r="3" stroke="#94A3B8" />
      <circle cx="12" cy="34" r="3" stroke="#94A3B8" />
      <circle cx="36" cy="34" r="3" stroke="#94A3B8" />
      <path d="M15 16l6 6M33 16l-6 6M15 32l6-6M33 32l-6-6" stroke="#263445" strokeWidth="1.2" />
    </svg>
  )
}

export function IconCollaboration({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="18" cy="18" r="5" stroke="#5EEAD4" strokeWidth="1.5" />
      <circle cx="32" cy="18" r="5" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M10 34c2-6 8-8 12-8s10 2 12 8" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export const domainIconMap = {
  hardware: IconHardware,
  provisioning: IconProvisioning,
  firmware: IconFirmware,
  automation: IconAutomation,
  network: IconNetwork,
  collaboration: IconCollaboration,
} as const
