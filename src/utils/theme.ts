export type ThemeMode = 'cyan' | 'gold' | 'emerald' | 'light';

export interface ThemeConfig {
  id: ThemeMode;
  name: { ar: string; en: string };
  badgeColor: string;
  primaryColor: string;
  accentHex: string;
  bgHex: string;
}

export const themes: Record<ThemeMode, ThemeConfig> = {
  cyan: {
    id: 'cyan',
    name: { ar: 'أزرق سايبر (شعار فيلوكس)', en: 'Velox Cyber Azure' },
    badgeColor: 'bg-[#00d2ff]',
    primaryColor: '#00d2ff',
    accentHex: '#00d2ff',
    bgHex: '#060a12',
  },
  gold: {
    id: 'gold',
    name: { ar: 'أزرق سايبر (شعار فيلوكس)', en: 'Velox Cyber Azure' },
    badgeColor: 'bg-[#00d2ff]',
    primaryColor: '#00d2ff',
    accentHex: '#00d2ff',
    bgHex: '#060a12',
  },
  emerald: {
    id: 'emerald',
    name: { ar: 'أزرق سايبر (شعار فيلوكس)', en: 'Velox Cyber Azure' },
    badgeColor: 'bg-[#00d2ff]',
    primaryColor: '#00d2ff',
    accentHex: '#00d2ff',
    bgHex: '#060a12',
  },
  light: {
    id: 'light',
    name: { ar: 'أزرق سايبر (شعار فيلوكس)', en: 'Velox Cyber Azure' },
    badgeColor: 'bg-[#00d2ff]',
    primaryColor: '#00d2ff',
    accentHex: '#00d2ff',
    bgHex: '#060a12',
  },
};

export function getStoredTheme(): ThemeMode {
  try {
    localStorage.setItem('velox_theme', 'cyan');
  } catch {
    // fallback
  }
  return 'cyan';
}

export function applyTheme(theme: ThemeMode = 'cyan') {
  try {
    localStorage.setItem('velox_theme', 'cyan');
  } catch {
    // ignore
  }
  document.documentElement.setAttribute('data-theme', 'cyan');
  document.documentElement.classList.add('dark');
  document.documentElement.classList.remove('light');
}
