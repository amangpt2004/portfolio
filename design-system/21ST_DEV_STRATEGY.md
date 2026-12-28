# 21st.dev Component Integration Strategy

## 1. Architectural Principle
**21st.dev is a component design repository and code pattern source, NOT a runtime npm dependency.**
Just like `shadcn/ui`, components from 21st.dev are copied, refined, and adapted directly into the project codebase. No unnecessary wrappers or fake packages are installed.

---

## 2. Adaptation Protocol for New Components
When introducing a component pattern from 21st.dev:
1. **Identify the Visual Purpose**: The component must solve a clear UX need (e.g., interactive case-study preview, technical metric display, or controlled feedback). Avoid purely decorative vanity elements.
2. **Standardize Motion**: Replace generic animation loops or Framer Motion legacy imports with the project's centralized Motion v13 standard:
   - Import from `motion/react`.
   - Use standard easings from `@/design-system/motion` (`EASINGS.premium`).
   - Honor `useReducedMotion()` to ensure 100% WCAG accessibility compliance.
3. **Map to Semantic Tokens**:
   - Ensure backgrounds use `--color-bg` / `--color-surface`.
   - Borders use `--color-border` (`rgba(16, 185, 129, 0.15)`).
   - Accents adhere to Emerald (`#10b981`) and Cyan (`#06b6d4`).
4. **Zero Layout Thrashing**: Animate only composited properties (`transform`, `opacity`). Never animate `width`, `height`, or `margin` directly.

---

## 3. Current 21st.dev-Style Primitives in Project
| Component | Location | 21st.dev / shadcn Pattern |
|:---|:---|:---|
| `GlassCard` / `Card` | `src/components/ui/Card.jsx` | Spotlight cursor gradient + Hover lift + Neo-glass |
| `Magnetic` | `src/components/animations/Magnetic.jsx` | Cursor-following magnetic spring physics |
| `Button` | `src/components/ui/Button.jsx` | `cva` polymorphic button with motion press physics |
| `Badge` | `src/components/ui/Badge.jsx` | Monospace status badge with glass & glow variants |
| `AnimatedReveal` | `src/components/animations/AnimatedReveal.jsx` | Directional entrance reveal with reduced-motion fallback |
| `TextReveal` | `src/components/animations/TextReveal.jsx` | Word-by-word spring stagger entrance |
| `ScrollProgress` | `src/components/animations/ScrollProgress.jsx` | Hardware-accelerated viewport scroll tracker |
| `ParticleCanvas` | `src/components/animations/ParticleCanvas.jsx` | 60fps canvas node constellation with mouse reactivity |

---

## 4. Protected Zones
The **Medico Showcase** (`src/components/sections/MedicoShowcaseSection.jsx`) is a specialized product case study with its own verified scroll-driven storytelling engine. It must remain untouched by general component refactors.
