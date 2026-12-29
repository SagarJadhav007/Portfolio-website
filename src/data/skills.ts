import type { SkillCategory, SkillItem } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Backend',
  'Cloud',
  'DevOps & Infrastructure',
  'Databases',
  'Tools',
];

export const SKILLS: SkillItem[] = [
  // Languages
  { name: 'Java', category: 'Languages', iconKey: 'java' },
  { name: 'JavaScript', category: 'Languages', iconKey: 'javascript' },
  { name: 'TypeScript', category: 'Languages', iconKey: 'typescript' },
  { name: 'Python', category: 'Languages', iconKey: 'python' },

  // Backend
  { name: 'Spring Boot', category: 'Backend', iconKey: 'spring' },
  { name: 'Node.js', category: 'Backend', iconKey: 'node' },
  { name: 'Express.js', category: 'Backend', iconKey: 'express' },

  // Cloud
  { name: 'AWS', category: 'Cloud', iconKey: 'aws' },

  // DevOps & Infrastructure
  { name: 'Docker', category: 'DevOps & Infrastructure', iconKey: 'docker' },
  { name: 'Kubernetes', category: 'DevOps & Infrastructure', iconKey: 'kubernetes' },
  { name: 'Jenkins', category: 'DevOps & Infrastructure', iconKey: 'jenkins' },
  { name: 'Terraform', category: 'DevOps & Infrastructure', iconKey: 'terraform' },
  { name: 'ArgoCD', category: 'DevOps & Infrastructure', iconKey: 'argocd' },
  { name: 'Prometheus', category: 'DevOps & Infrastructure', iconKey: 'prometheus' },
  { name: 'Grafana', category: 'DevOps & Infrastructure', iconKey: 'grafana' },

  // Databases
  { name: 'PostgreSQL', category: 'Databases', iconKey: 'postgres' },
  { name: 'MongoDB', category: 'Databases', iconKey: 'mongo' },
  { name: 'Redis', category: 'Databases', iconKey: 'redis' },
  { name: 'Supabase', category: 'Databases', iconKey: 'supabase' },

  // Tools
  { name: 'Git', category: 'Tools', iconKey: 'git' },
  { name: 'GitHub', category: 'Tools', iconKey: 'github' },
  { name: 'Linux', category: 'Tools', iconKey: 'linux' },
  { name: 'Postman', category: 'Tools', iconKey: 'postman' },
];
