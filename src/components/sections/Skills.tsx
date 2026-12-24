import { Section } from '@/components/ui/primitives'
import { useLens } from '@/lens/LensContext'
import { sortedSkillGroups } from '@/lens/selectors'

/**
 * No percentage bars. Skills with a known place of use are listed with it;
 * the rest are plain chips underneath.
 */
export function Skills() {
  const { lens } = useLens()
  const groups = sortedSkillGroups(lens)

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I work with, and where I used it"
      tone="raised"
    >
      <div className="divide-y divide-line border-y border-line">
        {groups.map((group) => {
          const used = group.skills.filter((s) => s.provenance)
          const rest = group.skills.filter((s) => !s.provenance)
          return (
            <div key={group.id} className="grid gap-x-10 gap-y-5 py-8 lg:grid-cols-[17rem_1fr]">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.summary}</p>
              </div>
              <div>
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {used.map((skill) => (
                    <li key={skill.name}>
                      <p className="text-sm font-semibold text-fg">{skill.name}</p>
                      <p className="mt-0.5 text-sm text-muted">{skill.provenance}</p>
                    </li>
                  ))}
                </ul>
                {rest.length > 0 && (
                  <p className="mt-5 text-sm text-muted">
                    <span className="font-semibold text-fg">Also: </span>
                    {rest.map((s) => s.name).join(', ')}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
