
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  github?: string;
  longDescription?: string;
  features?: string[];
  challenges?: string;
  screenshots?: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Language' | 'Tool' | 'Design';
}

export interface NavLink {
  name: string;
  href: string;
}
