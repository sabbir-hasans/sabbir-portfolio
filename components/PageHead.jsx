// tone: one of the on-… colours in app/globals.css. Keep it the same as the page's colour in Header.jsx.
export default function PageHead({ title, tone = 'on-blue', children }) {
  return (
    <div className={`band ${tone} !pb-[clamp(36px,5vw,72px)] !pt-[clamp(48px,8vw,120px)]`}>
      <h1 className="h1">{title}</h1>
      {children && <div className="mt-6 max-w-[56ch] text-[clamp(18px,1.6vw,21px)] leading-normal">{children}</div>}
    </div>
  );
}
