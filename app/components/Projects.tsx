const PROJECTS = [1, 2, 3, 4].map((n) => ({
  title: `Project ${n}`,
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  image: `/projects/project-${n}.jpg`,
  tags: ["React", "TypeScript", "Tailwind"],
  demoUrl: "#",
  codeUrl: "#",
}));

export default function Projects() {
  return (
    <section id="projects" className="border-t border-[var(--ink)]/15 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter md:text-5xl">
          Projects
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="flex flex-col overflow-hidden rounded-xl border border-[var(--ink)]/10 bg-[var(--surface)]"
            >
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
                className="aspect-video w-full bg-[var(--ink)]/5 object-cover"
              />

              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-xl font-semibold">{project.title}</h3>
                <p className="mb-4 text-sm text-[var(--muted)]">
                  {project.description}
                </p>

                <ul className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--ink)]/15 px-3 py-1 text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-4 text-sm font-medium">
                  <a href={project.demoUrl} className="underline underline-offset-4">
                    Live demo
                  </a>
                  <a href={project.codeUrl} className="underline underline-offset-4">
                    View code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}