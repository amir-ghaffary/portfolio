import { ExternalLink, Github } from 'lucide-react';
import type { Language, ProjectItem } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
export function ProjectsView({ language, onOpenProjectSandbox }: { onNavigate?: unknown; language: Language; onOpenProjectSandbox: (p: ProjectItem) => void }) {
  const fa = language === 'fa';
  return (
    <section className="py-10 lg:py-16">
      <h1 className="font-headline-lg text-on-surface">{fa ? 'پروژه‌ها' : 'Projects'}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {PROJECTS_DATA.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-3xl border border-outline-variant/50 bg-surface-container">
            <button onClick={() => onOpenProjectSandbox(p)} className="block w-full text-start" aria-label={`${fa ? 'جزئیات' : 'Details'}: ${fa ? p.titleFa : p.titleEn}`}>
              <div className="flex h-44 items-end p-5" style={{ background: p.gradient }} role="img" aria-label={fa ? p.titleFa : p.titleEn}>
                <span className="rounded-full bg-black/45 px-3 py-1 text-sm font-semibold text-white">{fa ? p.badgeFa : p.badgeEn}</span>
              </div>
            </button>
            <div className="p-5">
              <h2 className="font-headline-sm text-on-surface">{fa ? p.titleFa : p.titleEn}</h2>
              <p className="mt-2 text-on-surface-variant">{fa ? p.summaryFa : p.summaryEn}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={fa ? 'تکنولوژی‌ها' : 'Tech stack'}>
                {p.techStack.map((t) => <li key={t} dir="ltr" className="rounded-full bg-surface-container-high px-3 py-1 text-xs text-primary">{t}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary"><ExternalLink size={15} aria-hidden />{fa ? 'نسخهٔ زنده' : 'Live demo'}</a>}
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-outline-variant px-4 py-2 text-sm text-on-surface hover:border-primary"><Github size={15} aria-hidden />GitHub</a>
                <button onClick={() => onOpenProjectSandbox(p)} className="rounded-full px-3 py-2 text-sm text-primary">{fa ? 'جزئیات بیشتر' : 'More details'}</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
