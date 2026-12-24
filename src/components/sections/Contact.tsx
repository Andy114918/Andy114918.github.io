import { Section } from '@/components/ui/primitives'
import { availability, profile } from '@/content/profile'

const LINKS = [
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
  { label: 'LinkedIn', value: 'anirudh-edupuganti', href: profile.linkedin, external: true },
  { label: 'GitHub', value: 'Andy114918', href: profile.github, external: true },
]

export function Contact() {
  return (
    <Section id="contact" title="Contact me" lead={`${availability}. Based in ${profile.location}.`} tone="raised">
      {/* Sized to stay on one line down to a 320px screen. */}
      <a
        href={`mailto:${profile.email}`}
        className="whitespace-nowrap text-[clamp(1.05rem,5.2vw,1.875rem)] font-semibold tracking-tight
                   text-accent hover:underline"
      >
        {profile.email}
      </a>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg bg-accent px-5 py-3 text-base font-semibold text-accent-fg
                     transition-opacity hover:opacity-90"
        >
          Email me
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
      <dl className="mt-8 flex flex-col gap-x-12 gap-y-4 sm:flex-row">
        {LINKS.map((link) => (
          <div key={link.label}>
            <dt className="text-base text-muted">{link.label}</dt>
            <dd>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="whitespace-nowrap text-base font-medium text-accent hover:underline"
              >
                {link.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
