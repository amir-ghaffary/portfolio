import { Suspense, lazy, useEffect, useState } from 'react';
import type { Language, PageId, ProjectItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AboutView } from './components/AboutView';
const SkillsView = lazy(() => import('./components/SkillsView').then((m) => ({ default: m.SkillsView })));
const ProjectsView = lazy(() => import('./components/ProjectsView').then((m) => ({ default: m.ProjectsView })));
const ExperienceView = lazy(() => import('./components/ExperienceView').then((m) => ({ default: m.ExperienceView })));
const ContactView = lazy(() => import('./components/ContactView').then((m) => ({ default: m.ContactView })));
const ResumeModal = lazy(() => import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })));
const ProjectSandboxModal = lazy(() => import('./components/ProjectSandboxModal').then((m) => ({ default: m.ProjectSandboxModal })));
const PAGES: PageId[] = ['about', 'skills', 'projects', 'experience', 'contact'];
export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('about');
  const [language, setLanguage] = useState<Language>('fa');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [sandboxProject, setSandboxProject] = useState<ProjectItem | null>(null);
  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (PAGES.includes(hash)) setCurrentPage(hash);
    };
    onHash(); window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const navigate = (page: PageId) => { setCurrentPage(page); window.location.hash = page; window.scrollTo({ top: 0 }); };
  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  };
  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        {language === 'fa' ? 'پرش به محتوا' : 'Skip to content'}
      </a>
      <Header currentPage={currentPage} onNavigate={navigate} language={language} onLanguageChange={changeLanguage} onOpenCvModal={() => setIsCvModalOpen(true)} />
      <main id="main" className="mx-auto w-full max-w-[1280px] flex-1 px-margin-mobile pt-28 md:pt-16 lg:px-margin">
        <Suspense fallback={<p className="py-16 text-on-surface-variant">{language === 'fa' ? 'در حال بارگذاری…' : 'Loading…'}</p>}>
          {currentPage === 'about' && <AboutView onNavigate={navigate} language={language} />}
          {currentPage === 'skills' && <SkillsView language={language} />}
          {currentPage === 'projects' && <ProjectsView language={language} onOpenProjectSandbox={setSandboxProject} />}
          {currentPage === 'experience' && <ExperienceView language={language} />}
          {currentPage === 'contact' && <ContactView language={language} />}
        </Suspense>
      </main>
      <Footer language={language} />
      <Suspense fallback={null}>
        {isCvModalOpen && <ResumeModal isOpen onClose={() => setIsCvModalOpen(false)} defaultLang={language} />}
        {sandboxProject && <ProjectSandboxModal project={sandboxProject} language={language} onClose={() => setSandboxProject(null)} />}
      </Suspense>
    </div>
  );
}
