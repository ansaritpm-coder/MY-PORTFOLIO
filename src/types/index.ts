export type SceneId = 1 | 2 | 3 | 4 | 5 | 6;

export interface SkillItem {
  name: string;
  category: 'languages' | 'frameworks' | 'databases' | 'tools';
  level: number; // 1-100
  icon?: string;
  tagline?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  technologies: string[];
  features: string[];
  challenge?: string;
  architecture?: string;
  outcome?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SceneMeta {
  id: SceneId;
  name: string;
  title: string;
  subtitle: string;
  codeword: string;
}
