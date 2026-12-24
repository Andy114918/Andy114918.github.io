import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import type { ReactElement } from 'react'

import { LensProvider } from '@/lens/LensContext'
import { Hero } from '@/components/sections/Hero'
import { Work } from '@/components/sections/Work'
import { GithubProjects } from '@/components/sections/GithubProjects'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { Credentials } from '@/components/sections/Credentials'
import { Recognition } from '@/components/sections/Recognition'
import { Contact } from '@/components/sections/Contact'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { RagPipeline } from '@/components/viz/RagPipeline'
import { McpFlow } from '@/components/viz/McpFlow'
import { AgentTree } from '@/components/viz/AgentTree'
import { Timeline } from '@/components/viz/Timeline'
import { CaseStudy } from '@/pages/CaseStudy'
import { NotFound } from '@/pages/NotFound'
import { projects } from '@/content/projects'

function mount(ui: ReactElement, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <LensProvider>{ui}</LensProvider>
    </MemoryRouter>
  )
}

/**
 * Smoke coverage for every section.
 *
 * These exist because a bug shipped that every pure-function test missed: the
 * impact strip rendered the wrong lens's numbers while the selectors were
 * perfectly correct. Mounting each section catches render-time crashes and
 * missing headings, which is the failure mode unit tests cannot see.
 */
describe('every section renders with its heading', () => {
  const cases: Array<[string, ReactElement, string]> = [
    ['Hero', <Hero />, 'Anirudh Edupuganti'],
    ['Experience', <Experience />, 'Work experience'],
    ['GithubProjects', <GithubProjects />, 'Projects'],
    ['Work', <Work />, 'Case studies'],
    ['Skills', <Skills />, 'Skills'],
    ['Credentials', <Credentials />, 'Education and certifications'],
    ['Recognition', <Recognition />, 'Research and recognition'],
    ['Contact', <Contact />, 'Contact me'],
  ]

  it.each(cases)('%s', (_name, element, heading) => {
    mount(element)
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
  })
})

describe('show all', () => {
  it('reveals every certificate only when asked', async () => {
    mount(<Credentials />)
    expect(screen.queryByText('Agentic Frameworks')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Show all 22 certificates' }))
    expect(screen.getByText('Agentic Frameworks')).toBeInTheDocument()
  })

  it('opens press, publications, timeline and community', async () => {
    mount(<Recognition />)
    for (const b of screen.getAllByRole('button', { name: /Show all/ })) await userEvent.click(b)
    expect(screen.getByText('The Hindu')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Recognition' })).toBeInTheDocument()
    expect(screen.getByText('Patents')).toBeInTheDocument()
  })

  it('offers an email button in the contact section', () => {
    mount(<Contact />)
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:/)
    )
  })

  it('features three projects and two case studies', () => {
    mount(<GithubProjects />)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    mount(<Work />)
    expect(screen.getAllByRole('link', { name: /case study$/ })).toHaveLength(2)
  })
})

describe('layout chrome', () => {
  it('opens the phone menu and closes it after a choice', async () => {
    mount(<Nav theme="dark" onToggleTheme={() => {}} onOpenPalette={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const links = screen.getAllByRole('link', { name: 'Skills' })
    expect(links).toHaveLength(2)
    await userEvent.click(links[1]!)
    expect(screen.getAllByRole('link', { name: 'Skills' })).toHaveLength(1)
  })

  it('renders the nav with its section links and no role tabs', () => {
    mount(<Nav theme="dark" onToggleTheme={() => {}} onOpenPalette={() => {}} />)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Projects' })[0]).toBeInTheDocument()
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument()
  })

  it('renders the footer contact links', () => {
    mount(<Footer />)
    expect(screen.getByRole('link', { name: 'Email' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('download')
  })

  it('renders nothing when the command palette is closed', () => {
    mount(<CommandPalette open={false} onClose={() => {}} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders a searchable dialog when the command palette is open', () => {
    mount(<CommandPalette open onClose={() => {}} />)
    expect(screen.getByRole('dialog', { name: 'Command palette' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument()
    // The lens entries went with the role tabs.
    expect(screen.queryByText(/^View as /)).not.toBeInTheDocument()
  })
})

describe('interactive visualisations', () => {
  it('renders the RAG pipeline with a selectable stage', () => {
    mount(<RagPipeline />)
    expect(screen.getByRole('button', { name: /Semantic router/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('renders the MCP flow with both scenarios', () => {
    mount(<McpFlow />)
    expect(screen.getByRole('button', { name: /SSIS package failed/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Terraform state drift/ })).toBeInTheDocument()
  })

  it('renders the agent tree with a supervisor and subagents', () => {
    mount(<AgentTree />)
    expect(screen.getByText('Supervisor')).toBeInTheDocument()
    expect(screen.getByText('Summarise')).toBeInTheDocument()
  })

  it('renders the timeline with its track filters', () => {
    mount(<Timeline />)
    expect(screen.getByRole('group', { name: 'Filter timeline by track' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Recognition' })).toBeInTheDocument()
  })
})

describe('case study routing', () => {
  function mountRoute(path: string) {
    return render(
      <MemoryRouter initialEntries={[path]}>
        <LensProvider>
          <Routes>
            <Route path="/case/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </LensProvider>
      </MemoryRouter>
    )
  }

  it.each(projects.map((p) => [p.slug, p.title]))('renders /case/%s', (slug, title) => {
    mountRoute(`/case/${slug}`)
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
  })

  it('renders every narrative section heading for a case study', () => {
    const project = projects[0]!
    mountRoute(`/case/${project.slug}`)
    for (const section of project.sections) {
      expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument()
    }
  })

  it('falls back to the 404 view for an unknown slug', () => {
    mountRoute('/case/does-not-exist')
    expect(screen.getByRole('heading', { name: 'This page does not exist' })).toBeInTheDocument()
  })

  it('renders the 404 view for an unknown path', () => {
    mountRoute('/nonsense')
    expect(screen.getByRole('heading', { name: 'This page does not exist' })).toBeInTheDocument()
  })
})
