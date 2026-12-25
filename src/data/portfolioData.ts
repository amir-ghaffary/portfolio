import type { ProjectItem } from '../types';
export const GITHUB_URL = 'https://github.com/amir-ghaffary';
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'dreamy-to-do',
    titleEn: 'Dreamy To-Do', titleFa: 'Dreamy To-Do — مدیریت کار و تقویم شمسی',
    badgeEn: 'Main project · Live', badgeFa: 'پروژهٔ اصلی · زنده',
    summaryEn: 'A Persian, mobile-first task manager and Jalali calendar PWA. My own idea, developed with AI assistance and tested on a real phone.',
    summaryFa: 'اپلیکیشن فارسی و موبایل‌محور مدیریت کار و تقویم شمسی (PWA). ایدهٔ خودم بود؛ با کمک هوش مصنوعی توسعه داده شد و روی گوشی واقعی تست و اصلاح شد.',
    featuresEn: ['Jalali calendar with events', 'Reminders & notification center', 'Tags + Persian search', 'Backup & restore (JSON)', 'Color themes', 'Data stays on device'],
    featuresFa: ['تقویم جلالی با رویدادها', 'یادآوری و مرکز اعلان', 'برچسب و جست‌وجوی فارسی', 'پشتیبان‌گیری و بازیابی JSON', 'تم‌های رنگی', 'داده فقط روی دستگاه'],
    techStack: ['React 19', 'Vite', 'JavaScript', 'PWA', 'RTL CSS'],
    gradient: 'linear-gradient(135deg,#171329,#3b2a63 55%,#c7a0f4)',
    demoUrl: 'https://dreamy-to-do.vercel.app',
    githubUrl: 'https://github.com/amir-ghaffary/dreamy-to-do-design-locked-lavender',
  },
  {
    id: 'nexora-store',
    titleEn: 'Nexora Store', titleFa: 'Nexora Store — فروشگاه دمو',
    badgeEn: 'Demo project', badgeFa: 'پروژهٔ دمو',
    summaryEn: 'A demo shop idea built with TypeScript.',
    summaryFa: 'ایدهٔ یک فروشگاه دمو، ساخته‌شده با TypeScript.',
    featuresEn: ['Demo storefront', 'TypeScript codebase'],
    featuresFa: ['ویترین فروشگاه دمو', 'کدبیس TypeScript'],
    techStack: ['TypeScript'],
    gradient: 'linear-gradient(135deg,#0f2a2e,#14532d 55%,#4edea3)',
    githubUrl: 'https://github.com/amir-ghaffary/nexora-store',
  },
];
export const SKILLS = [
  { name: 'React', fa: 'رابط کاربری کامپوننت‌محور', en: 'Component-based UI' },
  { name: 'TypeScript', fa: 'کد تایپ‌امن و قابل نگهداری', en: 'Type-safe, maintainable code' },
  { name: 'Vite', fa: 'بیلد سریع و تجربهٔ توسعهٔ روان', en: 'Fast builds, smooth DX' },
  { name: 'Tailwind CSS', fa: 'استایل‌دهی سریع و ریسپانسیو', en: 'Fast, responsive styling' },
  { name: 'PWA', fa: 'اپ نصب‌شدنی روی گوشی، آفلاین‌پذیر', en: 'Installable, offline-capable apps' },
  { name: 'RTL / Persian UI', fa: 'رابط فارسی راست‌چین و تقویم جلالی', en: 'Persian RTL interfaces, Jalali calendar' },
];
