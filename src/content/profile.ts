import type { Profile } from '@/types/profile';

export const profile: Profile = {
  name: { en: 'Iryna Kavaliova', ru: 'Ирина Ковалёва', pl: 'Iryna Kavaliova' },
  title: {
    en: 'Senior frontend engineer',
    ru: 'Senior frontend engineer',
    pl: 'Senior frontend engineer',
  },
  description: {
    en: 'I build fast, maintainable interfaces for complex products — from real-time dashboards to interactive 2D canvas configurators.',
    ru: 'Создаю быстрые и поддерживаемые интерфейсы для сложных продуктов — от дашбордов реального времени до интерактивных 2D-конфигураторов на canvas.',
    pl: 'Tworzę szybkie, łatwe w utrzymaniu interfejsy dla złożonych produktów — od dashboardów czasu rzeczywistego po interaktywne konfiguratory 2D na canvasie.',
  },
  about: {
    en: 'Senior Frontend Engineer working with React and TypeScript since 2019. I have been the sole frontend architect of a production portal, built the UI of a real-time supervisor console for multi-agent chats, and I am comfortable moving into Node.js and CI/CD when the product needs it. I work with AI tools every day and set clear conventions so the team ships consistent code.',
    ru: 'Senior frontend-инженер, работаю с React и TypeScript с 2019 года. Была единственным frontend-архитектором продакшен-портала, делала UI консоли супервизора для чатов с множеством операторов в реальном времени и спокойно берусь за Node.js и CI/CD, когда это нужно продукту. Каждый день работаю с AI-инструментами и задаю понятные соглашения, чтобы команда писала единообразный код.',
    pl: 'Senior Frontend Engineer, z React i TypeScript pracuję od 2019 roku. Byłam jedyną architektką frontendu portalu produkcyjnego, zbudowałam UI konsoli supervisora do czatów wielu konsultantów w czasie rzeczywistym i swobodnie wchodzę w Node.js i CI/CD, gdy wymaga tego produkt. Codziennie pracuję z narzędziami AI i ustalam jasne konwencje, aby zespół dostarczał spójny kod.',
  },
  careerStart: '2019-01',
  location: {
    countryCode: 'PL',
    city: { en: 'Warsaw', ru: 'Варшава', pl: 'Warszawa' },
  },
  heroSkills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'Java', 'DevOps'],
  marqueeSkills: [
    'React',
    'TypeScript',
    'Next.js',
    'Redux',
    'MobX',
    'TanStack Query',
    'WebSockets',
    'Material UI',
  ],
};
