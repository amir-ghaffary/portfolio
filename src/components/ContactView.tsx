import { Github, Moon } from 'lucide-react';
import type { Language } from '../types';
import { GITHUB_URL } from '../data/portfolioData';
export function ContactView({ language }: { language: Language; onOpenCvModal?: (l?: Language) => void }) {
  const fa = language === 'fa';
  return (
    <section className="py-10 lg:py-16">
      <h1 className="font-headline-lg text-on-surface">{fa ? 'تماس' : 'Contact'}</h1>
      <p className="mt-3 max-w-2xl font-body-lg text-on-surface-variant">
        {fa ? 'برای همکاری یا گفت‌وگو دربارهٔ پروژه‌ها، از گیت‌هاب در دسترس‌ام:' : 'For collaboration or talking about projects, reach me on GitHub:'}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container p-5 hover:border-primary">
          <Github size={26} className="text-primary" aria-hidden />
          <span><span className="block font-label-md text-on-surface">GitHub</span><span className="text-sm text-on-surface-variant" dir="ltr">github.com/amir-ghaffary</span></span>
        </a>
        <a href="https://dreamy-to-do.vercel.app" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container p-5 hover:border-primary">
          <Moon size={26} className="text-primary" aria-hidden />
          <span><span className="block font-label-md text-on-surface">Dreamy To-Do</span><span className="text-sm text-on-surface-variant" dir="ltr">dreamy-to-do.vercel.app</span></span>
        </a>
      </div>
    </section>
  );
}
