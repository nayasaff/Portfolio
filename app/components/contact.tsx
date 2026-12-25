const EMAIL = "you@example.com"; // replace with your email

const SOCIALS = [
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "GitHub", href: "https://github.com/your-username" },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-16 text-center md:py-24">
      <h2 className="mb-4 text-3xl font-bold tracking-tighter md:text-5xl">
        Contact Me
      </h2>

      <a
        href={`mailto:${EMAIL}`}
        className="break-all text-lg underline underline-offset-4 md:text-xl"
      >
        {EMAIL}
      </a>

      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {SOCIALS.map((social) => {
          const external = social.href.startsWith("http");

          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="block rounded-full border border-[var(--ink)] px-5 py-2 text-sm font-medium transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                {social.label}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}