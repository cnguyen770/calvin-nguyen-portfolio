import type { SiteConfig } from "@/types";

export const site: SiteConfig = {
  name: "Calvin Nguyen",
  title: "Calvin Nguyen — Software Engineer",
  description:
    "Computer Science graduate from UC Davis building software across AI, systems, and the web.",
  tagline:
    "Software engineer building at the intersection of AI, systems, and the web — from drone simulations at Carnegie Mellon to deep learning models to full-stack applications.",
  email: "calvinnguyen642@gmail.com",
  availability: "Available for full-time SWE roles",
  links: {
    github: "https://github.com/cnguyen770",
    linkedin: "https://linkedin.com/in/cnguyen770",
    resume: "/resume.pdf",
  },
  navItems: [
    { label: "About", href: "#about", num: "01" },
    { label: "Work", href: "#experience", num: "02" },
    { label: "Projects", href: "#projects", num: "03" },
    { label: "Contact", href: "#contact", num: "04" },
  ],
};
