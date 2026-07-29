export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Full-Stack' | 'AI & ML' | 'DevOps & Cloud' | 'Frontend';
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0-100
    iconName?: string;
    badge?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Work' | 'Education';
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}
