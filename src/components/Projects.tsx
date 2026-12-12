import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-b border-[#E5E5E5] dark:border-[#27272A]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[#525252] dark:text-[#A1A1AA]">Проекты</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="projects-title" className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#EDEDED]">
              Избранные проекты
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-7 text-[#525252] dark:text-[#A1A1AA]">
              Небольшие проекты, где я практикую интерфейсы, состояние приложения и работу с данными.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
