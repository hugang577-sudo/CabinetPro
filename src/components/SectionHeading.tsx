export const SectionHeading = (props: { title: string; subtitle?: string }) => (
  <div className="text-center">
    <h2 className="text-3xl font-bold text-brand-900 sm:text-4xl">{props.title}</h2>
    {props.subtitle && <p className="mt-3 text-lg text-brand-600">{props.subtitle}</p>}
  </div>
);
