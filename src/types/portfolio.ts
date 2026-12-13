export type PortfolioItemKind =
  | 'work'
  | 'organization'
  | 'project'
  | 'award'
  | 'certification';

export interface PortfolioPhoto {
  src: string;
  caption: string;
}

export interface ProjectFlow {
  input: string;
  process: string;
  output: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  kind: PortfolioItemKind;
  category: string;
  title: string;
  issuer: string;
  location?: string;
  period?: string;
  year?: string;
  active?: boolean;
  logoText?: string;
  logoSrc?: string;
  summary: string;
  overview: string;
  execution: string[];
  tools: string[];
  outcomes: string[];
  photos: PortfolioPhoto[];
  flow?: ProjectFlow;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  active?: boolean;
  logoText: string;
  logoSrc?: string;
  location: string;
  subjects: string[];
  summary: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  items: {
    name: string;
    short: string;
    icon: string;
  }[];
}

export interface ExpertiseCell {
  num: string;
  title: string;
  description: string;
  icon: string;
}

export interface MetricCard {
  value: string;
  label: string;
  detail: string;
  targetSection: string;
}

export interface ProfileData {
  badge: string;
  nameFirst: string;
  nameLast: string;
  fullName: string;
  slogan: string;
  headline: string;
  subHeadline: string;
  email: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  linkedinHandle: string;
  location: string;
  locationClockLabel: string;
  cvUrl: string;
  photoUrl: string;
  aboutHeadline: string;
  aboutSubheadline: string;
  aboutParagraphs: [string, string];
  aboutChips: string[];
  aboutBadge: string;
  metrics: MetricCard[];
  footerCopyright: string;
}
