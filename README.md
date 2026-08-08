# Rishi Shrivastava — Portfolio

A cinematic, scroll-driven personal portfolio built with **Next.js 15 (App Router)**,
**TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, and **GSAP
ScrollTrigger**. The centerpiece is a signature neural-network background that
evolves as you scroll — from a handful of loose nodes to a fully interconnected,
pulsing network by the time you reach the contact section.

---

## 1. Requirements

- Node.js **18.18 or newer** (Node 20 LTS recommended)
- npm (comes with Node)

Check your version:

```bash
node -v
```

---

## 2. Install & run locally

```bash
# 1. Extract the zip and open the folder in VS Code
cd rishi-shrivastava-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:3000** in your browser. The page hot-reloads as you edit files.

Other useful scripts:

```bash
npm run build   # production build (run this before deploying)
npm run start   # serve the production build locally
npm run lint    # run ESLint
```

---

## 3. Project structure

```
app/                     Next.js App Router
  layout.tsx             Root layout — fonts, background canvas, cursor, grid overlay
  page.tsx               Composes every section in order
  loading.tsx             Route-level loading fallback
  not-found.tsx           Custom 404 page
  globals.css             Tailwind + all component-level CSS

components/
  Navbar/                 Fixed nav, scroll-aware background
  Hero/                   Hero section + cinematic intro timeline
  About/                  About section
  AIArchitecture/         Explains the live neural-network visualization
  WhatIBuild/             Pinned horizontal scroller — current tech stack
  TechStack/              StackCard — presentational card used by WhatIBuild
  CurrentlyExploring/     Forward-looking "on my radar" trend cards
  HackathonJourney/       Draggable hackathon slider
  Projects/                Pinned cinematic project slider
  Contact/                 Contact form, Server Action, sticker reveal panel
  Footer/                  Site footer
  Three/                   NeuralNetwork, Particles, CameraRig, Background, Scene
  UI/                      Cursor, GridOverlay, MagneticButton, SectionEyebrow, Loader

data/                     <-- EDIT THESE FILES TO CUSTOMIZE THE SITE
  portfolio.ts             Name, role, about text, education, contact info, socials
  projects.ts              One object per project
  hackathons.ts             One object per hackathon
  techStack.ts              Tech categories (current + forward-looking)

hooks/                    useIsMobile, useScrollProgress
lib/
  utils.ts                 cn() class merge helper
  animations/               Reusable GSAP logic
    scroll.ts               ScrollTrigger registration + refresh helpers
    hero.ts                  Hero intro timeline
    timeline.ts              Horizontal pinned scroller (used by WhatIBuild)
    projects.ts              Pinned cinematic project-slide transitions
    cursor.ts                Animated custom cursor logic

public/
  images/                  hero/profile photo — replace profile.jpg here
  projects/                 Project thumbnails
  resume.pdf                Downloadable resume (replace with your own)
```

---

## 4. How to edit content

**You should only ever need to touch the files in `/data` to update text, links,
projects, hackathons, or skills.** No component code needs to change.

### Edit your name, bio, education, contact info
Open `data/portfolio.ts` and edit the values directly — every field is a plain
string or array, e.g.:

```ts
export const portfolio = {
  name: { first: "Rishi", last: "Shrivastava", full: "Rishi Shrivastava" },
  role: "AI / ML Engineer",
  heroDescription: "...",
  about: { heading: "...", paragraphs: ["...", "..."], stats: [...] },
  contact: { email: "...", phone: "...", location: "..." },
  social: { github: "...", linkedin: "...", leetcode: "..." },
  ...
};
```

### Add a project
Open `data/projects.ts` and add a new object to the array:

```ts
{
  id: "my-new-project",
  number: "04",
  name: "My New Project",
  description: "What it does and how you built it.",
  stack: ["Python", "FastAPI"],
  githubUrl: "https://github.com/you/repo",
  // liveUrl: "https://your-deployment.com", // only add this if a real deployment exists
  image: "/projects/my-new-project.jpg",
},
```
Then drop a matching image into `public/projects/my-new-project.jpg`.
If `liveUrl` is present the button reads **"View Live"**; otherwise it reads
**"View on GitHub"**.

### Add a hackathon
Open `data/hackathons.ts` and add a new object — same pattern as projects.

### Add or edit a technology / skill category
Open `data/techStack.ts`. Each entry is one slide in the "What I Build"
horizontal scroller. Set `upcoming: true` on an entry to have it render instead
inside the **Currently Exploring** section (dashed border, "on my radar" style)
— use this for trends you're tracking rather than technologies you'd claim as
a current skill.

### Replace images
Just overwrite the files in `public/images/` and `public/projects/` with your
own — keep the same filenames, or update the `image` path in the matching data
file if you rename them.

### Replace your resume
Replace `public/resume.pdf` with your own file. It's already linked via
`portfolio.resumeUrl` in `data/portfolio.ts` if you want to surface a
"Download Resume" link anywhere.

### Edit animations
All GSAP logic lives in `lib/animations/`, kept out of the components
themselves:
- `hero.ts` — the hero's "AI system coming online" intro sequence
- `timeline.ts` — the pinned horizontal scroller used by "What I Build"
- `projects.ts` — the pinned, cinematic project-slide transitions
- `cursor.ts` — the animated custom cursor (trail dots, spin, ripple)
- `scroll.ts` — ScrollTrigger registration + refresh timing

If you ever see a pinned section overlap the one after it while scrolling,
the fix is almost always the same thing: **don't give a pinned section's
outer wrapper a fixed CSS height** (like `height: 400vh`). Let it size itself
naturally — GSAP's pin spacer determines the real scroll distance, and a
hardcoded height that doesn't match it is what causes the overlap.

---

## 5. Contact form (real email delivery)

The contact form uses a **Next.js Server Action** (`components/Contact/actions.ts`)
and [Resend](https://resend.com) to send email — no separate API route needed.

**Without any configuration**, the form still works end-to-end in a friendly
"demo mode": submissions are validated and the success UI (including the
sticker reveal panel) still appears, but no email is actually sent. A message
is logged to the server console explaining this.

To enable real email delivery:

1. Copy the example env file:
   ```bash
   cp .env.example .env.local
   ```
2. Create a free account at [resend.com](https://resend.com) and generate an API key.
3. Fill in `.env.local`:
   ```bash
   RESEND_API_KEY=re_your_key_here
   CONTACT_EMAIL=rishisrivastava28@gmail.com
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   ```
   `onboarding@resend.dev` works immediately for testing. For production, verify
   your own domain in Resend and use an address on that domain instead.
4. Restart the dev server. Messages submitted through the form will now arrive
   in your inbox, with the visitor's address set as the reply-to.

---

## 6. Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no build settings need to change.
4. Add your environment variables under **Project Settings → Environment
   Variables** (same keys as `.env.example`):
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `CONTACT_FROM_EMAIL`
5. Deploy. Every push to your main branch redeploys automatically.

---

## 7. Tech stack

- **Next.js 15** — App Router, Server Actions
- **React 19** / **TypeScript**
- **Tailwind CSS** — utility classes for layout/spacing; visual-heavy or highly
  bespoke styling (the pinned sliders, custom cursor, sticker chips, etc.)
  lives in `app/globals.css` as plain CSS
- **Three.js** + **@react-three/fiber** — the signature neural-network background
- **GSAP** + **ScrollTrigger** — every scroll-driven animation
- **lucide-react** — icons
- **Resend** — contact form email delivery
- **@fontsource** (Fraunces, Inter, JetBrains Mono) — self-hosted fonts, so
  production builds never depend on a live fetch to Google Fonts

---

## 8. Responsiveness & accessibility notes

- The custom cursor and neural-network node count automatically scale down on
  touch devices / narrow viewports.
- `prefers-reduced-motion` disables the heavier continuous animations
  (network recomputation, data pulses).
- Layout is tested down to small mobile widths — the hero, tech stack,
  hackathons, and project sliders all reflow to single-column, touch-friendly
  layouts under 860px.
