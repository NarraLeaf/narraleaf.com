'use client';

import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';
import { i18n, isLocale } from '@/lib/i18n';

// Next hands `not-found` no params, so the language is read on the client side
// of the boundary. The page itself is split off: this file belongs to every
// page's layout, and only a missing page should pay for more than these lines.
const NotFoundPage = dynamic(() => import('./_not-found/page-body'));

export default function NotFound() {
  const { lang } = useParams<{ lang?: string }>();
  return <NotFoundPage lang={isLocale(lang) ? lang : i18n.defaultLanguage} />;
}
