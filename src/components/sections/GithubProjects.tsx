import { Section, ShowAll } from '@/components/ui/primitives'
import {
  experiments,
  githubProjects,
  githubUrl,
  type Diagram,
  type GithubProject,
} from '@/content/github'

function DiagramView({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'match') {
    return (
      <figure
        aria-label={diagram.label}
        className="flex h-full flex-col justify-center rounded-lg bg-raised p-5"
      >
        <figcaption className="text-base font-semibold">{diagram.heading}</figcaption>
        <dl className="mt-3 divide-y divide-line">
          {diagram.rows.map((r) => (
            <div key={r.from} className="flex flex-wrap justify-between gap-x-4 py-3 text-base">
              <dt className="text-muted">{r.from}</dt>
              <dd className="font-medium text-fg">{r.to}</dd>
            </div>
          ))}
        </dl>
      </figure>
    )
  }
  return (
    <figure aria-label={diagram.label} className="h-full rounded-lg bg-raised p-5">
      <ol>
        {diagram.steps.map((s, i) => (
          <li key={s.title}>
            {i > 0 && (
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                aria-hidden="true"
                className="mx-auto text-accent"
              >
                <path d="M8 2v15M3 12l5 5 5-5" stroke="currentColor" strokeWidth="2" />
              </svg>
            )}
            <div className="rounded-md border border-line bg-surface px-3 py-2 text-center">
              <p className="text-base font-semibold leading-snug">{s.title}</p>
              <p className="text-sm text-muted">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}

const CTA =
  'inline-block rounded-lg border border-accent px-4 py-2.5 text-base font-semibold text-accent ' +
  'transition-colors hover:bg-accent hover:text-accent-fg'

function FeaturedCard({ project }: { project: GithubProject }) {
  const f = project.featured
  if (!f) return null
  const href = project.liveUrl ?? project.repoUrl
  return (
    <li className="card flex flex-col p-6">
      <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-accent">{f.result}</p>
      <p className="mt-1 text-base leading-snug text-fg lg:min-h-[2.75rem]">{f.resultLabel}</p>
      <div className="mt-5 lg:h-[17.5rem]">
        <DiagramView diagram={f.diagram} />
      </div>
      <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-base leading-relaxed text-fg marker:text-muted">
        {f.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={href} target="_blank" rel="noreferrer noopener" className={CTA}>
          {project.liveUrl ? 'Open Cloud Atlas' : `Try ${project.name}`}
        </a>
        {project.liveUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-base font-medium text-accent hover:underline"
          >
            See the code
          </a>
        )}
      </div>
    </li>
  )
}

export function GithubProjects() {
  const featured = githubProjects.filter((p) => p.featured)
  const rest = [
    ...githubProjects
      .filter((p) => !p.featured)
      .map((p) => ({
        id: p.id,
        name: p.name,
        summary: `${p.tagline}. ${p.problem}`,
        repoUrl: p.repoUrl,
        note: p.note,
      })),
    ...experiments.map((e) => ({ ...e, note: undefined })),
  ]

  return (
    <Section id="projects" title="Projects" tone="raised">
      <ul className="grid gap-5 lg:grid-cols-3">
        {featured.map((p) => (
          <FeaturedCard key={p.id} project={p} />
        ))}
      </ul>

      <div className="mt-8">
        <ShowAll label={`Show all ${featured.length + rest.length} projects`}>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {rest.map((e) => (
              <li key={e.id} className="border-t border-line py-5">
                <h3 className="text-base font-semibold">
                  {e.repoUrl ? (
                    <a
                      href={e.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-accent hover:underline"
                    >
                      {e.name}
                    </a>
                  ) : (
                    e.name
                  )}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted">{e.summary}</p>
                {e.note && <p className="mt-1 text-base text-muted">{e.note}</p>}
              </li>
            ))}
          </ul>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-block text-base font-medium text-accent hover:underline"
          >
            See everything on GitHub
          </a>
        </ShowAll>
      </div>
    </Section>
  )
}
