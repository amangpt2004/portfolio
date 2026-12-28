import { Container } from './Container'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { PERSONAL_INFO } from '../../data/portfolioData'

/**
 * Exact replica of SanskarGupta.dev src/components/layout/footer.tsx
 */
export function Footer({ onOpenResume }) {
  const { scrollTo } = useSmoothScroll()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto flex flex-col items-center justify-center py-6 pb-24 md:pb-24">
      <Container size="xl">
        <div className="flex w-full flex-wrap items-center justify-center gap-2 text-center text-sm text-[hsl(var(--foreground))] sm:justify-between">
          <span>
            &copy; {currentYear} Developed with 🩵 by {PERSONAL_INFO.name}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.45)] px-2.5 py-0.5 font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
              <span className="size-1.5 rounded-full bg-[#02ff67]" aria-hidden="true" />
              Open for Android Roles
            </span>

            <ul role="list" className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">
              <li role="listitem">
                <a
                  href="#medico"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('#medico')
                  }}
                  className="text-[hsl(var(--ring))] hover:underline underline-offset-4"
                >
                  MEDICO
                </a>
              </li>
              <span aria-hidden="true" className="text-[hsl(var(--muted-foreground))]">/</span>
              <li role="listitem">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('#projects')
                  }}
                  className="text-[hsl(var(--ring))] hover:underline underline-offset-4"
                >
                  PROJECTS
                </a>
              </li>
              {onOpenResume && (
                <>
                  <span aria-hidden="true" className="text-[hsl(var(--muted-foreground))]">/</span>
                  <li role="listitem">
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="text-[hsl(var(--ring))] hover:underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0 text-sm"
                    >
                      RESUME
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  )
}
