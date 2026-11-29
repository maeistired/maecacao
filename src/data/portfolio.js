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
  photo: "",
  photoAlt: "Portrait of Mae Cacao",
  email: "", // [ADD: email]
  phone: "",
  website: "maecacao.ca",
  linkedin: "", // [ADD: LinkedIn URL, optional]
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
 * Projects in priority order. These are the seed; the local editor (npm run dev)
 * can change them, then "Copy JSON" and paste back here to publish.
 *
 * images: [{ src, alt }]. Put files in /public/images and use "/images/name.jpg".
 */
export const seedProjects = [
  {
    id: "dual-format-portfolio",
    title: "Dual-Format Portfolio",
    category: "Print production",
    context: "Prepress & Print Production course",
    year: "", // [ADD: term / year]
    role: "Designer & prepress",
    tools: "InDesign, Illustrator",
    description:
      "One portfolio in two editions: an interactive PDF for screens, and a print-ready edition built to prepress requirements.",
    brief:
      "Design a portfolio that works both on screen and in print, then prepare the print edition for production.",
    process:
      "Built one grid and type system in InDesign, with vector assets from Illustrator. The interactive edition adds navigation for reading on screen. The print edition was set up for production with bleed, trim, CMYK colour, preflight and a packaged file for the vendor.\n[ADD: sketches, grid, typefaces, colour decisions]",
    accessibility: "[ADD: e.g. reading order, bookmarks or tagging in the interactive PDF, contrast and minimum type size]",
    outcome: "Two editions from one design system: an interactive PDF for screens and a print-ready file packaged for the vendor.\n[ADD: printed result]",
    detailsLabel: "Print specs",
    details: [
      "Trim size: [ADD]",
      "Bleed: [ADD]",
      "Colour: CMYK",
      "Preflight: [ADD profile]",
      "Packaged for vendor: [ADD contents]",
    ],
    images: [], // [ADD: interactive PDF screens, print edition photos, spec sheet]
  },
  {
    id: "type-advocacy-poster",
    title: "Type-Driven Advocacy Poster",
    category: "Typography",
    context: "Typography course",
    year: "",
    role: "Designer",
    tools: "[ADD]",
    description:
      "An advocacy poster about [ADD: cause] that delivers its message through letterforms instead of imagery.",
    brief: "Communicate a message I care about using type alone, with no photography or illustration.",
    process:
      "Hierarchy built through scale, weight and spacing on a structured grid, so the message reads in the right order.\n[ADD: grid structure, typefaces and why you chose them]",
    accessibility: "[ADD: e.g. contrast, legibility at a distance, message readable without colour]",
    outcome: "[ADD]",
    detailsLabel: "Type & grid",
    details: ["Typefaces: [ADD]", "Grid: [ADD]", "Format: [ADD]"],
    images: [], // [ADD: final poster, grid overlay, hierarchy breakdown]
  },
  {
    id: "infographic",
    title: "Infographic",
    category: "Layout",
    context: "Design & Layout course",
    year: "",
    role: "Designer",
    tools: "[ADD]",
    description: "Turns complex information about [ADD: topic] into a clean, cohesive layout.",
    brief: "Make complex information quick to scan and easy to understand.",
    process:
      "Organised the content into a clear hierarchy on a grid, with a consistent colour palette and type system tying the sections together.\n[ADD: sketches, grid, type and colour decisions]",
    accessibility: "[ADD]",
    outcome: "[ADD]",
    detailsLabel: "Highlights",
    details: [],
    images: [],
  },
  {
    id: "brand-identity",
    title: "Brand Identity & Guidelines",
    category: "Branding",
    context: "Design & Layout course",
    year: "",
    role: "Designer",
    tools: "[ADD]",
    description:
      "A brand identity for [ADD: brand] with brand guidelines and assets adapted across platform sizes and aspect ratios.",
    brief: "[ADD]",
    process:
      "Defined the logo, colour palette and typography, documented them in brand guidelines, then adapted the assets to each platform's size and aspect ratio.\n[ADD: sketches and key decisions]",
    accessibility: "[ADD]",
    outcome: "[ADD]",
    detailsLabel: "Deliverables",
    details: ["Logo", "Colour palette", "Typography", "Brand guidelines", "Assets in multiple aspect ratios"],
    images: [],
  },
  {
    id: "amacss",
    title: "AMACSS Brand System",
    category: "Branding · Social media",
    context: "AMACSS, University of Toronto Scarborough",
    year: "Sept 2025 – Aug 2026",
    role: "Director of Marketing & Technology",
    tools: "Illustrator, Figma, Canva, CapCut",
    description:
      "Refined the visual identity, wrote the first brand guidelines, and used them to market weekly events and a flagship event with 500 attendees.",
    brief:
      "AMACSS had no written brand guidelines. Weekly event marketing needed a system that would keep it consistent.",
    process:
      "Refined the visual identity and documented the logo, colour palettes, typography, tone of voice and social media templates. Created brand vectors and illustrations in Illustrator, then designed posters and marketing collateral in Figma and Canva. Made short-form Instagram videos in CapCut: edited footage, added subtitles and created simple animations.",
    accessibility: "Subtitles on short-form video.\n[ADD: e.g. contrast checks in the palette, alt text on posts]",
    outcome:
      "The association's first brand guidelines, plus collateral for weekly events and a flagship event with 500 attendees.",
    detailsLabel: "Deliverables",
    details: [
      "Brand guidelines: logo, colour, typography, tone of voice",
      "Social media templates",
      "Brand vectors & illustrations",
      "Posters & marketing collateral",
      "Short-form video with subtitles & simple animations",
    ],
    images: [],
  },
  {
    id: "print-speak",
    title: "Print Speak Website",
    category: "Web design",
    context: "Project Management course",
    year: "",
    role: "Website Manager",
    tools: "Figma, HTML / CSS",
    description:
      "A 5-page website for Print Speak, a brand a 12-person team ran for one semester with a focus on accessibility.",
    brief: "Create the brand's website, following its brand guidelines and meeting accessibility standards.",
    process:
      "Designed the five pages in Figma using the brand guidelines for layout, typography and colour palette, then built the site in HTML/CSS.",
    accessibility: "Applied WCAG / AODA practices: alt text, responsive images and metadata.",
    outcome: "A 5-page site, designed and built to the brand guidelines and WCAG / AODA practices.\n[ADD: link]",
    detailsLabel: "Highlights",
    details: ["5 pages", "Designed in Figma, built in HTML/CSS", "Alt text, responsive images, metadata"],
    images: [],
  },
  {
    id: "mta-prototype",
    title: "MTA Website Prototype",
    category: "Web design",
    context: "MTA, University of Toronto Scarborough",
    year: "",
    role: "Front End Web Designer",
    tools: "Figma",
    description: "An interactive Figma prototype for the full website.",
    brief: "[ADD]",
    process: "[ADD: layout grid, components, type and colour]",
    accessibility: "[ADD]",
    outcome: "An interactive prototype covering the full site.",
    detailsLabel: "Pages",
    details: ["Home", "Events", "Resources", "Team"],
    images: [],
  },
];
