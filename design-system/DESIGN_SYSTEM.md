# Design System Specification: Website-1

Established via **UI/UX Pro Max** for high-end engineering portfolios and case-study platforms.

---

## 1. Design Philosophy: Emerald Obsidian Neo-Glass
- **Visual Identity**: Modern developer/architect portfolio combining deep obsidian surfaces (`#040807`), subtle emerald and cyan aura lighting (`#10b981`, `#06b6d4`), and fine translucent boundaries (`rgba(16, 185, 129, 0.15)`).
- **Core Principles**:
  - **Hero UI First**: Screenshots, code, and architectures are the heroes; frames and effects are supporting context.
  - **Restrained Motion**: Entrances use controlled 350ms-450ms curves (`cubic-bezier(0.16, 1, 0.3, 1)`); no gratuitous loops or bouncing.
  - **High Contrast**: WCAG AAA compliant text contrasts (`#f0fdf4` on dark surfaces).

---

## 2. Color Palette & Semantic Tokens
| Role | Token / Hex | Semantic Alias | Purpose |
|:---|:---|:---|:---|
| **Base Background** | `#040807` | `--color-bg` | Root document canvas |
| **Surface Subtle** | `#060d0a` | `--color-bg-subtle` | Section separators / alternate bands |
| **Surface Card** | `rgba(8, 18, 14, 0.75)` | `--color-surface` | Default bento & project cards |
| **Surface Hover** | `rgba(12, 28, 22, 0.85)` | `--color-surface-hover` | Interactive card hover state |
| **Surface Elevated** | `rgba(10, 24, 18, 0.92)` | `--color-surface-elevated`| Sticky navbars, modals, floating pills |
| **Primary Brand** | `#10b981` (Emerald) | `--color-accent` | Primary action buttons, badges, pulse rings |
| **Secondary Accent**| `#06b6d4` (Cyan) | `--color-accent-secondary`| Technical telemetry, secondary metrics |
| **Text Primary** | `#f0fdf4` | `--color-text` | Display headlines and primary copy |
| **Text Secondary** | `#a7f3d0` | `--color-text-secondary` | Monospace tags and subtitle badges |
| **Text Muted** | `#9ca3af` | `--color-text-muted` | Technical explanations and metadata |
| **Border Subtle** | `rgba(16, 185, 129, 0.08)` | `--color-border-subtle` | Ambient dividers and resting containers |
| **Border Default** | `rgba(16, 185, 129, 0.15)` | `--color-border` | Standard card and input edges |
| **Border Hover** | `rgba(52, 211, 153, 0.35)` | `--color-border-hover` | Hovered interactive elements |

---

## 3. Typography Hierarchy
- **Display / Headings**: `Space Grotesk` (Geometric character, tight tracking `-0.025em`)
- **Body / Interface**: `DM Sans` / `Inter` (Optimized optical readability, line height `1.6`)
- **Telemetry / Code**: `JetBrains Mono` (Monospace architecture tags, pill labels, numbers)

| Scale | Desktop | Mobile | Weight | Line Height |
|:---|:---|:---|:---|:---|
| **Display** | 72px | 44px | Bold (700) | 1.08 |
| **H1** | 48px | 34px | Bold (700) | 1.15 |
| **H2** | 30px | 24px | SemiBold (600) | 1.25 |
| **H3** | 22px | 18px | SemiBold (600) | 1.35 |
| **Body Large** | 18px | 16px | Regular (400) | 1.60 |
| **Body** | 15px | 14px | Regular (400) | 1.60 |
| **Caption / Mono**| 12px | 11px | Medium (500) | 1.40 |

---

## 4. Spacing & Radius System
- **Spatial Rhythm**: 8-point baseline grid (`8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`).
- **Radius Tokens**:
  - `rounded-lg` (`8px`): Chips, status tags, telemetry pills.
  - `rounded-xl` (`12px`): Standard buttons, form controls, icon boxes.
  - `rounded-2xl` (`16px`): Cards, bento grid items, sub-containers.
  - `rounded-3xl` (`24px`): Floating navbars, dialog modals, hero visual frames.
  - `rounded-full` (`9999px`): Avatars, toggle pills, progress bars.

---

## 5. Motion Language (Powered by Motion v13)
All animations are standardized in `@/design-system/motion.js`:
- **Easings**:
  - `EASINGS.premium`: `[0.16, 1, 0.3, 1]` (Fast out, smooth deceleration).
  - `EASINGS.smooth`: `[0.25, 0.1, 0.25, 1]` (Natural text & layout transitions).
- **Durations**:
  - `DURATIONS.micro`: `0.15s` (Taps, active scales).
  - `DURATIONS.fast`: `0.25s` (Hover lifts, button state changes).
  - `DURATIONS.normal`: `0.35s` (Card transitions, dialog fades).
  - `DURATIONS.reveal`: `0.45s` (Viewport scroll entrances).
- **Accessibility Guarantee**:
  - Automatically queries `prefers-reduced-motion` via `useReducedMotion()`.
  - Disables transforms and animations immediately when reduced motion is preferred.

---

## 6. 21st.dev Component Strategy
- 21st.dev serves as a **component pattern registry** (not an npm dependency).
- Supported patterns integrated in `src/components/`:
  - `GlassCard` (Spotlight radial cursor gradient).
  - `Magnetic` (Spring physics cursor attractor).
  - `AnimatedReveal` (Directional viewport entrance primitive).
  - `Button` (`cva` variants with spring tap feedback).
  - `Badge` (Glass & glow status tags).
  - `TextReveal` (Spring-driven word stagger).
  - `ParticleCanvas` (Interactive 60fps canvas node field).

---

## 7. Medico Showcase Protection Rules
The Medico Showcase (`src/components/sections/MedicoShowcaseSection.jsx`) is a specialized flagship case study.
- **Protected Behaviors**:
  - Scroll-driven sequential storytelling in natural document flow.
  - Sticky right-side hero screenshot with dynamically calculated safe clearance.
  - 01/02/03/04 stage navigation and synchronized real application screenshots.
  - Live PPG Camera Sensor optical waveform visualizer.
  - Interactive patient dose prototype state machine.
