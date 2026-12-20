export const profile = {
  name: "Suruththika Suthakaran",
  shortName: "Suruththika",
  tagline: "Software Engineer | Full Stack Developer | Junior Graphic Designer",
  location: "Jaffna, Sri Lanka",
  email: "janasutha9@gmail.com",
  phoneDisplay: "+94 75 672 0980",
  phoneHref: "tel:+94756720980",
  portfolioUrl: "https://suruththika-portfolio.netlify.app",
  links: {
    github: "https://github.com/suruththikasuthakaran",
    githubRepos: "https://github.com/suruththikasuthakaran?tab=repositories",
    githubHandle: "@suruththikasuthakaran",
    linkedin: "https://www.linkedin.com/in/suruththika-suthakaran",
    behance: "https://www.behance.net/suruththika",
    behanceHandle: "behance.net/suruththika",
    medium: "https://medium.com/@suruthisutha",
    substack: "https://suruththikawrites.substack.com",
  },
  education: {
    degree: "BSc (Hons) Software Engineering",
    institution: "ICBT Campus, Cardiff Metropolitan University",
    period: "2024 – 2026",
    studiesCompleted: "August 2026",
    expectedGraduation: "February 2027",
  },
  secondaryEducation: [
    {
      level: "GCE Advanced Level (A/L)",
      detail: "Biology Stream",
      results: "C, S, S",
    },
    {
      level: "GCE Ordinary Level (O/L)",
      detail: "Results",
      results: "8 A, 1 B",
    },
  ],
  // Existing HND qualification (01/2024 – 08/2025) kept out of public view pending confirmation.
  focusAreas: [
    "Software Engineering",
    "Full-Stack Development",
    "QA & Testing",
    "AI / ML Projects",
    "UI/UX Design",
    "Graphic Design",
    "PM & Business Analysis",
    "Digital Marketing & Content",
  ],
  capabilityDomains: [
    {
      title: "Engineering & QA",
      items: ["Software Engineering", "Full-Stack Development", "QA Engineering & Software Testing", "AI & Machine Learning (Academic Projects)"],
      accent: "primary" as const,
    },
    {
      title: "Design & Creative",
      items: ["UI/UX Design", "Junior Graphic Design", "Branding & Promotional Creatives"],
      accent: "secondary" as const,
    },
    {
      title: "Marketing & Content",
      items: ["Digital Marketing", "Content Writing & Strategy", "Social Media Management"],
      accent: "primary" as const,
    },
    {
      title: "Management, Ops & Community",
      items: ["Project Management", "Business Analysis", "Administration & Operations", "Accounts Assistance", "Teaching & Volunteering"],
      accent: "secondary" as const,
    },
  ],
  languages: [
    { name: "Tamil", level: "Fluent" },
    { name: "English", level: "Intermediate (Reading, Writing and Speaking)" },
  ],
  // Additional existing language claims (e.g., Sinhala) kept out of public view pending confirmation.
  cvOptions: [
    {
      id: "technical",
      title: "Technical CV",
      audience: "Software Engineering, Full-Stack, QA, AI/ML & UI/UX roles",
    },
    {
      id: "non-technical",
      title: "Non-Technical CV",
      audience: "Graphic Design, Digital Marketing, Content, PM/BA & Operations roles",
    },
  ],
} as const;
