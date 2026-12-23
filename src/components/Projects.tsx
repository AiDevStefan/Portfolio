import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--line)] dark:border-[var(--line)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">Проекты</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="projects-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl dark:text-[var(--fg)]">
              Избранные проекты
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-7 text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">
              Небольшие проекты, где я практикую интерфейсы, состояние приложения и работу с данными.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

