import { Reveal } from './Reveal'

type Props = {
  eyebrow?: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <header className="accent-rail">
        {eyebrow ? (
          <p className="mb-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">{eyebrow}</p>
        ) : null}
        <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">{description}</p>
        ) : null}
      </header>
    </Reveal>
  )
}
