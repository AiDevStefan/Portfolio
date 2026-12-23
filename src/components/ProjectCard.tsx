import { ArrowUpRight, Atom, Binary, Braces, FileCode2, ScanFace, Terminal } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { BrandIcon } from './BrandIcon'
import type { Project, ProjectAccent, ProjectIconName } from '../types'

interface ProjectCardProps {
  project: Project
  index: number
}

const fallbackIcons = [Braces, Atom, FileCode2, Terminal, Binary]
const iconMap = {
  ScanFace,
  Braces,
  Atom,
  FileCode2,
  Terminal,
  Binary,
} satisfies Record<ProjectIconName, typeof ScanFace>

const accentMap: Record<ProjectAccent, { glow: string; line: string; iconColor: string }> = {
  green: {
    glow: 'bg-emerald-500/[0.12] dark:bg-emerald-400/[0.12]',
    line: 'rgba(16, 185, 129, 0.14)',
    iconColor: 'text-emerald-600/25 dark:text-emerald-400/20',
  },
  blue: {
    glow: 'bg-sky-500/[0.10] dark:bg-sky-400/[0.10]',
    line: 'rgba(14, 165, 233, 0.10)',
    iconColor: 'text-sky-600/20 dark:text-sky-400/15',
  },
  amber: {
    glow: 'bg-amber-500/[0.10] dark:bg-amber-400/[0.10]',
    line: 'rgba(245, 158, 11, 0.10)',
    iconColor: 'text-amber-600/20 dark:text-amber-400/15',
  },
  violet: {
    glow: 'bg-violet-500/[0.10] dark:bg-violet-400/[0.10]',
    line: 'rgba(139, 92, 246, 0.10)',
    iconColor: 'text-violet-600/20 dark:text-violet-400/15',
  },
  rose: {
    glow: 'bg-rose-500/[0.10] dark:bg-rose-400/[0.10]',
    line: 'rgba(244, 63, 94, 0.09)',
    iconColor: 'text-rose-600/20 dark:text-rose-400/15',
  },
  neutral: {
    glow: 'bg-neutral-500/[0.08] dark:bg-neutral-400/[0.08]',
    line: 'rgba(115, 115, 115, 0.12)',
    iconColor: 'text-neutral-600/20 dark:text-neutral-600/15',
  },
}

function getPreviewTheme(project: Project, index: number) {
  if (project.accent) {
    return { Icon: project.icon ? iconMap[project.icon] : fallbackIcons[index % fallbackIcons.length], ...accentMap[project.accent] }
  }

  const stack = project.stack.map((item) => item.toLowerCase())
  const hasTs = stack.includes('typescript') || stack.includes('ts')
  const hasJs = stack.includes('javascript') || stack.includes('js')

  const accents = hasTs ? [accentMap.blue, accentMap.green] : hasJs ? [accentMap.amber, accentMap.violet] : [accentMap.rose]
  const accent = accents[index % accents.length]
  return { Icon: project.icon ? iconMap[project.icon] : fallbackIcons[index % fallbackIcons.length], ...accent }
}

function hasValidUrl(url?: string | null): url is string {
  return Boolean(url && url !== '#')
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const [imgFailed, setImgFailed] = useState(false)
  const demoUrl = hasValidUrl(project.demoUrl) ? project.demoUrl : null
  const repoUrl = hasValidUrl(project.repoUrl) ? project.repoUrl : null
  const primaryHref = demoUrl ?? repoUrl ?? '#'
  const primaryLabel = demoUrl ? `Открыть демо проекта ${project.title}` : `Открыть репозиторий проекта ${project.title} на GitHub`
  const theme = getPreviewTheme(project, index)
  const PreviewIcon = theme.Icon
  const showImage = Boolean(project.image) && !imgFailed

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full cursor-pointer flex-col rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-5 transition-[box-shadow,border-color] duration-300 hover:border-[#FF5C00] hover:shadow-[0_24px_60px_-28px_rgba(255,92,0,0.55)] focus-within:border-[#FF5C00] focus-within:shadow-[0_24px_60px_-28px_rgba(255,92,0,0.55)]"
    >
      <a href={primaryHref} target="_blank" rel="noopener noreferrer" aria-label={primaryLabel} className="absolute inset-0 z-0 rounded-lg" />

      <div className="pointer-events-none relative overflow-hidden rounded-md border border-[var(--line)] bg-[var(--bg-surface-2)]">
        <div className="relative aspect-video">
          {showImage ? (
            <>
              <img
                src={project.image}
                alt={`Превью проекта ${project.title}`}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" aria-hidden="true" />
              <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm" />
                  <span className="size-2 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm" />
                  <span className="size-2 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm" />
                </div>
                <span className="rounded-md border border-white/20 bg-black/35 px-2 py-1 font-mono text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
                  {project.stack[0]}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3">
                <span className="rounded-md border border-white/20 bg-black/40 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
                  {project.note}
                </span>
              </div>
            </>
          ) : (
            <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-neutral-100 to-neutral-200 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800" aria-hidden="true" />
              <div
                className="absolute inset-0 opacity-70 dark:opacity-50"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.line} 1px, transparent 1px), linear-gradient(to bottom, ${theme.line} 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
                aria-hidden="true"
              />
              <div className={`absolute -right-4 -top-4 size-28 rounded-full blur-2xl ${theme.glow}`} aria-hidden="true" />
              <div className={`absolute -bottom-6 left-8 size-24 rounded-full blur-2xl ${theme.glow}`} aria-hidden="true" />

              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full border border-neutral-300 bg-white/70 dark:border-neutral-700 dark:bg-neutral-800" />
                  <span className="size-2 rounded-full border border-neutral-300 bg-white/70 dark:border-neutral-700 dark:bg-neutral-800" />
                  <span className="size-2 rounded-full border border-neutral-300 bg-white/70 dark:border-neutral-700 dark:bg-neutral-800" />
                </div>
                <span className="rounded-md border border-neutral-200/80 bg-white/70 px-2 py-1 font-mono text-[10px] font-medium tracking-wide text-neutral-500 backdrop-blur-sm dark:border-neutral-700/80 dark:bg-neutral-900/70 dark:text-neutral-400">
                  {project.stack[0]}
                </span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <PreviewIcon className={`size-20 ${theme.iconColor}`} strokeWidth={1.25} />
              </div>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <span className="rounded-md border border-neutral-200/70 bg-white/60 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-400">
                  {project.note}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">{project.title}</h3>
          <span
            className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-subtle)] opacity-40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#FF5C00] group-hover:text-[#FF5C00] group-hover:opacity-100"
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <p className="mt-2 text-sm leading-6 text-[var(--fg-muted)]">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Стек проекта">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-[var(--line)] px-2.5 py-1 font-mono text-[11px] leading-none text-[var(--fg-muted)]">
              {item}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4 text-sm">
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Открыть репозиторий проекта ${project.title} на GitHub`}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--bg-surface-2)] px-3 py-1.5 font-medium text-[var(--github)] transition-colors hover:border-[var(--github)] hover:text-[var(--github-hover)]"
              >
                <BrandIcon name="github" className="size-4" />
                GitHub
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Открыть демо проекта ${project.title}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#FF5C00] px-3 py-1.5 font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
              >
                Демо
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
