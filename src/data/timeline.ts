import type { TimelineEntry } from '../types';

/**
 * Verified education and self-directed engineering entries only.
 * Do not invent employment dates, internships, or certifications here.
 * Add verified internships, experience, or certifications to this array as needed.
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'vesit-be',
    type: 'education',
    title: 'B.E. in Artificial Intelligence & Data Science',
    organization: 'Vivekanand Education Society’s Institute of Technology (VESIT)',
    location: 'Mumbai, India',
    period: 'Undergraduate',
    description:
      'Studying core computer science, data structures, algorithms, operating systems, databases, machine learning, and distributed software fundamentals.',
    tags: ['AI & Data Science', 'Computer Science', 'Systems'],
  },
  {
    id: 'fitx-infra-focus',
    type: 'project-focus',
    title: 'Cloud-Native & GitOps Implementation',
    organization: 'Self-Directed Engineering · FitX & AWS Security Monitoring',
    location: 'Mumbai, India',
    period: 'Project Work',
    description:
      'Built and deployed a multi-service Spring Boot architecture using Terraform for AWS provisioning (VPC, EKS, RDS, Amazon MQ, ECR, S3/CloudFront), Jenkins with SonarQube & Trivy gates, ArgoCD GitOps sync, and Prometheus/Grafana monitoring.',
    tags: ['AWS', 'Terraform', 'Kubernetes', 'Jenkins', 'ArgoCD'],
  },
  {
    id: 'agentic-systems-focus',
    type: 'project-focus',
    title: 'Stateful Backend & Agentic Workflows',
    organization: 'Self-Directed Engineering · SystemIQ & Booking System',
    location: 'Mumbai, India',
    period: 'Project Work',
    description:
      'Designing stateful orchestration backends with LangGraph, real-time WebSocket channels, Redis-backed ephemeral session state, Zod-validated LLM outputs, and relational persistence on Supabase/PostgreSQL.',
    tags: ['Node.js', 'TypeScript', 'LangGraph', 'Redis', 'Supabase'],
  },
];
