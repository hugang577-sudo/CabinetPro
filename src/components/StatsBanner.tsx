import { useTranslations } from 'next-intl';

export const StatsBanner = () => {
  const t = useTranslations('HomePage');

  const stats = [
    { value: '15+', label: t('stat_years') },
    { value: '2000+', label: t('stat_projects') },
    { value: '200+', label: t('stat_countries') },
    { value: '500+', label: t('stat_clients') },
  ];

  return (
    <section className="bg-brand-900 py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl font-bold text-accent-400 sm:text-4xl">{stat.value}</div>
            <div className="mt-1 text-sm text-brand-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
