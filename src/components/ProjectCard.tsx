import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { BrandIcon } from './BrandIcon'
import type { Project } from '../types'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col rounded-lg border border-[#E5E5E5] bg-white p-5 transition-[box-shadow,border-color,background-color] duration-300 hover:shadow-lg hover:shadow-neutral-200/60 dark:border-[#27272A] dark:bg-[#09090B] dark:hover:shadow-black/20"
    >
      <div className="overflow-hidden rounded-md border border-[#E5E5E5] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#111113]">
        <div className="relative aspect-[16/9] transition-transform duration-500 ease-out group-hover:scale-105">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,rgba(0,0,0,0.02),transparent)] dark:bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.03),transparent)]" aria-hidden="true" />
          <div className="absolute inset-x-4 top-4 flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full border border-[#D4D4D4] dark:border-[#3F3F46]" />
            <span className="size-2 rounded-full border border-[#D4D4D4] dark:border-[#3F3F46]" />
            <span className="size-2 rounded-full border border-[#D4D4D4] dark:border-[#3F3F46]" />
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="h-1.5 w-16 rounded-full bg-[#E5E5E5] dark:bg-[#27272A]" aria-hidden="true" />
              <p className="text-sm font-medium tracking-tight text-[#737373] dark:text-[#71717A]">{project.title}</p>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A3A3A3] dark:text-[#52525B]">
              {project.stack[0]}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#737373] dark:text-[#71717A]">
            {project.note}
          </p>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111111] dark:text-[#EDEDED]">
            {project.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-sm leading-6 text-[#525252] dark:text-[#A1A1AA]">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Стек проекта">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-md border border-[#E5E5E5] px-2 py-1 text-xs text-[#525252] dark:border-[#27272A] dark:text-[#A1A1AA]"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4 border-t border-[#E5E5E5] pt-4 text-sm dark:border-[#27272A]">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[#525252] transition-colors hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#EDEDED]"
        >
          <BrandIcon name="github" className="size-4" />
          GitHub
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#3B82F6] dark:hover:text-[#60A5FA]"
          >
            Смотреть кейс
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  )
}
