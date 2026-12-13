import type { University } from '@/types/university';

export const university: University = {
  name: {
    en: 'Belarusian State University of Informatics and Radioelectronics (BSUIR)',
    ru: 'Белорусский государственный университет информатики и радиоэлектроники (БГУИР)',
    pl: 'Białoruski Państwowy Uniwersytet Informatyki i Radioelektroniki (BSUIR)',
  },
  degree: {
    en: "Bachelor's in Computer Science",
    ru: 'Бакалавр компьютерных наук',
    pl: 'Licencjat z informatyki',
  },
  location: {
    countryCode: 'BY',
    city: { en: 'Minsk', ru: 'Минск', pl: 'Mińsk' },
  },
  startYear: 2014,
  endYear: 2019,
};
