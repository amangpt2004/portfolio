import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/Dialog'
import { Button } from '../ui/Button'
import { buttonVariants } from '../ui/buttonVariants'
import { Badge } from '../ui/Badge'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { PERSONAL_INFO, RESUME_DATA, EXPERIENCE_TIMELINE } from '../../data/portfolioData'
import {
  Download,
  Printer,
  FileText,
  Mail,
  MapPin,
} from 'lucide-react'

const INDEPENDENT_PROJECTS_IN_RESUME = EXPERIENCE_TIMELINE.filter((exp) => exp.id === 'medico')
const WORK_EXPERIENCE_IN_RESUME = EXPERIENCE_TIMELINE.filter((exp) => exp.id !== 'medico')

export function ResumeModal({ open, onOpenChange }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(PERSONAL_INFO.email)
        .then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })
        .catch(() => {})
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-resume-print="" className="max-w-3xl max-h-[90vh] overflow-y-auto p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
        <DialogHeader className="border-b border-[var(--border-subtle)] pb-4 text-left pr-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-[var(--text-primary)] font-heading tracking-tight">
                  {PERSONAL_INFO.name}
                </DialogTitle>
                <span className="text-xs font-mono text-[var(--brand-primary)] font-medium">
                  {PERSONAL_INFO.title} • {PERSONAL_INFO.education}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="text-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </Button>

              {PERSONAL_INFO.resumeUrl && (
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Aman_Gupta.pdf"
                  className={buttonVariants({ variant: 'primary', size: 'sm', className: 'text-xs font-medium' })}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-3 text-left text-xs sm:text-sm leading-relaxed">
          {/* Quick Contact Bar */}
          <div className="flex flex-wrap gap-3 p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              {PERSONAL_INFO.location}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 text-[var(--brand-primary)] font-semibold hover:underline cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              {copied ? 'Copied!' : PERSONAL_INFO.email}
            </button>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
            >
              <GithubIcon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              github.com/amangpt2004
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--brand-primary)]"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              linkedin.com/in/aman-gupta-2361b242a
            </a>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-bold mb-1.5 pb-1 border-b border-[var(--border-subtle)]">
              Summary
            </h3>
            <p className="text-[var(--text-muted)] leading-relaxed text-xs sm:text-sm">
              {RESUME_DATA.summary}
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-bold mb-1.5 pb-1 border-b border-[var(--border-subtle)]">
              Education
            </h3>
            {RESUME_DATA.education.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between text-[var(--text-primary)] font-bold text-sm">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-xs text-[var(--brand-primary)]">{edu.period}</span>
                </div>
                <div className="text-xs text-[var(--text-secondary)] font-mono">
                  {edu.institution} • {edu.location}
                </div>
                <p className="text-xs text-[var(--text-muted)]">{edu.details}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-bold mb-2.5 pb-1 border-b border-[var(--border-subtle)]">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RESUME_DATA.skillsList.map((skillGroup) => (
                <div
                  key={skillGroup.category}
                  className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5"
                >
                  <span className="text-xs font-bold text-[var(--text-primary)] block font-heading">
                    {skillGroup.category}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {skillGroup.items.map((item) => (
                      <span
                        key={item}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-bold mb-2.5 pb-1 border-b border-[var(--border-subtle)]">
              Independent Flagship Project
            </h3>
            <div className="space-y-3">
              {INDEPENDENT_PROJECTS_IN_RESUME.map((exp) => (
                <div
                  key={exp.id}
                  className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--brand-sage-border)] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-bold text-[var(--text-primary)] text-sm font-heading">
                      {exp.organization} — {exp.role}
                    </span>
                    <Badge variant="cyan" className="text-[10px] font-mono">
                      Independent Project • {exp.period}
                    </Badge>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">{exp.description}</p>
                  <ul className="list-disc list-inside space-y-0.5 text-xs text-[var(--text-secondary)] pl-1">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-bold mb-2.5 pb-1 border-b border-[var(--border-subtle)]">
              Work Experience
            </h3>
            <div className="space-y-3">
              {WORK_EXPERIENCE_IN_RESUME.map((exp) => (
                <div
                  key={exp.id}
                  className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-bold text-[var(--text-primary)] text-sm font-heading">
                      {exp.role}
                    </span>
                    <Badge variant="glass" className="text-[10px] font-mono">
                      {exp.period}
                    </Badge>
                  </div>
                  <div className="text-xs font-mono text-[var(--brand-primary)] font-semibold">
                    {exp.organization} • {exp.type}
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">{exp.description}</p>
                  <ul className="list-disc list-inside space-y-0.5 text-xs text-[var(--text-secondary)] pl-1">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <span className="text-xs font-mono text-[var(--text-dim)]">
            Aman Gupta • Android Developer Portfolio
          </span>
          <Button variant="secondary" size="sm" onClick={() => onOpenChange(false)}>
            Close Viewer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
