export type ChocolateType = 'white' | 'dark' | 'silk' | 'pista';

export interface Chocolate {
  id: string;
  type: ChocolateType;
  name: string;
  subtitle: string;
  description: string;
  image: string;
}

export const LIGHT_THEMES: ChocolateType[] = ['white', 'pista'];

export const DARK_BROWN = '#2A1810';

export const isLightTheme = (type: ChocolateType) => LIGHT_THEMES.includes(type);

export const themeTextColor = (type: ChocolateType) =>
  isLightTheme(type) ? DARK_BROWN : '#FFFFFF';

export const GRADIENTS: Record<ChocolateType, string> = {
  white: 'radial-gradient(circle at center, #FFF8EC 0%, #F4E8D0 45%, #B89D6A 100%)',
  dark: 'radial-gradient(circle at center, #6B4423 0%, #2A1810 50%, #080403 100%)',
  silk: 'radial-gradient(circle at center, #3B82F6 0%, #172554 45%, #020617 100%)',
  pista: 'radial-gradient(circle at center, #CDE8B5 0%, #567A36 45%, #13200B 100%)',
};
