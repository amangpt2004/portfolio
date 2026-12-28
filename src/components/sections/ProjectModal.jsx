import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/Dialog'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { GithubIcon } from '../ui/BrandIcons'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import {
  CheckCircle2,
  ExternalLink,
  ArrowRight,
} from 'lucide-react'

export function ProjectModal({ project, open, onOpenChange }) {
  const { scrollTo } = useSmoothScroll()

  if (!project) return null

  const handleShowcaseJump = (e) => {
    e.preventDefault()
    onOpenChange(false)
    if (project.showcaseAnchor) {
      setTimeout(() => {
        scrollTo(project.showcaseAnchor)
      }, 150)
    }
  }

  const isMobileProject = project.id === 'medico-reminder'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
        {/* Project Header */}
        <DialogHeader className="border-b border-[var(--border-subtle)] pb-4 text-left pr-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="cyan" className="text-xs font-medium">
              {project.category}
            </Badge>
            {project.domain && (
              <span className="text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-0.5 rounded border border-[var(--border-subtle)]">
                {project.domain}
              </span>
            )}
            {project.badge && (
              <span className="text-[11px] font-mono text-[var(--brand-primary)] bg-[var(--brand-sage-light)] px-2 py-0.5 rounded border border-[var(--brand-sage-border)]">
                {project.badge}
              </span>
            )}
          </div>

          <DialogTitle className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] font-heading tracking-tight">
            {project.title}
          </DialogTitle>

          <DialogDescription className="text-xs sm:text-sm font-medium text-[var(--brand-primary)] mt-1 leading-relaxed">
            {project.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4 text-left">
          {/* Challenge / Purpose */}
          {project.problem && (
            <div className="rounded-lg p-4 bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                  01 // Challenge &amp; Purpose
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {/* Solution / Built */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
              <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                02 // System Architecture &amp; Solution
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.solution || project.description}
            </p>
          </div>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                  03 // Key Technical Work
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                    <span className="text-xs text-[var(--text-secondary)] leading-snug">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subsystems */}
          {project.stats && project.stats.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                  Architectural Subsystems
                </h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-left"
                  >
                    <span className="text-[10px] font-mono uppercase text-[var(--text-dim)] block mb-0.5">
                      {stat.label}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)] block mb-0.5 font-heading">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] leading-tight block">
                      {stat.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                  04 // Technology Stack
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-[var(--brand-sage-light)] text-[var(--brand-primary)] border border-[var(--brand-sage-border)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Interface & Media */}
          {project.image && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                <h4 className="text-[11px] font-mono uppercase text-[var(--brand-primary)] font-bold tracking-wider">
                  05 // Interface Preview
                </h4>
              </div>
              <div
                className={`rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-subtle)] ${
                  isMobileProject
                    ? 'p-4 flex justify-center bg-[#0B0C10]'
                    : 'aspect-[16/9]'
                }`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  className={
                    isMobileProject
                      ? 'max-h-[340px] w-auto object-contain rounded-lg shadow-lg'
                      : 'w-full h-full object-contain'
                  }
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>

        {/* Links / Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--brand-sage-light)] border border-[var(--border-subtle)] hover:border-[var(--brand-sage-border)] text-xs font-medium text-[var(--text-primary)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                <span>View Source on GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            )}

            {project.showcaseAnchor && (
              <Button
                variant="primary"
                size="sm"
                onClick={handleShowcaseJump}
              >
                <span>Explore Live Showcase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
