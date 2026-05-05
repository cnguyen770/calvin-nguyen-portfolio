export type Stack = readonly string[];

export type ProjectLinks = {
  github?: string;
  live?: string;
  paper?: string;
  external?: readonly { label: string; href: string }[];
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "metric"; items: readonly { label: string; value: string }[] };

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  summary: string;
  featured?: boolean;
  period?: string;
  role?: string;
  team?: string;
  stack: Stack;
  links: ProjectLinks;
  content: readonly ContentBlock[];
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: readonly string[];
};

export type SkillGroup = {
  title: string;
  skills: readonly string[];
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  tagline: string;
  email: string;
  location?: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    resume: string;
  };
  navItems: readonly { label: string; href: string; num: string }[];
};
