// All site copy lives here. Links inside `intro` are plain HTML; {resume} becomes the résumé URL.
import type { ImageMetadata } from 'astro';
import kooshi from './assets/kooshi-medium.png';
import hamgozar from './assets/hamgozar-medium.png';
import sarzarb from './assets/football360-sarzarb.png';
import asroon from './assets/asroon-medium.png';

export type Locale = 'en' | 'fa';

export const caseUrls = {
  kooshi: 'https://medium.com/@Arashdma/i-asked-where-my-money-went-three-days-later-it-was-an-app-e9ca4f3fae4c',
  hamgozar: 'https://medium.com/@Arashdma/hamgozar-turning-phone-based-mall-services-into-a-trackable-operations-platform-5f6df3fb73c7',
  sarzarb: 'https://medium.com/@Arashdma/sarzarb-designing-football-360s-short-form-video-experience-18ea75b792d3',
  asroon: 'https://medium.com/design-bootcamp/case-study-redesigning-the-plp-to-increase-the-clarity-in-pricing-277079999363',
};

interface Copy {
  name: string;
  title: string;
  description: string;
  skip: string;
  theme: string;
  otherLanguage: string;
  intro: string[];
  work: { title: string; previous: string; next: string };
  cases: { image: ImageMetadata; href: string; title: string; summary: string; alt: string }[];
  experience: { title: string; jobs: { years: string; company: string; href?: string; role: string }[] };
  footer: { before: string; link: string };
  notFound: { text: string; home: string };
}

export const templateUrl = 'https://farsifyui.ir/market/dariush';

const karamad = 'https://karamad.com/';
const halafit = 'https://halafit.app/';
const football360 = 'https://football360.ir/';
const hamsaa = 'https://www.sb24.ir/top-clients/top-service/e-banking/ubank';
const asroonSite = 'https://asroon.ir/';

export const copy: Record<Locale, Copy> = {
  en: {
    name: 'Arash DamanAfshan',
    title: 'Arash DamanAfshan | Product designer',
    description: 'Arash DamanAfshan is a product designer in Tehran with nine years of experience.',
    skip: 'Skip to content',
    theme: 'Switch between light and dark',
    otherLanguage: 'نسخه‌ی فارسی',
    intro: [
      'Hi, I’m <strong>Arash DamanAfshan</strong>, a product designer in Tehran.',
      'I started out in product design, and over nine years I’ve worked on sports, fintech, marketplace and SaaS products. These days I use AI to take a problem from its first question to a solution that’s ready to share. What matters most to me is the outcome: what actually gets better for people and for the business.',
      `I’m a product designer at <a href="${karamad}">Karamad Financial Group</a> and a co-founder of <a href="${halafit}">HalaFit</a>, where we’re making it easier for people to count calories and stick to a diet.`,
      'The best way to reach me is <a href="mailto:arashdma@gmail.com">email</a>. I’m also on <a href="https://www.linkedin.com/in/arashdma/">LinkedIn</a>, <a href="https://medium.com/@Arashdma">Medium</a> and <a href="https://dribbble.com/Arashdma">Dribbble</a>, and you can <a href="{resume}">read my résumé</a>.',
    ],
    work: { title: 'Some of my case studies', previous: 'Previous case study', next: 'Next case study' },
    cases: [
      { image: kooshi, href: caseUrls.kooshi, title: 'Kooshi', summary: 'An offline app that reads your bank statement and shows where the money went', alt: 'Kooshi’s face with round glasses, next to “Where’s my money?” in Persian and English' },
      { image: hamgozar, href: caseUrls.hamgozar, title: 'HamGozar', summary: 'Service requests for shopping malls, tracked in one place', alt: 'HamGozar’s shop-owner app on a phone' },
      { image: sarzarb, href: caseUrls.sarzarb, title: 'Sarzarb', summary: 'Short football videos for Football360', alt: 'Sarzarb on the Football360 home screen and in full screen' },
      { image: asroon, href: caseUrls.asroon, title: 'Asroon', summary: 'A price list that’s easier to compare, for a metal marketplace', alt: 'Asroon’s product list with its filters' },
    ],
    experience: {
      title: 'Experience',
      jobs: [
        { years: '2026–now', company: 'Karamad', href: karamad, role: 'Senior Product Designer' },
        { years: '2026–now', company: 'HalaFit', href: halafit, role: 'Co-founder, Product Builder' },
        { years: '2022–2026', company: 'Football360', href: football360, role: 'Senior Product Designer' },
        { years: '2021–2026', company: 'Hamsaa / Ubank', href: hamsaa, role: 'Senior Product Designer, then Product Team Lead' },
        { years: '2020–2022', company: 'Asroon / Ahangar', href: asroonSite, role: 'Product Designer' },
        { years: '2020–2021', company: 'UniPlato', role: 'Product Designer' },
        { years: '2017–2020', company: 'Purple Hachure', role: 'UI/UX Designer' },
      ],
    },
    footer: { before: 'Based on the', link: 'Dariush template by FarsifyUI' },
    notFound: { text: 'There’s no page at this address.', home: 'Go to the home page' },
  },
  fa: {
    name: 'آرش دامن‌افشان',
    title: 'آرش دامن‌افشان | طراح محصول',
    description: 'آرش دامن‌افشان، طراح محصول در تهران با ۹ سال تجربه.',
    skip: 'رفتن به محتوا',
    theme: 'تغییر حالت روشن و تیره',
    otherLanguage: 'English version',
    intro: [
      'سلام، من <strong>آرش دامن‌افشان</strong> هستم؛ طراح محصول در تهران.',
      'کارم رو با طراحی محصول شروع کردم و توی این ۹ سال روی محصول‌های ورزشی، فین‌تک، مارکت‌پلیس و SaaS کار کردم. این روزها به کمک هوش مصنوعی مسئله رو از اولین سؤال تا رسیدن به یک راه‌حل قابل ارائه جلو می‌برم. چیزی که برام مهمه نتیجه‌ست؛ این‌که آخرش واقعاً چی برای آدم‌ها و کسب‌وکار بهتر شده.',
      `الان طراح محصول <a href="${karamad}">گروه مالی کارآمد</a> هستم و در کنارش هم‌بنیان‌گذار <a href="${halafit}">HalaFit</a>؛ اونجا کمک می‌کنیم کالری‌شماری و رژیم گرفتن برای آدم‌ها آسون‌تر بشه.`,
      'بهترین راه ارتباط با من <a href="mailto:arashdma@gmail.com">ایمیله</a>. توی <a href="https://www.linkedin.com/in/arashdma/">لینکدین</a>، <a href="https://medium.com/@Arashdma">مدیوم</a> و <a href="https://dribbble.com/Arashdma">دریبل</a> هم هستم و <a href="{resume}">رزومه‌م</a> هم اینجاست.',
    ],
    work: { title: 'بعضی از کیس‌استادی‌های من', previous: 'کیس‌استادی قبلی', next: 'کیس‌استادی بعدی' },
    cases: [
      { image: kooshi, href: caseUrls.kooshi, title: 'کوشی', summary: 'اپ آفلاینی که از روی صورت‌حساب می‌گه پولت کجا رفته', alt: 'صورت کوشی با عینک گرد کنار جمله‌ی «پولم کوش؟»' },
      { image: hamgozar, href: caseUrls.hamgozar, title: 'هم‌گذر', summary: 'درخواست‌های خدمات مجتمع تجاری، همه یک‌جا و قابل پیگیری', alt: 'اپ هم‌گذر برای مغازه‌دارها روی گوشی' },
      { image: sarzarb, href: caseUrls.sarzarb, title: 'سرضرب', summary: 'ویدیوهای کوتاه فوتبالی در فوتبال ۳۶۰', alt: 'سرضرب در صفحه‌ی اصلی فوتبال ۳۶۰ و در حالت تمام‌صفحه' },
      { image: asroon, href: caseUrls.asroon, title: 'آسرون', summary: 'لیست قیمتی که راحت‌تر مقایسه می‌شه، برای بازار آهن', alt: 'لیست محصولات آسرون کنار فیلترها' },
    ],
    experience: {
      title: 'تجربه',
      jobs: [
        { years: '۲۰۲۶ تا حالا', company: 'کارآمد', href: karamad, role: 'طراح ارشد محصول' },
        { years: '۲۰۲۶ تا حالا', company: 'HalaFit', href: halafit, role: 'هم‌بنیان‌گذار و سازنده‌ی محصول' },
        { years: '۲۰۲۲–۲۰۲۶', company: 'فوتبال ۳۶۰', href: football360, role: 'طراح ارشد محصول' },
        { years: '۲۰۲۱–۲۰۲۶', company: 'همسا / یوبانک', href: hamsaa, role: 'طراح ارشد و بعد لید تیم محصول' },
        { years: '۲۰۲۰–۲۰۲۲', company: 'آسرون / آهنگر', href: asroonSite, role: 'طراح محصول' },
        { years: '۲۰۲۰–۲۰۲۱', company: 'UniPlato', role: 'طراح محصول' },
        { years: '۲۰۱۷–۲۰۲۰', company: 'Purple Hachure', role: 'طراح UI/UX' },
      ],
    },
    footer: { before: 'بر اساس', link: 'قالب داریوش از فارسی‌فای' },
    notFound: { text: 'صفحه‌ای با این آدرس نداریم.', home: 'برگشت به صفحه‌ی اصلی' },
  },
};
