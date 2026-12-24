import { Reveal, Section } from '@/components/ui/primitives'
import { useLens } from '@/lens/LensContext'
import { roleBullets, sortedRoles } from '@/lens/selectors'

export function Experience() {
  const { lens } = useLens()
  const roles = sortedRoles(lens)
  const main = roles.filter((r) => !r.early)
  const early = roles.filter((r) => r.early)

  return (
    <Section
      id="experience"
      eyebrow="Work experience"
      title="Where I have worked and what I built"
      lead="Five years across healthcare, telecommunications and pharmaceuticals."
    >
      <ol className="space-y-6">
        {main.map((role, i) => (
          <li key={role.id}>
            <Reveal delay={i * 0.04}>
              <article className="card p-6 sm:p-8">
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{role.company}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{role.title}</p>
                  </div>
                  <div className="text-sm text-muted sm:text-right">
                    <p className="font-medium text-fg">{role.period}</p>
                    <p className="mt-0.5">
                      {role.industry ? `${role.industry} · ` : ''}
                      {role.location}
                    </p>
                  </div>
                </header>

                <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg">{role.summary}</p>

                {role.metrics.length > 0 && (
                  <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
                    {role.metrics.map((m) => (
                      <div key={m.id} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1 text-sm leading-snug text-muted">{m.label}</dt>
                        <dd className="text-2xl font-semibold tracking-tight">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="mt-6 space-y-4">
                  {roleBullets(role, lens).map((b) => (
                    <li key={b.text} className="grid gap-x-6 gap-y-1 sm:grid-cols-[11rem_1fr]">
                      <span className="text-sm font-semibold leading-relaxed text-fg">
                        {b.label}
                      </span>
                      <span className="max-w-2xl text-sm leading-relaxed text-muted">{b.text}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`Tools used at ${role.company}`}>
                  {role.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <h3 className="mt-12 text-base font-semibold tracking-tight">Earlier internships</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {early.map((role) => (
          <li key={role.id} className="card p-5">
            <p className="text-sm font-semibold">{role.company}</p>
            <p className="mt-0.5 text-sm text-muted">
              {role.title} · {role.period} · {role.location}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{role.summary}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
