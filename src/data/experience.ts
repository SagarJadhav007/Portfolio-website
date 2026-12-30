import capgeminiLogo from '../assets/companies/capgemini-mark.svg';
import smallFareLogo from '../assets/companies/smallfare-mark.svg';
import indusGuruLogo from '../assets/companies/indusguru-mark.png';
import vesitLogo from '../assets/companies/vesit-mark.png';

export interface ExperienceFolder {
  id: string;
  folderName: string;
  kind: 'WORK' | 'EDUCATION';
  /** Short display name shown prominently in the experience list & header */
  companyName: string;
  /** Official logo imported from src/assets/companies */
  logo: string;
  logoAlt: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
}

/**
 * Verified experience, education, and certifications sourced directly from Sagar's résumé.
 * Add exact internship dates if desired; none are invented here.
 */
export const EXPERIENCE_FOLDERS: ExperienceFolder[] = [
  {
    id: 'capgemini-ai',
    folderName: 'capgemini_ai_intern/',
    kind: 'WORK',
    companyName: 'Capgemini',
    logo: capgeminiLogo,
    logoAlt: 'Capgemini logo',
    title: 'AI Intern',
    organization: 'Capgemini',
    location: 'Airoli, India',
    period: 'Internship',
    summary:
      'Worked on computer vision object detection for aircraft surface inspection, owning dataset preparation through evaluation tuning.',
    highlights: [
      'Built an aircraft surface damage detection pipeline using YOLOv11, annotating a custom dataset of 2,000+ images.',
      'Optimized detection performance through data preprocessing, augmentation, and hyperparameter tuning.',
      'Achieved up to 74.6% precision, 71.3% recall, and 72.9% F1-score.',
    ],
    tags: ['YOLOv11', 'Python', 'Computer Vision', 'Data Augmentation', 'Tuning'],
  },
  {
    id: 'small-fare-backend',
    folderName: 'small_fare_backend/',
    kind: 'WORK',
    companyName: 'Small Fare',
    logo: smallFareLogo,
    logoAlt: 'Small Fare logo',
    title: 'Backend Developer Intern',
    organization: 'Small Fare',
    location: 'Remote',
    period: 'Internship',
    summary:
      'Engineered backend payment workflows, traffic protection middleware, and analytics endpoints powering frontend dashboards.',
    highlights: [
      'Developed payment workflow APIs using Node.js and Express.js, implementing RESTful endpoints for backend operations.',
      'Implemented Redis-based rate limiting through Express middleware to manage and prevent excessive traffic.',
      'Developed analytics dashboard APIs to retrieve and serve application data for frontend visualization.',
    ],
    tags: ['Node.js', 'Express.js', 'Redis', 'REST APIs', 'Rate Limiting'],
  },
  {
    id: 'indus-guru-frontend',
    folderName: 'indus_guru_frontend/',
    kind: 'WORK',
    companyName: 'Indus Guru',
    logo: indusGuruLogo,
    logoAlt: 'Indus Guru logo',
    title: 'Frontend Developer Intern',
    organization: 'Indus Guru',
    location: 'Bandra, India',
    period: 'Internship',
    summary:
      'Modernized a legacy web frontend into React.js and wired clean REST integration with an existing Laravel backend.',
    highlights: [
      'Rebuilt legacy frontend from PHP-Bootstrap to React.js, optimizing and reducing page load time by 30–40%.',
      'Delivered a faster and more responsive user interface across application flows.',
      'Integrated the React frontend with the Laravel backend via REST APIs, ensuring seamless data flow.',
    ],
    tags: ['React.js', 'PHP / Bootstrap', 'Laravel', 'REST APIs', 'Performance'],
  },
  {
    id: 'vesit-edu-certs',
    folderName: 'vesit_edu_certs/',
    kind: 'EDUCATION',
    companyName: 'VESIT',
    logo: vesitLogo,
    logoAlt: 'VESIT Mumbai logo',
    title: 'B.E. AI & Data Science · Certifications',
    organization: 'Vivekanand Education Society’s Institute of Technology (VESIT)',
    location: 'Mumbai, India',
    period: 'Expected 2027',
    summary:
      'Undergraduate program in Artificial Intelligence and Data Science with verified AWS Academy cloud and generative AI credentials.',
    highlights: [
      'Current CGPA: 8.79 (Expected graduation: 2027).',
      'AWS Academy Graduate — Cloud Developing.',
      'AWS Academy Graduate — Generative AI Foundations.',
    ],
    tags: ['CGPA: 8.79', 'AI & Data Science', 'AWS Cloud Developing', 'AWS GenAI'],
  },
];
