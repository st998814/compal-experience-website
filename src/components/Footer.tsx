import { footerDisclosure, profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-sm text-accent">{profile.name}</p>
          <p className="mt-1 text-sm text-text-secondary">
            {profile.position}, {profile.company} ({profile.period})
          </p>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-text-secondary">{footerDisclosure}</p>
      </div>
    </footer>
  )
}
