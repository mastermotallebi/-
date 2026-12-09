import brandCardImg from '../assets/images/brand_card_monemian.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  gold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  partnerNotice: string;
  address: string;
  phones: string;
  previewNotice: string;
  logoUrl?: string;
  cardImage: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'monemian-crystal',
  persianName: 'سرای کریستال منعمیان',
  latinName: '',
  domainTitle: 'پخش و فروش تخصصی ظروف کریستال طلاکوب و گل‌برجسته ساخت کشور چک',
  slogan: 'شکوه کریستال چک، اصالت طلاکوب و گل‌برجسته در میزبانی مجلل',
  description:
    'مرکز تخصصی پخش و عرضه انواع ظروف کریستال طلاکوب و گل‌برجسته ساخت کشور چک، شامل ظروف پذیرایی، سرویس‌های کریستال لوکس جهیزیه و آثار دکوری و تزئینی برای منازل و فروشگاه‌های تخصصی چینی و بلور.',
  partnerNotice: 'نمایندگی رسمی پیتر کریستال ترکیه (آلیش، بوهیما، اگرمن، تم)',
  address: 'خیابان عبدالرزاق، جنب بانک صادرات، مجتمع تجاری فردوس، واحد ۱۶',
  phones: '۰۹۱۳۳۱۷۶۴۱۹ - ۰۳۱-۳۴۴۹۹۱۷۲',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ قیمت‌ها، موجودی و شرایط ثبت سفارش نمونه هستند.',
  logoUrl: brandCardImg,
  cardImage: brandCardImg,
  palette: {
    primary: '#b91c2e',
    primaryHover: '#991525',
    primarySoft: 'rgba(185, 28, 46, 0.1)',
    secondary: '#1e3a8a',
    gold: '#c59632',
    background: '#faf7f2',
    surface: '#ffffff',
    surfaceAlt: '#f3ece1',
    text: '#1c1917',
    muted: '#6b6257',
    border: '#e6ddd0',
    dark: '#1a1615',
    darkElevated: '#26201e',
  },
  searchKeywords: [
    'کشکول طلاکوب',
    'میوه‌خوری پایه‌دار',
    'سرویس چای‌خوری',
    'شکلات‌خوری گل‌برجسته',
    'گلدان اگرمن',
    'کریستال بوهیما',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold', palette.gold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
