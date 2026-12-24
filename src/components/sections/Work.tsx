import { Link } from 'react-router-dom'
import { Section, ShowAll } from '@/components/ui/primitives'
import { useLens } from '@/lens/LensContext'
import { sortedProjects } from '@/lens/selectors'

export function Work() {
  const { lens } = useLens()
  const projects = sortedProjects(lens)
  const featured = projects.filter((p) => p.card)
  const rest = projects.filter((p) => !p.card)

  return (
    <Section id="work" title="Case studies">
      <ul className="grid gap-5 lg:grid-cols-2">
        {featured.map((p) => (
          <li key={p.id} className="card flex flex-col p-6 sm:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{p.card?.name}</h3>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-accent">{p.card?.result}</p>
            <p className="mt-1 text-base text-fg">{p.card?.resultLabel}</p>
            <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-base leading-relaxed text-fg marker:text-muted">
              {p.card?.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              to={`/case/${p.slug}`}
              aria-label={`Read the ${p.card?.name} case study`}
              className="mt-6 self-start rounded-lg border border-accent px-4 py-2.5 text-base font-semibold
                         text-accent transition-colors hover:bg-accent hover:text-accent-fg"
            >
              Read the case study
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ShowAll label={`Show all ${projects.length} case studies`}>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {rest.map((p) => (
              <li key={p.id} className="border-t border-line py-5">
                <h3 className="text-base font-semibold">
                  <Link to={`/case/${p.slug}`} className="text-accent hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted">{p.tagline}</p>
              </li>
            ))}
          </ul>
        </ShowAll>
      </div>
    </Section>
  )
}
