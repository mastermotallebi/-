import type { CategoryId } from './categories';

import kashkoolImg from '../assets/images/product_crystal_kashkool_1796819685580.jpg';
import fruitBowlImg from '../assets/images/product_crystal_fruit_bowl_1796819686240.jpg';
import candyDishImg from '../assets/images/product_crystal_candy_dish_1796819686335.jpg';
import teaServiceImg from '../assets/images/product_crystal_tea_service_1796819687261.jpg';
import vasePairImg from '../assets/images/product_crystal_vase_pair_1796819688013.jpg';
import pastryStandSvg from '../assets/images/product_crystal_pastry_stand.svg';
import nutBowlSvg from '../assets/images/product_crystal_nut_bowl.svg';
import pitcherSetSvg from '../assets/images/product_crystal_pitcher_set.svg';
import candlestickSvg from '../assets/images/product_crystal_candlestick.svg';
import decanterSvg from '../assets/images/product_crystal_decanter_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'crystal-kashkool-bohemia',
    title: 'کشکول پایه‌دار کریستال طلاکوب و گل‌برجسته بوهمیا چک',
    englishModel: 'Bohemia Gold Kashkool',
    brandName: 'BOHEMIA',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: kashkoolImg,
    gallery: [kashkoolImg, fruitBowlImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'منتخب مجلسی',
    bestSellerRank: 1,
    shortDescription:
      'کشکول قایقی پایه‌دار ساخت کشور چک با لبه کنگره‌ای طلاکوب و نقوش گل‌برجسته سفید و طلایی (اطلاعات و قیمت نمونه).',
    fullDescription:
      'این کشکول پایه‌دار از مجموعه ظروف پذیرایی بوهمیا با تراش الماسی عمیق، پایه منشوردار و نوار پهن طلاکوب در لبه بالایی طراحی شده است. گزینه شاخص برای مرکز میز پذیرایی، جهیزیه و چیدمان ویترین منزل.',
    variants: [
      {
        id: 'kashkool-gold-32',
        label: 'شفاف طلاکوب · طول ۳۲ سانتی‌متر',
        colorName: 'شفاف طلاکوب ۲۴ عیار',
        colorHex: '#C59632',
        optionGroupLabel: 'ابعاد و طرح',
        optionValue: 'طول ۳۲ سانتی‌متر · ارتفاع ۲۱ سانتی‌متر',
        price: 14800000,
        originalPrice: 16500000,
        stock: 8,
        image: kashkoolImg,
      },
      {
        id: 'kashkool-cobalt-32',
        label: 'کبالت طلاکوب · طول ۳۲ سانتی‌متر',
        colorName: 'کبالت سلطنتی طلاکوب',
        colorHex: '#1E3A8A',
        optionGroupLabel: 'ابعاد و طرح',
        optionValue: 'طول ۳۲ سانتی‌متر · لعاب کبالت',
        price: 16200000,
        stock: 4,
        image: kashkoolImg,
      },
      {
        id: 'kashkool-gold-38',
        label: 'شفاف طلاکوب · سایز بزرگ ۳۸ سانتی‌متر',
        colorName: 'شفاف طلاکوب ۲۴ عیار',
        colorHex: '#C59632',
        optionGroupLabel: 'ابعاد و طرح',
        optionValue: 'طول ۳۸ سانتی‌متر · پایه سلطنتی',
        price: 18900000,
        stock: 0,
        image: kashkoolImg,
      },
    ],
    specs: [
      { label: 'کشور سازنده', value: 'جمهوری چک (مدل نمونه بوهمیا)' },
      { label: 'سبک تزئین', value: 'طلاکوب کنگره‌ای + نقش گل‌برجسته سفید و طلایی' },
      { label: 'جنس بدنه', value: 'کریستال شفاف با تراش الماسی ظریف' },
      { label: 'کاربرد پیشنهادی', value: 'ظرف مرکزی میز پذیرایی، سرو میوه و دکور جهیزیه' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی دستی با آب ولرم و دستمال نرم (بدون ماشین ظرف‌شویی)' },
    ],
    faqs: [
      {
        question: 'آیا این کشکول برای ست‌کردن با میوه‌خوری و شیرینی‌خوری طلاکوب مناسب است؟',
        answer:
          'بله، در این پیش‌نمایش طرح لبه کنگره‌ای و نقوش گل آن به‌گونه‌ای انتخاب شده تا با میوه‌خوری پایه‌دار و آجیل‌خوری هم‌خانواده هماهنگ باشد.',
      },
      {
        question: 'چطور رنگ طلاکوب در استفاده طولانی ثابت می‌ماند؟',
        answer:
          'پیشنهاد می‌شود ظرف را با ابر نرم و آب ولرم شسته و از قرار دادن در ماشین ظرف‌شویی یا استفاده از شوینده‌های ساینده خودداری کنید.',
      },
    ],
  },
  {
    id: 'crystal-fruit-bohemia',
    title: 'میوه‌خوری پایه‌دار کریستال چک حاشیه پهن طلاکوب',
    englishModel: 'Bohemia Royal Fruit Bowl',
    brandName: 'BOHEMIA',
    categoryId: 'gold-gilded',
    categoryLabel: 'کریستال طلاکوب چک',
    image: fruitBowlImg,
    gallery: [fruitBowlImg, kashkoolImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'میوه‌خوری گرد پایه‌دار با دیواره تراش‌خورده و حاشیه پهن طلاکوب گل‌برجسته ساخت چک (نمونه کاتالوگ).',
    fullDescription:
      'میوه‌خوری پایه‌دار با کاسه عمیق و حاشیه پهن مزین به نقوش اسلیمی و گل‌های برجسته طلایی که نور محیط را از میان تراش‌های ستاره‌ای کریستال بازتاب می‌دهد.',
    variants: [
      {
        id: 'fruit-gold-30',
        label: 'طلاکوب کلاسیک · قطر ۳۰ سانتی‌متر',
        colorName: 'شفاف طلاکوب',
        colorHex: '#C59632',
        optionGroupLabel: 'قطر دهانه',
        optionValue: 'قطر ۳۰ سانتی‌متر · ارتفاع ۲۲ سانتی‌متر',
        price: 13500000,
        originalPrice: 15200000,
        stock: 9,
        image: fruitBowlImg,
      },
      {
        id: 'fruit-champagne-33',
        label: 'شامپاینی طلاکوب · قطر ۳۳ سانتی‌متر',
        colorName: 'شامپاینی طلایی',
        colorHex: '#B4842C',
        optionGroupLabel: 'قطر دهانه',
        optionValue: 'قطر ۳۳ سانتی‌متر · سایز ضیافت',
        price: 15400000,
        stock: 5,
        image: fruitBowlImg,
      },
    ],
    specs: [
      { label: 'کشور مبدأ', value: 'جمهوری چک' },
      { label: 'نوع تزئین', value: 'حاشیه پهن طلاکوب برجسته در دهانه و کفه پایه' },
      { label: 'ابعاد نمونه', value: 'قطر ۳۰ تا ۳۳ سانتی‌متر · کاسه عمیق' },
      { label: 'مناسب برای', value: 'پذیرایی رسمی، میز ناهارخوری و جهیزیه' },
    ],
    faqs: [
      {
        question: 'وزن و پایداری پایه این میوه‌خوری چگونه است؟',
        answer:
          'پایه پهن و کفه طلاکوب‌شده تعادل بسیار خوبی برای سرو میوه‌های فصل فراهم می‌کند (مشخصات نمونه).',
      },
    ],
  },
  {
    id: 'crystal-candy-floral',
    title: 'شکلات‌خوری دردار پایه‌دار گل‌برجسته چندرنگ آلیش چک',
    englishModel: 'Ales Floral Bonbonniere',
    brandName: 'Aleš Zveřina',
    categoryId: 'raised-floral',
    categoryLabel: 'گل‌برجسته و میناکاری',
    image: candyDishImg,
    gallery: [candyDishImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شکلات‌خوری دردار پایه‌دار با نوار طلاکوب و گل‌های برجسته دست‌ساز چندرنگ ساخت چک (نمونه).',
    fullDescription:
      'این شکلات‌خوری یا بونبونیر دردار با سرپوش قله‌ای تراش‌خورده و دسته‌گل‌های برجسته میناکاری در کنار نوار طلایی، از چشم‌گیرترین اقلام کلکسیون جهیزیه و هدیه است.',
    variants: [
      {
        id: 'candy-rose-18',
        label: 'گل‌برجسته رز و آبی · قطر ۱۸ سانتی‌متر',
        colorName: 'گل‌برجسته چندرنگ',
        colorHex: '#B91C2E',
        optionGroupLabel: 'سایز و لعاب',
        optionValue: 'قطر ۱۸ سانتی‌متر · ارتفاع ۲۴ سانتی‌متر',
        price: 8900000,
        originalPrice: 9800000,
        stock: 11,
        image: candyDishImg,
      },
      {
        id: 'candy-gold-18',
        label: 'طلاکوب سفید ساده · قطر ۱۸ سانتی‌متر',
        colorName: 'طلاکوب و سفید',
        colorHex: '#C59632',
        optionGroupLabel: 'سایز و لعاب',
        optionValue: 'قطر ۱۸ سانتی‌متر · طرح کلاسیک',
        price: 8200000,
        stock: 6,
        image: candyDishImg,
      },
    ],
    specs: [
      { label: 'طراحی و ساخت', value: 'سبک آلیش / بوهمیا جمهوری چک' },
      { label: 'جزئیات هنری', value: 'نقوش گل‌برجسته دست‌ساز + نوار اسلیمی طلایی' },
      { label: 'نوع درپوش', value: 'درپوش کریستال تراش‌خورده با قبه مخروطی' },
      { label: 'مورد استفاده', value: 'سرو شکلات، نقل، گز و چیدمان ویترین' },
    ],
    faqs: [
      {
        question: 'آیا گل‌های برجسته با شست‌وشوی ملایم آسیب می‌بینند؟',
        answer:
          'لعاب گل‌برجسته در کوره تثبیت شده است، اما برای ماندگاری همیشگی فقط با آب ولرم و دستمال نرم تمیز شود.',
      },
    ],
  },
  {
    id: 'crystal-tea-service',
    title: 'سرویس چای‌خوری و قندان کریستال طلاکوب ۱۸ پارچه چک',
    englishModel: 'Bohemia Tea Service 18pc',
    brandName: 'Peter Crystal',
    categoryId: 'luxury-sets',
    categoryLabel: 'سرویس‌های کریستال لوکس',
    image: teaServiceImg,
    gallery: [teaServiceImg, pitcherSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست کامل فنجان، نعلبکی، قندان دردار و شکرریز کریستال طلاکوب مناسب پذیرایی و جهیزیه (نمونه).',
    fullDescription:
      'سرویس چای‌خوری ۶ نفره شامل ۶ فنجان پایه‌دار، ۶ نعلبکی هم‌طرح، قندان دردار و شکرریز دسته‌دار با حاشیه طلاکوب ظریف و نقوش توری طلایی روی بدنه شفاف کریستال.',
    variants: [
      {
        id: 'tea-18pc-gold',
        label: 'سرویس ۱۸ پارچه · طلاکوب کامل',
        colorName: 'شفاف طلاکوب',
        colorHex: '#C59632',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۸ پارچه (۶ نفره + قندان و شکرریز)',
        price: 19600000,
        originalPrice: 22000000,
        stock: 7,
        image: teaServiceImg,
      },
      {
        id: 'tea-12pc-gold',
        label: 'ست ۱۲ پارچه · فنجان و نعلبکی',
        colorName: 'شفاف طلاکوب',
        colorHex: '#B4842C',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۲ پارچه (۶ فنجان + ۶ نعلبکی)',
        price: 14200000,
        stock: 5,
        image: teaServiceImg,
      },
    ],
    specs: [
      { label: 'مجموعه برند', value: 'پخش تخصصی پیتر کریستال / بوهمیا' },
      { label: 'اجزای سرویس کامل', value: '۶ فنجان + ۶ نعلبکی + قندان دردار + شکرریز + قاشق' },
      { label: 'ظرفیت فنجان', value: '۱۶۰ میلی‌لیتر مناسب چای و دمنوش' },
      { label: 'بسته‌بندی', value: 'جعبه تقسیم‌بندی‌شده ایمن مناسب جهیزیه و ارسال بین‌شهری' },
    ],
    faqs: [
      {
        question: 'آیا امکان تهیه ست ۱۲ نفره برای تالار یا خانواده پرجمعیت وجود دارد؟',
        answer:
          'در این پیش‌نمایش می‌توانید با افزایش تعداد در سبد خرید، سفارش ۲ ست ۶ نفره (معادل ۱۲ نفره) را شبیه‌سازی کنید.',
      },
    ],
  },
  {
    id: 'crystal-vase-egermann',
    title: 'گلدان دکوری کریستال یاقوتی طلاکوب اگرمن چک',
    englishModel: 'Egermann Ruby Gold Vase',
    brandName: 'Egermann',
    categoryId: 'decorative',
    categoryLabel: 'ظروف دکوری و تزئینی',
    image: vasePairImg,
    gallery: [vasePairImg, decanterSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کلکسیونی',
    bestSellerRank: 5,
    shortDescription:
      'گلدان یاقوتی تراش‌خورده با مدالیون گل‌دار طلاکوب و لبه کنگره‌ای به سبک اصیل اگرمن چک (نمونه).',
    fullDescription:
      'اثر شاخص دکوری از خانواده اگرمن جمهوری چک با ترکیب شیشه سرخ یاقوتی، پنجره‌های تراش‌خورده شفاف و مدالیون مرکزی مزین به نقوش طلاکوب باروک.',
    variants: [
      {
        id: 'vase-ruby-30',
        label: 'یاقوتی طلاکوب · ارتفاع ۳۰ سانتی‌متر',
        colorName: 'یاقوتی اگرمن',
        colorHex: '#991525',
        optionGroupLabel: 'ارتفاع گلدان',
        optionValue: 'ارتفاع ۳۰ سانتی‌متر · دهانه کنگره‌ای',
        price: 12400000,
        originalPrice: 13900000,
        stock: 6,
        image: vasePairImg,
      },
      {
        id: 'vase-ruby-36',
        label: 'یاقوتی طلاکوب · ارتفاع ۳۶ سانتی‌متر',
        colorName: 'یاقوتی اگرمن',
        colorHex: '#7F1D1D',
        optionGroupLabel: 'ارتفاع گلدان',
        optionValue: 'ارتفاع ۳۶ سانتی‌متر · سایز کنسول',
        price: 15800000,
        stock: 3,
        image: vasePairImg,
      },
    ],
    specs: [
      { label: 'اصالت سبک', value: 'اگرمن (Egermann) — جمهوری چک' },
      { label: 'تکنیک رنگ و طلا', value: 'پوشش یاقوتی حرارتی + قلم‌زنی و حکاکی طلایی' },
      { label: 'ارتفاع', value: '۳۰ یا ۳۶ سانتی‌متر (برحسب نسخه انتخابی)' },
      { label: 'مکان پیشنهادی', value: 'روی آینه کنسول، میز جلو مبلی و ویترین' },
    ],
    faqs: [
      {
        question: 'آیا این گلدان قابلیت چیدمان به‌صورت جفت کنار آینه کنسول را دارد؟',
        answer: 'بله، در فروشگاه‌های دکوری معمولاً به‌صورت جفت در دو طرف کنسول استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'crystal-pastry-twotier',
    title: 'شیرینی‌خوری دو طبقه کریستال چک دسته طلایی',
    englishModel: 'Bohemia 2-Tier Pastry Stand',
    brandName: 'TEM',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: pastryStandSvg,
    gallery: [pastryStandSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شیرینی‌خوری دو طبقه با بشقاب‌های کریستال حاشیه طلاکوب و ستون فلزی برنجی طلایی (نمونه).',
    fullDescription:
      'شیرینی‌خوری دو طبقه با طراحی متعادل برای سرو شیرینی، تارت و فینگرفود در مهمانی‌های رسمی، همراه با دسته حلقه‌ای طلایی در بالا برای جابه‌جایی آسان.',
    variants: [
      {
        id: 'pastry-gold-std',
        label: 'طلاکوب کلاسیک · دو طبقه',
        colorName: 'طلایی و شفاف',
        colorHex: '#C59632',
        optionGroupLabel: 'تعداد طبقات',
        optionValue: '۲ طبقه (بشقاب ۲۶ و ۲۰ سانتی‌متر)',
        price: 9400000,
        originalPrice: 10500000,
        stock: 10,
        image: pastryStandSvg,
      },
      {
        id: 'pastry-floral-2tier',
        label: 'طرح گل‌برجسته · دو طبقه',
        colorName: 'گل‌برجسته قرمز و طلایی',
        colorHex: '#B91C2E',
        optionGroupLabel: 'تعداد طبقات',
        optionValue: '۲ طبقه · نگین گل‌برجسته',
        price: 10300000,
        stock: 5,
        image: pastryStandSvg,
      },
    ],
    specs: [
      { label: 'قطر سینی پایینی', value: '۲۶ سانتی‌متر' },
      { label: 'قطر سینی بالایی', value: '۲۰ سانتی‌متر' },
      { label: 'جنس ستون میانی', value: 'آلیاژ برنج با آبکاری طلایی ثابت' },
      { label: 'بسته‌بندی', value: 'قطعات مجزا با مونتاژ سریع و بدون ابزار' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-nut-floral',
    title: 'آجیل‌خوری پایه‌دار کریستال گل‌برجسته حاشیه کنگره‌ای',
    englishModel: 'Bohemia Raised-Floral Nut Bowl',
    brandName: 'BOHEMIA',
    categoryId: 'raised-floral',
    categoryLabel: 'گل‌برجسته و میناکاری',
    image: nutBowlSvg,
    gallery: [nutBowlSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'آجیل‌خوری پایه‌دار گرد با مدالیون گل‌برجسته چندرنگ و لبه کنگره‌ای طلاکوب ساخت چک (نمونه).',
    fullDescription:
      'گزینه محبوب برای چیدمان نوروز و پذیرایی‌های رسمی که ترکیب کریستال الماسی، لبه طلاکوب موج‌دار و گل‌برجسته ظریف را در ارتفاعی ایده‌آل به نمایش می‌گذارد.',
    variants: [
      {
        id: 'nut-bowl-24',
        label: 'سایز استاندارد · قطر ۲۴ سانتی‌متر',
        colorName: 'گل‌برجسته و طلاکوب',
        colorHex: '#1E3A8A',
        optionGroupLabel: 'ابعاد',
        optionValue: 'قطر ۲۴ سانتی‌متر · ارتفاع ۱۸ سانتی‌متر',
        price: 7850000,
        originalPrice: 8700000,
        stock: 14,
        image: nutBowlSvg,
      },
    ],
    specs: [
      { label: 'سبک تزئین', value: 'گل‌برجسته میناکاری + نوار طلاکوب کنگره‌ای' },
      { label: 'قطر دهانه', value: '۲۴ سانتی‌متر' },
      { label: 'هماهنگی ست', value: 'هم‌طرح با کشکول و شکلات‌خوری‌های چک' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-pitcher-set',
    title: 'سرویس پارچ و لیوان پایه‌دار کریستال طلاکوب ۷ پارچه',
    englishModel: 'Peter Gold Pitcher & Goblets',
    brandName: 'Peter Crystal',
    categoryId: 'luxury-sets',
    categoryLabel: 'سرویس‌های کریستال لوکس',
    image: pitcherSetSvg,
    gallery: [pitcherSetSvg, teaServiceImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست ۷ پارچه شامل یک عدد پارچ دسته‌طلایی و ۶ عدد جام پایه‌دار با نوار طلاکوب (نمونه).',
    fullDescription:
      'سرویس شربت‌خوری و آب‌خوری مناسب میز ناهارخوری و پذیرایی رسمی؛ دارای پارچ خوش‌دست با لبه باریک ضدچکه و شش جام هم‌طرح.',
    variants: [
      {
        id: 'pitcher-7pc-gold',
        label: 'ست ۷ پارچه طلاکوب',
        colorName: 'شفاف و طلایی',
        colorHex: '#C59632',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۱ پارچ ۱.۵ لیتری + ۶ جام پایه‌دار',
        price: 11900000,
        stock: 9,
        image: pitcherSetSvg,
      },
    ],
    specs: [
      { label: 'گنجایش پارچ', value: '۱.۵ لیتر' },
      { label: 'تعداد لیوان', value: '۶ عدد جام پایه‌دار ۲۵۰ میلی‌لیتری' },
      { label: 'بخش تزئین', value: 'نوار طلاکوب روی بدنه، لبه و کفه پایه' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-candlestick-pair',
    title: 'شمعدان جفتی کریستال بوهیما با حباب طلاکوب',
    englishModel: 'Bohemia Hurricane Candlesticks',
    brandName: 'BOHEMIA',
    categoryId: 'decorative',
    categoryLabel: 'ظروف دکوری و تزئینی',
    image: candlestickSvg,
    gallery: [candlestickSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'یک جفت شمعدان پایه‌بلند کریستال همراه با لاله حباب‌دار و حلقه‌های طلایی (نمونه).',
    fullDescription:
      'جفت شمعدان مجلسی برای تکمیل سفره عقد، میز ناهارخوری و بالای شومینه یا کنسول که بازتاب گرم نور شمع را در کریستال تراش‌خورده دوچندان می‌کند.',
    variants: [
      {
        id: 'candlestick-pair-34',
        label: 'جفت شمعدان · ارتفاع ۳۴ سانتی‌متر',
        colorName: 'شفاف طلایی',
        colorHex: '#C59632',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'جفت ۲ عددی همراه لاله کریستال',
        price: 10800000,
        originalPrice: 12000000,
        stock: 7,
        image: candlestickSvg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۱ جفت (۲ عدد شمعدان کامل با لاله)' },
      { label: 'ارتفاع کل', value: '۳۴ سانتی‌متر' },
      { label: 'مناسب برای', value: 'چیدمان کنسول، جهیزیه و سفره‌های تشریفاتی' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-decanter-egermann',
    title: 'تنگ دکوری دردار یاقوتی اگرمن با مدالیون طلاکوب',
    englishModel: 'Egermann Ruby Decanter',
    brandName: 'Egermann',
    categoryId: 'decorative',
    categoryLabel: 'ظروف دکوری و تزئینی',
    image: decanterSvg,
    gallery: [decanterSvg, vasePairImg],
    hasVariants: false,
    shortDescription:
      'تنگ کلکسیونی کریستال یاقوتی با درپوش الماسی و مدالیون حکاکی‌شده طلاکوب ساخت چک (نمونه).',
    fullDescription:
      'تنگ تزئینی دردار از خط کلاسیک اگرمن با درپوش سنباده‌خورده دقیق و نقش اسلیمی طلایی که در ویترین یا کنار جفت گلدان یاقوتی جلوه‌ای کم‌نظیر دارد.',
    variants: [
      {
        id: 'decanter-ruby-std',
        label: 'یاقوتی طلاکوب · ارتفاع ۳۳ سانتی‌متر',
        colorName: 'یاقوتی اگرمن',
        colorHex: '#991525',
        optionGroupLabel: 'گنجایش',
        optionValue: '۷۵۰ میلی‌لیتر · همراه درپوش کریستال',
        price: 9600000,
        stock: 6,
        image: decanterSvg,
      },
    ],
    specs: [
      { label: 'سبک ساخت', value: 'اگرمن جمهوری چک' },
      { label: 'ارتفاع با درپوش', value: '۳۳ سانتی‌متر' },
      { label: 'تزئین بدنه', value: 'مدالیون بیضی طلاکوب + طوق طلایی گردن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
