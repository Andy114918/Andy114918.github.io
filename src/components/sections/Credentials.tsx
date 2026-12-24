import { Section } from '@/components/ui/primitives'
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
  const meta = [cert.date, cert.result, cert.status].filter(Boolean).join(' · ')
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
        <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
        <p className="mt-1 text-xs text-muted">{meta}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{cert.covers}</p>
        {cert.credentialId && (
          <p className="mt-3 break-words text-xs text-faint">Certificate ID {cert.credentialId}</p>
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

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Degrees">
      <ol className="grid gap-4 md:grid-cols-3">
        {education.map((e) => (
          <li key={e.id} className="card p-5">
            <p className="text-sm text-muted">{e.period}</p>
            <h3 className="mt-2 text-base font-semibold tracking-tight">{e.degree}</h3>
            <p className="mt-1 text-sm text-muted">
              {e.institution}, {e.location}
            </p>
            {e.note && <p className="mt-2 text-sm leading-relaxed text-muted">{e.note}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Credentials() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={`${certificateCount} certificates, and what each one covers`}
      lead="Select a certificate to see it full size. Where the issuer offers online verification, the link is included."
      tone="raised"
    >
      <div className="space-y-14">
        {certificateGroups.map((group) => (
          <div key={group.id}>
            <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{group.issuer}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{group.summary}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.certificates.map((c) => (
                <CertificateCard key={c.id} cert={c} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold tracking-tight">Other courses</h3>
      <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm text-muted marker:text-faint md:grid-cols-2">
        {otherCourses.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </Section>
  )
}
