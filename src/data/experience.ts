// src/data/experience.ts

export type experienceData = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end?: string;
  highlights: string[];
};

export const experience: experienceData[] = [
  {
    company: 'ADP Pvt. Ltd.',
    role: 'Global Product & Tech Intern — Fullstack (Java + Angular)',
    location: 'Onsite',
    start: 'Jul 2025',
    end: 'Oct 2025',
    highlights: [
      'Delivered backend services and Angular UI features for the Insurance Services (IS-SBS) work-assignment tool; authored secure endpoints validated through Jenkins and SonarQube.',
      'Implemented JWT-based authentication and internal RBAC mappings; integrated custom repositories for advanced data queries.',
      'Contributed reusable service components and troubleshooting fixes that stabilized CI/CD pipelines and reduced build regressions.',
      'Presented integrated API + UI milestones to senior leadership, translating technical work into product impact.',
    ],
  },
  {
    company: 'Google Cloud Community',
    role: 'Technical Contributor',
    location: 'Remote',
    start: 'May 2024',
    end: 'Dec 2024',
    highlights: [
      'Integrated GCP APIs and optimized backend components, improving responsiveness and reducing latency by ~20%.',
      'Participated in peer reviews and recommended scalable CI/CD and cloud architecture improvements.',
      'Collaborated across distributed teams to validate changes and ensure production readiness.',
    ],
  },
  {
    company: 'Innovation & Entrepreneurship Cell',
    role: 'Developer Advocate (Content Writer)',
    location: 'Hybrid',
    start: 'Dec 2024',
    end: 'Present',
    highlights: [
      'Produced technical and campaign content to promote innovation programs, increasing student engagement by 15%.',
      'Authored research and thought-leadership articles on technology and economic topics to broaden community discussions.',
    ],
  },
];
