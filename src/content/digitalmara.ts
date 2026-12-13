import type { Company, Project } from '@/types/company';

const bamboo: Project = {
  id: 'bamboo',
  name: 'Bamboo',
  description: {
    en: 'Suite of applications to automate supply chain and business processes',
    ru: 'Пакет приложений для автоматизации цепочек поставок и бизнес-процессов',
    pl: 'Pakiet aplikacji do automatyzacji łańcucha dostaw i procesów biznesowych',
  },
  responsibilities: [
    {
      en: 'Developed features across 6 independent applications with a shared design system.',
      ru: 'Разрабатывала функциональность в 6 независимых приложениях с общей дизайн-системой.',
      pl: 'Rozwijałam funkcjonalności w 6 niezależnych aplikacjach ze wspólnym design systemem.',
    },
    {
      en: 'Created modular and reusable components based on Figma specifications.',
      ru: 'Создавала модульные переиспользуемые компоненты по макетам в Figma.',
      pl: 'Tworzyłam modułowe komponenty wielokrotnego użytku na podstawie specyfikacji z Figmy.',
    },
    {
      en: 'Integrated backend REST APIs ensuring smooth data flow across all applications.',
      ru: 'Интегрировала backend REST API и обеспечивала бесперебойный обмен данными во всех приложениях.',
      pl: 'Integrowałam backendowe REST API, zapewniając płynny przepływ danych we wszystkich aplikacjach.',
    },
    {
      en: 'Refactored legacy codebase and maintained frontend performance across apps.',
      ru: 'Рефакторила legacy-код и следила за производительностью frontend во всех приложениях.',
      pl: 'Refaktoryzowałam starszy kod i dbałam o wydajność frontendu we wszystkich aplikacjach.',
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Redux',
    'Material UI',
    'Jest',
    'Axios',
    'Formik',
    'SCSS',
    'Bootstrap',
  ],
};

export const digitalmara: Company = {
  id: 'digitalmara',
  name: 'DigitalMara',
  description: {
    en: 'Outsourcing software company in Minsk.',
    ru: 'Аутсорсинговая IT-компания в Минске.',
    pl: 'Firma outsourcingowa IT w Mińsku.',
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
  start: '2021-05',
  end: '2022-02',
  visible: false,
  splitFrom: 'nuance',
  projects: [bamboo],
};
