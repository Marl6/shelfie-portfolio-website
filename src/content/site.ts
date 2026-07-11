const U = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const site = {
  name: "Shelfie Marie",
  role: "Student Architect",
  base: "Davao, PH",
  tagline:
    "Shaping spaces, shaping futures.",
  email: "shelfiemarie@gmail.com",
  showreel: {
    poster: U("1487958449943-2429e8be8625", 1600, 900),
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&h=900&q=80",
  },
  hero: {
    image: {
      src: U("1487958449943-2429e8be8625", 2400, 1500),
      alt: "Concrete and glass facade rising against an open sky",
      width: 2400,
      height: 1500,
    },
  },
  about: {
    portrait: {
      src: U("1580489944761-15a19d654956", 1200, 1500),
      alt: "Portrait of the architect in the studio",
      width: 1200,
      height: 1500,
    },
    lead: "The studio works at the seam between landscape and structure.",
    body: [
      "Founded in Milan in 2009, the practice takes a small number of projects each year — houses, cultural buildings, and adaptive re-use — and stays with them from the first sketch to the last handover.",
      "We design slowly and build to last: massing that responds to sun and terrain, material palettes drawn from the site, and detailing worked out at 1:1 before it is ever drawn at 1:100.",
    ],
    stats: [
      { value: 68, suffix: "", label: "Projects completed" },
      { value: 16, suffix: "", label: "Years in practice" },
      { value: 11, suffix: "", label: "Awards & mentions" },
    ],
  },
  process: {
    label: "How we work",
    heading: "From first line to handover",
    steps: [
      {
        n: "01",
        title: "Sketch",
        body: "Site walks, hand studies, and massing models. We look for the one idea the building will be built around.",
      },
      {
        n: "02",
        title: "Design",
        body: "Plans, sections, and material tests developed in parallel — the drawing and the sample informing each other.",
      },
      {
        n: "03",
        title: "Permit",
        body: "Coordination with authorities, engineers, and consultants to bring the design through approval intact.",
      },
      {
        n: "04",
        title: "Construction",
        body: "On site weekly. Details are resolved in place, in real light, with the people making the building.",
      },
      {
        n: "05",
        title: "Handover",
        body: "The building is given over — and revisited across the seasons to see how it settles into use.",
      },
    ],
  },
  contact: {
    label: "Start a conversation",
    cta: "Let's build something lasting",
    lines: [
      "New commissions and collaborations are welcome.",
      "Tell us about the place and the people it's for.",
    ],
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Journal", href: "#" },
    ],
  },
  nav: [
    { label: "Works", href: "/#works" },
    { label: "Studio", href: "/#studio" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export type Site = typeof site;
