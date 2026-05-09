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
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = (_data: ContactFormData) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_name')}
          </label>
          <input
            id="contact-name"
            {...register('name')}
            placeholder={t('placeholder_name')}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-500">
              {t('error_required')}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1 block text-sm font-medium text-brand-800"
          >
            {t('label_company')}
          </label>
          <input
            id="contact-company"
            {...register('company')}
            placeholder={t('placeholder_company')}
            aria-invalid={errors.company ? 'true' : undefined}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.company && <p className="mt-1 text-xs text-red-500">{t('error_required')}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_email')}
          </label>
          <input
            id="contact-email"
            {...register('email')}
            type="email"
            placeholder={t('placeholder_email')}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-500">
              {t('error_email')}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-1 block text-sm font-medium text-brand-800">
            {t('label_phone')}
          </label>
          <input
            id="contact-phone"
            {...register('phone')}
            type="tel"
            placeholder={t('placeholder_phone')}
            aria-invalid={errors.phone ? 'true' : undefined}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{t('error_phone')}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-product"
            className="mb-1 block text-sm font-medium text-brand-800"
          >
            {t('label_product')}
          </label>
          <select
            id="contact-product"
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
          <label
            htmlFor="contact-quantity"
            className="mb-1 block text-sm font-medium text-brand-800"
          >
            {t('label_quantity')}
          </label>
          <input
            id="contact-quantity"
            {...register('quantity')}
            placeholder={t('placeholder_quantity')}
            className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-brand-800">
          {t('label_message')}
        </label>
        <textarea
          id="contact-message"
          {...register('message')}
          rows={4}
          placeholder={t('placeholder_message')}
          aria-invalid={errors.message ? 'true' : undefined}
          className="w-full rounded-md border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-hidden"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{t('error_required')}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Submitting...
          </span>
        ) : (
          t('submit')
        )}
      </button>
    </form>
  );
};
