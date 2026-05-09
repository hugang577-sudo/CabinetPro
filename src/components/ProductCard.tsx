import Image from 'next/image';

export const ProductCard = (props: { title: string; image: string }) => (
  <div className="group overflow-hidden rounded-lg border border-brand-100 bg-white transition hover:shadow-md">
    <div className="relative aspect-square bg-brand-50">
      <Image
        src={props.image}
        alt={props.title}
        fill
        className="object-cover transition group-hover:scale-105"
      />
    </div>
    <div className="p-4">
      <h4 className="font-semibold text-brand-900">{props.title}</h4>
    </div>
  </div>
);
