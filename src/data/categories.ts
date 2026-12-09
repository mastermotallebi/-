export type CategoryId =
  | 'all'
  | 'serving'
  | 'gold-gilded'
  | 'raised-floral'
  | 'luxury-sets'
  | 'decorative';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ظروف کریستال طلاکوب، گل‌برجسته و سرویس‌های پذیرایی چک',
  },
  {
    id: 'serving',
    title: 'ظروف پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'کشکول، میوه‌خوری، شیرینی‌خوری و آجیل‌خوری پایه‌دار برای میزبانان مجلل',
  },
  {
    id: 'gold-gilded',
    title: 'کریستال طلاکوب چک',
    shortTitle: 'طلاکوب',
    description: 'ظروف تراش‌خورده با حاشیه طلاکوب ۲۴ عیار و نقوش کلاسیک بوهمیا',
  },
  {
    id: 'raised-floral',
    title: 'گل‌برجسته و میناکاری',
    shortTitle: 'گل‌برجسته',
    description: 'ظروف با گل‌های برجسته دست‌ساز و لعاب ظریف هنری ساخت کشور چک',
  },
  {
    id: 'luxury-sets',
    title: 'سرویس‌های کریستال لوکس',
    shortTitle: 'سرویس‌ها',
    description: 'سرویس‌های چای‌خوری، شربت‌خوری و ست‌های کامل جهیزیه و هدیه',
  },
  {
    id: 'decorative',
    title: 'ظروف دکوری و تزئینی',
    shortTitle: 'دکوری',
    description: 'گلدان‌های اگرمن، شمعدان‌های جفتی و تنگ‌های کلکسیونی کریستال',
  },
];
