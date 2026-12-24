import { Section } from '@/components/ui/primitives'
import { useLens } from '@/lens/LensContext'
import { roleBullets, sortedRoles } from '@/lens/selectors'

/**
 * Results first. Bullets marked `extra` cover work the three results do not
 * mention, so nothing is said twice; the full wording is in the resume PDF.
 */
export function Experience() {
  const { lens } = useLens()
  const roles = sortedRoles(lens)
  const main = roles.filter((r) => !r.early)
  const early = roles.filter((r) => r.early)

  return (
    <Section id="experience" title="Work experience">
      <ol className="divide-y divide-line border-y border-line">
        {main.map((role) => (
          <li key={role.id} className="grid gap-x-12 gap-y-6 py-9 lg:grid-cols-[17rem_1fr]">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{role.company}</h3>
              <p className="mt-1 text-base text-fg">{role.title}</p>
              <p className="mt-1 text-base text-muted">{role.period}</p>
            </div>

            <div>
              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
                {role.metrics.filter((m) => !m.heroOnly).map((m) => (
                  <div key={m.id} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-base leading-snug text-fg">
                      {m.label}
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{m.context}</span>
                    </dt>
                    <dd className="text-3xl font-semibold tracking-tight text-accent">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 list-disc space-y-2 pl-5 text-base leading-relaxed text-fg marker:text-muted">
                {roleBullets(role, lens)
                  .filter((b) => b.extra)
                  .map((b) => (
                    <li key={b.text}>{b.text}</li>
                  ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-base text-muted">
        <span className="font-semibold text-fg">Earlier internships: </span>
        {early.map((r) => `${r.company} (${r.period})`).join('; ')}
      </p>
    </Section>
  )
}
