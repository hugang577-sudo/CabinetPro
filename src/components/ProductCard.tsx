export const ProductCard = (props: { title: string }) => (
  <div className="group overflow-hidden rounded-lg border border-brand-100 bg-white transition hover:shadow-md">
    <div className="aspect-square bg-gradient-to-br from-brand-50 to-brand-200 transition group-hover:from-brand-100 group-hover:to-brand-300" />
    <div className="p-4">
      <h4 className="font-semibold text-brand-900">{props.title}</h4>
    </div>
  </div>
);
