import type { CategoryId } from './categories';

import heroCrystalImg from '../assets/images/hero_crystal_collection_1796819686906.jpg';
import kashkoolImg from '../assets/images/product_crystal_kashkool_1796819685580.jpg';
import fruitBowlImg from '../assets/images/product_crystal_fruit_bowl_1796819686240.jpg';
import candyDishImg from '../assets/images/product_crystal_candy_dish_1796819686335.jpg';
import teaServiceImg from '../assets/images/product_crystal_tea_service_1796819687261.jpg';
import vasePairImg from '../assets/images/product_crystal_vase_pair_1796819688013.jpg';
import pastryStandSvg from '../assets/images/product_crystal_pastry_stand.svg';
import decanterSvg from '../assets/images/product_crystal_decanter_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-bohemia-gold',
    eyebrow: 'تخصصی‌ترین کلکسیون کریستال ساخت کشور چک',
    title: 'شکوه طلاکوب و گل‌برجسته بوهمیا',
    subtitle:
      'ظروف پذیرایی نفیس، کشکول و میوه‌خوری‌های پایه‌دار با تراش دست و لعاب طلا برای جهیزیه و میزبانی مجلل',
    ctaLabel: 'مشاهده کشکول طلاکوب',
    targetProductId: 'crystal-kashkool-bohemia',
    image: heroCrystalImg,
    gradientBg: 'from-[#1a1012] via-[#2b1418] to-[#1a1615]',
  },
  {
    id: 'slide-tea-luxury',
    eyebrow: 'سرویس‌های کامل پذیرایی و جهیزیه',
    title: 'ست‌های چای‌خوری و شربت‌خوری طلاکوب',
    subtitle:
      'هماهنگی ظریف فنجان، نعلبکی، قندان و پارچ‌های کریستال با حاشیه طلایی درخشان و بسته‌بندی مطمئن',
    ctaLabel: 'بررسی سرویس‌های لوکس',
    targetCategory: 'luxury-sets',
    image: teaServiceImg,
    gradientBg: 'from-[#171312] via-[#2b1c15] to-[#1d2842]',
  },
  {
    id: 'slide-egermann-decor',
    eyebrow: 'آثار کلکسیونی و دکوری چک',
    title: 'گلدان‌ها و تنگ‌های یاقوتی اگرمن',
    subtitle:
      'ترکیب شیشه سرخ یاقوتی، تراش الماسی و نقوش طلاکوب کلاسیک برای دکوراسیون اصیل منزل و هدیه ارزشمند',
    ctaLabel: 'مشاهده آثار دکوری',
    targetCategory: 'decorative',
    image: vasePairImg,
    gradientBg: 'from-[#280b10] via-[#4a1019] to-[#1a1615]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-serving',
    tag: 'پذیرایی مجلل',
    title: 'کشکول و میوه‌خوری پایه‌دار',
    subtitle: 'تراش الماسی با پایه یکپارچه',
    categoryId: 'serving',
    image: fruitBowlImg,
    surfaceGradient: 'from-[#261618] via-[#481720] to-[#1a1615]',
  },
  {
    id: 'quad-floral',
    tag: 'هنر دست‌ساز چک',
    title: 'شکلات‌خوری‌های گل‌برجسته',
    subtitle: 'نقوش لعابی و نوار طلایی',
    categoryId: 'raised-floral',
    image: candyDishImg,
    surfaceGradient: 'from-[#18223d] via-[#1e3a8a] to-[#171a26]',
  },
  {
    id: 'quad-sets',
    tag: 'انتخاب برتر جهیزیه',
    title: 'سرویس‌های چای و شربت‌خوری',
    subtitle: 'ست‌های هماهنگ ۱۸ و ۲۴ پارچه',
    categoryId: 'luxury-sets',
    image: teaServiceImg,
    surfaceGradient: 'from-[#2d2115] via-[#543a18] to-[#1a1615]',
  },
  {
    id: 'quad-decor',
    tag: 'کلکسیون و دکوراسیون',
    title: 'گلدان و تنگ‌های اگرمن',
    subtitle: 'یاقوتی طلاکوب و شمعدان جفتی',
    categoryId: 'decorative',
    image: decanterSvg,
    surfaceGradient: 'from-[#331016] via-[#6b1420] to-[#1a1615]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-bohemia', name: 'BOHEMIA', subtitle: 'کریستال اصیل ساخت جمهوری چک' },
  { id: 'b-egermann', name: 'Egermann', subtitle: 'ظروف یاقوتی و طلاکوب دست‌ساز' },
  { id: 'b-ales', name: 'Aleš Zveřina', subtitle: 'طراحی و تراش تخصصی شیشه چک' },
  { id: 'b-peter', name: 'Peter Crystal', subtitle: 'کلکسیون ظروف لوکس پذیرایی' },
  { id: 'b-tem', name: 'TEM', subtitle: 'سرویس‌های کریستال طلاکوب و گل‌برجسته' },
  { id: 'b-bohemia-gold', name: 'Bohemia Gold', subtitle: 'مجموعه حاشیه طلای ۲۴ عیار' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-egermann-2', name: 'Egermann Czech', subtitle: 'آثار دکوری و تنگ‌های کلکسیونی' },
  { id: 'b-bohemia-2', name: 'Bohemia Royal', subtitle: 'میوه‌خوری و کشکول‌های مجلسی' },
  { id: 'b-ales-2', name: 'Ales Design', subtitle: 'میناکاری و گل‌برجسته هنری' },
  { id: 'b-peter-2', name: 'Peter Turkey', subtitle: 'پخش تخصصی ظروف پذیرایی' },
  { id: 'b-tem-2', name: 'Tem Crystal', subtitle: 'ست‌های جهیزیه و دکوری' },
  { id: 'b-czech-glass', name: 'Czech Glass', subtitle: 'میراث شیشه‌گری و تراش دستی چک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-gold-gilded',
    title: 'ظروف کریستال طلاکوب چک',
    subtitle: 'کشکول، میوه‌خوری و شیرینی‌خوری با حاشیه طلاکوب درخشان',
    categoryId: 'gold-gilded',
    image: kashkoolImg,
  },
  {
    id: 'spot-pastry-floral',
    title: 'ظروف گل‌برجسته و سرویس‌های جهیزیه',
    subtitle: 'ست‌های کامل پذیرایی با جزئیات میناکاری و بسته‌بندی صادراتی',
    categoryId: 'raised-floral',
    image: pastryStandSvg,
  },
];
