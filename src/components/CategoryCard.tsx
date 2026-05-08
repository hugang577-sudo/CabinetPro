import { Link } from '@/libs/I18nNavigation';

export const CategoryCard = (props: { href: string; title: string; description: string }) => (
  <Link
    href={props.href}
    className="group block overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition hover:shadow-md"
  >
    <div className="aspect-[16/9] bg-gradient-to-br from-brand-100 to-brand-200 transition group-hover:from-brand-200 group-hover:to-brand-300" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-brand-900 group-hover:text-brand-600">{props.title}</h3>
      <p className="mt-2 text-brand-600">{props.description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500">
        了解更多
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </span>
    </div>
  </Link>
);
