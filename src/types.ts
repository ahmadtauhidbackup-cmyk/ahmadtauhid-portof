export type ProjectCategory =
  | 'Semua'
  | 'Aplikasi'
  | 'Multimedia'
  | 'Desain Grafis'
  | 'Media Sosial'
  | 'Event'
  | 'Kerelawanan';

export type ProjectVisualType =
  | 'mobile-app'
  | 'livestream'
  | 'media-bdi'
  | 'print-design'
  | 'social-sport'
  | 'social-swim'
  | 'event-ops'
  | 'event-jambi'
  | 'volunteer-ops';

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  orientation?: 'portrait' | 'landscape' | 'poster';
}

export interface MediaRequirement {
  id: string;
  type: 'Gambar' | 'Video' | 'Tautan' | 'Dokumen';
  title: string;
  spec: string;
  fulfilled?: boolean;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
  title: string;
  caption: string;
  eyebrow?: string;
  sizeLabel?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  organization: string;
  year: string;
  role: string;
  visualType: ProjectVisualType;
  featured?: boolean;
  summary: string;
  highlights: string[];
  stackOrTools: string[];
  mediaSrc?: string;
  videoSrc?: string;
  videoPoster?: string;
  videos?: ProjectVideo[];
  externalUrl?: string;
  externalLabel?: string;
  gallery?: ProjectScreenshot[];
  mediaNeeded: MediaRequirement[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  employmentType: string;
  points: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  skills: string;
}

export interface EducationItem {
  school: string;
  detail: string;
  note?: string;
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  phone: string;
  whatsappUrl: string;
  email: string;
  cvUrl: string;
  headline: string;
  lead: string;
  bio: string;
  availability: string;
  instagram: string;
  instagramHandle: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}
