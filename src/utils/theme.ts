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
    name: { ar: 'ذهب فاخر وأوبسيديان', en: 'Obsidian & Gold Luxury' },
    badgeColor: 'bg-[#d4af37]',
    primaryColor: '#d4af37',
    accentHex: '#d4af37',
    bgHex: '#070709',
  },
  emerald: {
    id: 'emerald',
    name: { ar: 'زمرد رؤية الخليج', en: 'GCC Vision Emerald' },
    badgeColor: 'bg-[#10b981]',
    primaryColor: '#10b981',
    accentHex: '#10b981',
    bgHex: '#050f0a',
  },
  light: {
    id: 'light',
    name: { ar: 'النمط المؤسسي الفاتح', en: 'Executive Clean Light' },
    badgeColor: 'bg-[#0284c7]',
    primaryColor: '#0284c7',
    accentHex: '#0284c7',
    bgHex: '#f8fafc',
  },
};

export function getStoredTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('velox_theme') as ThemeMode;
    if (saved && (saved === 'cyan' || saved === 'gold' || saved === 'emerald' || saved === 'light')) {
      return saved;
    }
  } catch {
    // fallback
  }
  return 'cyan';
}

export function applyTheme(theme: ThemeMode) {
  try {
    localStorage.setItem('velox_theme', theme);
  } catch {
    // ignore
  }
  document.documentElement.setAttribute('data-theme', theme);
  if (theme === 'light') {
    document.documentElement.classList.remove('dark');
  } else {
    document.documentElement.classList.add('dark');
  }
}
