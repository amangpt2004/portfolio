import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { CERTIFICATES_DATA } from '../../data/portfolioData'
import { Award, ExternalLink } from 'lucide-react'

/**
 * Neutral dashed-border reference layout for Certifications & Specializations.
 */
export function CertificatesSection() {
  return (
    <Section id="certificates" spacing="sm" className="bg-[hsl(var(--background))]">
      <Container size="xl">
        <CornerHeading>Certifications</CornerHeading>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CERTIFICATES_DATA.map((cert) => {
            const hasCredentialLink = cert.credentialUrl && cert.credentialUrl !== '#'

            return (
              <article
                key={cert.id}
                className="flex h-full flex-col justify-between border-[1.5px] border-dashed border-[hsl(var(--muted-foreground)/0.4)] hover:border-[hsl(var(--muted-foreground)/0.85)] bg-transparent p-4 transition-colors"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex size-8 items-center justify-center rounded-md bg-[hsl(var(--muted))] text-[hsl(var(--foreground))]">
                      <Award className="size-4" aria-hidden="true" />
                    </div>
                    <span className="rounded-[3px] bg-[hsl(var(--muted))] px-2 py-0.5 font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-ubuntu text-sm sm:text-base font-semibold text-[hsl(var(--foreground))] mb-0.5">
                    {cert.title}
                  </h3>
                  <span className="mb-2 block text-xs text-teal-700 dark:text-[#00adb5]">
                    {cert.issuer}
                  </span>
                  <p className="mb-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {cert.description}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[hsl(var(--border))] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span key={s} className="ref-project-tag text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                  {hasCredentialLink ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[hsl(var(--ring))] hover:underline"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="block font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
                      {cert.badge}
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
