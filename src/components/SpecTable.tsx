export const SpecTable = (props: { items: { label: string; value: string }[] }) => (
  <div className="overflow-hidden rounded-lg border border-brand-100">
    <table className="w-full text-left text-sm">
      <thead className="sr-only">
        <tr>
          <th scope="col">Property</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        {props.items.map((item, idx) => (
          <tr key={item.label} className={idx % 2 === 0 ? 'bg-brand-50' : 'bg-white'}>
            <td className="px-4 py-3 font-medium text-brand-900">{item.label}</td>
            <td className="px-4 py-3 text-brand-600">{item.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
