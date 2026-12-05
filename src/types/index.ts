export interface SiteConfig extends HeaderProps {
  title: string;
  description: string;
  lang: string;
  author: string;
  socialLinks: { text: string; href: string }[];
  socialImage: string;
  canonicalURL?: string;
}

export interface SiteContent {
  hero: HeroProps;
  howIWork: HowIWorkProps;
  impactStories: ImpactStoryProps[];
  aiAdoptionStory: AiAdoptionStoryProps;
  selectedProjects: SelectedProjectProps[];
  recognitions: RecognitionProps[];
  testimonials: TestimonialProps[];
  consulting: ConsultingProps;
  experience: ExperienceProps[];
  projects: ProjectProps[];
  about: AboutProps;
}

export interface HeroProps {
  name: string;
  specialty: string;
  summary: string;
  email: string;
}

export interface ExperienceProps {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  summary: string | string[];
}

export interface ProjectProps {
  name: string;
  summary: string;
  image?: string;
  linkPreview?: string;
  linkSource?: string;
}

export interface AboutProps {
  description: string;
  image: string;
  secondaryImage?: { src: string; alt: string; caption?: string };
}

export interface HeaderProps {
  siteLogo: string;
  navLinks: { text: string; href: string }[];
}

export interface HowIWorkProps {
  description: string;
  skills: string[];
}

export interface ImpactStoryProps {
  number: string;
  title: string;
  metric: { value: string; label: string };
  description: string;
}

export type AiToolId = "claude" | "cursor" | "grok";

export interface AiStat {
  label: string;
  /** Numeric value used for the count-up animation. */
  value: number;
  /** Optional text rendered after the number (e.g. "+"). */
  suffix?: string;
}

export interface AiAdoptionStoryProps {
  title: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  paragraphs: string[];
  tools: { id: AiToolId; name: string; role: string; href: string }[];
  toolStats: { tool: AiToolId; stats: AiStat[] }[];
  efficiency: {
    title: string;
    tokensBefore: string;
    tokensAfter: string;
    tokensNote: string;
    cachePercent: number;
    cacheNote: string;
  };
  principles: { title: string; body: string }[];
  details: string;
}

export interface SelectedProjectProps {
  name: string;
  description: string;
  link?: string;
  linkText?: string;
  demoLink?: string;
}

export interface RecognitionProps {
  title: string;
  description: string;
  company: string;
  link?: string;
  images?: { src: string; alt: string; wide?: boolean }[];
}

export interface TestimonialProps {
  quote: string;
  name: string;
  context: string;
}

export interface ConsultingProps {
  description: string;
  availability: string;
}
