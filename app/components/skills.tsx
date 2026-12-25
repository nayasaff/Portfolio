const SKILLS = [
  { name: "HTML", logo: "/skills/html.svg" },
  { name: "CSS", logo: "/skills/css.svg" },
  { name: "JavaScript", logo: "/skills/javascript.svg" },
  { name: "TypeScript", logo: "/skills/typescript.svg" },
  { name: "React", logo: "/skills/react.svg" },
  { name: "Tailwind CSS", logo: "/skills/tailwind.svg" },
  { name: "Git", logo: "/skills/git.svg" },
];

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-16 md:py-24">
      <style>{`
        @keyframes skills-scroll {
          to { transform: translateX(-100%); }
        }
        .skills-group { animation: skills-scroll 25s linear infinite; }
        .skills-track:hover .skills-group { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .skills-group { animation: none; flex-shrink: 1; flex-wrap: wrap; }
          .skills-copy { display: none; }
        }
      `}</style>

      <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter md:text-5xl">
        Skills
      </h2>

      <div className="skills-track mx-auto flex max-w-4xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {/* Two identical lists make the loop seamless */}
        {[false, true].map((isCopy) => (
          <ul
            key={String(isCopy)}
            aria-hidden={isCopy}
            className={`skills-group flex min-w-full shrink-0 items-center justify-around gap-12 pr-12 ${
              isCopy ? "skills-copy" : ""
            }`}
          >
            {SKILLS.map((skill) => (
              <li key={skill.name} className="flex flex-col items-center gap-2">
                <img src={skill.logo} alt="" className="h-12 w-12 object-contain" />
                <span className="whitespace-nowrap text-sm text-[var(--muted)]">
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}