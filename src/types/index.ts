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
  acts: ActProps[];
  decisions: DecisionProps[];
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
  lead: string;
  details: { label: string; text: string }[];
  image: string;
  secondaryImage?: { src: string; alt: string; caption?: string };
}

export interface HeaderProps {
  siteLogo: string;
  navLinks: { text: string; href: string }[];
}

export interface HowIWorkProps {
  statement: string;
  intro: string;
  pillars: { title: string; summary: string; practices: string[] }[];
  skillGroups: {
    label: string;
    icon: "monitor" | "phone" | "server" | "network" | "compass";
    summary: string;
    items: string[];
  }[];
}

export interface ImpactStoryProps {
  number: string;
  title: string;
  metric: { value: string; label: string };
  description: string;
}

export type AiToolId = "claude" | "cursor" | "grok";
export type AiIconName =
  | "check"
  | "zap"
  | "code"
  | "message"
  | "branch"
  | "gauge"
  | "database"
  | "split"
  | "timer"
  | "shield";

export interface AiStat {
  label: string;
  /** Numeric value used for the count-up animation. */
  value: number;
  /** Optional text rendered after the number (e.g. "+"). */
  suffix?: string;
  icon: AiIconName;
}

export interface AiAdoptionStoryProps {
  title: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  paragraphs: string[];
  tools: { id: AiToolId; name: string; role: string; href: string }[];
  toolStats: { tool: AiToolId; href: string; stats: AiStat[] }[];
  efficiency: {
    title: string;
    tokensBefore: string;
    tokensAfter: string;
    tokensNote: string;
    cachePercent: number;
    cacheNote: string;
  };
  principles: { title: string; body: string; icon: AiIconName }[];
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
  /** Used only to order cards, latest first. Not displayed. */
  year: number;
  /** Optional 1-based slot that overrides the date order. */
  position?: number;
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

export interface ActProps {
  label: string;
  title: string;
  tagline: string;
  icon?: "wrench" | "layers" | "compass";
  work: string;
  lesson: string;
  setsUp: string;
}

export interface DecisionProps {
  title: string;
  situation: string;
  call: string;
  principle: string;
  /** Optional: what the decision cost or risked. Rendered only when present. */
  cost?: string;
  /** Optional: how it ended. Rendered only when present. */
  outcome?: string;
}
