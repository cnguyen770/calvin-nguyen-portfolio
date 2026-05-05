import type { Experience } from "@/types";

export const experience: readonly Experience[] = [
  {
    company: "AirLab, Carnegie Mellon University",
    role: "Research Software Engineer",
    location: "Pittsburgh, PA",
    period: "Jan 2022 — Jan 2023",
    bullets: [
      "Led a 4-person team developing Wildfire AirSim, an open-source UAV simulator for wildfire monitoring research",
      "Optimized simulation performance by 35% via data structure improvements in C++ and Unreal Engine APIs",
      "Improved camera detection accuracy by 15% through python based data analysis and Seaborn visualization",
      "Integrated thermal camera and dynamic object spawning features, cutting start-up computation overhead by 50%",
    ],
  },
  {
    company: "GBCS Group",
    role: "AI Specialist Intern",
    location: "Calgary, AB",
    period: "Sep 2024 — Dec 2024",
    bullets: [
      "Researched and evaluated modern AI models, producing cost-analysis reports and implementation timelines",
      "Implemented animated UI components in React to modernize the company website",
    ],
  },
  {
    company: "Code For Fun",
    role: "Coding Instructor",
    location: "Sunnyvale, CA",
    period: "Dec 2022 — Aug 2023",
    bullets: [
      "Led K-12 coding camps covering programming fundamentals, expanding CS League enrollment.",
      "Orchestrated camps and classes engaging 100+ students in robotics, mobile app, and web development projects.",
    ],
  },
] as const;
