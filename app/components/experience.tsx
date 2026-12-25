import { useEffect, useRef, useState } from "react";

const EXPERIENCE = [
  { role: "Job Title", company: "Company Name", period: "2026 – Present" },
  { role: "Intern", company: "Company Name", period: "2025" },
  { role: "Volunteer", company: "Organization Name", period: "2024" },
].map((item) => ({
  ...item,
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
}));

export default function Experience() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // Highlight the item crossing the middle of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tighter md:text-5xl">
          Experience
        </h2>

        <ol className="border-l-2 border-[var(--ink)]/15">
          {EXPERIENCE.map((item, index) => {
            const isActive = index === active;

            return (
              <li
                key={index}
                data-index={index}
                ref={(el) => {
                  items.current[index] = el;
                }}
                onMouseEnter={() => setActive(index)}
                className="relative pb-6 pl-6 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[9px] top-5 h-4 w-4 rounded-full border-2 border-[var(--ink)] transition-all duration-300 ${
                    isActive
                      ? "scale-125 bg-[var(--ink)] ring-4 ring-[var(--ink)]/15"
                      : "bg-[var(--paper)]"
                  }`}
                />

                <div
                  className={`rounded-xl border p-4 transition-colors duration-300 ${
                    isActive
                      ? "border-[var(--ink)]/20 bg-[var(--surface)]"
                      : "border-transparent"
                  }`}
                >
                  <p className="text-sm text-[var(--muted)]">{item.period}</p>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="mb-2 font-medium">{item.company}</p>
                  <p className="text-sm text-[var(--muted)]">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}