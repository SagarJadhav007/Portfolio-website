export type Theme = 'dark' | 'light';

export type SkillCategory =
  | 'All'
  | 'Languages'
  | 'Backend'
  | 'Cloud'
  | 'DevOps & Infrastructure'
  | 'Databases'
  | 'Tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  /** Key mapped to a minimal monochrome glyph in SkillIcon */
  iconKey: string;
}

export type ProjectStatus = 'Active' | 'Completed' | 'In Development' | 'Evolving';

export interface ArchZone {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
}

export interface ArchNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  role: string;
  stack?: string;
  detail: string;
  accent?: boolean;
  dashed?: boolean;
  kind?: 'service' | 'store' | 'queue' | 'client' | 'infra' | 'agent' | 'planned';
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  /** Anchor points relative to node box */
  fromSide?: 'top' | 'right' | 'bottom' | 'left';
  toSide?: 'top' | 'right' | 'bottom' | 'left';
  dashed?: boolean;
  accent?: boolean;
  labelOffsetX?: number;
  labelOffsetY?: number;
  /** Optional explicit SVG path waypoints */
  waypoints?: Array<{ x: number; y: number }>;
}

export interface ArchitectureDiagramData {
  title: string;
  caption: string;
  viewBox: { w: number; h: number };
  zones?: ArchZone[];
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface EngineeringDecision {
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  status?: 'implemented' | 'in-progress' | 'planned';
}

export interface ProjectData {
  slug: string;
  number: string;
  domainLabel: string;
  title: string;
  tagline: string;
  shortDescription: string;
  status: ProjectStatus;
  statusNote?: string;
  role: string;
  focusAreas: string[];
  technologies: string[];
  /** Compact list for homepage card badges */
  cardTech: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Optional path to real repo screenshot/asset; falls back to curated monochrome visual */
  previewImage?: string;
  /** Optional path to recorded .gif/.webp demo clip played smoothly on card hover */
  hoverGif?: string;
  previewVariant: 'systemiq' | 'fitx' | 'booking-system' | 'docs-rca';
  overview: string;
  problem: string;
  solution: string;
  features: FeatureItem[];
  architecture: ArchitectureDiagramData;
  secondaryArchitecture?: ArchitectureDiagramData;
  engineeringDecisions: EngineeringDecision[];
  challengesAndTradeoffs: Array<{
    challenge: string;
    approach: string;
  }>;
  implementationDetails: Array<{
    heading: string;
    points: string[];
    snippet?: {
      filename: string;
      code: string;
    };
  }>;
  learnings: string[];
  repoNote?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'education' | 'project-focus' | 'experience' | 'certification';
  title: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
  highlights?: string[];
  tags?: string[];
}

export interface GitHubUserSummary {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
  avatar_url: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  homepage: string | null;
  fork: boolean;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}
