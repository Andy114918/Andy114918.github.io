import { Section, ShowAll } from '@/components/ui/primitives'
import {
  experiments,
  githubProjects,
  githubUrl,
  type Diagram,
  type GithubProject,
} from '@/content/github'

function DiagramView({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'image') {
    return (
      <img
        src={diagram.src}
        alt={diagram.label}
        width={1050}
        height={1014}
        loading="lazy"
        className="mx-auto aspect-[64/101] w-full max-w-xs rounded-lg object-cover object-right
                   sm:aspect-auto sm:max-w-none"
      />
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
  const wide = f.diagram.kind === 'image'
  const href = project.liveUrl ?? project.repoUrl

  const intro = (
    <>
      <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
      <p
        className={`mt-4 font-semibold tracking-tight text-accent ${wide ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}
      >
        {f.result}
      </p>
      <p className={`mt-1 leading-snug text-fg ${wide ? 'text-lg' : 'text-base'}`}>{f.resultLabel}</p>
    </>
  )
  const details = (
    <>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-fg marker:text-muted">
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
    </>
  )

  if (wide) {
    return (
      <li className="card grid items-center gap-8 p-6 sm:p-8 lg:col-span-2 lg:grid-cols-2 lg:gap-12">
        <div>
          {intro}
          {details}
        </div>
        <DiagramView diagram={f.diagram} />
      </li>
    )
  }
  return (
    <li className="card flex flex-col p-6 sm:p-8">
      {intro}
      <div className="mt-5">
        <DiagramView diagram={f.diagram} />
      </div>
      {details}
    </li>
  )
}

export function GithubProjects() {
  // The one with a real screenshot goes first, full width.
  const featured = githubProjects
    .filter((p) => p.featured)
    .sort((a, b) => Number(b.featured?.diagram.kind === 'image') - Number(a.featured?.diagram.kind === 'image'))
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
      <ul className="grid gap-5 lg:grid-cols-2">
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
