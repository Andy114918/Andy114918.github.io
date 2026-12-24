import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/content/profile'
import type { Theme } from '@/lib/theme'
import { ThemeToggle } from './ThemeToggle'

export const NAV_SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'work', label: 'Case studies' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
] as const

interface NavProps {
  theme: Theme
  onToggleTheme: () => void
  onOpenPalette: () => void
}

export function Nav({ theme, onToggleTheme, onOpenPalette }: NavProps) {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)

  // Anchors only resolve on the home page; from a case study they need to
  // navigate home first, so they become root-relative links with a hash.
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-md">
      <nav className="shell flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Link
          to="/"
          className="shrink-0 text-base font-semibold tracking-tight hover:text-accent"
        >
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={href(s.id)} className="text-sm text-muted transition-colors hover:text-fg">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            /* No aria-label: the visible "Search" text is the accessible name.
               An aria-label that does not contain the visible text breaks
               voice control, which types what it sees. */
            title="Search (Ctrl+K)"
            className="hidden items-center gap-2 rounded-lg border border-line bg-raised px-2.5 py-2
                       text-xs text-faint transition-colors hover:text-fg md:flex"
          >
            <span>Search</span>
            <kbd className="rounded border border-line bg-surface px-1 font-mono text-xs">
              ⌘K
            </kbd>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg border border-line bg-raised px-3 py-1.5 text-sm font-medium text-fg lg:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul
          id="mobile-menu"
          className="shell absolute inset-x-0 top-full border-y border-line bg-bg pb-4 pt-2 shadow-lg lg:hidden"
        >
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={href(s.id)}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-base font-medium text-fg hover:text-accent"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
