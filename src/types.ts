export type PageId = 'about' | 'skills' | 'projects' | 'experience' | 'contact';
export type Language = 'en' | 'fa';
export interface ProjectItem {
  id: string; titleEn: string; titleFa: string; badgeEn: string; badgeFa: string;
  summaryEn: string; summaryFa: string; featuresEn: string[]; featuresFa: string[];
  techStack: string[]; gradient: string; demoUrl?: string; githubUrl: string;
}
