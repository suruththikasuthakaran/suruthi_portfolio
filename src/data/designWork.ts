export type DesignCategory =
  | "All"
  | "Social Media Creatives"
  | "Business Cards"
  | "Logos"
  | "Branding"
  | "Marketing Materials"
  | "UI/UX";

export interface DesignWorkItem {
  id: string;
  title: string;
  category: Exclude<DesignCategory, "All">;
  imageSrc: string;
  alt: string;
  tools: string[];
  year?: string;
  description?: string;
  externalUrl?: string;
}

export const designCategories: DesignCategory[] = [
  "All",
  "Social Media Creatives",
  "Business Cards",
  "Logos",
  "Branding",
  "Marketing Materials",
  "UI/UX",
];

// Intentionally empty until approved, non-confidential design assets are supplied.
// Do NOT add employer-owned or unapproved artwork here.
export const designWorks: DesignWorkItem[] = [];
