import {
  siCss,
  siEslint,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

const brandIcons: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  React: siReact,
  'Next.js': siNextdotjs,
  'Tailwind CSS': siTailwindcss,
  Git: siGit,
  Vite: siVite,
  Figma: siFigma,
  ESLint: siEslint,
}

interface SkillIconProps {
  name: string
  className?: string
}

function ZustandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id="zustand-bear-mask">
          <rect width="24" height="24" fill="#000000" />
          <circle cx="12" cy="13.2" r="7.6" fill="#FFFFFF" />
          <circle cx="5.8" cy="6.2" r="3.2" fill="#FFFFFF" />
          <circle cx="18.2" cy="6.2" r="3.2" fill="#FFFFFF" />
          <circle cx="8.8" cy="11.8" r="1.05" fill="#000000" />
          <circle cx="15.2" cy="11.8" r="1.05" fill="#000000" />
          <ellipse cx="12" cy="15.5" rx="4.1" ry="3.3" fill="#000000" />
        </mask>
      </defs>
      <rect width="24" height="24" fill="currentColor" mask="url(#zustand-bear-mask)" />
      <ellipse cx="12" cy="14.2" rx="1.6" ry="1.15" fill="currentColor" />
    </svg>
  )
}

export function SkillIcon({ name, className }: SkillIconProps) {
  if (name === 'Zustand') {
    return <ZustandIcon className={className} />
  }

  const icon = brandIcons[name]
  if (!icon) {
    return null
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  )
}
