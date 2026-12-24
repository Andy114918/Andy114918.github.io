import { Reveal, Section } from '@/components/ui/primitives'
import { experiments, githubProjects, githubUrl, type GithubProject } from '@/content/github'

function Preview({ project }: { project: GithubProject }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? ''}
        width={1000}
        height={540}
        loading="lazy"
        className="h-auto w-full rounded-lg border border-line"
      />
    )
  }
  return (
    <div className="rounded-lg border border-line bg-raised p-5">
      <p className="text-sm font-semibold">Tools it gives Claude</p>
      <dl className="mt-4 space-y-4">
        {project.tools?.map((t) => (
          <div key={t.name}>
            <dt className="break-words font-mono text-sm text-accent">{t.name}</dt>
            <dd className="mt-1 text-sm text-muted">{t.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function GithubProjects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Tools I have built"
      lead="Most have public code on GitHub, with a quickstart so you can try them in a few minutes."
      tone="raised"
    >
      <ol className="space-y-6">
        {githubProjects.map((p) => (
          <li key={p.id}>
            <Reveal>
              <article className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-fg">{p.problem}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-faint">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-5">
                  <Preview project={p} />
                  <ul className="flex flex-wrap gap-1.5" aria-label={`Built with, ${p.name}`}>
                    {p.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-accent hover:underline"
                      >
                        {p.liveLabel}
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`View ${p.name} on GitHub`}
                        className="text-accent hover:underline"
                      >
                        View on GitHub
                      </a>
                    )}
                    {p.note && <p className="font-normal text-muted">{p.note}</p>}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 text-lg font-semibold tracking-tight">Smaller projects and experiments</h3>
      <ul className="mt-5 grid gap-x-10 md:grid-cols-2">
        {experiments.map((e) => (
          <li key={e.id} className="border-t border-line py-5">
            <a
              href={e.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-semibold text-accent hover:underline"
            >
              {e.name}
            </a>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.summary}</p>
            <p className="mt-1.5 text-xs text-faint">{e.stack.join(', ')}</p>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm">
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-accent hover:underline"
        >
          See everything on GitHub
        </a>
      </p>
    </Section>
  )
}
