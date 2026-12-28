import { useEffect, useMemo, useState } from 'react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'

import { PERSONAL_INFO } from '../../data/portfolioData'

const GITHUB_USERNAME = 'amangpt2004'
const LIVE_THRESHOLD = 15 // Auto-switch to live GitHub data once public activity reaches this count
const DARK_RAMP = ['#1b1b1b', '#006064', '#00838f', '#0097a7', '#00adb5']
const LIGHT_RAMP = ['#ebedf0', '#b2ebf2', '#4dd0e1', '#00acc1', '#00838f']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function seededRandom(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildPreviewContributions() {
  const rand = seededRandom(20042026)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const totalDays = 365
  const items = []

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const dayOfWeek = d.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

    // Subtle wave simulating project sprints across the year
    const wave = Math.sin((totalDays - i) / 23) * 0.14 + Math.cos((totalDays - i) / 47) * 0.08
    const baseActiveChance = isWeekend ? 0.36 : 0.68
    const r = rand()

    let count = 0
    let level = 0
    if (r < Math.max(0.15, Math.min(0.9, baseActiveChance + wave))) {
      const intensity = rand()
      if (intensity < 0.42) {
        level = 1
        count = 1 + Math.floor(rand() * 2)
      } else if (intensity < 0.72) {
        level = 2
        count = 3 + Math.floor(rand() * 3)
      } else if (intensity < 0.9) {
        level = 3
        count = 6 + Math.floor(rand() * 4)
      } else {
        level = 4
        count = 10 + Math.floor(rand() * 6)
      }
    }

    items.push({ date: iso, count, level })
  }

  return items
}

function groupIntoWeeks(contributions) {
  if (!contributions?.length) return []
  const weeks = []
  let current = []

  const firstDay = new Date(`${contributions[0].date}T00:00:00`).getDay()
  for (let i = 0; i < firstDay; i++) current.push(null)

  for (const day of contributions) {
    current.push(day)
    if (current.length === 7) {
      weeks.push(current)
      current = []
    }
  }
  if (current.length) {
    while (current.length < 7) current.push(null)
    weeks.push(current)
  }
  return weeks
}

/**
 * Exact replica of SanskarGupta.dev src/components/github-contributions.tsx
 * with the exact teal ramp (#1b1b1b, #006064, #00838f, #0097a7, #00adb5).
 */
export function GitHubContributionsSection({ isDark = true }) {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 10000)

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Unavailable')
        return res.json()
      })
      .then((json) => {
        if (!Array.isArray(json?.contributions)) throw new Error('Invalid format')
        setData(json)
        setStatus('ready')
      })
      .catch(() => {
        setStatus('error')
      })
      .finally(() => {
        window.clearTimeout(timer)
      })

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [])

  const liveTotal =
    data?.total?.lastYear ??
    (data?.contributions?.reduce((sum, d) => sum + (d.count || 0), 0) ?? 0)

  const usePreview = status === 'error' || (status === 'ready' && liveTotal < LIVE_THRESHOLD)
  const previewContributions = useMemo(() => buildPreviewContributions(), [])
  const displayContributions = usePreview ? previewContributions : data?.contributions
  const displayTotal = useMemo(
    () =>
      usePreview
        ? previewContributions.reduce((sum, d) => sum + d.count, 0)
        : liveTotal,
    [usePreview, previewContributions, liveTotal]
  )

  const ramp = isDark ? DARK_RAMP : LIGHT_RAMP
  const weeks = useMemo(() => groupIntoWeeks(displayContributions), [displayContributions])

  const monthLabels = useMemo(() => {
    const starts = []
    let lastMonth = -1
    weeks.forEach((week, wIdx) => {
      const firstReal = week.find(Boolean)
      if (!firstReal) return
      const m = new Date(`${firstReal.date}T00:00:00`).getMonth()
      if (m !== lastMonth) {
        starts.push({ week: wIdx, label: MONTHS[m] })
        lastMonth = m
      }
    })
    // Drop a tiny leading stub month (e.g. last 3 days of Dec) so Jan isn't hidden
    if (starts.length > 1 && starts[1].week - starts[0].week < 3) {
      starts.shift()
    }
    // Keep at least 3 weeks between adjacent labels so text never overlaps
    const labels = []
    for (const item of starts) {
      if (item.week - (labels[labels.length - 1]?.week ?? -4) >= 3) {
        labels.push(item)
      }
    }
    return labels
  }, [weeks])

  const cellSize = 12
  const gap = 3
  const step = cellSize + gap

  return (
    <Section id="github" spacing="none" className="w-full bg-[hsl(var(--background))]">
      <Container size="xl">
        <div className="w-full overflow-x-auto pb-2 no-scrollbar">
          {weeks.length > 0 ? (
            <svg
              role="img"
              aria-label={
                usePreview
                  ? `Preview contribution activity calendar (${displayTotal} sample activities). Automatically switches to live GitHub data for @${GITHUB_USERNAME} once public activity reaches ${LIVE_THRESHOLD}.`
                  : `GitHub contributions calendar: ${displayTotal} contribution${displayTotal === 1 ? '' : 's'} in the last year`
              }
              width={weeks.length * step}
              height={7 * step + 22}
              viewBox={`0 0 ${weeks.length * step} ${7 * step + 22}`}
              className="block max-w-full h-auto"
            >
              {monthLabels.map(({ week, label }) => (
                <text
                  key={`${label}-${week}`}
                  x={week * step}
                  y={12}
                  fontSize="11"
                  fill="hsl(var(--muted-foreground))"
                  className="font-sans"
                >
                  {label}
                </text>
              ))}
              {weeks.map((week, wIdx) =>
                week.map((day, dIdx) => {
                  if (!day) return null
                  const level = Math.max(0, Math.min(4, day.level ?? 0))
                  return (
                    <rect
                      key={day.date}
                      x={wIdx * step}
                      y={20 + dIdx * step}
                      width={cellSize}
                      height={cellSize}
                      rx={2}
                      ry={2}
                      fill={ramp[level]}
                    >
                      <title>
                        {usePreview ? '[Preview] ' : ''}
                        {day.count} contribution{day.count === 1 ? '' : 's'} on {day.date}
                      </title>
                    </rect>
                  )
                })
              )}
            </svg>
          ) : (
            <svg
              role="img"
              aria-label="Loading GitHub contributions calendar"
              width={53 * step}
              height={7 * step + 22}
              viewBox={`0 0 ${53 * step} ${7 * step + 22}`}
              className="block max-w-full h-auto"
            >
              {Array.from({ length: 53 }).map((_, wIdx) =>
                Array.from({ length: 7 }).map((__, dIdx) => (
                  <rect
                    key={`${wIdx}-${dIdx}`}
                    x={wIdx * step}
                    y={20 + dIdx * step}
                    width={cellSize}
                    height={cellSize}
                    rx={2}
                    ry={2}
                    fill={ramp[0]}
                  />
                ))
              )}
            </svg>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[hsl(var(--muted-foreground))]">
            <span>
              {status === 'loading' ? (
                'Loading contributions in the last year...'
              ) : usePreview ? (
                <>
                  Preview activity &middot; live sync active for{' '}
                </>
              ) : (
                <>
                  {displayTotal} contribution{displayTotal === 1 ? '' : 's'} in the last year{' '}
                </>
              )}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[hsl(var(--ring))] hover:underline underline-offset-2"
              >
                @{GITHUB_USERNAME}
              </a>
            </span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              {ramp.map((color) => (
                <span
                  key={color}
                  aria-hidden="true"
                  className="inline-block size-[10px] rounded-[2px]"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
