'use client';

import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const CountUp = (props: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) {
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      return () => {};
    }
    const duration = 2000;
    const steps = 60;
    const increment = props.target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= props.target) {
        setCount(props.target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => {
      clearInterval(timer);
    };
  }, [isInView, props.target]);

  return (
    <span ref={ref}>
      {count}
      {props.suffix}
    </span>
  );
};

export const StatsBanner = () => {
  const t = useTranslations('HomePage');

  const stats = [
    { value: 15, suffix: '+', label: t('stat_years') },
    { value: 2000, suffix: '+', label: t('stat_projects') },
    { value: 200, suffix: '+', label: t('stat_countries') },
    { value: 500, suffix: '+', label: t('stat_clients') },
  ];

  return (
    <section className="relative overflow-hidden bg-brand-900 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-800/50 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-accent-400 sm:text-5xl">
              <CountUp target={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 text-sm font-medium text-brand-300">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
