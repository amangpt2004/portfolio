import { useCallback } from 'react'
import { ExternalLink, ArrowDown } from 'lucide-react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { GithubIcon } from '../ui/BrandIcons'
import { OTHER_PROJECTS, MEDICO_SHOWCASE } from '../../data/portfolioData'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

const MEDICO_GITHUB = 'https://github.com/amangpt2004/medico-reminder'

const ALL_PROJECTS = [
  {
    id: 'medico-reminder',
    title: MEDICO_SHOWCASE.title,
    subtitle: MEDICO_SHOWCASE.tagline,
    shortDescription:
      'Independent flagship Android medicine app with offline Room persistence, OCR prescription scanning, real-time CameraX PPG heart rate sensing, and AI clinical guidance.',
    category: 'Independent Flagship · Android',
    description: MEDICO_SHOWCASE.overview,
    highlights: [
      'Real-time Photoplethysmography (PPG) camera sensor logic measuring pulse frequency',
      'Offline-first Room database maintaining zero-latency schedule synchronization',
      'Exact AlarmManager reminders and on-device OCR medicine scanning',
    ],
    tech: MEDICO_SHOWCASE.techStack,
    image: '/assets/medico-reminder-home.webp',
    github: MEDICO_GITHUB,
    showcaseAnchor: '#medico',
  },
  {
    id: 'studdy-buddy',
    title: OTHER_PROJECTS[0].title,
    subtitle: OTHER_PROJECTS[0].subtitle,
    shortDescription: OTHER_PROJECTS[0].description,
    category: OTHER_PROJECTS[0].category,
    description: OTHER_PROJECTS[0].description,
    highlights: OTHER_PROJECTS[0].highlights,
    tech: OTHER_PROJECTS[0].tech,
    image: OTHER_PROJECTS[0].image,
    github: OTHER_PROJECTS[0].github,
    demo: OTHER_PROJECTS[0].demo,
    demoWarning: OTHER_PROJECTS[0].demoWarning,
  },
  {
    id: 'facequest',
    title: OTHER_PROJECTS[1].title,
    subtitle: OTHER_PROJECTS[1].subtitle,
    shortDescription:
      'Real-time biometric facial recognition platform with mobile photo ingestion via Telegram Bot API and PostgreSQL attendance tracking.',
    category: OTHER_PROJECTS[1].category,
    description: OTHER_PROJECTS[1].description,
    highlights: OTHER_PROJECTS[1].highlights,
    tech: OTHER_PROJECTS[1].tech,
    image: OTHER_PROJECTS[1].image,
    github: OTHER_PROJECTS[1].github,
    demo: OTHER_PROJECTS[1].demo,
  },
]

/**
 * Exact replica of SanskarGupta.dev src/components/project/project-list.tsx + project-item.tsx
 */
export function OtherProjectsSection({ onOpenProjectModal }) {
  const { scrollTo } = useSmoothScroll()

  const handleExploreShowcase = useCallback(
    (e) => {
      e.preventDefault()
      scrollTo('#medico')
    },
    [scrollTo]
  )

  return (
    <Section id="projects" spacing="none" className="bg-[hsl(var(--background))]">
      <Container size="xl">
        <CornerHeading>Featured Projects</CornerHeading>

        <div className="mt-3">
          <ol className="space-y-6" role="list">
            {ALL_PROJECTS.map((project) => {
              const isMedico = project.id === 'medico-reminder'
              const hasLive = project.demo && project.demo !== '#'

              return (
                <li key={project.id}>
                  <article aria-label={project.title} className="ref-project-card">
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(project)}
                      aria-label={`Read about ${project.title}`}
                      className="ref-project-banner cursor-pointer border-0 p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                    >
                      {isMedico ? (
                        <div className="flex size-full items-center justify-center gap-2 bg-[#0b0c10] px-3 py-2">
                          <img
                            src="/assets/medico-reminder-home.webp"
                            alt="Medico Reminder Home screen"
                            loading="lazy"
                            className="h-full w-auto rounded-[6px] border border-white/10 object-cover shadow-md"
                          />
                          <img
                            src="/assets/medico-reminder-health-adherence.webp"
                            alt="Medico Reminder AI Health Buddy screen"
                            loading="lazy"
                            className="h-full w-auto rounded-[6px] border border-white/10 object-cover shadow-md"
                          />
                          <img
                            src="/assets/medico-reminder-screenshot-4.webp"
                            alt="Medico Reminder Health Adherence screen"
                            loading="lazy"
                            className="h-full w-auto rounded-[6px] border border-white/10 object-cover shadow-md"
                          />
                        </div>
                      ) : (
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-ubuntu text-[1.1rem] font-semibold leading-snug text-[hsl(var(--foreground))] flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenProjectModal(project)}
                            className="cursor-pointer bg-transparent border-0 p-0 text-left text-inherit transition-colors hover:text-[hsl(var(--ring))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                          >
                            {project.title}
                          </button>
                          {project.demoWarning && (
                            <span className="rounded px-1.5 py-0.5 text-[10px] font-mono font-normal text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.5)]">
                              Demo
                            </span>
                          )}
                        </h3>

                        <div className="flex flex-wrap gap-2">
                          {isMedico && (
                            <a
                              href="#medico"
                              onClick={handleExploreShowcase}
                              className="ref-project-action"
                              aria-label="Scroll to Medico Showcase"
                            >
                              <ArrowDown size={12} aria-hidden="true" />
                              Showcase
                            </a>
                          )}
                          {hasLive && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ref-project-action"
                              aria-label={`Visit ${project.title} live`}
                            >
                              <ExternalLink size={12} aria-hidden="true" />
                              Live
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ref-project-action"
                              aria-label={`View ${project.title} on GitHub`}
                            >
                              <GithubIcon className="size-3.5" />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="mb-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                        {project.shortDescription}
                      </p>

                      <span className="mb-1.5 block text-sm font-semibold text-[hsl(var(--foreground))]">
                        Technologies Used:
                      </span>
                      <ul
                        aria-label={`${project.title} technologies`}
                        role="list"
                        className="flex flex-wrap gap-2"
                      >
                        {project.tech.map((t) => (
                          <li key={t} className="ref-project-tag">
                            {t}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(project)}
                        className="mt-2.5 inline-block cursor-pointer bg-transparent border-0 p-0 text-xs text-[hsl(var(--muted-foreground))] underline underline-offset-4 hover:text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                      >
                        Read project<span className="sr-only">: {project.title}</span>
                      </button>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
