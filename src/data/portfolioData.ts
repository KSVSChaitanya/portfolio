import { Project, SkillCategory, ExperienceItem, StatItem } from '../types';

export const PERSONAL_INFO = {
  name: "Kudipudi Sri Veera Satya Chaitanya",
  title: "B.Tech Student & Web Developer",
  tagline: "Motivated BTech student with a strong foundation in programming and problem-solving.",
  bio: "I'm a B.Tech student in Computer Science & Engineering, passionate about software development and eager to apply my technical skills in real-world projects.",
  location: "Andhra Pradesh, India",
  email: "chaitanyachinnu666@gmail.com",
  github: "https://github.com/KSVSChaitanya",
  linkedin: "",
  twitter: "",
  availableForHire: true,
  resumeUrl: "#"
};

export const STATS_DATA: StatItem[] = [
  {
    label: "Education",
    value: "B.Tech",
    subtext: "Computer Science & Engg",
    iconName: "GraduationCap" // Changed to GraduationCap, will check if supported in icon list later or just stick to Clock
  },
  {
    label: "Projects",
    value: "1+",
    subtext: "MERN Stack",
    iconName: "CheckCircle2"
  },
  {
    label: "Internships",
    value: "1",
    subtext: "120-hour Web Dev",
    iconName: "Briefcase" // Or ShieldCheck
  },
  {
    label: "Skills",
    value: "5+",
    subtext: "Programming & Web Dev",
    iconName: "Code"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code",
    skills: [
      { name: "Java", level: 85, badge: "Intermediate" },
      { name: "C", level: 80, badge: "Intermediate" }
    ]
  },
  {
    title: "Web Development",
    iconName: "Layout",
    skills: [
      { name: "HTML", level: 90, badge: "Advanced" },
      { name: "CSS", level: 85, badge: "Intermediate" },
      { name: "JavaScript", level: 85, badge: "Intermediate" },
      { name: "React", level: 80, badge: "Intermediate" }
    ]
  },
  {
    title: "Database & Backend",
    iconName: "Server",
    skills: [
      { name: "MongoDB", level: 75, badge: "Beginner" }
    ]
  },
  {
    title: "Soft Skills",
    iconName: "Users",
    skills: [
      { name: "Communication", level: 90, badge: "Advanced" },
      { name: "Problem Solving", level: 90, badge: "Advanced" }
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "shopping-cart",
    title: "Shopping Cart",
    shortDescription: "An e-commerce platform demo using the MERN stack.",
    fullDescription: "Built an e-commerce platform demo for static view purposes, utilizing the MERN stack to manage frontend and backend components.",
    category: "Full-Stack",
    image: "/images/project_ecommerce.png", // reusing the template image
    tags: ["HTML", "CSS", "JavaScript", "TypeScript", "MongoDB"],
    githubUrl: "https://github.com/KSVSChaitanya",
    featured: true,
    highlights: [
      "Built a static view demo for an e-commerce platform.",
      "Used HTML, CSS, JavaScript, TypeScript, and MongoDB for Frontend and Backend."
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Web Development Intern",
    company: "OTP Technologies Pvt Ltd",
    location: "Remote",
    period: "May 2025 - June 2026",
    type: "Work",
    description: "Successfully completed a 120-hour web development internship organized by OTP technologies Pvt ltd in collaboration With APSCHE.",
    achievements: [
      "Building responsive UI components using HTML, CSS, Javascript and React."
    ],
    techStack: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    id: "edu-1",
    role: "B.Tech (Computer Science & Engineering)",
    company: "BVC College of Engineering",
    location: "Rajahmundry",
    period: "Expected 2027",
    type: "Education",
    description: "Pursuing Bachelor of Technology in Computer Science & Engineering.",
    achievements: [],
    techStack: ["Java", "C"]
  },
  {
    id: "edu-2",
    role: "Intermediate (MPC)",
    company: "Aditya Junior College",
    location: "Rajahmundry",
    period: "2022 - 2024",
    type: "Education",
    description: "Completed Intermediate education with focus on Mathematics, Physics, and Chemistry.",
    achievements: [],
    techStack: []
  },
  {
    id: "edu-3",
    role: "Class X (SSC)",
    company: "Thejus Residential EM High School",
    location: "Andhra Pradesh",
    period: "2021 - 2022",
    type: "Education",
    description: "Completed secondary school education.",
    achievements: [],
    techStack: []
  }
];
