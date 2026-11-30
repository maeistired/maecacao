# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: co-op and internship recruiters and hiring managers (agencies, print shops, in-house design and marketing teams) screening Graphic Communications students for a Winter 2027 co-op. They scan many portfolios quickly and decide in seconds whether to open the work and reach out. Freelance and small-business clients are a secondary audience.

## Product Purpose
maecacao.ca is the portfolio of Mae Cacao, a Graphic Communications Management (BTech, Computer Science minor) student at Toronto Metropolitan University, graduating in 2028, based in Toronto. It shows the work so a recruiter understands what Mae does, believes Mae can do it at a professional standard, and gets in touch. Success means a recruiter opens a project and gets in touch about co-op.

## Positioning
A graphic designer trained in the full production chain, from typography and layout through print-ready files (bleed, trim, CMYK, preflight, vendor packaging) to accessible websites Mae builds by hand, with accessibility (WCAG / AODA) as the part of design Mae cares about most.

## Operating Context
Recruiters see the site on desktop during screening and on a phone from a résumé or LinkedIn link. Mae also has an interactive PDF portfolio (`public/files/mae-cacao-interactive-portfolio.pdf`).

## Capabilities and Constraints
- Routes: Home, Work (with category tabs: Print & Layout, Branding & Marketing, Web & UI, and the Choco Makes business showcase), individual Project pages, About, 404. The structure is fixed.
- Content lives in `src/data/portfolio.js` and is edited by Mae; `[ADD: …]` placeholders mark details still to come (Instagram, résumé, about-page photo and paragraphs).
- React + Vite with prerendered routes (`scripts/prerender-routes.mjs`).

## Brand Commitments
- Keep the cut-out headshot (`/images/profile/mae-cutout.webp`) in the first screen.
- Accessibility stays a headline idea of the site, not a footnote.
- The site must not resemble the popular "PORTFOLIO" Pinterest template (giant condensed wordmark, cut-out on a terracotta disc, serif + script signature, numbered project cards).

## Evidence on Hand
Seven projects with images in `public/images/`: Dual-Format Portfolio, AMACSS Brand & Campaigns, Top Rope Checklist Infographic, AquaLens Brand Identity, Print Speak Website, MTA Website Redesign, Pull the Thread (advocacy poster); plus the Choco Makes business. No testimonials, client quotes, skill percentages or employer logos exist; do not invent them.

## Product Principles
1. The work leads; the interface frames it and steps back.
2. A recruiter should know who Mae is, what Mae does and how to get in touch within one screen.
3. Show production competence, don't claim it.
4. Accessibility is practised visibly on the site itself.

## Accessibility & Inclusion
WCAG 2.1 AA: semantic headings, keyboard navigation with visible focus, skip link, alt text, AA contrast, reduced motion respected.
