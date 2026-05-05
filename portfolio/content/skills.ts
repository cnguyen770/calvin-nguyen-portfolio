import type { SkillGroup } from "@/types";

export const skills: readonly SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      "C++",
      "Python",
      "Java",
      "JavaScript / TypeScript",
      "SQL",
      "R",
      "HTML & CSS",
    ],
  },
  {
    title: "Frameworks & ML",
    skills: [
      "React / Next.js",
      "Node.js",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Pandas / NumPy",
      "Flask",
    ],
  },
  {
    title: "Tools & Infra",
    skills: [
      "AWS",
      "Docker",
      "Git & CI/CD",
      "REST APIs",
      "Linux",
      "Unreal Engine",
      "ROS",
    ],
  },
] as const;
