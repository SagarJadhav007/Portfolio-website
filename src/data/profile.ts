/**
 * Central profile configuration for Sagar Jadhav.
 * Update social URLs, resume link, or GitHub username here.
 */
export const PROFILE = {
  wordmark: 'SAGAR.',
  name: 'Sagar Jadhav',
  firstName: 'Sagar',
  terminalPrompt: 'sagar@portfolio:~$ whoami',
  role: 'Backend, Cloud & Infrastructure Engineering',
  roleShort: 'software & systems engineer',
  heroIntro:
    'Building software systems, exploring distributed architecture, and understanding what happens under the hood.',
  location: 'Mumbai, India',
  timezone: 'Asia/Kolkata',
  education: 'B.E. Artificial Intelligence & Data Science, VESIT',
  email: 'jadhavsagar1505@gmail.com',
  githubUsername: 'SagarJadhav007',
  githubUrl: 'https://github.com/SagarJadhav007',
  /** Verified from Sagar's résumé */
  linkedinUrl: 'https://www.linkedin.com/in/sagarjadhav01' as string,
  /** Verified résumé link */
  resumeUrl:
    'https://drive.google.com/file/d/1ROqptg-ShaEXF76yC-1qUj2kHtx8GpLx/view?usp=drivesdk',
  aboutParagraphs: [
    'I am pursuing a B.E. in Artificial Intelligence & Data Science at VESIT, Mumbai. My curiosity pulled me toward what runs behind the interface — how services communicate, keep state consistent, and behave beyond localhost.',
    'My focus leans toward backend engineering, cloud computing, DevOps, and distributed systems. I learn best by building end-to-end: writing APIs, containerizing services, wiring CI/CD pipelines, and digging into logs when things break.',
  ],
  focusAreas: [
    'Backend Engineering',
    'Cloud Computing',
    'DevOps',
    'Distributed Systems',
    'Infrastructure Engineering',
  ],
  contactHeading: "Have something interesting to build? Let's talk over coffee.",
  contactSubtext:
    'Open to backend, cloud, and DevOps engineering roles, internships, collaborations, and conversations about system architecture.',
  /** Displayed subtly in the footer like a release/build label */
  siteMetaLabel: 'portfolio · v1.0',
} as const;
