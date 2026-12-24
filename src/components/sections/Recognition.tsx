import { useId, useState, type ReactNode } from 'react'
import { Section } from '@/components/ui/primitives'
import { Timeline } from '@/components/viz/Timeline'
import { CommunityList } from './Community'
import { PressCoverage } from './Press'
import { ResearchDetails } from './Research'

const HIGHLIGHTS = [
  {
    title: 'First-author paper, ICICT 2026 London',
    detail: 'An AI pest control system, piloted for 12 weeks in five villages.',
  },
  {
    title: 'Government of India letter of appreciation',
    detail: 'For technical contribution to the design and development of AgriAI.',
  },
  {
    title: 'Two published patent applications',
    detail: 'Biomedical image analysis and 3D reconstruction, filed in India in 2023.',
  },
]

function Row({ title, detail, children }: { title: string; detail: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left hover:text-accent"
        >
          <span>
            <span className="block text-base font-semibold">{title}</span>
            <span className="mt-0.5 block text-sm font-normal text-muted">{detail}</span>
          </span>
          <span className="shrink-0 text-sm font-medium text-accent">
            {open ? 'Hide' : 'Show all'}
          </span>
        </button>
      </h3>
      <div id={id} className={open ? 'pb-10 pt-4' : ''}>
        {open && children}
      </div>
    </div>
  )
}

export function Recognition() {
  return (
    <Section id="research" title="Research and recognition">
      <ul className="grid gap-8 md:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <li key={h.title}>
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{h.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{h.detail}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 border-t border-line">
        <Row title="Publications, patents and book" detail="Papers, two patent applications and a beginner’s guide to AI">
          <ResearchDetails />
        </Row>
        <Row title="Press" detail="Ten outlets, including The Hindu and The Times of India">
          <PressCoverage />
        </Row>
        <Row title="Timeline" detail="Work, research and education since 2015">
          <Timeline />
        </Row>
        <Row title="Community" detail="Organizations I have supported">
          <CommunityList />
        </Row>
      </div>
    </Section>
  )
}
