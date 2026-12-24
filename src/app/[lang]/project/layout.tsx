import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { LandingLayout } from '../_home/landing-layout';
import '../_home/home.css';
import './project.css';

export default async function Layout({ children, params }: LayoutProps<'/[lang]/project'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <LandingLayout lang={lang} active="project" path="/project" className="project-hub">
      {children}
    </LandingLayout>
  );
}
