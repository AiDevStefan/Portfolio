import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="top" className="border-b border-[#E5E5E5] dark:border-[#27272A]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-28">
        <p className="text-sm font-medium text-[#525252] dark:text-[#A1A1AA]">{profile.role}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl dark:text-[#EDEDED]">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#525252] sm:text-lg dark:text-[#A1A1AA]">
          {profile.summary}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            Смотреть проекты
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md border border-[#E5E5E5] px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F5F5F5] dark:border-[#27272A] dark:text-[#EDEDED] dark:hover:bg-[#18181B]"
          >
            Связаться
          </a>
        </div>
      </div>
    </section>
  )
}
