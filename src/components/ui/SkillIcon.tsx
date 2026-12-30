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

/** Monochrome dark-ink logos that need inverting on dark backgrounds */
const DARK_INVERT_KEYS = new Set(['express', 'github']);

/** Official wordmark logos that look crisper slightly wider */
const WORDMARK_KEYS = new Set(['aws']);

interface SkillIconProps {
  iconKey: string;
  name?: string;
  className?: string;
  /** When true, logo stays transparent because Alfred physically occupies this slot */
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
        'select-none object-contain transition-all duration-200',
        isWordmark ? 'h-6 w-9' : className,
        isDarkInvert
          ? 'opacity-65 dark:invert light:opacity-95 group-hover:opacity-100'
          : 'grayscale opacity-65 light:grayscale-0 light:opacity-100 group-hover:grayscale-0 group-hover:opacity-100',
        hiddenForAlfred && 'opacity-0 group-hover:opacity-0',
      )}
    />
  );
}
