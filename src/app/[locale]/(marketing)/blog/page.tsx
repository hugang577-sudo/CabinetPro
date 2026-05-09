import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { SectionHeading } from '@/components/SectionHeading';
import { Link } from '@/libs/I18nNavigation';
import { blogPosts } from '@/utils/blog';

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: BlogPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'BlogPage' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function BlogPage(props: BlogPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'BlogPage' });

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}/`}
              className="group overflow-hidden rounded-xl border border-brand-100 bg-white transition hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-50">
                <Image
                  src={post.coverImage}
                  alt={t(post.titleKey)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-brand-500/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {t(post.categoryKey)}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-brand-400">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString(locale, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                  <span>·</span>
                  <span>
                    {post.readTime} {t('min_read')}
                  </span>
                </div>
                <h3 className="mt-2 font-bold text-brand-900 transition group-hover:text-brand-600">
                  {t(post.titleKey)}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-600">
                  {t(post.excerptKey)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
