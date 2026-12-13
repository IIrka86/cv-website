import type { Company, Project } from '@/types/company';

const cswPortal: Project = {
  id: 'csw-portal',
  name: 'CSWPortal',
  description: {
    en: 'Multi-app quote management platform for surveyors, admins, and customers',
    ru: 'Платформа из нескольких приложений для работы с коммерческими предложениями: для замерщиков, администраторов и клиентов',
    pl: 'Platforma złożona z kilku aplikacji do zarządzania wycenami dla pomiarowców, administratorów i klientów',
  },
  responsibilities: [
    {
      en: 'Led the project as sole frontend developer: built the frontend architecture from scratch, owning multi-app structure, role-based access, shared UI patterns, and technical decisions with the client.',
      ru: 'Вела проект как единственный frontend-разработчик: с нуля построила frontend-архитектуру и отвечала за структуру из нескольких приложений, ролевой доступ, общие UI-паттерны и технические решения вместе с клиентом.',
      pl: 'Prowadziłam projekt jako jedyna programistka frontendu: od zera zbudowałam architekturę frontendu i odpowiadałam za strukturę wielu aplikacji, dostęp oparty na rolach, wspólne wzorce UI oraz decyzje techniczne podejmowane z klientem.',
    },
    {
      en: 'Delivered a multi-app frontend in a single Vite build for admin, surveyor, and customer portals, with isolated routing and role-based access control.',
      ru: 'Собрала frontend из нескольких приложений в одной сборке Vite: порталы администратора, замерщика и клиента с изолированной маршрутизацией и доступом по ролям.',
      pl: 'Dostarczyłam frontend wielu aplikacji w jednym buildzie Vite: portale administratora, pomiarowca i klienta z odizolowanym routingiem i kontrolą dostępu opartą na rolach.',
    },
    {
      en: 'Implemented interactive 2D product visualization using Konva.js for canvas-based drawing of windows and door configurations.',
      ru: 'Реализовала интерактивную 2D-визуализацию продукта на Konva.js: отрисовку конфигураций окон и дверей на canvas.',
      pl: 'Zaimplementowałam interaktywną wizualizację 2D produktu w Konva.js: rysowanie konfiguracji okien i drzwi na canvasie.',
    },
    {
      en: 'Contributed to the Firebase Cloud Functions backend (Node.js) — implementing and modifying server-side logic alongside frontend work.',
      ru: 'Участвовала в разработке backend на Firebase Cloud Functions (Node.js): писала и дорабатывала серверную логику параллельно с frontend-задачами.',
      pl: 'Rozwijałam backend na Firebase Cloud Functions (Node.js): implementowałam i modyfikowałam logikę serwerową równolegle z pracą nad frontendem.',
    },
    {
      en: 'Designed Firestore data models, queries, and security rules for quotes, users, and roles.',
      ru: 'Спроектировала модели данных, запросы и правила безопасности Firestore для предложений, пользователей и ролей.',
      pl: 'Zaprojektowałam modele danych, zapytania i reguły bezpieczeństwa Firestore dla wycen, użytkowników i ról.',
    },
    {
      en: 'Containerized frontend applications with Docker and deployed them to Kubernetes environments.',
      ru: 'Упаковала frontend-приложения в Docker-контейнеры и развернула их в окружениях Kubernetes.',
      pl: 'Skonteneryzowałam aplikacje frontendowe w Dockerze i wdrożyłam je w środowiskach Kubernetes.',
    },
    {
      en: 'Set up and maintained CI/CD pipelines for automated builds, tests, and deployments.',
      ru: 'Настроила и поддерживала CI/CD-пайплайны для автоматической сборки, тестов и деплоя.',
      pl: "Skonfigurowałam i utrzymywałam pipeline'y CI/CD do automatycznych buildów, testów i wdrożeń.",
    },
    {
      en: 'Managed Firebase deployments (Hosting, Cloud Functions) across dev, staging, and production, and monitored Cloud Functions logs to troubleshoot issues.',
      ru: 'Отвечала за деплой в Firebase (Hosting, Cloud Functions) на dev, staging и production и разбирала проблемы по логам Cloud Functions.',
      pl: 'Zarządzałam wdrożeniami Firebase (Hosting, Cloud Functions) na środowiskach dev, staging i production oraz analizowałam logi Cloud Functions przy diagnozowaniu problemów.',
    },
    {
      en: 'Connected Xero accounting API for seamless quote-to-invoice flow and contact synchronization.',
      ru: 'Подключила бухгалтерский API Xero: предложение превращается в счёт без ручной работы, контакты синхронизируются.',
      pl: 'Zintegrowałam księgowe API Xero, zapewniając płynne przejście od wyceny do faktury i synchronizację kontaktów.',
    },
    {
      en: 'Developed a shared MUI v6 UI kit of reusable components used consistently across all three apps.',
      ru: 'Разработала общий UI-кит на MUI v6 из переиспользуемых компонентов, единый для всех трёх приложений.',
      pl: 'Stworzyłam wspólny UI kit na MUI v6 z komponentów wielokrotnego użytku, spójnie używany we wszystkich trzech aplikacjach.',
    },
    {
      en: 'Implemented internationalization using react-intl with a custom language build pipeline.',
      ru: 'Реализовала интернационализацию на react-intl с собственным пайплайном сборки языковых файлов.',
      pl: "Wdrożyłam internacjonalizację z react-intl i własnym pipeline'em budowania plików językowych.",
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Vite',
    'TanStack Router',
    'TanStack Query',
    'MUI v6',
    'Konva.js',
    'Firebase',
    'Firestore',
    'Node.js',
    'Xero API',
    'react-intl',
    'Docker',
    'Kubernetes',
  ],
};

export const instinctools: Company = {
  id: 'instinctools',
  name: 'Instinctools',
  description: {
    en: 'Leading frontend delivery since 2022 in Agile/Scrum teams: owning architecture decisions, estimates, code reviews, and communication with clients and stakeholders.',
    ru: 'С 2022 года руковожу frontend-разработкой в Agile/Scrum-командах: отвечаю за архитектурные решения, оценки, код-ревью и общение с клиентами и стейкхолдерами.',
    pl: 'Od 2022 roku prowadzę rozwój frontendu w zespołach Agile/Scrum: odpowiadam za decyzje architektoniczne, estymacje, code review oraz komunikację z klientami i interesariuszami.',
  },
  role: {
    en: 'Senior Web Developer',
    ru: 'Senior веб-разработчик',
    pl: 'Senior Web Developer',
  },
  location: {
    countryCode: 'PL',
    city: { en: 'Warsaw', ru: 'Варшава', pl: 'Warszawa' },
  },
  start: '2022-03',
  end: null,
  visible: true,
  splitFrom: null,
  projects: [cswPortal],
};
