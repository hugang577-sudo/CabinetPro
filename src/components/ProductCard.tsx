import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

export const ProductCard = (props: {
  title: string;
  image: string;
  href?: string;
  price?: string;
}) => {
  const content = (
    <>
      <div className="relative aspect-square overflow-hidden bg-brand-50">
        <Image
          src={props.image}
          alt={props.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-brand-900 transition group-hover:text-brand-600">
          {props.title}
        </h4>
        {props.price && <p className="mt-1 text-sm text-brand-500">{props.price}</p>}
      </div>
    </>
  );

  if (props.href) {
    return (
      <Link
        href={props.href}
        className="group overflow-hidden rounded-lg border border-brand-100 bg-white transition hover:shadow-lg"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="group overflow-hidden rounded-lg border border-brand-100 bg-white transition hover:shadow-md">
      {content}
    </div>
  );
};
