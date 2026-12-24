import { availability, current, headline, pitch, profile } from '@/content/profile'
import { useLens } from '@/lens/LensContext'
import { Impact } from './Impact'

export function Hero() {
  const { lens } = useLens()

  return (
    <section aria-labelledby="hero-heading" className="border-b border-line bg-surface">
      <div className="shell py-6 sm:py-14">
        <div className="grid grid-cols-[1fr_auto] items-start gap-x-5 sm:gap-x-12">
          <div className="min-w-0">
            <h1
              id="hero-heading"
              className="text-2xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-accent sm:mt-3 sm:text-2xl">
              {headline[lens]}
            </p>
          </div>
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={160}
            height={160}
            loading="eager"
            className="h-16 w-16 shrink-0 rounded-2xl border border-line object-cover sm:row-span-2 sm:h-36 sm:w-36
                       lg:h-52 lg:w-52"
          />
          <p className="col-span-2 mt-4 max-w-3xl sm:col-span-1 text-base leading-relaxed text-fg sm:text-xl sm:leading-relaxed">
            {pitch[lens]}
          </p>
        </div>
        <p className="mt-3 text-base text-muted">
          <span className="hidden sm:inline">{current}. </span>
          {availability}.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-accent px-5 py-3 text-base font-semibold text-accent-fg
                       transition-opacity hover:opacity-90"
          >
            Contact me
          </a>
          <a
            href={profile.resumePdf}
            download
            className="rounded-lg border border-line bg-surface px-5 py-3 text-base font-medium text-fg
                       transition-colors hover:border-accent"
          >
            Download resume
          </a>
        </div>

        <div className="mt-6 sm:mt-10">
          <Impact />
        </div>
      </div>
    </section>
  )
}
