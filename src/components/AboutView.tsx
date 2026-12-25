import { ArrowLeft, ArrowRight, Github, Moon, ShieldCheck, Smartphone } from 'lucide-react';
import type { Language, PageId } from '../types';
import { GITHUB_URL, PROJECTS_DATA } from '../data/portfolioData';
export function AboutView({ onNavigate, language }: { onNavigate: (p: PageId) => void; language: Language; onOpenCvModal?: () => void }) {
  const fa = language === 'fa'; const Arrow = fa ? ArrowLeft : ArrowRight; const dreamy = PROJECTS_DATA[0];
  return (
    <section className="py-10 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-sm text-primary">
            <Smartphone size={16} aria-hidden />{fa ? 'موبایل‌محور · فارسی · PWA' : 'Mobile-first · Persian · PWA'}
          </p>
          <h1 className="font-headline-xl text-on-surface">{fa ? 'امیرحسین غفاری' : 'Amirhossein Ghaffary'}</h1>
          <p className="mt-2 font-headline-md text-primary">{fa ? 'توسعه‌دهندهٔ فرانت‌اند' : 'Frontend Developer'}</p>
          <p className="mt-5 max-w-xl font-body-lg text-on-surface-variant">
            {fa ? 'با React، TypeScript، Vite و Tailwind رابط‌های سریع و ریسپانسیو می‌سازم؛ با تمرکز روی تجربهٔ موبایل و رابط فارسی راست‌چین. پروژهٔ اصلی‌ام Dreamy To-Do است، اپلیکیشن مدیریت کار و تقویم شمسی که ایده‌اش از خودم بود.'
                : 'I build fast, responsive interfaces with React, TypeScript, Vite and Tailwind, focusing on mobile experience and Persian RTL design. My main project is Dreamy To-Do, a task manager and Jalali calendar app that started as my own idea.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => onNavigate('projects')} className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-on-primary">
              {fa ? 'دیدن پروژه‌ها' : 'View projects'}<Arrow size={18} aria-hidden />
            </button>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-outline-variant px-5 py-3 text-on-surface hover:border-primary">
              <Github size={18} aria-hidden />GitHub
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-on-surface-variant">
            <ShieldCheck size={16} className="text-secondary" aria-hidden />
            {fa ? 'در کنار فرانت‌اند، در حال یادگیری تست نفوذ وب هستم.' : 'Alongside frontend, I am learning web penetration testing.'}
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-outline-variant/50 bg-surface-container">
          <img src="/profile.jpg" alt={fa ? 'عکس امیرحسین غفاری' : 'Photo of Amirhossein Ghaffary'} width={480} height={860} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top" />
          <div className="p-5" style={{ background: dreamy.gradient }}>
            <p className="flex items-center gap-2 font-label-md text-white"><Moon size={18} aria-hidden />Dreamy To-Do</p>
            <p className="mt-1 text-sm text-white/85">{fa ? 'مدیریت کار و تقویم شمسی — زنده روی dreamy-to-do.vercel.app' : 'Task manager & Jalali calendar — live at dreamy-to-do.vercel.app'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
