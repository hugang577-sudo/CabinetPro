import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Link } from '@/libs/I18nNavigation';
import { blogPosts } from '@/utils/blog';

type BlogPostPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await props.params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'BlogPage' });
  return {
    title: `${t(post.titleKey)} | CabinetPro`,
    description: t(post.excerptKey),
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { locale, slug } = await props.params;
  setRequestLocale(locale);

  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'BlogPage' });
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/blog/"
          className="inline-flex items-center gap-1 text-sm text-brand-500 transition hover:text-brand-700"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 4l-4 4 4 4" />
          </svg>
          {t('back_to_blog')}
        </Link>

        {/* Header */}
        <header className="mt-6">
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
            {t(post.categoryKey)}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-brand-900 sm:text-4xl lg:text-5xl">
            {t(post.titleKey)}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-brand-500">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString(locale, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>·</span>
            <span>
              {post.readTime} {t('min_read')}
            </span>
          </div>
        </header>

        {/* Cover image */}
        <div className="relative mt-8 aspect-[2/1] overflow-hidden rounded-2xl">
          <Image
            src={post.coverImage}
            alt={t(post.titleKey)}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="prose prose-brand mt-10 max-w-none text-brand-700">
          <p className="text-lg leading-relaxed">{t(post.contentKey)}</p>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl bg-brand-50 p-8 text-center">
          <p className="text-lg font-semibold text-brand-900">{t('cta_title')}</p>
          <p className="mt-2 text-sm text-brand-600">{t('cta_subtitle')}</p>
          <Link
            href="/contact/"
            className="mt-4 inline-block rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            {t('cta_button')}
          </Link>
        </div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 border-t border-brand-100 pt-12">
            <h2 className="text-xl font-bold text-brand-900">{t('related_posts')}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link key={related.slug} href={`/blog/${related.slug}/`} className="group">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-brand-100">
                    <Image
                      src={related.coverImage}
                      alt={t(related.titleKey)}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-brand-900 transition group-hover:text-brand-600">
                    {t(related.titleKey)}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
