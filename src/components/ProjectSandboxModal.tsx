import { Check, ExternalLink, Github } from 'lucide-react';
import type { Language, ProjectItem } from '../types';
import { Modal } from './Modal';
export function ProjectSandboxModal({ project, language, onClose }: { project: ProjectItem | null; language: Language; onClose: () => void }) {
  if (!project) return null;
  const fa = language === 'fa';
  return (
    <Modal title={fa ? project.titleFa : project.titleEn} onClose={onClose}>
      <div className="mb-5 h-36 rounded-2xl" style={{ background: project.gradient }} role="img" aria-label={fa ? project.titleFa : project.titleEn} />
      <p className="text-on-surface-variant">{fa ? project.summaryFa : project.summaryEn}</p>
      <ul className="mt-4 space-y-2">
        {(fa ? project.featuresFa : project.featuresEn).map((f) => (
          <li key={f} className="flex items-center gap-2 text-on-surface"><Check size={17} className="shrink-0 text-secondary" aria-hidden />{f}</li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((t) => <li key={t} dir="ltr" className="rounded-full bg-surface-container-high px-3 py-1 text-xs text-primary">{t}</li>)}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary"><ExternalLink size={15} aria-hidden />{fa ? 'نسخهٔ زنده' : 'Live demo'}</a>}
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-outline-variant px-4 py-2 text-sm text-on-surface"><Github size={15} aria-hidden />GitHub</a>
      </div>
    </Modal>
  );
}
