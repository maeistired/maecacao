/**
 * Site content. This file is what visitors see on maecacao.ca.
 *
 * "[ADD: ...]" marks details only you know. Find them all with:
 *   grep -rn "\[ADD" src/data
 *
 * Gaps to fill with future work (not shown on the site):
 *   - digital display ads, email headers, web banners
 *   - a corporate document or presentation layout
 *   - a storyboard for a short video or motion piece
 *   - colour-profile work from the upcoming Colour Management course
 */

export const profile = {
  name: "Mae Cacao",
  role: "Graphic Designer",
  tagline: "Typography · Layout · Print · Accessible design",
  availability: "Open to Winter 2027 co-op",
  intro:
    "I'm a Graphic Communications Management student (BTech, Computer Science minor) at Toronto Metropolitan University, graduating in 2028. I use clean typography, balanced layouts and disciplined grids for visual storytelling, from print-ready files to social media graphics and websites, and I build accessibility (WCAG / AODA) into every project.",
  photo: "/images/profile/mae-cutout.webp", // background removed, for the hero
  photoAlt: "Mae Cacao, smiling, arms crossed, in glasses, a white collared shirt and a brown cable-knit vest",
  email: "maecacao702@gmail.com",
  phone: "",
  website: "maecacao.ca",
  linkedin: "linkedin.com/in/maecacao",
  github: "maeistired", // GitHub username
  instagram: "", // [ADD: Instagram handle, without the @]
  resume: "", // [ADD: résumé PDF in /public, e.g. "/files/Mae-Cacao-Resume.pdf"; the links stay hidden until set]
  location: "Toronto, ON",
};

export const approach = {
  title: "Accessible",
  accent: "by design",
  statement:
    "Accessibility is the part of design I enjoy most. In every project, I check that the hierarchy, colour and structure work for everyone who needs to read it.",
  items: [
    {
      title: "Hierarchy & typography",
      text: "Clear heading structure, readable type sizes and a logical reading order, in print and on screen.",
    },
    {
      title: "Colour & contrast",
      text: "Colour palettes checked against WCAG contrast ratios so text and key graphics stay legible.",
    },
    {
      title: "Alt text & metadata",
      text: "Descriptive alt text, responsive images and page metadata on the websites I build.",
    },
    {
      title: "Subtitled video",
      text: "Subtitles on short-form video, laid out for each platform's aspect ratio.",
    },
    {
      title: "This site",
      text: "Built to WCAG 2.1 AA: semantic headings, keyboard navigation with visible focus, a skip link, alt text, AA colour contrast and reduced motion when requested.",
    },
  ],
};

/*
 * About page, first section: the personal side (the hero covers the professional summary).
 * Replace every [ADD: …] with your own words; facts with an empty value are hidden.
 */
export const about = {
  title: "About",
  accent: "me",
  photo: "", // [ADD: a second photo of you in /public/images/profile/, e.g. "/images/profile/mae-about.jpg"]
  photoAlt: "", // [ADD: a short description of the photo]
  lede: "More about me is coming soon.",
  // [ADD: replace the lede above with one sentence about you as a person, then add paragraphs, e.g.
  //   where you're from and how you found design · what you love outside of design · what's next]
  paragraphs: [],
  facts: [
    { label: "Based in", value: "Toronto, ON" },
    { label: "Studying", value: "Graphic Communications Management, TMU (2028)" },
    { label: "Outside of design", value: "" }, // [ADD]
    { label: "Currently", value: "" }, // [ADD: reading, learning or making]
  ],
};

export const skills = [
  { title: "Design", items: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop", "Figma", "Canva"] },
  {
    title: "Print production",
    items: ["Bleed & trim", "CMYK colour", "Preflight", "File packaging for vendors"],
  },
  {
    title: "Brand & layout",
    items: ["Brand guidelines", "Colour palettes", "Typography & hierarchy", "Grids", "Marketing collateral"],
  },
  {
    title: "Video (CapCut)",
    items: ["Short-form editing", "Subtitles", "Simple animations", "Aspect ratios"],
  },
  { title: "Web & accessibility", items: ["HTML / CSS", "WCAG / AODA", "SEO", "Google Analytics"] },
  { title: "Social media", items: ["Instagram", "LinkedIn", "TikTok", "Facebook", "X"] },
];

/**
 * Categories: the tabs on the Work page and the cards on the home page, in this order.
 *
 * featured: id of the project shown for this category on the home page
 *   (if empty, the first project in that category is used).
 * A category with no projects yet is hidden everywhere.
 * audience: short hint shown beside the result count when this area is picked, e.g. "For print roles".
 * kind: "showcase" gives the category its own page (intro + all its pieces grouped by `group`)
 *   instead of the usual list. Used for the business.
 */
export const categories = [
  {
    id: "print-layout",
    title: "Print & Layout",
    blurb: "Print-ready production, editorial layout, information design and typography.",
    audience: "For print production and publishing roles",
    featured: "dual-format-portfolio",
  },
  {
    id: "branding-marketing",
    title: "Branding & Marketing",
    blurb: "Identities, brand guidelines and the campaigns, social posts and emails built on them.",
    audience: "For agency, marketing and brand roles",
    featured: "amacss",
  },
  {
    id: "web-ui",
    title: "Web & UI",
    blurb: "Accessible websites and interfaces, from Figma prototype to launch.",
    audience: "For web, UI and accessibility roles",
    featured: "print-speak",
  },
  {
    id: "business",
    kind: "showcase",
    title: "Choco Makes",
    blurb: "My small business: handmade sketchbooks and notepads, plus 3D-printed clickers, made in small batches.",
    audience: "Products, brand and shop, all by me",
    intro:
      "Choco Makes is the small business I run on my own: handmade sketchbooks and notepads, plus 3D-printed clicker fidgets, made about 10 to 20 at a time. I design everything for it, from the products to the brand and the shop website.",
    role: "Owner & designer",
    link: "https://chocomakes.shop/",
    featured: "",
  },
];

/**
 * Projects, in the order they appear on the site.
 *
 * categories: one or more category ids from above; the first is the project's home
 *   (used for the breadcrumb and previous / next links).
 * tags: the skills a project shows, most important first (lists show the first three). They are
 *   the Work page's "Skills" filter, so reuse an existing one rather than a near-duplicate:
 *   Brand Identity, Campaign Design, Illustration, Typography, Page Layout, Information Design,
 *   Print Production, Web Design, Accessible Design, Front-End Development.
 * made: what the project produced, in plain words (the "What I made" filter), e.g. Logo, Posters,
 *   Website, Infographic, Social media posts. Reuse existing ones the same way.
 * group: business pieces only, e.g. "Brand", "Packaging", "Social", "Web"; groups the showcase page.
 *
 * images: { src, alt } shown in the case study. The first one is the cover.
 * Placement, tint and captions are explained in src/sections/ProjectFeature.jsx.
 * Put files in /public/images/<project id>/ and set src to "/images/<project id>/<file>".
 * Slots with an empty src show as grey placeholders.
 *
 * links: buttons under the highlights. Links with an empty href are hidden.
 */
export const seedProjects = [
  {
    id: "dual-format-portfolio",
    thumb: "/images/dual-format-portfolio/interactive-cover.jpg", // preview on the home page and in the Work list: one complete piece, never cropped
    title: "Dual-Format Portfolio",
    tint: "#c4c1cf",
    bandTitle: "One layout, two formats",
    categories: ["print-layout"],
    tags: ["Print Production", "Page Layout"],
    made: ["Printed booklet", "Interactive PDF"],
    context: "Prepress & Print Production course",
    year: "Winter 2026",
    role: "Designer & prepress",
    tools: "InDesign, Illustrator, Acrobat",
    description:
      "A portfolio designed in InDesign and Illustrator in two formats: an interactive PDF for screen and a print-ready edition built to full prepress requirements.",
    brief:
      "Design a portfolio that works both on screen and in print, then prepare the print edition for production.",
    process:
      "The portfolio presents my AMACSS work: branding, website, marketing and email templates.\nLaid out the pages on a two-column grid in InDesign. The look is inspired by a computer screen: IBM Plex Sans and Inter for text, Roboto Mono for a code-like feel, and Anton for display type.\nThe print edition was built in CMYK, with an 8 × 10 in trim and 0.125 in bleed. I preflighted it in InDesign and Acrobat, checked a laser-printed hard-copy proof, and packaged the Illustrator cover and InDesign inner pages as separate files.\nFor the screen edition, I converted a copy to RGB and added clickable contents, buttons, hyperlinks, page transitions and a QR code.",
    accessibility:
      "The interactive PDF has its language set, bookmarks that mirror the contents page, real selectable text with embedded fonts, and previous / home / next buttons on every page. Body text is set at 9 pt or larger. For the web version, I added a document title and screen-reader labels to all 22 buttons.",
    outcome: "",
    detailsLabel: "Print specs",
    details: [
      "Trim 8 × 10 in, 0.125 in bleed",
      "CMYK for print, RGB copy for screen",
      "Preflighted in InDesign & Acrobat",
      "Packaged: Illustrator cover + InDesign inner pages",
      "Printed on a Ricoh Pro C7210X with clear varnish, wire-bound",
      "Also printed off campus with foil embellishments",
    ],
    links: [
      {
        label: "View interactive PDF",
        href: "/files/mae-cacao-interactive-portfolio.pdf",
        note: "The website and QR code on the About Me page link to my previous site. My current site is maecacao.ca.",
      },
    ],
    images: [
      {
        src: "/images/dual-format-portfolio/printed-booklet-and-cover.jpg",
        ratio: "4 / 3",
        alt: "The printed portfolio: a wire-bound booklet open to the AMACSS Branding page, beside the lavender cover with keyboard keycaps spelling MAE resting on it",
      },
      {
        src: "/images/dual-format-portfolio/printed-cover.jpg",
        ratio: "4 / 5",
        caption: "Print: CMYK, 8 × 10 in, Ricoh Pro C7210X with clear varnish",
        alt: "Printed cover: a retro computer window on a lavender background with topographic line patterns, reading “hi! i'm MAE, welcome to my portfolio!” in keycap letters",
      },
      {
        src: "/images/dual-format-portfolio/interactive-cover.jpg",
        ratio: "4 / 5",
        caption: "Screen: RGB interactive PDF with clickable navigation",
        alt: "The same cover in the interactive PDF: “hi! i'm MAE, welcome to my portfolio!” in pink keycap letters inside a stack of browser windows, with “mae cacao” in the bottom corner",
      },
      {
        src: "/images/dual-format-portfolio/interactive-amacss-page.jpg",
        ratio: "4 / 5",
        caption: "Page 3: folder icons link to each section; back, home and next buttons on every page",
        alt: "Page 3 of the interactive PDF, “01 AMACSS Project”: a short project summary, four clickable folder icons for Branding, Website, Marketing and Emails, skill tags (html, javascript, css, mjml, illustrator, figma), and back, home and next buttons",
      },
    ],
  },
  {
    id: "amacss",
    thumb: "/images/amacss/brand-sheet.jpg",
    title: "AMACSS Brand & Campaigns",
    tint: "#d1d3d4",
    bandTitle: "Campaigns, from feed to inbox",
    categories: ["branding-marketing", "web-ui"],
    tags: ["Brand Identity", "Campaign Design", "Front-End Development"],
    made: ["Logo", "Posters", "Social media posts", "Email templates", "Website", "Short videos"],
    context: "AMACSS, University of Toronto Scarborough",
    year: "2025–2026",
    role: "Director of Marketing & Technology",
    tools: "Illustrator, Figma, Canva, CapCut, MJML, HTML/CSS, React",
    description:
      "As Director of Marketing & Technology for the Association of Mathematical and Computer Science Students, I refined its visual identity, wrote its first brand guidelines, and carried the brand through event campaigns, email templates and the club website.",
    brief:
      "AMACSS had no written brand guidelines. Weekly event marketing, emails and a new website all needed one system to stay consistent.",
    process:
      "Brand: a structured system that scales from formal documents to profile pictures. A primary logo with the full association name, a secondary wordmark for flexible layouts, and an “A” submark for small spaces, each in black and white. Circuit-board and geometric patterns and four profile icons add a technical edge, and the palette is black, white, charcoal (#30313C) and light grey (#D1D3D4). Anton sets display type and Inter sets text. The slogan: “Your gateway to success in Math, Statistics and Computer Science.”\nCampaigns: posters and social posts in Illustrator, Figma and Canva for weekly events and the flagship CMS Gala, an evening for 500 attendees themed “An Enchanted Garden.” For the Battle of the DSAs fundraiser, the post leads with the prize (“Win a NEW Nespresso Machine”) and a QR code. Short-form Instagram videos were edited in CapCut with subtitles and simple animation.\nEmail: responsive MJML and HTML templates for the gala invitation, award nominations and announcements, sharing one branded footer so every message reads as AMACSS. I also sent them through mass mailing to the student community.\nWeb: I planned the homepage in a Figma wireframe (seminars, gala, lounge, colloquium) to set the hierarchy before development, then helped build the interface in React, HTML and CSS, including the hero and the footer.",
    accessibility:
      "The palette is built on contrast: black on white, white on charcoal (12.9:1), and charcoal on light grey (8.6:1) all pass WCAG AAA. Short-form videos carry subtitles, so they work with the sound off.",
    outcome:
      "The association's first brand guidelines, used across weekly event marketing, email and the website, and a flagship gala with 500 attendees.",
    detailsLabel: "Highlights",
    details: [
      "First written brand guidelines",
      "Primary logo, wordmark and “A” submark",
      "Posters and social posts for weekly events",
      "Responsive MJML email templates",
      "Figma wireframe → React website",
      "CapCut videos with subtitles",
    ],
    images: [
      {
        src: "/images/amacss/website-hero.jpg",
        ratio: "1140 / 764",
        alt: "The AMACSS website hero: the white AMACSS wordmark over a dark charcoal background with soft abstract shapes",
      },
      {
        src: "/images/amacss/cms-gala-poster.jpg",
        ratio: "4 / 5",
        caption: "CMS Gala poster",
        alt: "Poster for the 4th Annual CMS Gala, “An Enchanted Garden”: elegant serif and script lettering over a dark garden scene lit with lanterns, with the date, March 13 at 5:00 pm, Highland Hall Event Centre, and the AMACSS wordmark",
      },
      {
        src: "/images/amacss/battle-of-the-dsas-post.jpg",
        ratio: "4 / 5",
        caption: "Battle of the DSAs post",
        alt: "Instagram post for the Battle of the DSAs: “Win a NEW Nespresso Machine,” a photo of the machine with an “Over $400 total prize value” tag, and a QR code with “Scan or check description”",
      },
      {
        src: "/images/amacss/gala-invitation-email.jpg",
        ratio: "600 / 1004",
        caption: "Gala invitation email",
        alt: "Top of the CMS Gala invitation email: a “You're invited” banner over a candlelit table, the date and location in a three-column row, and a personalised greeting",
      },
      {
        src: "/images/amacss/award-nominations-email.jpg",
        ratio: "600 / 1004",
        caption: "TA award nominations email",
        alt: "Top of the 2025 CMS TA Excellence Awards email: a call for nominations addressed to professors, with a nomination details card listing the deadline, submission limit and recognition",
      },
      {
        src: "/images/amacss/homepage-wireframe.jpg",
        place: "story",
        ratio: "609 / 640",
        caption: "Figma wireframe for the homepage, with my notes on content and “the vibe: cool, minimal and techy”",
        alt: "Greyscale Figma wireframe of the AMACSS homepage beside planning notes: a hero with placeholder headline and image blocks, a Review Seminars section, and the start of a CMS Gala section",
      },
      {
        src: "/images/amacss/website-footer.jpg",
        place: "story",
        ratio: "1320 / 306",
        caption: "Process: the website footer I built in React, shown mid-build with placeholder content",
        alt: "In-progress build of the AMACSS website footer in dark charcoal: the wordmark with placeholder contact text, menu, more, categories and social media link columns, and copyright and policy links",
      },
      {
        src: "/images/amacss/brand-sheet.jpg",
        ratio: "4 / 5",
        caption: "The brand on one page: logos, profile options, patterns, slogan, fonts and palette",
        alt: "AMACSS branding sheet: primary logo, secondary logo and submark in black and white versions, four profile icons with circuit patterns, two background patterns, the slogan, Anton and Inter fonts, and the four-colour palette",
      },
    ],
  },
  {
    id: "top-rope-checklist",
    thumb: "/images/top-rope-checklist/infographic.jpg",
    title: "Top Rope Checklist Infographic",
    tint: "#2f5873",
    bandInk: "#ffffff",
    bandTitle: "Four checks, one glance",
    bandColumns: 2,
    categories: ["print-layout"],
    tags: ["Information Design", "Page Layout"],
    made: ["Infographic"],
    context: "Design & Layout course",
    year: "Fall 2024",
    role: "Designer",
    tools: "Illustrator",
    description:
      "A pre-climb safety checklist for a climbing gym, turning harness, knot, belay device and wall checks into a layout a climber can scan in seconds.",
    brief:
      "Turn rock-climbing safety checks and gear requirements into something a climber can scan quickly, right before they climb.",
    process:
      "I split the content the way climbers actually check: a Self Check (your own harness), then a Partner Check (the climber's knot and the belayer's GriGri), then the wall itself.\nEach check is a card with a bold heading, underlined keywords (No Twists, Figure 8 Knot, Locked Carabiner) and one short instruction, so a climber can scan the keywords and read only what they need. Hints like “Remove harness completely to untwist” are set in italics.\nFlat illustrations of the harness, figure 8 knot and GriGri sit beside each card so the gear is easy to match to the text. A single rope runs through the whole layout, tying the sections together and ending in the closing line: “Not sure? Ask. Don't guess.”\nType: Sketchnote Square for the hand-drawn title, Puffin Display Soft for section headings, and Realist for the checklist text, in a palette of slate and pale climbing-chalk blues.",
    accessibility:
      "Checklist text is dark slate on pale blue at 10.2:1, well above WCAG AAA, and the title and footer are reversed out in near-white on dark slate. Keywords are marked with bold and underline as well as position, so meaning never relies on colour, and each step is one short sentence.",
    outcome: "",
    detailsLabel: "Highlights",
    details: [
      "Self check → partner check → wall",
      "Scannable keywords, one instruction each",
      "Gear illustrations beside each card",
      "One rope line guiding the eye",
      "Text contrast 10.2:1",
    ],
    images: [
      {
        src: "/images/top-rope-checklist/title.jpg",
        ratio: "3 / 1",
        alt: "Top of the infographic: “TOP ROPE” in hand-drawn capitals with “Pre-Climb Checklist” beneath, on dark slate with a pale blue rope looping through a figure 8 knot, above the “Self Check” heading",
      },
      {
        src: "/images/top-rope-checklist/harness.jpg",
        ratio: "1095 / 315",
        caption: "Self check: climbing harness",
        alt: "Climbing harness card: No Twists, Above Hips and Secure Fit, each with a one-line instruction, beside an illustration of a harness worn at the waist",
      },
      {
        src: "/images/top-rope-checklist/climbers-knot.jpg",
        ratio: "1095 / 343",
        caption: "Partner check: climber's knot",
        alt: "Climber's knot card: Tie-In Point, Figure 8 Knot and Stopper Knot checks, beside an illustration of a figure 8 knot tied into a harness",
      },
      {
        src: "/images/top-rope-checklist/belayers-grigri.jpg",
        ratio: "1095 / 309",
        caption: "Partner check: belayer's GriGri",
        alt: "Belayer's GriGri card: Belay Loop, Locked Carabiner and GriGri Handle checks, beside an illustration of a GriGri clipped to a harness belay loop",
      },
      {
        src: "/images/top-rope-checklist/climbing-wall.jpg",
        ratio: "1095 / 240",
        caption: "Before you climb: the wall",
        alt: "Climbing wall card: No Twists, Correct Line and Communication checks, beside illustrated climbing holds",
      },
      {
        src: "/images/top-rope-checklist/infographic.jpg",
        ratio: "1005 / 1787",
        caption: "The full infographic, 1080 × 1920",
        alt: "The full Top Rope Pre-Climb Checklist: a Self Check section for the climbing harness, a Partner Check section for the climber's knot and the belayer's GriGri, a climbing wall section, and the footer “Not sure? Ask. Don't guess. Please ask any staff member for assistance,” connected by one continuous rope",
      },
    ],
  },
  {
    id: "aqualens",
    thumb: "/images/aqualens/poster.jpg",
    title: "AquaLens Brand Identity",
    tint: "#73cae6",
    bandTitle: "One brand, every format",
    categories: ["branding-marketing"],
    tags: ["Brand Identity", "Illustration"],
    made: ["Logo", "Brand guidelines", "Posters", "Social media posts"],
    context: "Design & Layout course",
    year: "Fall 2024",
    role: "Designer",
    tools: "Illustrator",
    description:
      "A brand identity for AquaLens, a swim-analysis app that turns training videos into pacing stats and technique feedback. Logo system, palette, type and guidelines, adapted from a large poster down to a phone screen and a web banner.",
    brief:
      "Create an identity for a modern tech startup and keep it consistent across very different sizes and aspect ratios.",
    process:
      "The logo mark is a camera aperture whose blades curve like moving water, joining the two halves of the idea: a lens, and the pool.\nThe system has four versions: a horizontal primary combination mark, a stacked secondary mark for tight spaces, an app icon, and a one-colour version.\nThe palette takes its cues from a competition pool: Deep Blue and Fire Red as primaries (the colours of lane ropes), Mariana Blue for text, and Shallow and Surface Blue as secondary colours, each documented in CMYK, RGB and hex. Bahnschrift, a condensed sans, carries headlines and titles; Acumin Variable Concept sets subheadings.\nI applied the identity at three very different sizes: a 20 × 28 in poster, a 1080 × 1920 Instagram story and a wide web banner. Lane-rope stripes, a rippled water pattern and flat swimmer illustrations hold them together.",
    accessibility:
      "Text in the identity is set in Mariana Blue, which passes WCAG AA on every light background in the palette (7.3:1 on Surface Blue), and Deep Blue on white reaches 8.4:1. Fire Red is limited to large display type and the logo: it passes on white (5.0:1) but not on Surface Blue (2.7:1).",
    outcome: "",
    detailsLabel: "Highlights",
    details: [
      "Aperture-meets-water logo mark",
      "Primary, stacked, app icon and one-colour versions",
      "5-colour palette in CMYK, RGB and hex",
      "Bahnschrift + Acumin Variable Concept",
      "Poster, Instagram story and web banner",
    ],
    images: [
      {
        src: "/images/aqualens/poster-top.jpg",
        ratio: "2400 / 1125",
        place: "hero",
        alt: "Top panel of the AquaLens poster: the stacked AquaLens logo on rippled pool water, separated by a lane rope from a swimmer diving off the starting blocks beside the headline “Spend less time reviewing videos,” with a lane-rope stripe in red, blue and white along the bottom",
      },
      {
        src: "/images/aqualens/poster.jpg",
        ratio: "5 / 7",
        place: "band",
        caption: "Poster, 20 × 28 in",
        alt: "AquaLens poster in three panels separated by lane-rope stripes: a swimmer diving off the blocks beside “Spend less time reviewing videos,” a swimmer over a pacing graph reading “Track your pacing with precise statistics,” and a technique diagram labelling high elbow, kick amplitude, shoulder extension and pointed toes beside a phone showing three steps to use the app",
      },
      {
        src: "/images/aqualens/instagram-story.jpg",
        ratio: "9 / 16",
        place: "band",
        caption: "Instagram story, 1080 × 1920",
        alt: "AquaLens Instagram story: a swimmer diving across rippled pool water between “Effortless Edits” and “Instant Insights,” with the AquaLens logo and “Swipe Up” at the bottom",
      },
      {
        src: "/images/aqualens/web-banner.jpg",
        ratio: "2795 / 350",
        wide: true,
        place: "band",
        caption: "Web banner: the same story compressed into a single line",
        alt: "Wide AquaLens web banner: “Effortless Edits” and “Instant Insights” on either side of a diving swimmer, with the logo and “Click HERE to learn more!” on the right",
      },
      {
        src: "/images/aqualens/brand-guidelines.jpg",
        ratio: "1600 / 2473",
        place: "aside",
        caption: "Brand guidelines: logos, colour palette and fonts",
        alt: "AquaLens brand guidelines sheet. Logos: a horizontal primary combination mark, a stacked secondary mark, an app icon and a one-colour version, built on a circular camera-aperture mark whose blades swirl like water. Colour palette: Deep Blue #264A98 and Fire Red #D92128 as primary colours, Mariana Blue #1C2C58 for text, and Shallow Blue #00AEE6 and Surface Blue #73CAE6 as secondary colours, each with CMYK, RGB and hex values. Fonts: Bahnschrift as primary and Acumin Variable Concept as secondary. Lane-rope stripes divide the sections",
      },
    ],
  },
  {
    id: "print-speak",
    thumb: "/images/print-speak/about.jpg",
    title: "Print Speak Website",
    tint: "#13214f",
    bandInk: "#ffffff",
    bandTitle: "One home for a 12-person team",
    bandColumns: 2,
    categories: ["web-ui"],
    tags: ["Web Design", "Accessible Design", "Front-End Development"],
    made: ["Website"],
    context: "Project Management course, Toronto Metropolitan University",
    year: "Fall 2026",
    role: "Website Manager",
    tools: "Figma, HTML / CSS",
    description:
      "PrintSpeak is a student-led initiative using NFC and talking labels to make product information accessible to everyone, including people with visual impairments. As Website Manager, I designed its website in Figma and built it in HTML/CSS as the team's single public home.",
    brief:
      "Give a 12-person project team one public home that follows the brand guidelines, presents the research and creative work, and meets the accessibility standards the project itself is about.",
    process:
      "I designed the pages in Figma first, applying the brand guidelines across layout, typography and the navy, lime and sky-blue palette, then built the site in HTML/CSS and kept it consistent from prototype to launch.\nThe site covers Home, About, Team, Infographic, Blog and Contact. The homepage leads with a team photo carousel and “Where Print Comes Alive,” then links to the infographic and the latest articles. The Team page groups everyone by Project Management, Research & Writing, and Creative & Brand.\nI published the blog articles and photography from the research and creative teams, presented the Creative team's NFC infographic with a downloadable PDF, and connected the site to the team's Instagram and LinkedIn so web and social read as one presence.",
    accessibility:
      "Accessibility is the project's whole subject, so the site had to practise it. Every image has descriptive alt text, or an empty alt where the image is decorative. Images are responsive, every page has its language set and a meta description, and the brand typefaces are Lexend and Atkinson Hyperlegible, both designed for readability; I helped choose them for the brand guidelines. The homepage carousel can be paused, and each control is labelled for screen readers (“Pause slideshow,” “Slide 1 of 5”). Contact fields have visible labels marked “(required).” An automated WCAG 2.1 AA audit (axe-core) of all ten pages found zero violations.",
    outcome: "Live at printspeak.ca as the team's public home, with three published research articles.",
    detailsLabel: "Highlights",
    details: [
      "Figma design → HTML/CSS build",
      "Home, About, Team, Infographic, Blog, Contact",
      "Blog articles and photography published",
      "Pausable, labelled carousel",
      "Zero WCAG 2.1 AA violations across 10 pages (axe-core)",
      "Linked to Instagram and LinkedIn",
    ],
    links: [{ label: "Visit the live site", href: "https://printspeak.ca/" }],
    images: [
      {
        src: "/images/print-speak/about-teams.jpg",
        ratio: "2432 / 1872",
        alt: "Section of the PrintSpeak About page: “Research & Writing” lists Hilary Nguyen, Research/Writing Director, and Research Associates Nicole Luo, Richard Gao and Melody Bayudan beside a photo of the four of them; below, a photo of six team members sits beside “Creative & Brand,” listing Marva Saqib, Creative Director; Vivien Lin, Brand Associate; Nisma Naveed and Antonia Chen, Creative Associates; Robin Allison, Multimedia Associate; and Mae Cacao, Web Manager. Each section ends with a “Meet” link",
      },
      {
        src: "/images/print-speak/about.jpg",
        ratio: "4 / 5",
        caption: "About",
        alt: "PrintSpeak About page: “About PrintSpeak” beside the mission and two buttons, a team photo, and the section “Labels shouldn't leave anyone guessing” explaining why talking labels matter",
      },
      {
        src: "/images/print-speak/team.jpg",
        ratio: "4 / 5",
        caption: "Team",
        alt: "PrintSpeak Team page: “Meet the people behind PrintSpeak,” with headshots, names and roles grouped under Project Management, Research & Writing, and Creative & Brand",
      },
      {
        src: "/images/print-speak/infographic.jpg",
        ratio: "4 / 5",
        caption: "Infographic, with a PDF download",
        alt: "PrintSpeak Infographic page: “NFC Talking Labels: How do NFC tags read labels aloud?” with Download the PDF and full-size buttons, the infographic, and a text version of how it works",
      },
      {
        src: "/images/print-speak/blog.jpg",
        ratio: "4 / 5",
        caption: "Blog",
        alt: "PrintSpeak Blog page: “Talking labels, made clear,” a two-column grid of article cards with photos, category tags, titles, summaries and “Read more” links",
      },
      {
        src: "/images/print-speak/home-mobile.jpg",
        ratio: "780 / 1386",
        caption: "The homepage on a phone, with the carousel paused",
        alt: "PrintSpeak homepage on a phone: the logo and a menu button, the team photo stacked above the navy “Where Print Comes Alive” panel, full-width buttons, and carousel controls showing play after being paused",
      },
    ],
  },
  {
    id: "mta-redesign",
    title: "MTA Website Redesign",
    tint: "#e5e8f0",
    bandTitle: "Designed to be run by students",
    bandColumns: 2,
    categories: ["web-ui"],
    tags: ["Web Design"],
    made: ["Website", "Admin dashboard"],
    context: "MTA, University of Toronto Scarborough",
    year: "2025",
    role: "Front End Web Designer",
    tools: "Figma",
    description:
      "The Management Technologies Association, a student group at UTSC, asked me to redesign its website in Figma. I designed the full site: Home, Events, Resources and Team, in both public and signed-in views.",
    brief:
      "MTA reached out needing someone to redesign their website in Figma. They provided their brand colours, logos, and the content they wanted on the site; I turned that into a page structure, a visual system and a full set of screens.",
    process:
      "I organised the content into five sections that sit in a single top navigation: About, Events, Resources, Team and Contact Us, with Sign Up and Sign In on the right. The homepage introduces MTA's three programs (networking events, data workshops and case competitions) as staggered cards with illustrations, then surfaces the newest events and a contact form.\nEvents and Resources share one card component, a 2-column grid of image, title, location, date and a Learn More button, so new content always drops into the same layout. Each event opens into its own detail page with a Register button.\nThe signed-in views add the controls the team needs to keep the site current: Upcoming/Past filters and Create Event, Upload Resource, Edit buttons on every card, and an Add Member form with a 4 MB photo upload for the Team page.\nThe visual system uses MTA's navy and violet. Navy carries the navigation, buttons and footer; violet highlights key words in headings (“Upcoming Events”, “Meet the Team”). Buttons, the navigation bar and the footer are built as shared components, so every page stays consistent.",
    accessibility:
      "The brand colours pass WCAG AA in every pairing used: navy text on the light backgrounds reaches 12.9:1, white on navy 13.8:1, white on the violet button 6.0:1, and violet heading text 5.5:1. The Add Member form labels each field above its input, and buttons say exactly what they do (Register, Upload Resource, Add Member).",
    outcome: "The design was built and launched as MTA's live website.",
    links: [{ label: "Visit the live site", href: "https://www.mtautsc.com/" }],
    detailsLabel: "Highlights",
    details: [
      "Home, Events, Resources and Team pages",
      "Public and signed-in admin views",
      "Shared card, button, nav and footer components",
      "Built from MTA's brand colours and logos",
      "WCAG AA contrast on every colour pairing",
    ],
    images: [
      {
        src: "/images/mta-redesign/home-hero.jpg",
        ratio: "1440 / 850",
        alt: "MTA homepage hero: “Management Technologies Association” with the first letters in violet, a short mission statement and a “Check out our newest events!” button beside a 3D robot mascot holding a checklist, under a navigation bar with About, Events, Resources, Team, Contact Us, Sign Up and Sign In",
      },
      {
        src: "/images/mta-redesign/events-admin.jpg",
        ratio: "1000 / 1419",
        caption: "Events, signed in: filters, Create Event and Edit",
        alt: "Signed-in Events page: Upcoming and Past filter buttons, a Create Event button, and a 2-column grid of event cards, each with location, date, description, Learn More and Edit buttons",
      },
      {
        src: "/images/mta-redesign/event-detail.jpg",
        ratio: "1000 / 874",
        caption: "Event detail with Register",
        alt: "Event detail page: a large image placeholder, the event title with a Register button, location and date, and a full description",
      },
      {
        src: "/images/mta-redesign/resources-admin.jpg",
        ratio: "1000 / 1155",
        caption: "Resources, signed in: Upload Resource",
        alt: "Signed-in Resources page with an Upload Resource button above a grid of resource cards, each with Learn More and Edit buttons",
      },
      {
        src: "/images/mta-redesign/team-add-member.jpg",
        ratio: "1000 / 1613",
        caption: "Team, signed in: Add Member form",
        alt: "Signed-in Team page: Co-Presidents and Web Development Team member cards, then an Add Member form with Name, Group, Position and a 4 MB photo upload",
      },
      {
        src: "/images/mta-redesign/components.jpg",
        place: "story",
        ratio: "1440 / 650",
        caption: "Shared components: button styles, the navigation bar and the footer",
        alt: "Figma components on the canvas: link and filled button variants in navy, violet and light grey, the navigation bar with Sign Up and Sign In, and the navy footer with Explore, Contact Us and Account columns",
      },
      {
        src: "/images/mta-redesign/figma-overview.jpg",
        ratio: "1400 / 1262",
        caption: "The whole Figma file: every page in public and signed-in views, plus components",
        alt: "Overview of the Figma canvas: the full homepage, Upcoming Events, Events with admin controls, an event detail page, Resources in both views, Meet the Team in both views with the Add Member form, and the shared components",
      },
    ],
  },
  {
    // DRAFT: written by Claude from what's in this repo. Rewrite anything in your own words.
    id: "maecacao-site",
    thumb: "/images/maecacao-site/brand-sheet.jpg",
    title: "Personal Brand & Portfolio Site",
    tint: "#e7e1d8",
    bandTitle: "The brand at every size",
    categories: ["web-ui", "branding-marketing"],
    tags: ["Brand Identity", "Web Design", "Accessible Design", "Front-End Development"],
    made: ["Logo", "Brand guidelines", "Website"],
    context: "Personal project, maecacao.ca",
    year: "2026",
    role: "Designer & developer",
    tools: "React, Vite, HTML / CSS",
    description:
      "This site. I designed my own identity, wrote its brand guidelines, and built maecacao.ca by hand in React to show my work to co-op employers.",
    brief:
      "A portfolio that a recruiter can read in one screen (who I am, what I do, how to reach me) with an identity that is clearly mine, not a template's.",
    process:
      "Brand: a stacked serif wordmark with an italic “Portfolio ’26” line for the hero, the name in upper and lower case for the nav bar, and an italic M submark that became the favicon, cream on an oxblood circle. The palette is warm paper, ink, stone and espresso, with a single oxblood accent kept to about a tenth of any layout. Cormorant Garamond sets the name and headings, and Inter sets the text and interface.\nGuidelines: I built a working brand sheet with options for each logo, the accent colour, taglines and patterns, chose between them, then laid the final picks out on one letter-size page with HEX, RGB and CMYK values.\nWeb: the hero leads with my name as the wordmark beside my portrait in a stone arch, and stacks the portrait above the name on phones. I built the site in React and Vite, with each page prerendered so it loads and indexes as plain HTML.",
    accessibility:
      "The site is built to WCAG 2.1 AA: semantic headings, a skip link, keyboard navigation with visible focus, alt text on every image, and reduced motion when requested. Every colour pairing in the palette is checked for contrast; oxblood on paper reaches 9.2:1 and ink on paper 16.1:1. Buttons are at least 44px tall.",
    outcome: "Live at maecacao.ca.",
    detailsLabel: "Highlights",
    details: [
      "Primary, secondary and submark logos",
      "One-page brand guidelines with HEX, RGB and CMYK",
      "Favicon and home-screen icon from the submark",
      "Hand-built in React + Vite, prerendered pages",
      "WCAG 2.1 AA throughout",
    ],
    images: [
      {
        src: "/images/maecacao-site/home-devices.jpg",
        ratio: "1600 / 860",
        caption: "The home page on a laptop and a phone, where the portrait comes first",
        alt: "The maecacao.ca home page on a laptop and a phone. On the laptop, “MAE CACAO” in large serif caps with “Portfolio ’26” in oxblood italic beneath, the tagline, an introduction and two buttons sit beside a cut-out portrait of Mae in a brown sweater vest standing in a pale stone arch; the nav bar shows “Mae Cacao” in the serif. On the phone, the portrait in its arch comes first, then the name, “Portfolio ’26” and the tagline",
      },
      {
        src: "/images/maecacao-site/favicon-and-nav.jpg",
        ratio: "1200 / 440",
        wide: true,
        caption: "The submark as the favicon, and the secondary logo in the nav bar",
        alt: "Two details: a browser tab showing an oxblood italic M favicon beside “Mae Cacao — Graphic Design…”: a cream italic M on an oxblood circle, repeated at home-screen, app and tab sizes; and the nav bar with “Mae Cacao” in the serif, Home underlined in oxblood, Work, About and an oxblood Contact button",
      },
      {
        src: "/images/maecacao-site/brand-sheet.jpg",
        ratio: "1275 / 1650",
        caption: "Brand guidelines: logos, profile options, fonts, palette and graphic elements",
        alt: "Mae Cacao brand guidelines sheet. Logos: the stacked primary wordmark with “Portfolio ’26,” the secondary “Mae Cacao” in upper and lower case on paper and espresso, and the italic M submark in oxblood and as a cream M on an oxblood circle. Four profile icons of the M on paper, espresso, stone and oxblood. A short about paragraph and the tagline. Fonts: Cormorant Garamond, Inter, Anton for numerals and Mrs Saint Delafield script. Palette: Paper F4F1EC, Ink 161616 and Oxblood 6F2A20 as primary; Espresso 2A201B, Stone E7E1D8, Muted 5F5B55, Line D9D4CC and Salmon F0937A as secondary, each with RGB, CMYK and contrast. Graphic elements: the arch, the tagline rule, the section label and pill buttons",
      },
    ],
  },
  {
    id: "advocacy-poster",
    thumb: "/images/advocacy-poster/poster.jpg",
    title: "Pull the Thread",
    tint: "#d8c7a8",
    bandTitle: "Swipe to unravel it",
    categories: ["print-layout"],
    tags: ["Typography", "Campaign Design"],
    made: ["Posters", "Social media posts"],
    context: "Typography course",
    year: "Fall 2026",
    role: "Designer",
    tools: "",
    description:
      "A type-only advocacy poster and Instagram carousel exposing mulesing in merino wool, using letterforms instead of imagery.",
    brief:
      "Mulesing is a painful procedure done to around 10 million lambs a year in Australia, and merino labels never mention it. Using type alone, make knitters, crocheters and everyday merino buyers, who already read yarn labels, check before they buy.",
    process:
      "The concept is “pull the thread.” The yarn ball is built entirely from merino marketing copy (soft, natural, cozy) set on curved paths, so the reassuring language literally forms the product. A repeating “pull the thread” line unwinds from the ball across the page.\nA ball band wraps the yarn with normal product specs (100% Merino Wool, DK | 100g | 230m) beside “MULESED” and “Dye lot no. 10,000,000 lambs a year,” which puts the hidden fact where buyers already look.\nMyriad Pro, a humanist sans, carries the headlines, stats and call to action, because its open counters stay readable at a distance and at phone size. Minion Pro sets the secondary lines, like “What the label does not tell you.” The palette is limited to cream, wool beige, near-black and deep red, with red reserved for the key words.\nThe hierarchy reads in order: the headline (what is this), the ball and band (why care), the call to action in heavy caps (what to do), then the body copy and sources. Everything is flush left on one consistent margin, with generous negative space around the ball.\nThe 5-square Instagram carousel tells the story in sequence: the ball shrinks from square to square as it unravels, and the thread runs off each edge to pull the viewer to the next one.",
    accessibility:
      "Body text is near-black on cream (13.8:1), and the deep red used for key words and the call to action passes WCAG AA at every size (6.3:1). The curved decorative type never carries essential information, and every statistic is credited (RSPCA Australia, 2023; FOUR PAWS).",
    outcome: "The campaign was later extended into an 8-page informational brochure.",
    detailsLabel: "Highlights",
    details: [
      "Type only: no photos or illustration",
      "Myriad Pro + Minion Pro",
      "Flush left on one margin",
      "Palette: cream, wool beige, near-black, deep red",
      "CTA: Check the label. Find non-mulesed.",
      "Paired 5-square Instagram carousel",
    ],
    images: [
      {
        src: "/images/advocacy-poster/hero-yarn-ball.jpg",
        ratio: "3 / 2",
        alt: "Detail of the poster's yarn ball: merino marketing phrases like “naturally breathable” and “care from farm to needle” curve around it, under a ball band reading “Merino, 100% Merino Wool, DK | 100g | 230m” beside “MULESED” and “Dye lot no. 10,000,000 Lambs a year,” while a “pull the thread” line unwinds below",
      },
      {
        src: "/images/advocacy-poster/carousel-1.jpg",
        ratio: "1 / 1",
        caption: "1 · The hook",
        alt: "Carousel square 1: “Your yarn has a secret.” with a thread looping into a yarn ball and “Swipe to unravel it”",
      },
      {
        src: "/images/advocacy-poster/carousel-2.jpg",
        ratio: "1 / 1",
        caption: "2 · What mulesing is",
        alt: "Carousel square 2: “Mulesing:” followed by a short explanation of flystrike and cutting skin from a lamb's rear, and “The label does not mention it”",
      },
      {
        src: "/images/advocacy-poster/carousel-3.jpg",
        ratio: "1 / 1",
        caption: "3 · The scale",
        alt: "Carousel square 3: “Every year in Australia: 10,000,000 lambs are mulesed,” noting pain relief is not always given, with source RSPCA Australia (2023)",
      },
      {
        src: "/images/advocacy-poster/carousel-4.jpg",
        ratio: "1 / 1",
        caption: "4 · Still happening",
        alt: "Carousel square 4: “New Zealand was the last to ban it in 2018. Australia still does it,” with a note on breeding smoother-skinned sheep",
      },
      {
        src: "/images/advocacy-poster/carousel-5.jpg",
        ratio: "1 / 1",
        caption: "5 · The ask",
        alt: "Carousel square 5: a green block reading “Choose non-mulesed. Check the label. If it's silent, ask,” then “Look for: Non-Mulesed, RWS | ZQ | NATIVA” as the thread ends in a small yarn ball",
      },
      {
        src: "/images/advocacy-poster/ideation-sketches.jpg",
        place: "story",
        caption: "Ideation: a sheep made of yarn, a care tag, a “lamb” repeat with 10M, and the scribbled ball with a MULESED band that became the final",
        alt: "Four pencil ideation sketches: a sheep whose body is a yarn ball, a care tag with “MULESED” in red, a page of repeated “lamb” with a large red “10M,” and a scribbled yarn ball wrapped in a “MULESED” band",
      },
      {
        src: "/images/advocacy-poster/poster.jpg",
        ratio: "11 / 17",
        caption: "Final poster, 11 × 17 in. Reads headline → ball and band → call to action → body and sources",
        alt: "The full “Pull the Thread” poster: a cream page with the headline in near-black and red, a yarn ball made of curved merino marketing copy wrapped in a label reading “MULESED,” and the call to action “Check the label. Find non-mulesed.” above the body copy and sources",
      },
    ],
  },
];
