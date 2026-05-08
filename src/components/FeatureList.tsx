export const FeatureList = (props: { features: string[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {props.features.map((feature) => (
      <li key={feature} className="flex items-center gap-2 text-brand-700">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0 text-brand-500"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 8l3 3 5-5" />
        </svg>
        {feature}
      </li>
    ))}
  </ul>
);
