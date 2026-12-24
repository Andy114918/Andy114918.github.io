import { pressItems, pressPullQuote } from '@/content/press'

export function PressCoverage() {
  return (
    <div>
      <blockquote className="max-w-3xl border-l-2 border-accent pl-5">
        <p className="text-lg leading-relaxed text-fg">&ldquo;{pressPullQuote.text}&rdquo;</p>
        <footer className="mt-2 text-sm text-muted">{pressPullQuote.attribution}</footer>
      </blockquote>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pressItems.map((item) => (
          <li key={item.id}>
            <figure className="card h-full overflow-hidden">
              <img
                src={item.image}
                alt={`${item.outlet} coverage of the AgriAI pest control device launch`}
                loading="lazy"
                className="h-44 w-full border-b border-line object-cover object-top"
              />
              <figcaption className="p-4">
                <p className="text-sm font-semibold text-fg">
                  {item.outlet}
                  {item.language === 'Telugu' && ' (Telugu)'}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.headline}</p>
                {item.date && <p className="mt-1 text-sm text-muted">{item.date}</p>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}
