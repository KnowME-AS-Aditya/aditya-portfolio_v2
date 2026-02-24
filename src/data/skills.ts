// src/data/skills.ts

export type SkillGroup = {
  tier: 'core' | 'proficient' | 'familiar';
  title: string;
  description: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    tier: 'core',
    title: 'Core Expertise',
    description:
      'Technologies I use regularly in production systems and feel confident designing, debugging, and scaling.',
    items: [
      'Java',
      'REST API Design',
      'Frameworks: Spring Boot',
      'Data Structures & Algorithms',
      'JWT / Authentication',
      'DBMS : H2/PostgreSQL',
      'Git',
      'OOPs',
      'Internet Of Things (IoT)',
       ],
  },
  {
    tier: 'proficient',
    title: 'Proficient & Applied',
    description:
      'Tools and frameworks I have used extensively in projects and internships, with solid working knowledge.',
    items: [
      'Python',
      'MQTT',
      'TypeScript',
      'Angular',
      'Hibernate / JPA',
      'JUnit',
      'Mockito',
      'MySQL',
      'H2',
      'Jenkins',
      'SonarQube',
      'Postman',
    ],
  },
  {
    tier: 'familiar',
    title: 'Familiar & Exploratory',
    description:
      'Technologies I have worked with in focused projects, labs, or prototypes and can ramp up on quickly.',
    items: [
      'Computer Vision',
      'MediaPipe',
      'Google Cloud Platform',
      'Terraform',
      'Kubernetes',
      'Grafana',
      'BigQuery',
      'Raspberry Pi',
      'Arduino',
      'Embedded C',
    ],
  },
];
