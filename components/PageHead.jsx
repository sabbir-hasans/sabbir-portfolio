export default function PageHead({ title, children }) {
  return (
    <div className="band !pb-0">
      <h1 className="h1">{title}</h1>
      {children && <div className="mt-5 max-w-[60ch]">{children}</div>}
    </div>
  );
}
