import { useEffect, useState } from "react";
import { Link } from "react-router";

export const PROJECTS = [
  
  {
  slug: 'dashboard-app',
  title: 'Dashboard App',
  description:
    "A dashboard application for managing and visualizing data and measuring vendor performance and kpis.",
  role: "Data Analyst and Fullstack Developer",
  year: "2026",
  features: [
    "Graphs and charts for data visualization",
    "Data cleaning and transformation and caching",
    "Vendor performance metrics",
  ],
  images: [
    '/projects/dashboard-1.png',
    '/projects/dashboard-2.png',
    '/projects/dashboard-3.png',
    '/projects/dashboard-4.png',
  ],
  tags: ["React", "Pandas", "Numpy", "MongoDB", 'Cache'],
  demoUrl: "#",
  codeUrl: "https://github.com/nayasaff/dashboard-react",
},
  {
  slug: 'wellbeing-tool',
  title: 'Wellbeing Tool',
  description:
    "A wellbeing tool that helps users on their mental health journey by providing chat support, group sessions, and assessments.",
  role: "Fullstack Developer",
  year: "2026",
  features: [
    "Real-time private and group chat",
    "Mental health assessments and progress tracking",
    "Responsive support and community interfaces",
  ],
  images: [
    '/projects/wellbeing-1.png',
    '/projects/wellbeing-2.png',
    '/projects/wellbeing-3.png',
  ],
  tags: ["React", "Django", "Tailwind"],
  demoUrl: "#",
  codeUrl: "https://github.com/nayasaff/wellbeing-tool-ui",
},

];

function ProjectSlideshow({ images, title }: { images: string[]; title: string }) {
  const [activeImage, setActiveImage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [images.length, paused]);

  const showPrevious = () => {
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  return (
    <div
      className="group relative aspect-video overflow-hidden bg-[var(--ink)]/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`${title} screenshot ${index + 1}`}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
            index === activeImage
              ? "translate-x-0 scale-100 opacity-100"
              : index < activeImage
                ? "-translate-x-8 scale-95 opacity-0"
                : "translate-x-8 scale-95 opacity-0"
          }`}
          aria-hidden={index !== activeImage}
        />
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label={`Previous image of ${title}`}
            className="absolute left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/45 text-lg text-white opacity-100 backdrop-blur-sm transition hover:bg-black/70 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label={`Next image of ${title}`}
            className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/45 text-lg text-white opacity-100 backdrop-blur-sm transition hover:bg-black/70 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show image ${index + 1} of ${title}`}
                aria-current={index === activeImage}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeImage ? "w-6 bg-white" : "w-2 bg-white/55 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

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
              <ProjectSlideshow images={project.images} title={project.title} />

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
                  {project.demoUrl !== "#" && (
                    <a href={project.demoUrl} className="underline underline-offset-4">
                      Live demo
                    </a>
                  )}
                  {project.codeUrl !== "#" && (
                    <a href={project.codeUrl} className="underline underline-offset-4">
                      View code
                    </a>
                  )}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="ml-auto underline underline-offset-4"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}