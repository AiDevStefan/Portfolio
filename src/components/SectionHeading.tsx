import Reveal from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  subtitle: string
  titleId?: string
}

export default function SectionHeading({ index, eyebrow, title, subtitle, titleId }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          <span className="size-1.5 shrink-0 rounded-full bg-[#FF5C00]" aria-hidden="true" />
          <span>{index}</span>
          <span className="h-px w-5 bg-[var(--line)]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={titleId} className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 text-base leading-7 text-[var(--fg-muted)]">{subtitle}</p>
      </Reveal>
    </div>
  )
}
