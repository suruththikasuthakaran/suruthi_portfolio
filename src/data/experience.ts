export type ExperienceType =
  | "Employment"
  | "Part-Time"
  | "Internship"
  | "Freelance"
  | "Self-Employed";

export interface ExperienceItem {
  id: string;
  role: string;
  organization?: string;
  industry?: string;
  period: string;
  location?: string;
  type: ExperienceType;
  description?: string;
  responsibilities?: string[];
}

export interface VolunteeringItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  responsibilities?: string[];
}

// Ordered reverse chronologically (active roles first, newest start date at top).
export const experiences: ExperienceItem[] = [
  {
    id: "black-bird",
    role: "Junior Graphic Designer",
    organization: "Black Bird",
    industry: "Sri Lankan Tamil OTT Platform",
    period: "18 December 2026 – Present",
    type: "Employment",
    // Responsibilities intentionally omitted from public display pending confirmation:
    // - Design social media creatives and promotional posters.
    // - Create visual content for digital entertainment promotions.
    // - Develop marketing creatives aligned with the platform's brand identity.
    // - Maintain visual consistency across digital platforms.
  },
  {
    id: "sweet-art-bakery",
    role: "Designer, Content Strategist & Social Media Manager (Part-time)",
    organization: "Sweet Art Bakery",
    period: "August 2026 – Present",
    type: "Part-Time",
    responsibilities: [
      "Plan and create digital marketing content and social media posts.",
      "Assist with social media account handling.",
      "Assist with the bakery's accounts.",
    ],
  },
  {
    id: "freelance-graphic-designer",
    role: "Freelance Graphic Designer",
    period: "Present",
    type: "Freelance",
    responsibilities: [
      "Graphic design using Canva, Adobe Photoshop (Basic) and Adobe Illustrator (Basic).",
    ],
  },
  {
    id: "private-tuition-teacher",
    role: "Private Tuition Teacher",
    organization: "Self-employed, Part-time",
    period: "2022 – Present",
    location: "Jaffna, Sri Lanka",
    type: "Self-Employed",
    responsibilities: [
      "Conduct group and individual tuition classes for Grade 6 to O/L students.",
      "Teach English, ICT, Mathematics and Science.",
      "Independently manage student enrolment, scheduling and fees.",
    ],
  },
  {
    id: "loncey-tech",
    role: "Intern Full-Stack Developer, QA Engineer, Project Manager & UI/UX Designer",
    organization: "Loncey Tech",
    period: "April 2026 – October 2026",
    location: "Jaffna, Sri Lanka",
    type: "Internship",
    responsibilities: [
      "Developed and maintained full-stack web applications using Laravel.",
      "Performed manual testing, prepared test cases and test scenarios, and identified, documented and verified bugs.",
      "Designed responsive and user-friendly interfaces.",
      "Participated in requirement gathering and client discussions.",
      "Assisted with project coordination, documentation and progress tracking.",
      "Worked as a Project Manager and Business Analyst.",
      "Performed administrative work and assisted with income, expense, bill and payment records.",
    ],
  },
  {
    id: "samual-ganam-it-center",
    role: "Trainee Software Engineer & QA Engineer",
    organization: "Samual Ganam IT Center",
    period: "September 2025 – March 2026",
    location: "Jaffna, Sri Lanka",
    type: "Internship",
    responsibilities: [
      "Worked with React and TypeScript for frontend development.",
      "Worked with Spring Boot for backend development.",
      "Performed manual QA testing and defect tracking.",
    ],
  },
];

export const volunteering: VolunteeringItem[] = [
  {
    id: "sirakukal-amayam",
    organization: "Sirakukal Amayam",
    role: "Volunteer Team Member",
    period: "July 2026 – Present",
    responsibilities: [
      "Assist with book collection for school libraries.",
      "Support science competition promotion.",
    ],
  },
  {
    id: "yarl-salesforce-ohana",
    organization: "Yarl Salesforce Ohana",
    role: "Volunteer & Organizing Committee Member",
    period: "December 2025 – August 2026",
  },
];
