import javaSvg from '../../assets/skills/java.svg';
import javascriptSvg from '../../assets/skills/javascript.svg';
import typescriptSvg from '../../assets/skills/typescript.svg';
import pythonSvg from '../../assets/skills/python.svg';
import springSvg from '../../assets/skills/spring.svg';
import nodeSvg from '../../assets/skills/node.svg';
import expressSvg from '../../assets/skills/express.svg';
import awsSvg from '../../assets/skills/aws.svg';
import dockerSvg from '../../assets/skills/docker.svg';
import kubernetesSvg from '../../assets/skills/kubernetes.svg';
import jenkinsButlerSvg from '../../assets/jenkins-butler-nobg.svg';
import terraformSvg from '../../assets/skills/terraform.svg';
import argocdSvg from '../../assets/skills/argocd.svg';
import prometheusSvg from '../../assets/skills/prometheus.svg';
import grafanaSvg from '../../assets/skills/grafana.svg';
import postgresSvg from '../../assets/skills/postgres.svg';
import mongoSvg from '../../assets/skills/mongo.svg';
import redisSvg from '../../assets/skills/redis.svg';
import supabaseSvg from '../../assets/skills/supabase.svg';
import gitSvg from '../../assets/skills/git.svg';
import githubSvg from '../../assets/skills/github.svg';
import linuxSvg from '../../assets/skills/linux.svg';
import postmanSvg from '../../assets/skills/postman.svg';
import { cn } from '../../utils';

const LOGO_MAP: Record<string, string> = {
  java: javaSvg,
  javascript: javascriptSvg,
  typescript: typescriptSvg,
  python: pythonSvg,
  spring: springSvg,
  node: nodeSvg,
  express: expressSvg,
  aws: awsSvg,
  docker: dockerSvg,
  kubernetes: kubernetesSvg,
  jenkins: jenkinsButlerSvg,
  terraform: terraformSvg,
  argocd: argocdSvg,
  prometheus: prometheusSvg,
  grafana: grafanaSvg,
  postgres: postgresSvg,
  mongo: mongoSvg,
  redis: redisSvg,
  supabase: supabaseSvg,
  git: gitSvg,
  github: githubSvg,
  linux: linuxSvg,
  postman: postmanSvg,
};

/** Dark-ink brand marks adjusted so they stay crisp on both dark and light surfaces */
const DARK_INVERT_KEYS = new Set(['express', 'github']);

/** Official wordmark logos rendered slightly wider for legibility */
const WORDMARK_KEYS = new Set(['aws']);

interface SkillIconProps {
  iconKey: string;
  name?: string;
  className?: string;
  /** When true, logo stays hidden because Alfred physically occupies this slot */
  hiddenForAlfred?: boolean;
}

export function SkillIcon({
  iconKey,
  name,
  className = 'h-6 w-6',
  hiddenForAlfred = false,
}: SkillIconProps) {
  const src = LOGO_MAP[iconKey];
  if (!src) return null;

  const isDarkInvert = DARK_INVERT_KEYS.has(iconKey);
  const isWordmark = WORDMARK_KEYS.has(iconKey);

  return (
    <img
      src={src}
      alt={name ? `${name} logo` : `${iconKey} logo`}
      loading="lazy"
      draggable={false}
      className={cn(
        'select-none object-contain transition-transform duration-200 group-hover:scale-105',
        isWordmark ? 'h-6 w-9' : className,
        // Always show authentic brand colors; keep dark-ink marks high-contrast in both themes
        isDarkInvert
          ? 'opacity-95 dark:brightness-100 dark:invert'
          : 'opacity-95 group-hover:opacity-100',
        // Subtle contrast boost for bright yellow/white marks in light mode
        iconKey === 'aws' && 'light:brightness-95 light:contrast-110',
        hiddenForAlfred && 'opacity-0 group-hover:opacity-0',
      )}
    />
  );
}
