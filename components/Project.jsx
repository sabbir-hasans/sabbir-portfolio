// wide: the number on the left and the text on the right, for a project shown on its own
export default function Project({ project, wide = false, as: Title = 'h2' }) {
  const [number, label] = project.figure;
  return (
    <article className={`border-t-[1.5px] border-ink pt-4 ${wide ? 'split' : 'flex flex-col gap-3'}`}>
      <p className="text-[clamp(56px,7vw,88px)] font-semibold leading-[.95] tracking-[-0.05em]">
        {number}
        <small className="mt-2 block text-[15px] font-normal leading-[1.4] tracking-normal text-soft">{label}</small>
      </p>
      <div className="flex grow flex-col gap-3">
        <Title className="h3">{project.title}</Title>
        <p className="max-w-[74ch]">{project.text}</p>
        <p className="text-soft"><b className="font-semibold">Tools:</b> {project.tools}</p>
        <a className="link mt-auto inline-flex min-h-11 items-center self-start font-semibold" href={project.url} target="_blank" rel="noreferrer" aria-label={`View the code: ${project.title}`}>View the code</a>
      </div>
    </article>
  );
}
