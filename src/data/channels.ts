export interface WritingPlatform {
  id: string;
  name: string;
  focus: string;
  description: string;
  url: string;
  handle: string;
}

export interface SocialChannel {
  id: string;
  platform: "YouTube" | "Instagram" | "Facebook" | "Pinterest";
  handle: string;
  url: string;
}

export const contentCreationOverview = {
  heading: "Own Content Channels",
  period: "2025 – Present",
  highlights: [
    "Create and manage editing and writing channels on Instagram and YouTube.",
    "Manage the LWS tuition centre channel.",
    "Create skills-related and behind-the-scenes content.",
    "Write technical articles on Medium.",
    "Write Tamil articles on Substack.",
  ],
} as const;

export const writingPlatforms: WritingPlatform[] = [
  {
    id: "medium",
    name: "Medium",
    focus: "Technical Articles",
    description: "Technical articles published on Medium.",
    url: "https://medium.com/@suruthisutha",
    handle: "@suruthisutha",
  },
  {
    id: "substack",
    name: "Substack",
    focus: "Tamil Writing",
    description: "Tamil articles published on Substack.",
    url: "https://suruththikawrites.substack.com",
    handle: "suruththikawrites.substack.com",
  },
];

// Personal content channels — separate from client or employer accounts.
export const personalSocialChannels: SocialChannel[] = [
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@9artferux",
    url: "https://youtube.com/@9artferux",
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@art_9_ferux",
    url: "https://www.instagram.com/art_9_ferux",
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Personal Content Page",
    url: "https://www.facebook.com/share/1NRpeF6ctV/",
  },
  {
    id: "pinterest",
    platform: "Pinterest",
    handle: "9artstoredesigns",
    url: "https://www.pinterest.com/9artstoredesigns/",
  },
];
