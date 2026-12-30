export default function Field({ label, hint, children }) {
  return (
    <label className="grid gap-1.5">
      <span className="font-bold">{label}</span>
      {children}
      {hint && <small className="text-[14.5px] text-soft">{hint}</small>}
    </label>
  );
}
