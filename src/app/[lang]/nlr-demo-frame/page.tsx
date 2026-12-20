import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { isLocale } from '@/lib/i18n';
import { NarraLeafReactPlayerFrame } from './player-frame';

type NarraLeafReactFramePageProps = {
  searchParams: Promise<{ demo?: string }>;
  params: Promise<{
    lang: string;
  }>;
};

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NarraLeafReactFramePage(props: NarraLeafReactFramePageProps) {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const { demo } = await props.searchParams;
  return <NarraLeafReactPlayerFrame locale={lang} introduction={demo === 'introduction'} />;
}
