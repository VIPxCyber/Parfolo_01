export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Web' | 'Tool' | 'Algorithm' | 'Design';
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  hasSandbox: boolean; // True if it has an interactive embedded simulator!
}

export interface Skill {
  name: string;
  category: 'Front-end' | 'Back-end' | 'Dizayn' | 'Asboblar';
  level: number; // 0 - 100
  icon: string;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  message: string;
  timestamp: string;
}
