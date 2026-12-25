import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blogCopy, blogPostUrl, getBlogPosts } from '@/lib/blog';
import { isLocale } from '@/lib/i18n';
import { landingMetadata } from '@/lib/seo';
import { LandingLayout } from '../_home/landing-layout';
import { KeepHyphenated } from './keep-hyphenated';
import { PostMeta } from './post-meta';
import '../_home/home.css';
import './blog.css';

export default async function BlogIndexPage(props: PageProps<'/[lang]/blog'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();

  const copy = blogCopy[lang];
  const posts = getBlogPosts(lang);

  return (
    <LandingLayout lang={lang} active="blog">
      <main className="blog-page dark" lang={lang}>
        <header className="blog-head">
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </header>

        {posts.length === 0 ? (
          <p className="blog-empty">{copy.empty}</p>
        ) : (
          <ol className="blog-list">
            {posts.map(({ slug, post }) => (
              <li key={slug}>
                <article className="blog-card">
                  <div className="blog-card-body">
                    <PostMeta post={post} locale={lang} />
                    <h2>
                      <Link href={blogPostUrl(slug, lang)} prefetch={false}>
                        <KeepHyphenated text={post.data.title} />
                      </Link>
                    </h2>
                    <p>{post.data.description}</p>
                  </div>

                  {post.data.image ? (
                    <div className="blog-card-cover">
                      <Image
                        src={post.data.image}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 224px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        )}
      </main>
    </LandingLayout>
  );
}

export async function generateMetadata(props: PageProps<'/[lang]/blog'>): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();

  return landingMetadata('blog', lang);
}
