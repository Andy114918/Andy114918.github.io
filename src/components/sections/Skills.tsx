import { Section, ShowAll } from '@/components/ui/primitives'
import { useLens } from '@/lens/LensContext'
import { sortedSkillGroups } from '@/lens/selectors'

export function Skills() {
  const { lens } = useLens()
  const groups = sortedSkillGroups(lens)

  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.id}>
            <dt className="text-lg font-semibold tracking-tight">{group.name}</dt>
            <dd className="mt-2 text-base leading-relaxed text-fg">
              {group.skills
                .slice(0, 6)
                .map((s) => s.name)
                .join(', ')}
            </dd>
            <dd className="mt-1.5 text-base leading-relaxed text-muted">{group.summary}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <ShowAll label="Show all skills, and where I used each">
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {groups.map((group) => (
              <div key={group.id}>
                <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
                <ul className="mt-3 space-y-2 text-base">
                  {group.skills.map((s) => (
                    <li key={s.name}>
                      <span className="text-fg">{s.name}</span>
                      {s.provenance && <span className="text-muted">: {s.provenance}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ShowAll>
      </div>
    </Section>
  )
}
