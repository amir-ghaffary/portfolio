import type { Language } from '../types';
import { Modal } from './Modal';
import { PROJECTS_DATA, SKILLS } from '../data/portfolioData';
export function ResumeModal({ isOpen, onClose, defaultLang }: { isOpen: boolean; onClose: () => void; defaultLang: Language }) {
  if (!isOpen) return null;
  const fa = defaultLang === 'fa';
  return (
    <Modal title={fa ? 'رزومه — امیرحسین غفاری' : 'Resume — Amirhossein Ghaffary'} onClose={onClose}>
      <div dir={fa ? 'rtl' : 'ltr'}>
        <p className="font-headline-sm text-primary">{fa ? 'توسعه‌دهندهٔ فرانت‌اند' : 'Frontend Developer'}</p>
        <p className="mt-2 text-on-surface-variant" dir="ltr">github.com/amir-ghaffary</p>
        <h3 className="mt-6 font-label-md text-on-surface">{fa ? 'مهارت‌ها' : 'Skills'}</h3>
        <p className="mt-1 text-on-surface-variant">{SKILLS.map((s) => s.name).join(' · ')}</p>
        <h3 className="mt-6 font-label-md text-on-surface">{fa ? 'پروژه‌ها' : 'Projects'}</h3>
        <ul className="mt-2 space-y-3">
          {PROJECTS_DATA.map((p) => (
            <li key={p.id}><span className="font-semibold text-on-surface">{fa ? p.titleFa : p.titleEn}</span>
              <span className="block text-sm text-on-surface-variant">{fa ? p.summaryFa : p.summaryEn}</span></li>
          ))}
        </ul>
        <p className="mt-6 text-on-surface-variant">{fa ? 'در حال یادگیری تست نفوذ وب.' : 'Currently learning web penetration testing.'}</p>
      </div>
    </Modal>
  );
}
