import { Github, Languages, FileText } from 'lucide-react';
import type { Language, PageId } from '../types';
import { GITHUB_URL } from '../data/portfolioData';
const NAV: { id: PageId; fa: string; en: string }[] = [
  { id: 'about', fa: 'درباره', en: 'About' },
  { id: 'skills', fa: 'مهارت‌ها', en: 'Skills' },
  { id: 'projects', fa: 'پروژه‌ها', en: 'Projects' },
  { id: 'experience', fa: 'مسیر رشد', en: 'Journey' },
  { id: 'contact', fa: 'تماس', en: 'Contact' },
];
export function Header({ currentPage, onNavigate, language, onLanguageChange, onOpenCvModal }: {
  currentPage: PageId; onNavigate: (p: PageId) => void; language: Language;
  onLanguageChange: (l: Language) => void; onOpenCvModal: () => void;
}) {
  const fa = language === 'fa';
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-outline-variant/40 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-margin-mobile lg:px-margin">
        <button onClick={() => onNavigate('about')} className="flex min-w-0 items-center gap-3 text-start" aria-label={fa ? 'صفحهٔ اصلی' : 'Home'}>
          <img src="/profile.jpg" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
          <span className="min-w-0">
            <span className="block truncate font-label-md text-on-surface">{fa ? 'امیرحسین غفاری' : 'Amirhossein Ghaffary'}</span>
            <span className="block text-xs text-primary">{fa ? 'توسعه‌دهندهٔ فرانت‌اند' : 'Frontend Developer'}</span>
          </span>
        </button>
        <nav aria-label={fa ? 'ناوبری اصلی' : 'Main navigation'} className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => onNavigate(n.id)} aria-current={currentPage === n.id ? 'page' : undefined}
              className={`rounded-full px-3 py-2 text-sm transition ${currentPage === n.id ? 'bg-primary-container/30 text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
              {fa ? n.fa : n.en}
            </button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <button onClick={() => onLanguageChange(fa ? 'en' : 'fa')} className="flex items-center gap-1 rounded-full px-2 py-2 text-sm text-on-surface-variant hover:text-primary" aria-label={fa ? 'Switch to English' : 'تغییر به فارسی'}>
            <Languages size={18} aria-hidden />{fa ? 'EN' : 'فا'}
          </button>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="rounded-full p-2 text-on-surface-variant hover:text-primary" aria-label="GitHub"><Github size={20} aria-hidden /></a>
          <button onClick={onOpenCvModal} className="hidden items-center gap-1 rounded-full bg-primary px-3 py-2 text-sm font-semibold text-on-primary sm:flex">
            <FileText size={16} aria-hidden />{fa ? 'رزومه' : 'Resume'}
          </button>
        </div>
      </div>
      <nav aria-label={fa ? 'ناوبری موبایل' : 'Mobile navigation'} className="flex justify-around border-t border-outline-variant/30 md:hidden">
        {NAV.map((n) => (
          <button key={n.id} onClick={() => onNavigate(n.id)} aria-current={currentPage === n.id ? 'page' : undefined}
            className={`px-2 py-2.5 text-[13px] ${currentPage === n.id ? 'font-bold text-primary' : 'text-on-surface-variant'}`}>
            {fa ? n.fa : n.en}
          </button>
        ))}
      </nav>
    </header>
  );
}
