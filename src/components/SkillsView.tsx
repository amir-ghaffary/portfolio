import type { Language, PageId } from '../types';
import { SKILLS } from '../data/portfolioData';
export function SkillsView({ language }: { onNavigate?: (p: PageId) => void; language: Language }) {
  const fa = language === 'fa';
  return (
    <section className="py-10 lg:py-16">
      <h1 className="font-headline-lg text-on-surface">{fa ? 'مهارت‌ها' : 'Skills'}</h1>
      <p className="mt-3 max-w-2xl font-body-lg text-on-surface-variant">
        {fa ? 'ابزارهایی که در پروژه‌های واقعی‌ام استفاده می‌کنم:' : 'The tools I use in my real projects:'}
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s) => (
          <li key={s.name} className="rounded-2xl border border-outline-variant/50 bg-surface-container p-5">
            <h2 className="font-headline-sm text-primary" dir="ltr">{s.name}</h2>
            <p className="mt-2 text-on-surface-variant">{fa ? s.fa : s.en}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 rounded-2xl border border-secondary/40 bg-surface-container p-5 text-on-surface-variant">
        {fa ? 'در حال یادگیری: تست نفوذ وب (Web Penetration Testing) — به‌صورت دفاعی و در محیط آزمایشگاهی.' : 'Currently learning: web penetration testing, defensively and in lab environments.'}
      </p>
    </section>
  );
}
