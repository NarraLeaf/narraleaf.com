import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { blogSource, loadPageData } from '@/lib/source';
import { blogCopy, blogPostImage, blogPostLocales, getBlogPost, getBlogPosts } from '@/lib/blog';
import { articleJsonLd } from '@/lib/structured-data';
import { alternatesFor, jsonLdScript, keywordsFor, socialMetadataFor } from '@/lib/seo';
import { blogRoute } from '@/lib/shared';
import { i18n, isLocale, localizedPath } from '@/lib/i18n';
import { LandingLayout } from '../../_home/landing-layout';
import { KeepHyphenated } from '../keep-hyphenated';
import { PostMeta } from '../post-meta';
import '../../_home/home.css';
import '../blog.css';

export default async function BlogPostPage(props: PageProps<'/[lang]/blog/[slug]'>) {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) notFound();

  const post = getBlogPost(slug, lang);
  if (!post) notFound();

  const copy = blogCopy[lang];
  const data = await loadPageData(post.data);
  const MDX = data.body;
  const article = {
    ...articleJsonLd({
      type: 'BlogPosting',
      locale: lang,
      path: `${blogRoute}/${slug}`,
      title: data.title,
      description: data.description,
      image: blogPostImage(slug, lang, post),
    }),
    datePublished: new Date(data.date).toISOString(),
    dateModified: data.lastModified ? new Date(data.lastModified).toISOString() : undefined,
    author: data.authors.length
      ? data.authors.map((name) => ({ '@type': 'Person', name }))
      : undefined,
  };

  return (
    <LandingLayout lang={lang} active="blog">
      <main className="blog-page dark" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(article)} />
        <Link href={localizedPath(blogRoute, lang)} className="text-link">
          <ArrowLeft />
          {copy.allPosts}
        </Link>

        <article className="blog-article">
          <header className="blog-head blog-head-post">
            <PostMeta post={post} locale={lang} />
            <h1>
              <KeepHyphenated text={post.data.title} />
            </h1>
            <p>{post.data.description}</p>
          </header>

          {post.data.image ? (
            <div className="blog-cover">
              <Image
                src={post.data.image}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}

          {data.toc.length > 0 ? (
            <InlineTOC items={data.toc} className="blog-toc">
              {copy.toc}
            </InlineTOC>
          ) : null}

          <div className="prose blog-prose">
            <MDX components={getMDXComponents({ a: createRelativeLink(blogSource, post) })} />
          </div>
        </article>
      </main>
    </LandingLayout>
  );
}

export function generateStaticParams() {
  return i18n.languages.flatMap((lang) => getBlogPosts(lang).map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata(props: PageProps<'/[lang]/blog/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) notFound();

  const post = getBlogPost(slug, lang);
  if (!post) notFound();

  const { title, description, date, authors } = post.data;
  const path = `${blogRoute}/${slug}`;
  const social = socialMetadataFor({
    locale: lang,
    path,
    title,
    description,
    image: blogPostImage(slug, lang, post),
    type: 'article',
  });

  return {
    title,
    description,
    keywords: keywordsFor(lang, [title]),
    authors: authors.map((name) => ({ name })),
    alternates: alternatesFor(path, lang, blogPostLocales(slug)),
    ...social,
    openGraph: { ...social.openGraph, publishedTime: new Date(date).toISOString(), authors },
  };
}
