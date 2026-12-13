type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/** A CEFR level, a range between two levels, or native */
export type LanguageLevel = Cefr | `${Cefr}-${Cefr}` | 'native';

export interface Language {
  /**
   * ISO 639-1, e.g. 'pl'. The name comes from Intl.DisplayNames;
   * a code that is also a site locale links the language to its translation
   */
  code: string;
  level: LanguageLevel;
  visible: boolean;
}
