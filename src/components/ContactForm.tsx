'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { ContactFormData } from '@/validations/ContactSchema';
import { ContactSchema } from '@/validations/ContactSchema';

export const ContactForm = () => {
  const t = useTranslations('ContactPage');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = (_data: ContactFormData) => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="mx-auto text-green-500"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="24" cy="24" r="20" />
          <path d="M16 24l5 5 11-11" />
        </svg>
        <p className="mt-4 text-lg font-semibold text-green-800">{t('success_message')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">{t('label_name')}</label>
          <input
            {...register('name')}
            placeholder={t('placeholder_name')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{t('error_required')}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_company')}
          </label>
          <input
            {...register('company')}
            placeholder={t('placeholder_company')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.company && <p className="mt-1 text-xs text-red-500">{t('error_required')}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_email')}
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder={t('placeholder_email')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{t('error_email')}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_phone')}
          </label>
          <input
            {...register('phone')}
            type="tel"
            placeholder={t('placeholder_phone')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{t('error_phone')}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_product')}
          </label>
          <select
            {...register('product')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          >
            <option value="wooden_windows">{t('option_wooden_windows')}</option>
            <option value="wooden_cabinets">{t('option_wooden_cabinets')}</option>
            <option value="both">{t('option_both')}</option>
            <option value="other">{t('option_other')}</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_quantity')}
          </label>
          <input
            {...register('quantity')}
            placeholder={t('placeholder_quantity')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-brand-800">
          {t('label_message')}
        </label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder={t('placeholder_message')}
          className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{t('error_required')}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600 sm:w-auto"
      >
        {t('submit')}
      </button>
    </form>
  );
};
