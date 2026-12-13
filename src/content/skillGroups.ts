import type { SkillGroup } from '@/types/skillGroup';

export const skillGroups: readonly SkillGroup[] = [
  {
    name: { en: 'Core', ru: 'Основа', pl: 'Podstawy' },
    skills: [
      'React',
      'TypeScript',
      'Next.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SCSS',
      {
        en: 'Performance optimization',
        ru: 'Оптимизация производительности',
        pl: 'Optymalizacja wydajności',
      },
    ],
  },
  {
    name: {
      en: 'State & routing',
      ru: 'Состояние и роутинг',
      pl: 'Stan i routing',
    },
    skills: [
      'Redux',
      'Redux Toolkit',
      'Redux-Saga',
      'MobX',
      'TanStack Query',
      'TanStack Router',
    ],
  },
  {
    name: {
      en: 'Real-time & APIs',
      ru: 'Real-time и API',
      pl: 'Real-time i API',
    },
    skills: ['WebSockets', 'REST API', 'Long Polling', 'Axios'],
  },
  {
    name: {
      en: 'UI, i18n & forms',
      ru: 'UI, i18n и формы',
      pl: 'UI, i18n i formularze',
    },
    skills: [
      'Material UI',
      'Tailwind CSS',
      'Bootstrap',
      'styled-components',
      'Konva.js',
      'Recharts',
      'React Table',
      'React Hook Form',
      'i18next',
      'react-intl',
    ],
  },
  {
    name: { en: 'Testing', ru: 'Тестирование', pl: 'Testowanie' },
    skills: ['Jest', 'React Testing Library', 'Enzyme', 'QUnit', 'Karma'],
  },
  {
    name: { en: 'AI workflow', ru: 'Работа с AI', pl: 'Praca z AI' },
    skills: [
      'Claude',
      {
        en: 'AI agent rules',
        ru: 'Правила для AI-агентов',
        pl: 'Reguły dla agentów AI',
      },
      {
        en: 'AI code review',
        ru: 'Код-ревью с AI',
        pl: 'Code review z AI',
      },
    ],
  },
  {
    name: { en: 'Tooling', ru: 'Инструменты', pl: 'Narzędzia' },
    skills: ['Vite', 'Webpack', 'Babel', 'ESLint', 'Prettier', 'Git'],
  },
  {
    name: {
      en: 'Backend & DevOps',
      ru: 'Backend и DevOps',
      pl: 'Backend i DevOps',
    },
    skills: [
      'Node.js',
      'Java',
      'Docker',
      'Kubernetes',
      'GitLab CI',
      'Bitbucket Pipelines',
      'Firebase Hosting & Cloud Functions',
      {
        en: 'Monitoring & logging',
        ru: 'Мониторинг и логирование',
        pl: 'Monitoring i logowanie',
      },
    ],
  },
  {
    name: { en: 'Data', ru: 'Данные', pl: 'Dane' },
    skills: ['Firestore', 'PostgreSQL', 'SQL'],
  },
  {
    name: { en: 'Ways of working', ru: 'Как я работаю', pl: 'Sposób pracy' },
    skills: [
      'Agile / Scrum',
      { en: 'Code review', ru: 'Код-ревью', pl: 'Code review' },
      { en: 'Mentoring', ru: 'Менторство', pl: 'Mentoring' },
      {
        en: 'Technical leadership',
        ru: 'Техническое лидерство',
        pl: 'Przywództwo techniczne',
      },
    ],
  },
];
