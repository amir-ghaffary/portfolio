import type { Language, PageId } from '../types';
const STEPS = [
  { faT: 'شروع با فرانت‌اند', enT: 'Starting with frontend', fa: 'یادگیری HTML، CSS و JavaScript و ساخت اولین صفحه‌ها.', en: 'Learning HTML, CSS and JavaScript and building my first pages.' },
  { faT: 'React و TypeScript', enT: 'React & TypeScript', fa: 'ساخت رابط‌های کامپوننت‌محور با React، Vite و Tailwind.', en: 'Building component-based interfaces with React, Vite and Tailwind.' },
  { faT: 'Dreamy To-Do', enT: 'Dreamy To-Do', fa: 'ایدهٔ خودم را به یک PWA واقعی تبدیل کردم: تقویم جلالی، یادآوری، برچسب و جست‌وجوی فارسی و پشتیبان‌گیری؛ با کمک هوش مصنوعی و تست روی گوشی واقعی.', en: 'I turned my own idea into a real PWA: Jalali calendar, reminders, tags, Persian search and backup; developed with AI assistance and tested on a real phone.' },
  { faT: 'حالا: امنیت وب', enT: 'Now: web security', fa: 'در حال یادگیری تست نفوذ وب هستم تا محصول‌های امن‌تری بسازم.', en: 'I am learning web penetration testing to build safer products.' },
];
export function ExperienceView({ language }: { onNavigate?: (p: PageId) => void; language: Language; onOpenCvModal?: () => void }) {
  const fa = language === 'fa';
  return (
    <section className="py-10 lg:py-16">
      <h1 className="font-headline-lg text-on-surface">{fa ? 'مسیر رشد' : 'My journey'}</h1>
      <ol className="mt-8 space-y-4">
        {STEPS.map((s, i) => (
          <li key={s.enT} className="flex gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container p-5">
            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container/30 font-bold text-primary">{i + 1}</span>
            <div><h2 className="font-headline-sm text-on-surface">{fa ? s.faT : s.enT}</h2>
            <p className="mt-1 text-on-surface-variant">{fa ? s.fa : s.en}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
