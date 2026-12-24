import { Section, ShowAll } from '@/components/ui/primitives'
import {
  certificateCount,
  certificateGroups,
  otherCourses,
  type Certificate,
} from '@/content/credentials'
import { education } from '@/content/research'

const imagePath = (name: string, thumb = false) =>
  `/media/certificates/${name}${thumb ? '-thumb' : ''}.webp`

function CertificateCard({ cert }: { cert: Certificate }) {
  const meta = [cert.date, cert.result].filter(Boolean).join(' · ')
  return (
    <li className="card flex overflow-hidden sm:flex-col">
      <a
        href={imagePath(cert.image)}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Open certificate: ${cert.title}`}
        className="w-28 shrink-0 border-r border-line bg-white sm:w-auto sm:border-b sm:border-r-0"
      >
        <img
          src={imagePath(cert.image, true)}
          alt=""
          width={480}
          height={340}
          loading="lazy"
          className="h-auto w-full"
        />
      </a>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <h4 className="text-sm font-semibold leading-snug">{cert.title}</h4>
        <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
        <p className="mt-1 text-sm text-muted">{meta}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{cert.covers}</p>
        {cert.credentialId && (
          <p className="mt-3 break-words text-sm text-muted">Certificate ID {cert.credentialId}</p>
        )}
        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Verify ${cert.title}`}
            className="mt-3 text-sm font-medium text-accent hover:underline"
          >
            Verify
          </a>
        )}
      </div>
    </li>
  )
}

const FEATURED = ['applied-genai', 'dp-600', 'ibm-ai-engineering', 'cs50x']

export function Credentials() {
  const all = certificateGroups.flatMap((g) => g.certificates)
  const featured = FEATURED.map((id) => all.find((c) => c.id === id)).filter(
    (c): c is Certificate => Boolean(c)
  )

  return (
    <Section id="certifications" title="Education and certifications" tone="raised">
      <ol className="grid gap-8 md:grid-cols-3">
        {education.map((e) => (
          <li key={e.id}>
            <h3 className="text-lg font-semibold tracking-tight">{e.degree}</h3>
            <p className="mt-1 text-base text-fg">{e.institution}</p>
            <p className="mt-0.5 text-base text-muted">{e.period}</p>
          </li>
        ))}
      </ol>

      <ul className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
        {featured.map((c) => (
          <li key={c.id} className="border-b border-line py-5">
            <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
            <p className="mt-1 text-base text-muted">
              {c.issuer}, {c.date.replace('Earned ', '')}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ShowAll label={`Show all ${certificateCount} certificates`}>
          <p className="max-w-2xl text-base text-muted">
            Select a certificate to see it full size. Verification links are included where the
            issuer offers them.
          </p>
          <div className="mt-8 space-y-12">
            {certificateGroups.map((group) => (
              <div key={group.id}>
                <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
                <p className="mt-1 max-w-3xl text-base leading-relaxed text-muted">{group.summary}</p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {group.certificates.map((c) => (
                    <CertificateCard key={c.id} cert={c} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mt-12 text-lg font-semibold tracking-tight">Other courses</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base text-muted">
            {otherCourses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </ShowAll>
      </div>
    </Section>
  )
}
