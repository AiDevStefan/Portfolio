import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--line)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <SectionHeading
          index="01"
          eyebrow="Проекты"
          title="Избранные проекты"
          titleId="projects-title"
          subtitle="Шесть штук, которые можно потрогать прямо сейчас — без «скоро в релизе»."
        />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
