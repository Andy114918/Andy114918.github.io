import { useLens } from '@/lens/LensContext'
import { heroMetrics } from '@/lens/selectors'

/**
 * The four numbers a recruiter sees first, inside the hero. Which four depends
 * on the lens. Each keeps its source as a tooltip.
 */
export function Impact() {
  const { lens } = useLens()
  return (
    <section aria-label="Results at work" className="border-t border-line pt-5 sm:pt-8">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
        {heroMetrics(lens).map((m) => (
          <div key={m.id} title={m.sourceNote} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm leading-snug text-muted sm:text-base">{m.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-fg sm:text-4xl">{m.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
