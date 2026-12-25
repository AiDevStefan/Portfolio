import type { ReactNode } from 'react'
import {
  siCss,
  siEslint,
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
  ESLint: siEslint,
}

const brandColors: Record<string, string> = {
  TypeScript: 'text-[#3178C6]',
  JavaScript: 'text-[#F7DF1E]',
  HTML: 'text-[#E34F26]',
  CSS: 'text-[#663399] dark:text-[#7C5CE0]',
  React: 'text-[#61DAFB]',
  'Next.js': 'text-[#000000] dark:text-[#FFFFFF]',
  'Tailwind CSS': 'text-[#06B6D4]',
  Git: 'text-[#F05032]',
  ESLint: 'text-[#4B32C3] dark:text-[#8C7BFF]',
}

const negativeSpaceFills: Record<string, ReactNode> = {
  TypeScript: <rect width="24" height="24" rx="1.125" fill="#FFFFFF" />,
  JavaScript: <rect width="24" height="24" fill="#0D0D0D" />,
  HTML5: <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0Z" fill="#FFFFFF" />,
  CSS: <rect width="24" height="24" rx="3.84" fill="#FFFFFF" />,
  Git: <rect x="3.9" y="3.9" width="16.2" height="16.2" rx="1.55" transform="rotate(45 12 12)" fill="#FFFFFF" />,
  ESLint: <path d="M12 2.6 21.5 8v8L12 21.4 2.5 16V8Z" fill="#FFFFFF" />,
}

interface SkillIconProps {
  name: string
  className?: string
}

function ZustandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="5.8" cy="6.2" r="3.2" className="fill-[#6B4A37] dark:fill-[#B08055]" />
      <circle cx="18.2" cy="6.2" r="3.2" className="fill-[#6B4A37] dark:fill-[#B08055]" />
      <circle cx="12" cy="13.2" r="7.6" className="fill-[#6B4A37] dark:fill-[#B08055]" />
      <circle cx="5.4" cy="5.3" r="1.25" className="fill-[#D2A57C] dark:fill-[#E2BE98]" />
      <circle cx="18.6" cy="5.3" r="1.25" className="fill-[#D2A57C] dark:fill-[#E2BE98]" />
      <ellipse cx="12" cy="15.5" rx="4.1" ry="3.3" className="fill-[#D2A57C] dark:fill-[#E2BE98]" />
      <circle cx="8.7" cy="11.8" r="1.05" fill="#1F140D" />
      <circle cx="15.3" cy="11.8" r="1.05" fill="#1F140D" />
      <ellipse cx="12" cy="14.4" rx="1.45" ry="1.05" fill="#2A1B12" />
      <path
        d="M12 15.4v1.1M12 16.5c-.55.55-1.25.75-1.95.75M12 16.5c.55.55 1.25.75 1.95.75"
        fill="none"
        stroke="#2A1B12"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FigmaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="24 0 86 129" className={className} aria-hidden="true" focusable="false">
      <path fill="#0ACF83" d="M45.5 129c11.9 0 21.5-9.6 21.5-21.5V86H45.5C33.6 86 24 95.6 24 107.5S33.6 129 45.5 129Z" />
      <path fill="#A259FF" d="M24 64.5C24 52.6 33.6 43 45.5 43H67v43H45.5C33.6 86 24 76.4 24 64.5Z" />
      <path fill="#F24E1E" d="M24 21.5C24 9.6 33.6 0 45.5 0H67v43H45.5C33.6 43 24 33.4 24 21.5Z" />
      <path fill="#FF7262" d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 43 88.5 43H67V0Z" />
      <path fill="#1ABCFE" d="M110 64.5c0 11.9-9.6 21.5-21.5 21.5S67 76.4 67 64.5 76.6 43 88.5 43 110 52.6 110 64.5Z" />
    </svg>
  )
}

function ViteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vite-brand-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#41D1FF" />
          <stop offset="100%" stopColor="#BD34FE" />
        </linearGradient>
      </defs>
      <path fill="url(#vite-brand-gradient)" d={siVite.path} />
    </svg>
  )
}

export function SkillIcon({ name, className }: SkillIconProps) {
  if (name === 'Zustand') {
    return <ZustandIcon className={className} />
  }
  if (name === 'Figma') {
    return <FigmaIcon className={className} />
  }
  if (name === 'Vite') {
    return <ViteIcon className={className} />
  }

  const icon = brandIcons[name]
  if (!icon) {
    return null
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className ?? ''} ${brandColors[name] ?? ''}`}
      aria-hidden="true"
      focusable="false"
    >
      {negativeSpaceFills[name]}
      <path d={icon.path} />
    </svg>
  )
}
