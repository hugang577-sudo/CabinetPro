export const ProductGrid = (props: { children: React.ReactNode }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{props.children}</div>
);
