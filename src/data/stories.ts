import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crown'
  | 'sparkles'
  | 'flower'
  | 'gem'
  | 'cup'
  | 'lamp'
  | 'gift'
  | 'award';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-kashkool',
    title: 'کشکول طلاکوب',
    icon: 'crown',
    badge: 'منتخب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کشکول پایه‌دار طلاکوب بوهمیا',
        caption: 'تراش الماسی ظریف همراه با حاشیه کنگره‌ای طلایی و نقوش گل کلاسیک چک.',
        accentLabel: 'طلاکوب چک',
        targetProductId: 'crystal-kashkool-bohemia',
        gradientClass: 'from-[#281316] via-[#5c1623] to-[#1a1615]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب اندازه و رنگ لعاب در صفحه کالا',
        caption: 'امکان بررسی دقیق ابعاد، وزن نمونه و نوع تراش پیش از افزودن به سبد.',
        accentLabel: 'جزئیات محصول',
        targetProductId: 'crystal-kashkool-bohemia',
        gradientClass: 'from-[#1a1829] via-[#1e3a8a] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-floral',
    title: 'گل‌برجسته چک',
    icon: 'flower',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شکلات‌خوری دردار گل‌برجسته',
        caption: 'نقوش چندرنگ گل‌برجسته در کنار نوار طلایی مات برای میز پذیرایی و دکور ویترین.',
        accentLabel: 'میناکاری و لعاب',
        targetProductId: 'crystal-candy-floral',
        gradientClass: 'from-[#1d2238] via-[#1e3a8a] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-fruit',
    title: 'میوه‌خوری لوکس',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'میوه‌خوری پایه‌دار حاشیه پهن طلایی',
        caption: 'ظرفیت مناسب مهمانی‌های رسمی با پایه مستحکم و شفافیت چشم‌نواز.',
        accentLabel: 'ظروف پذیرایی',
        targetProductId: 'crystal-fruit-bohemia',
        gradientClass: 'from-[#2a2013] via-[#5c4018] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'سرویس جهیزیه',
    icon: 'cup',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سرویس کامل چای‌خوری ۱۸ پارچه طلاکوب',
        caption: 'شامل فنجان، نعلبکی، قندان و شکرریز هماهنگ برای چیدمان جهیزیه عروس.',
        accentLabel: 'سرویس‌های لوکس',
        targetProductId: 'crystal-tea-service',
        gradientClass: 'from-[#231915] via-[#4a321a] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-egermann',
    title: 'گلدان اگرمن',
    icon: 'gem',
    slides: [
      {
        id: 'st-5-1',
        headline: 'گلدان یاقوتی تراش‌خورده اگرمن چک',
        caption: 'مدالیون‌های گل‌دار حکاکی‌شده با آب طلا روی بدنه کریستال سرخ.',
        accentLabel: 'دکوری کلکسیونی',
        targetProductId: 'crystal-vase-egermann',
        gradientClass: 'from-[#330d14] via-[#7f1625] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-pastry',
    title: 'شیرینی دوطبقه',
    icon: 'award',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شیرینی‌خوری دو طبقه پایه طلایی',
        caption: 'دسته حلقه‌ای فلزی طلایی و سینی‌های کریستال لبه‌دار مناسب میز عصرانه.',
        accentLabel: 'پذیرایی شیک',
        targetProductId: 'crystal-pastry-twotier',
        gradientClass: 'from-[#211b17] via-[#453221] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-decanter',
    title: 'تنگ و جام',
    icon: 'lamp',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست تنگ و جام یاقوتی دکوری',
        caption: 'تنگ کریستال دردار با مدالیون طلایی مناسب ویترین پذیرایی و هدیه رسمی.',
        accentLabel: 'آثار دکوری',
        targetProductId: 'crystal-decanter-egermann',
        gradientClass: 'from-[#2b0f14] via-[#6b1421] to-[#1a1615]',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'فروش عمده',
    icon: 'gift',
    slides: [
      {
        id: 'st-8-1',
        headline: 'تأمین تخصصی فروشگاه‌های چینی و بلور',
        caption: 'تنوع کامل مدل‌های آلیش، بوهیما، اگرمن و تم در مرکز پخش سرای کریستال منعمیان.',
        accentLabel: 'پخش تخصصی',
        targetProductId: 'crystal-pitcher-set',
        gradientClass: 'from-[#161e36] via-[#1e3a8a] to-[#1a1615]',
      },
    ],
  },
];
