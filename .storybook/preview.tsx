import type { Preview } from '@storybook/nextjs-vite';
import '@/styles/globals.css';
import { fontVariables } from '@/styles/tokens/fonts';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { type Locale, NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { LOCALE_ENDONYM } from '@/i18n/locales';
import en from '../messages/en.json';
import ru from '../messages/ru.json';
import pl from '../messages/pl.json';

document.documentElement.classList.add(...fontVariables);

const MESSAGES: Record<Locale, typeof en> = { en, ru, pl };

const preview: Preview = {
  parameters: {
    a11y: {
      // axe violations fail story tests (@storybook/addon-vitest) and CI
      test: 'error',
    },

    backgrounds: {
      disable: true,
    },
  },
  globalTypes: {
    locale: {
      description: 'Locale',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: routing.locales.map((locale) => ({
          value: locale,
          title: LOCALE_ENDONYM[locale],
        })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: routing.defaultLocale,
  },
  decorators: [
    (Story, context) => {
      const locale = context.globals.locale as Locale;
      document.documentElement.lang = locale;
      return (
        <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
          <Story />
        </NextIntlClientProvider>
      );
    },
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
};

export default preview;
