export default function ProjectCard({ project }) {
  return (
    <article className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 hover:border-zinc-600">
      
      <h3 className="text-lg font-semibold tracking-tight">
        {project.title}
      </h3>

      <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
        {project.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-200 transition group-hover:bg-zinc-700"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-4 text-sm font-medium">
        <a
          className="text-zinc-200 hover:text-white transition underline-offset-4 hover:underline"
          href={project.links.demo}
          target="_blank"
          rel="noreferrer"
        >
          Live
        </a>

        <a
          className="text-zinc-200 hover:text-white transition underline-offset-4 hover:underline"
          href={project.links.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </article>
  );
}