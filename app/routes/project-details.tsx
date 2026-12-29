import type { Route } from "./+types/project-details";
import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { PROJECTS } from "../components/Projects";

export function meta({ params }: Route.MetaArgs) {
  const project = PROJECTS.find((item) => item.slug === params.slug);
  return [
    { title: project ? `${project.title} — Naya Safwan` : "Project — Naya Safwan" },
    { name: "description", content: project?.description ?? "Project details" },
  ];
}

export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <main className="mx-auto min-h-[70vh] max-w-4xl px-4 pb-20 pt-28">
      <h1 className="text-4xl font-bold">Project not found</h1>
      {isRouteErrorResponse(error) && <p className="mt-3 text-[var(--muted)]">{error.statusText}</p>}
      <Link to="/#projects" className="mt-6 inline-block underline underline-offset-4">Back to projects</Link>
    </main>
  );
}

export default function ProjectDetails({ params }: Route.ComponentProps) {
  const project = PROJECTS.find((item) => item.slug === params.slug);

  if (!project) {
    throw new Response("Project not found", { status: 404 });
  }

  return (
    <main className="min-h-screen px-4 pb-20 pt-28">
      <div className="mx-auto max-w-7xl">
        {/* <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
        >
          ← Back to projects
        </Link> */}

        <header className="mb-10 md:mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
             {project.year}
          </p>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tighter md:text-7xl">
            {project.title}
          </h1>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <section className="grid content-start gap-4">
            {project.images.map((image, index) => (
              <figure
                key={image}
                className="overflow-hidden rounded-2xl border border-[var(--ink)]/10 bg-[var(--surface)]"
              >
                <a href={image} className="block cursor-zoom-in">
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="block h-auto w-full"
                  />
                  <span className="block px-4 py-2 text-sm underline underline-offset-4">View full resolution</span>
                </a>
              </figure>
            ))}
          </section>

          <aside className="h-fit rounded-2xl border border-[var(--ink)]/10 bg-[var(--surface)] p-6 md:sticky md:top-24">
            <h2 className="mb-3 text-xl font-semibold">Description</h2>
            <p className="text-sm leading-7 text-[var(--muted)]">{project.description}</p>

            <h3 className="mb-3 mt-7 text-sm font-bold uppercase tracking-wider">Features</h3>
            <ul className="space-y-3 text-sm text-[var(--muted)]">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                  {feature}
                </li>
              ))}
            </ul>

            <h3 className="mb-3 mt-7 text-sm font-bold uppercase tracking-wider">Technologies</h3>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-[var(--ink)]/15 px-3 py-1 text-xs">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex gap-5 text-sm font-medium">
              {project.demoUrl !== "#" && <a href={project.demoUrl} className="underline underline-offset-4">Live demo</a>}
              {project.codeUrl !== "#" && <a href={project.codeUrl} className="underline underline-offset-4">View code</a>}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
