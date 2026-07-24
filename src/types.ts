export interface Project {
  id: string;
  title: string;
  category: 'Web Development' | 'Full Stack Development';
  description: string;
  longDescription: string;
  role: string;
  tools: string[];
  image: string;
  stats: { label: string; value: string }[];
  client?: string;
  year: string;
  interactivePreset: 'helix' | 'cube' | 'fluid' | 'particle';
  liveLink: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: '3D Art & Modeling' | 'Character Animation' | 'Visual Effects' | 'Technical Pipeline' | 'Frontend & Web' | 'Backend & Database' | 'Design & Utilities';
  description: string;
  color: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  achievements: string[];
  grade?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}
