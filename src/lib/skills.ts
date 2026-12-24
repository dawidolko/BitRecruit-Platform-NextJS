/* The vocabulary of skills: label, icon file in public/tech and other spellings people type in the search. */
import type { Locale } from './types';

export interface Skill { id: string; label: string; /** Only when the Polish name differs. */ pl?: string; icon?: true; also?: string }

const list: Skill[] = [
  { id: 'javascript', label: 'JavaScript', icon: true, also: 'js ecmascript' },
  { id: 'typescript', label: 'TypeScript', icon: true, also: 'ts' },
  { id: 'react', label: 'React', icon: true, also: 'reactjs react.js' },
  { id: 'nextjs', label: 'Next.js', icon: true, also: 'next nextjs' },
  { id: 'angular', label: 'Angular', icon: true, also: 'angularjs' },
  { id: 'vue', label: 'Vue.js', icon: true, also: 'vuejs vue nuxt' },
  { id: 'html', label: 'HTML and CSS', pl: 'HTML i CSS', icon: true, also: 'html5 css css3 sass' },
  { id: 'nodejs', label: 'Node.js', icon: true, also: 'node express' },
  { id: 'nestjs', label: 'NestJS', icon: true, also: 'nest' },
  { id: 'python', label: 'Python', icon: true, also: 'py' },
  { id: 'django', label: 'Django', icon: true },
  { id: 'fastapi', label: 'FastAPI', icon: true },
  { id: 'java', label: 'Java', icon: true, also: 'jvm' },
  { id: 'spring', label: 'Spring Boot', icon: true },
  { id: 'dotnet', label: '.NET and C#', pl: '.NET i C#', icon: true, also: 'c# csharp dotnet asp.net net' },
  { id: 'go', label: 'Go', icon: true, also: 'golang' },
  { id: 'php', label: 'PHP', icon: true },
  { id: 'laravel', label: 'Laravel', icon: true },
  { id: 'symfony', label: 'Symfony', icon: true },
  { id: 'rails', label: 'Ruby on Rails', icon: true, also: 'ruby' },
  { id: 'kotlin', label: 'Kotlin', icon: true },
  { id: 'android', label: 'Android', icon: true },
  { id: 'swift', label: 'Swift and iOS', pl: 'Swift i iOS', icon: true, also: 'ios iphone swiftui' },
  { id: 'flutter', label: 'Flutter', icon: true, also: 'dart' },
  { id: 'reactnative', label: 'React Native', also: 'rn expo' },
  { id: 'sql', label: 'SQL', icon: true, also: 'postgres postgresql mysql' },
  { id: 'mongodb', label: 'MongoDB', icon: true, also: 'nosql mongo' },
  { id: 'redis', label: 'Redis', icon: true },
  { id: 'kafka', label: 'Kafka', icon: true },
  { id: 'graphql', label: 'GraphQL', icon: true },
  { id: 'rest', label: 'REST API', also: 'api http' },
  { id: 'git', label: 'Git', icon: true, also: 'github gitlab' },
  { id: 'docker', label: 'Docker', icon: true, also: 'containers' },
  { id: 'kubernetes', label: 'Kubernetes', icon: true, also: 'k8s' },
  { id: 'terraform', label: 'Terraform', icon: true, also: 'iac' },
  { id: 'aws', label: 'AWS', icon: true, also: 'amazon cloud' },
  { id: 'azure', label: 'Azure', icon: true, also: 'cloud' },
  { id: 'gcp', label: 'Google Cloud', icon: true, also: 'gcp cloud' },
  { id: 'linux', label: 'Linux', icon: true, also: 'bash' },
  { id: 'cicd', label: 'CI/CD', icon: true, also: 'pipelines jenkins github actions gitlab' },
  { id: 'grafana', label: 'Grafana', icon: true, also: 'monitoring prometheus' },
  { id: 'pandas', label: 'pandas', icon: true, also: 'numpy' },
  { id: 'pytorch', label: 'PyTorch', icon: true, also: 'machine learning ml deep learning' },
  { id: 'airflow', label: 'Airflow', icon: true, also: 'etl' },
  { id: 'spark', label: 'Spark', icon: true, also: 'pyspark' },
  { id: 'playwright', label: 'Playwright', icon: true, also: 'selenium e2e' },
  { id: 'cypress', label: 'Cypress', icon: true, also: 'e2e' },
  { id: 'testdesign', label: 'Test design', pl: 'Projektowanie testów', also: 'manual testing istqb testowanie' },
  { id: 'networks', label: 'Networking', pl: 'Sieci', also: 'tcp ip sieci' },
  { id: 'siem', label: 'SIEM', also: 'soc splunk' },
  { id: 'owasp', label: 'OWASP', also: 'pentest appsec' },
  { id: 'figma', label: 'Figma', icon: true },
  { id: 'research', label: 'User research', pl: 'Badania użytkowników', also: 'ux badania' },
  { id: 'accessibility', label: 'Accessibility', pl: 'Dostępność', also: 'a11y wcag' },
  { id: 'scrum', label: 'Scrum', also: 'agile kanban' },
  { id: 'jira', label: 'Jira', icon: true },
  { id: 'analysis', label: 'Requirements analysis', pl: 'Analiza wymagań', also: 'business analysis wymagania' },
];

export const SKILLS: ReadonlyMap<string, Skill> = new Map(list.map((skill) => [skill.id, skill]));
export const labelOf = (skill: Skill, locale: Locale) => (locale === 'pl' && skill.pl) || skill.label;
export const skillLabel = (id: string, locale: Locale) => { const skill = SKILLS.get(id); return skill ? labelOf(skill, locale) : id; };

/** The skills offered first when somebody builds a set. */
export const COMMON_SKILLS = ['javascript', 'typescript', 'react', 'angular', 'vue', 'html', 'git', 'nodejs', 'python', 'java', 'dotnet', 'go', 'php', 'sql', 'docker', 'kubernetes', 'aws', 'spring', 'figma', 'playwright'];
/** The example set shown before a visitor picks anything. */
export const EXAMPLE_SKILLS = ['javascript', 'typescript', 'react', 'html', 'git'];
