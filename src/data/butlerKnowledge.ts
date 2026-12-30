import { PROFILE } from './profile';
import { PROJECTS } from './projects';
import { SKILLS } from './skills';
import { EXPERIENCE_FOLDERS } from './experience';

export interface ButlerChunk {
  id: string;
  section: string;
  title: string;
  keywords: string[];
  content: string;
  link?: { label: string; to: string };
  external?: { label: string; href: string };
}

export interface SectionPromptConfig {
  id: string;
  label: string;
  dialogue: string;
  suggestions: string[];
}

export const SECTION_PROMPTS: Record<string, SectionPromptConfig> = {
  hero: {
    id: 'hero',
    label: 'COMMAND_DECK',
    dialogue: 'Good evening. Need a quick briefing on Mr. Jadhav’s work?',
    suggestions: [
      'Who is Sagar Jadhav?',
      'Which project should I inspect first?',
      'How can I contact Sagar?',
    ],
  },
  about: {
    id: 'about',
    label: '01 // PROFILE',
    dialogue: 'Want to learn more about his background and focus?',
    suggestions: [
      'What is Sagar studying?',
      'What areas does he focus on?',
      'How does he approach learning systems?',
    ],
  },
  experience: {
    id: 'experience',
    label: '02 // EXPERIENCE',
    dialogue: 'Want details on his internships at Capgemini, Small Fare, or Indus Guru?',
    suggestions: [
      'What did Sagar do at Capgemini?',
      'Tell me about Small Fare & Redis',
      'What are his AWS certifications?',
    ],
  },
  skills: {
    id: 'skills',
    label: '04 // TECH_STACK',
    dialogue: 'Curious about his DevOps, cloud, or backend stack?',
    suggestions: [
      'What DevOps & cloud tools does he use?',
      'Which backend frameworks & databases?',
      'What languages does he write?',
    ],
  },
  projects: {
    id: 'projects',
    label: '03 // SYSTEMS',
    dialogue: 'Want to learn more about any of these systems?',
    suggestions: [
      'Tell me about FitX architecture',
      'How does SystemIQ’s LangGraph work?',
      'How does Booking System prevent double-booking?',
    ],
  },
  github: {
    id: 'github',
    label: '05 // TELEMETRY',
    dialogue: 'Inspecting commit telemetry? I can summarize his repos.',
    suggestions: [
      'Where can I view his GitHub?',
      'Which repositories are highlighted here?',
      'What kind of systems does he build?',
    ],
  },
  contact: {
    id: 'contact',
    label: '06 // UPLINK',
    dialogue: 'Pour a cup of coffee and leave Mr. Jadhav a note.',
    suggestions: [
      'What is Sagar’s email?',
      'Share his GitHub and résumé',
      'What roles is he open to?',
    ],
  },
  'project:systemiq': {
    id: 'project:systemiq',
    label: 'CASE // SYSTEMIQ',
    dialogue: 'Want me to break down SystemIQ’s 8-node LangGraph?',
    suggestions: [
      'How does SystemIQ evaluate diagrams?',
      'Why split Redis and Supabase?',
      'Is there a live demo?',
    ],
  },
  'project:fitx': {
    id: 'project:fitx',
    label: 'CASE // FITX',
    dialogue: 'Want to dive into FitX’s EKS, Terraform, or GitOps flow?',
    suggestions: [
      'Why does Jenkins never call kubectl?',
      'Why is Eureka disabled in Kubernetes?',
      'How is the AWS VPC structured?',
    ],
  },
  'project:booking-system': {
    id: 'project:booking-system',
    label: 'CASE // BOOKING',
    dialogue: 'Want details on Redis seat holds, SQS, or the ECS stack?',
    suggestions: [
      'How does RedisSeatHoldService work?',
      'How is Booking System deployed on AWS?',
    ],
  },
  'project:docs-rca': {
    id: 'project:docs-rca',
    label: 'CASE // DOCS_RCA',
    dialogue: 'Want clarity on what’s built vs planned for AI RCA?',
    suggestions: [
      'What parts of Docs / RCA are active?',
      'What is planned next?',
    ],
  },
};

export function buildKnowledgeCorpus(): ButlerChunk[] {
  const chunks: ButlerChunk[] = [];

  chunks.push({
    id: 'profile-core',
    section: 'about',
    title: 'Identity & Background',
    keywords: ['sagar', 'jadhav', 'who', 'about', 'bio', 'mumbai', 'vesit', 'degree', 'study', 'education', 'college', 'ai', 'data science'],
    content: `${PROFILE.name} is pursuing a ${PROFILE.education} in ${PROFILE.location}. ${PROFILE.aboutParagraphs[0]} ${PROFILE.aboutParagraphs[1]}`,
    link: { label: 'Open Profile Section', to: '/#about' },
  });

  chunks.push({
    id: 'profile-contact',
    section: 'contact',
    title: 'Contact & Links',
    keywords: ['email', 'contact', 'mail', 'reach', 'hire', 'role', 'internship', 'resume', 'cv', 'github', 'linkedin', 'channel'],
    content: `Direct email: ${PROFILE.email}. LinkedIn: ${PROFILE.linkedinUrl}. GitHub: @${PROFILE.githubUsername}. ${PROFILE.contactSubtext}`,
    external: { label: 'Open Résumé PDF', href: PROFILE.resumeUrl },
  });

  // Group skills by category
  const byCategory = new Map<string, string[]>();
  SKILLS.forEach((s) => {
    const list = byCategory.get(s.category) ?? [];
    list.push(s.name);
    byCategory.set(s.category, list);
  });

  byCategory.forEach((list, category) => {
    chunks.push({
      id: `skills-${category.toLowerCase().replace(/\s+/g, '-')}`,
      section: 'skills',
      title: `Tech Stack: ${category}`,
      keywords: [
        'skill',
        'skills',
        'stack',
        'tech',
        'tool',
        'tools',
        'use',
        category.toLowerCase(),
        ...list.map((n) => n.toLowerCase()),
      ],
      content: `Under ${category}, Sagar works with: ${list.join(', ')}.`,
      link: { label: 'Inspect Module Registry', to: '/#skills' },
    });
  });

  // Rich project chunks
  PROJECTS.forEach((p) => {
    chunks.push({
      id: `project-${p.slug}-overview`,
      section: `project:${p.slug}`,
      title: `${p.title} — Overview`,
      keywords: [
        p.slug,
        p.title.toLowerCase(),
        'project',
        'projects',
        'system',
        'systems',
        'architecture',
        'overview',
        'status',
        ...p.technologies.map((t) => t.toLowerCase()),
      ],
      content: `${p.title} (${p.status}) — ${p.overview} Core stack: ${p.technologies.join(', ')}.`,
      link: { label: `Open ${p.title} Case Study`, to: `/projects/${p.slug}` },
      external: p.liveUrl ? { label: `Live Demo (${p.domainLabel})`, href: p.liveUrl } : undefined,
    });

    chunks.push({
      id: `project-${p.slug}-decisions`,
      section: `project:${p.slug}`,
      title: `${p.title} — Engineering Decisions`,
      keywords: [
        p.slug,
        p.title.toLowerCase(),
        'why',
        'decision',
        'decisions',
        'tradeoff',
        'architecture',
        'design',
        'kubectl',
        'eureka',
        'redis',
        'supabase',
        'openrouter',
        'langgraph',
        'diagram',
        'vpc',
        'eks',
        'terraform',
        'jenkins',
        'argocd',
        'planned',
        'active',
      ],
      content: p.engineeringDecisions
        .map((d) => `${d.title}: ${d.decision} (Trade-off: ${d.tradeoff})`)
        .join(' '),
      link: { label: `Read ${p.title} ADRs`, to: `/projects/${p.slug}` },
    });

    if (p.statusNote) {
      chunks.push({
        id: `project-${p.slug}-status`,
        section: `project:${p.slug}`,
        title: `${p.title} — Status & Scope`,
        keywords: [p.slug, p.title.toLowerCase(), 'status', 'progress', 'planned', 'incomplete', 'wip', 'active', 'built'],
        content: `${p.title} is marked "${p.status}". ${p.statusNote}`,
        link: { label: `Inspect ${p.title}`, to: `/projects/${p.slug}` },
      });
    }
  });

  // Experience folders (verified internships, education, certifications)
  EXPERIENCE_FOLDERS.forEach((folder) => {
    chunks.push({
      id: `exp-${folder.id}`,
      section: 'experience',
      title: `${folder.title} — ${folder.organization}`,
      keywords: [
        'experience',
        'intern',
        'internship',
        'work',
        'capgemini',
        'small',
        'fare',
        'indus',
        'guru',
        'vesit',
        'cgpa',
        '8.79',
        '2027',
        'education',
        'cert',
        'certification',
        'certifications',
        'aws',
        'academy',
        'yolov11',
        folder.organization.toLowerCase(),
        folder.folderName.toLowerCase().replace('/', ''),
        ...folder.tags.map((t) => t.toLowerCase()),
      ],
      content: `${folder.title} at ${folder.organization} (${folder.location}, ${folder.period}). ${folder.highlights.join(' ')}`,
      link: { label: 'Open Experience Archive', to: '/#experience' },
    });
  });

  return chunks;
}
