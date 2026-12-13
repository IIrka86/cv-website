import type { Company, Project } from '@/types/company';

const supervisorConsole: Project = {
  id: 'supervisor-console',
  name: 'Supervisor Console',
  description: {
    en: 'Real-time workforce management system for customer engagement teams',
    ru: 'Система управления командами в реальном времени для отделов по работе с клиентами',
    pl: 'System zarządzania zespołami w czasie rzeczywistym dla działów obsługi klienta',
  },
  responsibilities: [
    {
      en: 'Contributed to migrating the legacy Supervisor Console (native JavaScript) to a new React-based version with updated designs and new features, while continuing to maintain and support the legacy version in parallel.',
      ru: 'Участвовала в переносе legacy-версии Supervisor Console (нативный JavaScript) на новую версию на React с обновлённым дизайном и новыми функциями, параллельно поддерживая legacy-версию.',
      pl: 'Uczestniczyłam w migracji starszej wersji Supervisor Console (czysty JavaScript) do nowej wersji opartej na React, z odświeżonym designem i nowymi funkcjami, równolegle utrzymując starą wersję.',
    },
    {
      en: 'Worked within a shared Java monorepo (Maven) powering both versions — implementing and adjusting Java REST endpoints and the SQL queries behind them needed by the frontend.',
      ru: 'Работала в общем Java-монорепозитории (Maven), на котором держались обе версии: писала и дорабатывала нужные frontend-у REST-эндпоинты на Java и SQL-запросы за ними.',
      pl: 'Pracowałam we wspólnym monorepo Java (Maven), na którym działały obie wersje: implementowałam i dostosowywałam potrzebne frontendowi endpointy REST w Javie oraz stojące za nimi zapytania SQL.',
    },
    {
      en: 'Designed and implemented performance-sensitive UI components for real-time data views.',
      ru: 'Спроектировала и реализовала UI-компоненты для данных в реальном времени, где критична производительность.',
      pl: 'Zaprojektowałam i zaimplementowałam wrażliwe na wydajność komponenty UI do widoków danych w czasie rzeczywistym.',
    },
    {
      en: 'Integrated WebSocket and long-polling flows for real-time updates in the Supervisor Console.',
      ru: 'Встроила WebSocket и long polling для обновлений в реальном времени в Supervisor Console.',
      pl: 'Zintegrowałam WebSocket i long polling do aktualizacji w czasie rzeczywistym w Supervisor Console.',
    },
    {
      en: 'Wrote unit and integration tests using Jest and Enzyme.',
      ru: 'Писала модульные и интеграционные тесты на Jest и Enzyme.',
      pl: 'Pisałam testy jednostkowe i integracyjne w Jest i Enzyme.',
    },
    {
      en: 'Mentored junior developers, conducted code reviews and knowledge sharing sessions.',
      ru: 'Менторила junior-разработчиков, проводила код-ревью и сессии обмена знаниями.',
      pl: 'Mentorowałam juniorów, prowadziłam code review i sesje dzielenia się wiedzą.',
    },
    {
      en: 'Took part in Scrum ceremonies: sprint planning, estimation, daily stand-ups, and retrospectives.',
      ru: 'Участвовала в Scrum-церемониях: планировании спринтов, оценке задач, дейли и ретроспективах.',
      pl: 'Brałam udział w ceremoniach Scrum: planowaniu sprintów, estymacji, daily stand-upach i retrospektywach.',
    },
    {
      en: 'Maintained CI/CD pipelines ensuring reliable and consistent delivery.',
      ru: 'Поддерживала CI/CD-пайплайны для надёжной и стабильной поставки.',
      pl: "Utrzymywałam pipeline'y CI/CD, zapewniając niezawodne i powtarzalne dostarczanie.",
    },
  ],
  stack: [
    'JavaScript',
    'jQuery',
    'Webpack',
    'TypeScript',
    'React',
    'Redux',
    'Redux-Saga',
    'Material UI',
    'Java',
    'Maven',
    'SQL',
    'Jest',
    'Enzyme',
    'Axios',
    'react-intl',
  ],
};

/**
 * The full period on the product. When DigitalMara is visible,
 * the period ends at DigitalMara's start (see `splitFrom`)
 */
export const nuance: Company = {
  id: 'nuance',
  name: 'Nuance Communications',
  description: {
    en: 'Worked within a 12-person Scrum team at Nuance Communications, a product company, dedicated to the Supervisor Console platform.',
    ru: 'Работала в Scrum-команде из 12 человек в продуктовой компании Nuance Communications над платформой Supervisor Console.',
    pl: 'Pracowałam w 12-osobowym zespole Scrum w firmie produktowej Nuance Communications, zajmującym się platformą Supervisor Console.',
  },
  role: {
    en: 'Web Developer',
    ru: 'Веб-разработчик',
    pl: 'Web Developer',
  },
  location: {
    countryCode: 'BY',
    city: { en: 'Minsk', ru: 'Минск', pl: 'Mińsk' },
  },
  start: '2019-01',
  end: '2022-02',
  visible: true,
  splitFrom: null,
  projects: [supervisorConsole],
};
