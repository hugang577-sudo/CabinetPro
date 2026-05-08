import { Link } from '@/libs/I18nNavigation';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export const Breadcrumb = (props: { items: BreadcrumbItem[] }) => (
  <nav className="mb-6 text-sm text-brand-500" aria-label="Breadcrumb">
    <ol className="flex items-center gap-1">
      {props.items.map((item, idx) => (
        <li key={item.label} className="flex items-center gap-1">
          {idx > 0 && <span className="text-brand-300">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-brand-700">
              {item.label}
            </Link>
          ) : (
            <span className="text-brand-700">{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
