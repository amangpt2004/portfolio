import { useState, useRef } from 'react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { Badge } from '../ui/Badge'
import { TechBrandIcon } from '../ui/TechBrandIcons'
import '../../styles/skills-marquee.css'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/Dialog'

const PRIMARY_SKILLS = [
  {
    name: 'Kotlin',
    category: 'Android',
    level: 'Expert',
    roleTag: 'Primary Android Language',
    keyConcepts: ['Coroutines & Flow', 'Extension Functions', 'Jetpack Compose DSL', 'Room DAOs'],
    appliedIn: 'Medico Reminder App',
    contextDetails: 'Primary language for native Android mobile development, leveraging structured concurrency and cold Flow streams.',
  },
  {
    name: 'Jetpack Compose',
    category: 'Android',
    level: 'Expert',
    roleTag: 'Modern Declarative UI',
    keyConcepts: ['Material 3', 'State Hoisting & UDF', 'Custom Layouts', 'Animation Spec'],
    appliedIn: 'Medico Reminder UI & Navigation',
    contextDetails: 'Architected complete production mobile layouts with unidirectional data flow and responsive Compose components.',
  },
  {
    name: 'Android SDK',
    category: 'Android',
    level: 'Expert',
    roleTag: 'Native Mobile Platform',
    keyConcepts: ['API 26-35+', 'Lifecycle', 'Foreground Services', 'Material 3'],
    appliedIn: 'Medico Reminder App',
    contextDetails: 'Full native Android app engineering with clean modular boundaries and lifecycle-aware components.',
  },
  {
    name: 'Java',
    category: 'Language',
    level: 'Proficient',
    roleTag: 'Android SDK & OOP',
    keyConcepts: ['Thread Management', 'System Services', 'Enterprise OOP', 'Memory Primitives'],
    appliedIn: 'Core Android Runtimes',
    contextDetails: 'Deep foundation in object-oriented architecture and underlying Android SDK framework APIs.',
  },
  {
    name: 'TypeScript',
    category: 'Web',
    level: 'Advanced',
    roleTag: 'Type-Safe Contracts',
    keyConcepts: ['Strict Generics', 'Contract Schemas', 'Utility Types'],
    appliedIn: 'Studdy-Buddy AI & Modern Web Apps',
    contextDetails: 'Enforces compile-time safety across UI components and API boundaries.',
  },
  {
    name: 'JavaScript',
    category: 'Web',
    level: 'Expert',
    roleTag: 'Modern Web Runtime',
    keyConcepts: ['ESNext', 'Async/Await', 'DOM Optimization', 'Web APIs'],
    appliedIn: 'Portfolio & Client Web Apps',
    contextDetails: 'Deep mastery of asynchronous JavaScript and high-performance browser rendering.',
  },
  {
    name: 'React',
    category: 'Web',
    level: 'Advanced',
    roleTag: 'Declarative Web Engine',
    keyConcepts: ['React 19 Hooks', 'Concurrent Rendering', 'State Management'],
    appliedIn: 'Portfolio & Web Frontends',
    contextDetails: 'Specialized in declarative UI systems, clean hooks, and responsive design.',
  },
  {
    name: 'Next.js',
    category: 'Web',
    level: 'Advanced',
    roleTag: 'Full-Stack Web Framework',
    keyConcepts: ['App Router', 'Server Actions', 'SSR / SSG'],
    appliedIn: 'Studdy-Buddy AI',
    contextDetails: 'Built SEO-friendly full-stack web apps with server components and API routes.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Web',
    level: 'Expert',
    roleTag: 'Utility Styling Engine',
    keyConcepts: ['Design Tokens', 'Responsive Grids', 'Dark/Light Themes'],
    appliedIn: 'Portfolio & Studdy-Buddy AI',
    contextDetails: 'Clean monochrome and semantic token styling across all viewports.',
  },
  {
    name: 'Python',
    category: 'AI / Backend',
    level: 'Advanced',
    roleTag: 'Applied AI & Services',
    keyConcepts: ['FastAPI', 'OpenCV', 'Data Pipelines', 'Automation'],
    appliedIn: 'FaceQuest & Medico Services',
    contextDetails: 'Used for computer vision, Telegram bots, and low-latency API microservices.',
  },
  {
    name: 'CameraX & PPG',
    category: 'Sensors',
    level: 'Advanced',
    roleTag: 'Hardware Sensing & OCR',
    keyConcepts: ['ImageAnalysis API', 'PPG Flash Telemetry', 'OCR Parsing', 'Torch Control'],
    appliedIn: 'Medico Reminder OCR & Heart Rate Monitor',
    contextDetails: 'Engineered real-time photoplethysmography (PPG) optical pulse detection and prescription scanning.',
  },
  {
    name: 'Room Database',
    category: 'Storage',
    level: 'Advanced',
    roleTag: 'Offline-First Persistence',
    keyConcepts: ['Reactive DAOs', 'Kotlin Flow Queries', 'Schema Migrations', 'SQLite'],
    appliedIn: 'Medico Reminder Offline Engine',
    contextDetails: 'Maintains zero-latency offline persistence for medication schedules, adherence logs, and vitals.',
  },
  {
    name: 'Coroutines & Flow',
    category: 'Android',
    level: 'Expert',
    roleTag: 'Structured Concurrency',
    keyConcepts: ['StateFlow', 'SharedFlow', 'Dispatchers', 'Cold Streams'],
    appliedIn: 'Medico Reminder App',
    contextDetails: 'Coordinates background sensors, Room database queries, and reactive Compose UI state.',
  },
  {
    name: 'Motion & Radix UI',
    category: 'Web',
    level: 'Advanced',
    roleTag: 'Accessible Motion & Primitives',
    keyConcepts: ['Spring Physics', 'WAI-ARIA Dialogs', 'Focus Trapping', 'Reduced Motion'],
    appliedIn: 'Portfolio & Modern Web UI',
    contextDetails: 'Combines fluid spring animations with accessible keyboard-friendly UI primitives.',
  },
]

const SECONDARY_SKILLS = [
  {
    name: 'MVVM Clean Arch',
    category: 'Architecture',
    level: 'Expert',
    roleTag: 'System Pattern',
    keyConcepts: ['Domain UseCases', 'ViewModel State Holders', 'Repository Pattern', 'UDF'],
    appliedIn: 'Medico Reminder & Android Apps',
    contextDetails: 'Strict decoupling of presentation from business logic for testability and clarity.',
  },
  {
    name: 'Hilt (DI)',
    category: 'Architecture',
    level: 'Advanced',
    roleTag: 'Dependency Injection',
    keyConcepts: ['SingletonComponent', 'ViewModelScoped', 'Constructor Injection'],
    appliedIn: 'Medico Reminder',
    contextDetails: 'Compile-time dependency injection for ViewModels, repositories, and background workers.',
  },
  {
    name: 'WorkManager & Alarms',
    category: 'Android',
    level: 'Expert',
    roleTag: 'Resilient Background Alarms',
    keyConcepts: ['Exact AlarmManager', 'Doze Resilience', 'Periodic Jobs'],
    appliedIn: 'Medico Scheduled Dose Alerts',
    contextDetails: 'Guarantees reliable medication reminder notifications across Android battery states.',
  },
  {
    name: 'Retrofit & OkHttp',
    category: 'Networking',
    level: 'Advanced',
    roleTag: 'Type-Safe HTTP Clients',
    keyConcepts: ['REST Clients', 'Interceptors', 'Token Refresh'],
    appliedIn: 'Mobile Network Integrations',
    contextDetails: 'Asynchronous HTTP layers with resilient retry and caching policies.',
  },
  {
    name: 'Firebase & FCM',
    category: 'Cloud',
    level: 'Advanced',
    roleTag: 'Mobile Cloud & Alerts',
    keyConcepts: ['Firestore', 'Firebase Auth', 'FCM 15-min Escalation', 'Crashlytics'],
    appliedIn: 'Medico Reminder Cloud Sync',
    contextDetails: 'Powers real-time auth, sync, and 15-minute missed-dose automated family alert escalation.',
  },
  {
    name: 'Supabase',
    category: 'Cloud',
    level: 'Proficient',
    roleTag: 'Backend-as-a-Service',
    keyConcepts: ['Postgres', 'Auth', 'Realtime', 'Storage'],
    appliedIn: 'Full-Stack Web & Mobile Services',
    contextDetails: 'Used for rapid relational persistence, auth, and edge-friendly APIs.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    level: 'Proficient',
    roleTag: 'Server Runtime',
    keyConcepts: ['REST APIs', 'JWT Auth', 'Async I/O'],
    appliedIn: 'Client Web Backends',
    contextDetails: 'Powers RESTful backend services and API integrations.',
  },
  {
    name: 'FastAPI',
    category: 'Backend',
    level: 'Advanced',
    roleTag: 'Async Python APIs',
    keyConcepts: ['Pydantic', 'REST Endpoints', 'JWT Auth'],
    appliedIn: 'Medico & AI Services',
    contextDetails: 'Lightweight asynchronous REST APIs for AI inference and document processing.',
  },
  {
    name: 'OpenCV & OCR',
    category: 'AI / ML',
    level: 'Advanced',
    roleTag: 'Computer Vision & Parsing',
    keyConcepts: ['Prescription OCR', 'Face Recognition', 'Image Analysis'],
    appliedIn: 'Medico Reminder & FaceQuest',
    contextDetails: 'Extracts dosage schedules from prescriptions and powers biometric face verification.',
  },
  {
    name: 'Groq & Gemini AI',
    category: 'AI / ML',
    level: 'Advanced',
    roleTag: 'Low-Latency LLM APIs',
    keyConcepts: ['Multimodal Prompts', 'Structured Output', 'Health Companion'],
    appliedIn: 'Medico AI Health Buddy & Studdy-Buddy AI',
    contextDetails: 'Integrates fast conversational reasoning into healthcare and education apps.',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    level: 'Proficient',
    roleTag: 'Relational Database',
    keyConcepts: ['Schemas', 'Indexing', 'ACID', 'Drizzle ORM'],
    appliedIn: 'FaceQuest & Studdy-Buddy AI',
    contextDetails: 'Structured relational persistence for users, logs, and attendance verification.',
  },
  {
    name: 'Docker',
    category: 'DevOps',
    level: 'Proficient',
    roleTag: 'Containerization',
    keyConcepts: ['Multi-Stage Builds', 'Docker Compose', 'Isolation'],
    appliedIn: 'FaceQuest & Backend Deployments',
    contextDetails: 'Reproducible containerized deployments across staging and production.',
  },
  {
    name: 'GCP & Security',
    category: 'Cloud',
    level: 'Proficient',
    roleTag: 'Cloud Infrastructure',
    keyConcepts: ['Cloud Run', 'Compute Engine', 'IAM Auditing', 'Cloud Storage'],
    appliedIn: 'NEMI Internship & Deployments',
    contextDetails: 'Cloud provisioning, IAM compliance automation, and security auditing.',
  },
  {
    name: 'Git',
    category: 'Tools',
    level: 'Expert',
    roleTag: 'Version Control',
    keyConcepts: ['Branching', 'Rebasing', 'Code Review'],
    appliedIn: 'All Projects',
    contextDetails: 'Atomic commit histories and collaborative Git workflows.',
  },
  {
    name: 'GitHub Actions',
    category: 'CI/CD',
    level: 'Advanced',
    roleTag: 'Build Automation',
    keyConcepts: ['CI Lint/Test', 'APK/AAB Builds', 'Release Workflows'],
    appliedIn: 'Repository Verification',
    contextDetails: 'Automated verification pipelines on every push and pull request.',
  },
  {
    name: 'Figma',
    category: 'Design',
    level: 'Advanced',
    roleTag: 'UI/UX Prototyping',
    keyConcepts: ['Auto-Layout', 'Design Tokens', 'Mobile Prototypes'],
    appliedIn: 'Medico Reminder Design System',
    contextDetails: 'High-fidelity wireframes and design-to-code handoff for mobile and web.',
  },
  {
    name: 'Linux',
    category: 'Systems',
    level: 'Advanced',
    roleTag: 'CLI & Server Workflows',
    keyConcepts: ['Bash Scripting', 'SSH', 'Process Monitoring'],
    appliedIn: 'DevOps & Cloud Auditing',
    contextDetails: 'Comfortable working in Linux server environments and scripting workflows.',
  },
]

function SkillMarqueeRow({ skills, reverse = false, label, onSelectSkill }) {
  const dragRef = useRef(null)

  return (
    <div
      className="skills-marquee-viewport select-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerDown={(event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return
        dragRef.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft }
      }}
      onPointerMove={(event) => {
        if (!dragRef.current) return
        const groupWidth =
          event.currentTarget.firstElementChild?.firstElementChild?.getBoundingClientRect().width ?? 0
        event.currentTarget.scrollLeft = Math.max(
          0,
          Math.min(groupWidth, dragRef.current.scrollLeft + dragRef.current.x - event.clientX)
        )
      }}
      onPointerUp={() => {
        dragRef.current = null
      }}
      onPointerCancel={() => {
        dragRef.current = null
      }}
    >
      <div className={`skills-marquee-track ${reverse ? 'skills-marquee-reverse' : ''}`}>
        {[0, 1, 2].map((copy) => (
          <ul
            key={copy}
            className="skills-marquee-copy"
            role="list"
            aria-hidden={copy > 0 || undefined}
          >
            {skills.map((skill) => (
              <li key={`${copy}-${skill.name}`} className="shrink-0">
                <button
                  type="button"
                  tabIndex={copy > 0 ? -1 : 0}
                  onClick={() => onSelectSkill(skill)}
                  className="inline-flex items-center gap-2 mx-1 px-0 py-1 bg-transparent border-0 text-sm tracking-[0.5px] text-[hsl(var(--foreground))] hover:text-[#00adb5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <TechBrandIcon name={skill.name} className="size-[1.25rem] shrink-0" />
                  <span>{skill.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/**
 * Exact replica of SanskarGupta.dev src/components/skills.tsx + skills.module.css
 * with full-color brand icons in two opposing horizontal infinite marquee rows.
 */
export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState(null)

  return (
    <Section id="skills" spacing="none" className="min-w-0 bg-[hsl(var(--background))]">
      <Container size="xl">
        <CornerHeading>My Skills</CornerHeading>
        <SkillMarqueeRow
          skills={PRIMARY_SKILLS}
          label="Frontend, mobile, and language skills"
          onSelectSkill={setSelectedSkill}
        />
        <SkillMarqueeRow
          skills={SECONDARY_SKILLS}
          reverse
          label="Backend, architecture, cloud, and tools"
          onSelectSkill={setSelectedSkill}
        />
      </Container>

      <Dialog open={!!selectedSkill} onOpenChange={(open) => !open && setSelectedSkill(null)}>
        {selectedSkill && (
          <DialogContent className="max-w-md">
            <DialogHeader>
              <div className="flex items-center justify-between gap-2 mb-1 pr-6">
                <Badge variant="outline" className="text-xs">
                  {selectedSkill.category}
                </Badge>
                <span className="text-xs font-mono font-semibold text-teal-700 dark:text-[#00adb5]">
                  {selectedSkill.level}
                </span>
              </div>
              <DialogTitle className="flex items-center gap-2.5 text-xl font-bold text-[hsl(var(--foreground))] font-ubuntu">
                <TechBrandIcon name={selectedSkill.name} className="size-6 shrink-0" />
                <span>{selectedSkill.name}</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
                {selectedSkill.roleTag}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 pt-1 text-left">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[hsl(var(--muted-foreground))] block mb-1">
                  Overview
                </span>
                <p className="text-sm text-[hsl(var(--foreground))] leading-relaxed">
                  {selectedSkill.contextDetails}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[hsl(var(--muted-foreground))] block mb-1.5">
                  Key Concepts &amp; Patterns
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSkill.keyConcepts?.map((kc) => (
                    <span key={kc} className="ref-project-tag text-xs">
                      {kc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-md bg-[hsl(var(--muted)/0.5)] border border-[hsl(var(--border))] p-3">
                <span className="text-[10px] font-mono text-teal-700 dark:text-[#00adb5] uppercase block font-semibold mb-0.5">
                  Applied in Project
                </span>
                <span className="text-xs text-[hsl(var(--foreground))] font-semibold block">
                  {selectedSkill.appliedIn}
                </span>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </Section>
  )
}
