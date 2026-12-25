import { Github } from 'lucide-react';
import type { Language, PageId } from '../types';
import { GITHUB_URL } from '../data/portfolioData';
export function Footer({ language }: { onNavigate?: (p: PageId) => void; language: Language }) {
  const fa = language === 'fa';
  return (
    <footer className="border-t border-outline-variant/40 py-8">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-margin-mobile lg:px-margin">
        <p className="text-sm text-on-surface-variant">
          © {new Date().getFullYear()} {fa ? 'امیرحسین غفاری' : 'Amirhossein Ghaffary'} · React + TypeScript + Vite
        </p>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary">
          <Github size={18} aria-hidden /> github.com/amir-ghaffary
        </a>
      </div>
    </footer>
  );
}
