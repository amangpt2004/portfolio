import { useState, useId } from 'react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { TechBrandIcon } from '../ui/TechBrandIcons'
import { EXPERIENCE_TIMELINE } from '../../data/portfolioData'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'

// Keep Medico Reminder classified as an independent project, not employment;
// Active (Present) roles appear first, matching sanskar.dev's timeline order.
const WORK_EXPERIENCE_ITEMS = EXPERIENCE_TIMELINE
  .filter((item) => item.id !== 'medico')
  .sort((a, b) => Number(b.period.endsWith('Present')) - Number(a.period.endsWith('Present')))

function HighlightMetrics({ text }) {
  return (
    <>
      {text.split(/((?:~|\u20ac)?\d[\d,]*(?:\.\d+)?[KM]?(?:\+|%)?)/g).map((part, index) =>
        index % 2 ? (
          <strong key={index} className="font-semibold text-teal-700 dark:text-[#00adb5]">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  )
}

function TechnologyChip({ name }) {
  return (
    <span
      role="img"
      aria-label={name}
      tabIndex={0}
      title={name}
      className="group inline-flex items-center gap-0 rounded-md border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.5)] px-2 py-1 text-sm font-medium text-[hsl(var(--foreground))] outline-none transition-all duration-200 hover:gap-1.5 hover:bg-[hsl(var(--muted))] focus-visible:gap-1.5 focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] motion-reduce:transition-none"
    >
      <TechBrandIcon name={name} className="size-4 shrink-0" />
      <span
        aria-hidden="true"
        className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:max-w-44 group-hover:opacity-100 group-focus-visible:max-w-44 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        {name}
      </span>
    </span>
  )
}

function CompanyLogo({ id, name }) {
  if (id === 'freelance') {
    // Current / Self-Employed freelance developer monogram emblem (glowing red-orange)
    return (
      <div
        className="exp-logo-glow-orange flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-orange-500/65 bg-[#180907]"
        title={`${name} — Current`}
      >
        <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
          <defs>
            <linearGradient id="emp-ag-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2a0b09" />
              <stop offset="100%" stopColor="#451206" />
            </linearGradient>
            <linearGradient id="emp-ag-glow" x1="8" y1="12" x2="32" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff4d4d" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="7" fill="url(#emp-ag-grad)" />
          <path d="M14 14L8.5 20L14 26" fill="none" stroke="url(#emp-ag-glow)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 14L31.5 20L26 26" fill="none" stroke="url(#emp-ag-glow)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22.2 12L17.8 28" fill="none" stroke="#fff7ed" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  if (id === 'nemi') {
    // NEMI — Cloud Security shield + N monogram emblem
    return (
      <div
        className="exp-logo-glow-emerald flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-emerald-400/60 bg-[#07151a]"
        title={name}
      >
        <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
          <defs>
            <linearGradient id="emp-nemi-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="7" fill="url(#emp-nemi-grad)" />
          <path
            d="M20 6L31 10.5V19.5C31 26.2 26.2 31.8 20 34C13.8 31.8 9 26.2 9 19.5V10.5L20 6Z"
            fill="#022c22"
            stroke="#34d399"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 25.5V14.5L24.8 25.5V14.5"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  if (id === 'oasis') {
    // Oasis InfoByte — inspired by oasisinfobyte.com's official chart-pie + OIB mark
    return (
      <div
        className="exp-logo-glow-sky flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-sky-400/60 bg-[#0a192f]"
        title={name}
      >
        <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
          <defs>
            <linearGradient id="emp-oasis-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0b2545" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="7" fill="url(#emp-oasis-grad)" />
          <path d="M19 21V9.5A11.5 11.5 0 1 0 30.5 21H19Z" fill="#e0f2fe" />
          <path d="M21.5 8.5V18.5H31.5A10 10 0 0 0 21.5 8.5Z" fill="#38bdf8" />
          <circle cx="19" cy="21" r="3.4" fill="#0b2545" />
        </svg>
      </div>
    )
  }

  return (
    <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-[hsl(var(--border))] bg-[#151515] font-ubuntu text-sm font-bold text-white">
      {(name || '?').slice(0, 1).toUpperCase()}
    </div>
  )
}

function ExperienceRow({ item }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const isActive = item.period.endsWith('Present')

  return (
    <article aria-label={item.organization} className="group/experience relative py-3 pl-11 pr-3 sm:pr-4">
      <span
        aria-hidden="true"
        data-experience-dot={isActive ? 'active' : 'past'}
        className={cn(
          'absolute left-[29px] top-8 z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[hsl(var(--background))]',
          isActive
            ? 'bg-[#02ff67] shadow-[0_0_6px_rgba(2,255,103,0.5)]'
            : 'bg-[#ff3333] shadow-[0_0_6px_rgba(255,51,51,0.5)]'
        )}
      />

      <div className="relative">
        <button
          type="button"
          aria-label={`${open ? 'Collapse' : 'Expand'} ${item.organization} details`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="absolute inset-0 w-full cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
        />

        <div className="pointer-events-none relative flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <CompanyLogo id={item.id} name={item.organization} />

            <div className="min-w-0">
              <div className="flex min-h-[22px] flex-wrap items-center gap-1.5">
                <h3 className="text-sm font-semibold leading-tight text-[hsl(var(--foreground))] font-ubuntu">
                  {item.organization}
                </h3>
                <span
                  className={cn(
                    'inline-flex h-[18px] items-center gap-1 rounded px-1.5 text-[10px] text-[hsl(var(--muted-foreground))]',
                    isActive ? 'bg-green-500/10' : 'bg-red-500/10'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn('size-1 rounded-full', isActive ? 'bg-[#02ff67]' : 'bg-[#ff3333]')}
                  />
                  {isActive ? 'Active' : 'Done'}
                </span>
              </div>
              <p className="text-[13px] leading-5 text-[hsl(var(--muted-foreground))]">
                {item.role}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-start gap-2">
            <div className="hidden text-right text-xs leading-5 text-[hsl(var(--muted-foreground))] sm:block">
              <p>{item.period}</p>
              <p>{item.location}</p>
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-md text-[hsl(var(--muted-foreground))] transition-colors md:opacity-0 md:group-focus-within/experience:opacity-100 md:group-hover/experience:opacity-100',
                open && 'bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] md:opacity-100'
              )}
            >
              {open ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
            </span>
          </div>
        </div>

        <div className="pointer-events-none relative mt-2 flex flex-wrap gap-x-2 pl-12 text-xs leading-5 text-[hsl(var(--muted-foreground))] sm:hidden">
          <span>{item.period}</span>
          <span>{item.location}</span>
        </div>
      </div>

      <div id={panelId} hidden={!open} className="mt-4 space-y-4 border-t border-[hsl(var(--border))] pt-4">
        <div>
          <h4 className="mb-2 text-sm font-semibold text-[hsl(var(--foreground))] font-ubuntu">
            Technologies &amp; Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {item.tech.map((name) => (
              <TechnologyChip key={name} name={name} />
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-semibold text-[hsl(var(--foreground))] font-ubuntu">
            What I&apos;ve done
          </h4>
          <ul className="list-disc space-y-1 pl-3.5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] marker:text-[hsl(var(--muted-foreground)/0.7)]">
            {item.achievements.map((bullet) => (
              <li key={bullet}>
                <HighlightMetrics text={bullet} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

/**
 * Exact replica of SanskarGupta.dev src/components/experience.tsx
 */
export function ExperienceSection() {
  return (
    <Section id="experience" spacing="none" className="bg-[hsl(var(--background))]">
      <Container size="xl">
        <CornerHeading>Work Experience</CornerHeading>
        <div className="relative my-3 py-3">
          <div
            aria-hidden="true"
            data-experience-connector=""
            className="absolute bottom-0 left-7 top-0 w-0.5"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, hsl(var(--muted-foreground) / 0.5) 0px, hsl(var(--muted-foreground) / 0.5) 6px, transparent 6px, transparent 10px)',
            }}
          />
          {WORK_EXPERIENCE_ITEMS.map((item) => (
            <ExperienceRow key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
