import { Link } from '@/libs/I18nNavigation';

export default function MarketingNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-brand-200">404</p>
        <h2 className="mt-4 text-xl font-bold text-brand-900">Page not found</h2>
        <p className="mt-2 text-sm text-brand-600">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-brand-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
