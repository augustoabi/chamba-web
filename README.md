# Chamba Web - Landing Page

Pre-launch landing page for **Chamba**, a mobile app that connects workers and employers for everyday tasks (cleaning, moving, plumbing, and more) in Argentina.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) with custom design tokens |
| Animations | [GSAP 3](https://gsap.com) + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) |
| Smooth Scroll | [Lenis](https://lenis.darkroom.engineering/) |
| Carousels | [Swiper 12](https://swiperjs.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Font | Inter (via `next/font`) |

## Project Structure

```
app/
  layout.tsx          # Root layout, metadata, fonts
  page.tsx            # Home page — assembles all sections
  globals.css         # Tailwind config, design tokens, Lenis overrides
  icon.svg            # Chamba favicon

components/
  nav/
    Navbar.tsx         # Fixed navbar with smooth scroll links + mobile menu
  sections/
    Hero.tsx           # Hero with headline, app store badges, phone mockup
    EarlyAccess.tsx    # Waitlist signup card with email form
    ProblemStatement.tsx # Pain points grid (dark background)
    HowItWorks.tsx     # 3-step scroll-linked walkthrough with sticky phone
    FeatureShowcase.tsx # Feature cards — Swiper on mobile, 3+2 grid on desktop
    ForWorkersEmployers.tsx # Split sections for workers & employers
    Mission.tsx        # Brand manifesto section (dark background)
    WhyChamba.tsx      # Differentiators carousel
    DownloadCTA.tsx    # Final download call-to-action with phone mockup
  footer/
    Footer.tsx         # Footer with links, waitlist signup, legal
  ui/
    ChambaLogo.tsx     # SVG logo component (brackets + text)
    PhoneMockup.tsx    # Reusable phone frame with customizable screen content
  providers/
    SmoothScroll.tsx   # Lenis smooth scroll provider

hooks/
  useCountUp.ts       # Animated counter hook (scroll-triggered)
  useGSAP.ts          # GSAP context hook with cleanup

lib/
  animations.ts       # Shared GSAP animation presets (fadeInUp, splitWordReveal, etc.)
  tokens.ts           # Design token constants
```

## Design Tokens

The app uses a custom color system defined in `globals.css` via Tailwind's `@theme`:

- **Primary (Orange)**: `#d46211` — brand color, CTAs, accents
- **Secondary (Teal)**: `#2F7F7A` — secondary actions, worker-side branding
- **Neutrals**: Stone palette for text and borders
- **Backgrounds**: `bg-warm-cream` (#FDF6F0), `bg-dark` (#1A1A1A), white

## Page Sections (top to bottom)

1. **Navbar** — Fixed, transparent on top, blurred white on scroll. Smooth scroll to anchors.
2. **Hero** — Full-height with animated headline (word-by-word reveal), SVG curve, floating shapes, parallax. Phone mockup hidden on mobile.
3. **EarlyAccess** — Waitlist signup card. Two-column on desktop (copy + form), stacked on mobile. Waitlist counter badge.
4. **ProblemStatement** — Dark section. 4 pain-point cards describing the problem Chamba solves.
5. **HowItWorks** — 3-step scroll-linked section. Left: step content with scroll-triggered highlighting. Right: sticky phone mockup that swaps screens per step. On mobile: reduced step height, no phone, earlier scroll triggers.
6. **FeatureShowcase** — 5 feature cards. Swiper carousel on mobile with nav arrows below. 3+2 grid on desktop. Warm cream background.
7. **ForWorkersEmployers** — Two split sections (workers/employers) with benefits lists and CTAs. Phone mockups hidden on mobile. RTL layout for employers section on desktop.
8. **Mission** — Dark manifesto section with animated accent line and radial glow. "Creemos que todos merecen acceso a trabajo digno."
9. **WhyChamba** — 6 differentiator cards in a Swiper carousel. Hover accent bar on each card.
10. **DownloadCTA** — Final CTA with app store badges and phone mockup.
11. **Footer** — 3 link columns (Producto, Empresa, Legal) + waitlist email signup.

## Animations

All animations use GSAP with ScrollTrigger. Shared presets in `lib/animations.ts`:

- `fadeInUp` — Fade + slide up on scroll into view
- `fadeInFromSide` — Slide in from left/right
- `splitWordReveal` — Word-by-word text reveal
- `splitTextReveal` — Character-by-character reveal
- `createPin` — Pin element during scroll
- `horizontalScroll` — Horizontal scroll driven by vertical scroll
- `bgColorTransition` — Background color transition between sections

The HowItWorks section dynamically changes background color and step highlighting based on scroll position, with different thresholds for mobile vs desktop.

## Mobile Responsiveness

- Phone mockups hidden on mobile (Hero, HowItWorks, ForWorkersEmployers, DownloadCTA)
- Carousels (Swiper) replace grids on mobile for FeatureShowcase and WhyChamba
- App store badges stack vertically and center on mobile
- Font sizes scale down for mobile to prevent word-breaking
- Scroll trigger thresholds adjusted for mobile viewport
- Step numbers use darker color on mobile for visibility
- All sections have reduced vertical padding on mobile

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Deployment

Deploy to [Vercel](https://vercel.com) for the best Next.js experience:

```bash
npx vercel
```

Or connect the GitHub repo directly in the Vercel dashboard for automatic deployments on push.

## Pre-Launch Notes

This is a **pre-launch** landing page. The app has not been published yet, so:

- No real download links (App Store / Google Play badges are placeholder `#` links)
- No real user testimonials or stats — replaced with waitlist signup and brand differentiators
- Waitlist form submit is client-side only (`TODO: wire to real waitlist API`)
- The waitlist counter (847+) is a static placeholder

## License

Private — All rights reserved.
