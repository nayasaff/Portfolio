const SKILLS = [
  { name: "HTML", logo: "/skills/html.svg" },
  { name: "CSS", logo: "/skills/css.svg" },
  { name: "TypeScript", logo: "/skills/typescript.svg" },
  { name: "Git", logo: "/skills/git.svg" },
  {name : 'React', logo : '/skills/react.svg'},
  {name : 'Python', logo : '/skills/python.svg'},
  {name  : 'AWS', logo : '/skills/aws.svg'},
  {name  : 'NestJS', logo : '/skills/nestjs.svg'},
  {name : "MongoDB", logo : '/skills/mongodb.svg'},
  {name : "PostgreSQL", logo : '/skills/postgresql.svg'},
  {name : "Docker", logo : '/skills/docker.svg'},
  {name  : "Django", logo : '/skills/django.svg'},
  {name : "Node.js", logo : '/skills/nodejs.svg'},
  {name : 'Dynamodb', logo : '/skills/dynamodb.svg'},
  {name : 'Java', logo : '/skills/java.svg'},
];

export default function Skills() {
  return (
    <div id="skills" className="px-4 py-8 md:py-12">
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

      <h2 className="mb-5 text-center text-3xl font-bold tracking-tighter md:text-5xl">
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
    </div>
  );
}