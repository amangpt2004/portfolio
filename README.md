# Aman Gupta — Developer Portfolio

**Live site:** [amanguptadev.vercel.app](https://amanguptadev.vercel.app)

Personal portfolio website for **Aman Gupta**, Software & Application Developer specializing in Android (Kotlin, Jetpack Compose, MVVM, Room DB, CameraX), Full-Stack Web (React, Next.js, FastAPI), and AI systems.

## Highlights

- **Flagship Showcase — Medico Reminder**: Sticky multi-stage walkthrough with interactive phone mockup, PPG waveform visualizer, and live dose reminder state sandbox.
- **360° Interactive POCO F6 Prototype**: Three.js hardware model playing the 12-chapter Medico walkthrough with orbit inertia, rear camera/PPG view, lazy-loaded video, and accessible 2D fallback.
- **Dual Skill Marquees & Interactive Timeline**: Opposing infinite skill rows with brand icons and detail modals, plus expandable work experience and education timelines.
- **Developer UX**: Dark/light theme toggle with circular View Transitions reveal, `⌘K` / `Ctrl+K` command palette, printable digital resume modal with PDF download, floating liquid-glass social dock, vinyl music player + floating island, interactive companion pet, and multiplayer cursor swarm easter egg.
- **GitHub Contributions**: Live activity calendar for `@amangpt2004`.
- **Contact Form**: Supports direct submissions via an optional `VITE_CONTACT_ENDPOINT` (Formspree / Web3Forms / serverless API) with automatic `mailto:` draft & Copy Draft fallback.

## Tech Stack

- **Core**: React 19, Vite 8, Tailwind CSS v4
- **Motion & 3D**: Motion v13, Lenis, Three.js
- **UI**: Radix UI, Lucide Icons, `class-variance-authority`

## Local Development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
npm run preview
```

## Optional Environment Variables

Copy `.env.example` to `.env` if you want direct contact form submissions:

```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

When unset, the form gracefully opens a prefilled `mailto:` draft with a **Copy Draft** helper.

## Deploying to Vercel

1. Push the contents of this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite using `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Optional) Add `VITE_CONTACT_ENDPOINT` under **Project Settings → Environment Variables**.
5. Deploy!

## License

All rights reserved © Aman Gupta.
