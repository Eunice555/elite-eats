# Elite Eats

A single-page landing page for Elite Eats, a restaurant brand. Built with Next.js 15 (App Router), TypeScript, and CSS Modules. The page is designed to convert visitors into customers by encouraging table reservations and menu exploration.

## Prerequisites

- Node.js 18.17 or later

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
```

The project is configured with `output: "export"` in `next.config.ts`, which generates a fully static site in the `out/` folder. You can deploy this folder to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Project Structure

```
elite-eats/
├── app/
│   ├── layout.tsx          Root layout, fonts, metadata
│   ├── page.tsx            Landing page composition
│   ├── globals.css         Design tokens, reset, keyframes
│   └── page.module.css     Page-level styles
├── components/
│   ├── Navbar/             Sticky nav with anchor links, mobile menu
│   ├── Hero/               Hero with video background
│   ├── TrustedBy/          Logos bar with marquee
│   ├── Features/           Alternating image-text feature blocks
│   ├── Showcase/           Large visual section
│   ├── Stats/              Animated counters
│   ├── FinalCTA/           Conversion section
│   ├── Footer/             Minimal footer
│   ├── ScrollToTop/        Scroll-to-top button
│   ├── WhatsAppButton/     Fixed WhatsApp chat button
│   └── MobileCTA/          Floating CTA bar on mobile
├── hooks/
│   └── useScrollReveal.ts   IntersectionObserver for scroll animations
└── public/
    └── images/
```

## Sections

1. **Navbar** - Logo, anchor links (Features, Showcase, Stats, Reserve), primary CTA, hamburger on mobile
2. **Hero** - Value proposition, supporting copy, dual CTAs, looping video background
3. **Trusted By** - Marquee of publication logos
4. **Features** - Three alternating blocks: Fresh ingredients, Artisan cooking, Warm atmosphere
5. **Showcase** - Full-width dish image with accent
6. **Stats** - Animated counters (diners, years, recommendation, menu items)
7. **Final CTA** - Reserve table and call-to-action
8. **Footer** - Brand, links, social icons, copyright

## Credits

- **Fonts**: [Outfit](https://fonts.google.com/specimen/Outfit), [DM Sans](https://fonts.google.com/specimen/DM+Sans) via next/font/google
- **Images**: Placeholder images from [Unsplash](https://unsplash.com)
- **Video**: Placeholder from [Pexels](https://pexels.com)
