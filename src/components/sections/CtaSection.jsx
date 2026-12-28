import { useState } from 'react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { buttonVariants } from '../ui/buttonVariants'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { PERSONAL_INFO } from '../../data/portfolioData'
import { Mail, Copy, Check, ExternalLink, Loader2 } from 'lucide-react'

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || ''

/**
 * Exact replica of SanskarGupta.dev src/components/contact-us.tsx:
 * - Left md:max-w-xs: Get in Touch (h2), paragraph with mailto link in text-ring, Follow me + square size-9 icons
 * - Right: Clean form with h-10 bg-background border-input fields & full-width bg-primary Submit button
 */
export function CtaSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' })
  const [draftPrepared, setDraftPrepared] = useState(false)
  const [submitState, setSubmitState] = useState('idle') // 'idle' | 'submitting' | 'sent' | 'error'
  const [submitError, setSubmitError] = useState('')

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(PERSONAL_INFO.email)
        .then(() => {
          setCopiedEmail(true)
          window.setTimeout(() => setCopiedEmail(false), 2400)
        })
        .catch(() => {})
    }
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || 'Visitor'}`)
    const phoneLine = formData.phone ? `\nPhone: ${formData.phone}` : ''
    const body = encodeURIComponent(
      `Name: ${formData.name}\nReply Email: ${formData.email}${phoneLine}\n\n${formData.message}`
    )
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!CONTACT_ENDPOINT) {
      setDraftPrepared(true)
      window.location.href = buildMailtoHref()
      return
    }

    setSubmitState('submitting')
    setSubmitError('')
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        }),
      })
      if (!response.ok) {
        throw new Error('Could not send your message. Please try again or use email.')
      }
      setSubmitState('sent')
    } catch (err) {
      setSubmitState('error')
      setSubmitError(err?.message || 'Network error. You can still send via email app below.')
    }
  }

  const handleCopyMessage = () => {
    const text = `To: ${PERSONAL_INFO.email}\nFrom: ${formData.name} <${formData.email}>\n\n${formData.message}`
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopiedDraft(true)
          window.setTimeout(() => setCopiedDraft(false), 2400)
        })
        .catch(() => {})
    }
  }

  const inputClass =
    'flex h-10 w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]'

  return (
    <Section id="contact" spacing="none" className="bg-[hsl(var(--background))] pt-2 pb-4">
      <Container size="xl">
        <div className="flex w-full flex-col items-start gap-6 md:flex-row">
          {/* Left column */}
          <div className="w-full space-y-4 md:max-w-xs shrink-0">
            <h2 className="font-ubuntu text-lg font-bold text-[hsl(var(--foreground))]">
              Get in Touch
            </h2>
            <p className="text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
              If you have any inquiries, please feel free to reach out. You can contact me via email
              at{' '}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-[hsl(var(--ring))] hover:underline"
              >
                {PERSONAL_INFO.email}
              </a>
              .
            </p>

            <div className="space-y-3">
              <h3 className="text-sm font-medium text-[hsl(var(--foreground))]">Follow me</h3>
              <ul className="flex items-center gap-2">
                <li>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="flex size-9 items-center justify-center rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                  >
                    <GithubIcon className="size-[1.1rem]" />
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="flex size-9 items-center justify-center rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                  >
                    <LinkedinIcon className="size-[1.1rem]" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    aria-label="Email"
                    title="Email"
                    className="flex size-9 items-center justify-center rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                  >
                    <Mail className="size-[1.1rem]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email Address"
                    title={copiedEmail ? 'Email copied!' : 'Copy email'}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                  >
                    {copiedEmail ? (
                      <Check className="size-[1.1rem] text-[#00adb5]" aria-hidden="true" />
                    ) : (
                      <Copy className="size-[1.1rem]" aria-hidden="true" />
                    )}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column — Exact reference form */}
          <div className="w-full flex-1">
            {submitState === 'sent' ? (
              <div className="space-y-4 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Check className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-ubuntu text-base font-semibold text-[hsl(var(--foreground))]">
                      Message Sent
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                      Thanks for reaching out, <strong className="text-[hsl(var(--foreground))]">{formData.name}</strong>. I&apos;ll reply to{' '}
                      <strong className="text-[hsl(var(--foreground))]">{formData.email}</strong> shortly.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitState('idle')
                    setFormData({ name: '', phone: '', email: '', message: '' })
                  }}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Send Another Message
                </button>
              </div>
            ) : draftPrepared ? (
              <div className="space-y-4 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--muted))] text-[hsl(var(--foreground))]">
                    <Mail className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-ubuntu text-base font-semibold text-[hsl(var(--foreground))]">
                      Email Draft Prepared
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                      Your default email client was opened with a prefilled draft to{' '}
                      <strong className="text-[hsl(var(--foreground))]">{PERSONAL_INFO.email}</strong>.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href={buildMailtoHref()} className={buttonVariants({ variant: 'default', size: 'sm' })}>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    {copiedDraft ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                    {copiedDraft ? 'Copied' : 'Copy Draft'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftPrepared(false)
                      setFormData({ name: '', phone: '', email: '', message: '' })
                    }}
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-3 sm:space-y-4">
                <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="sr-only">Phone No (optional)</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone No (optional)"
                      autoComplete="tel"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Message"
                    className="flex min-h-[88px] w-full resize-none rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                  />
                </div>

                {submitState === 'error' && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs text-[var(--status-error-text)]"
                  >
                    <span>{submitError}</span>
                    <a href={buildMailtoHref()} className="font-semibold underline underline-offset-2">
                      Open Email App
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className={buttonVariants({ variant: 'default', size: 'default', className: 'w-full' })}
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
