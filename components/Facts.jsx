// A ruled list of [name, text] pairs, used for additional information
export default function Facts({ items }) {
  return (
    <dl>
      {items.map(([name, text]) => (
        <div key={name} className="grid gap-x-6 gap-y-1 border-t border-line py-3 min-[561px]:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <dt className="font-semibold">{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
