import { type BlogPost, blogCopy, formatAuthors, formatPostDate } from '@/lib/blog';
import { type Locale } from '@/lib/i18n';

export function PostMeta(props: { post: BlogPost; locale: Locale }) {
  const { post, locale } = props;
  const { authors, draft } = post.data;
  // Preview mode serialises frontmatter dates to strings; normalise both shapes.
  const date = new Date(post.data.date);

  return (
    <p className="blog-meta">
      <time dateTime={date.toISOString().slice(0, 10)}>{formatPostDate(date, locale)}</time>
      {authors.length > 0 ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{formatAuthors(authors, locale)}</span>
        </>
      ) : null}
      {draft ? <span className="blog-draft">{blogCopy[locale].draft}</span> : null}
    </p>
  );
}
