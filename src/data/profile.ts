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
  /** Verified from SagarJadhav007/SagarJadhav007 profile README */
  resumeUrl:
    'https://drive.google.com/file/d/17am_fZetABJW9YcuNEZWkCr2onBx9hkP/view?usp=sharing',
  aboutParagraphs: [
    'I am pursuing a B.E. in Artificial Intelligence & Data Science at VESIT, Mumbai. My foundation started with software and data fundamentals, and over time my curiosity pulled me deeper into what runs behind the interface — how services talk to each other, how state stays consistent, and how infrastructure behaves when deployed beyond localhost.',
    'My focus leans toward backend engineering, cloud computing, DevOps, and distributed systems. I learn best by building end-to-end systems from scratch: writing APIs, containerizing services, wiring CI/CD pipelines, provisioning cloud infrastructure, and inspecting logs when things break.',
    'Outside of engineering, I spend time staying curious about technical writing, tinkering with tooling and developer workflows, and stepping away from the screen to recharge.',
  ],
  focusAreas: [
    'Backend Engineering',
    'Cloud Computing',
    'DevOps',
    'Distributed Systems',
    'Infrastructure Engineering',
  ],
  contactHeading: "Have something interesting to build? Let's talk.",
  contactSubtext:
    'Open to backend, cloud, and DevOps engineering roles, internships, collaborations, and conversations about system architecture.',
  /** Displayed subtly in the footer like a release/build label */
  siteMetaLabel: 'portfolio · v1.0',
} as const;
