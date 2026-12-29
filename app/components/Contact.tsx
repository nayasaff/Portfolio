const EMAIL = "nayamsaff@gmail.com";

const SOCIALS = [
  {
    label: "Email",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <img src="/email.svg" alt="" className="h-6 w-6 object-contain" />,
  },
  {
    label: "LinkedIn",
    handle: "in/nayasafwan",
    href: "https://linkedin.com/in/nayasafwan",
    icon: <img src="/linkedin.svg" alt="" className="h-6 w-6 object-contain" />,
  },
  {
    label: "GitHub",
    handle: "@nayasafwan",
    href: "https://github.com/nayasafwan",
    icon: <img src="/github.svg" alt="" className="github-logo h-6 w-6 object-contain" />,
  },
];

export default function Contact() {
  return (
    <div
      id="contact"
      className="scroll-mt-16 border-t border-[var(--ink)]/15 px-4 py-10 text-center md:py-14"
    >
      <h2 className="mb-4 text-3xl font-bold tracking-tighter md:text-5xl">
        Connect With Me
      </h2>
      <p className="mx-auto mb-6 max-w-md text-[var(--muted)]">
        Have an opportunity or a project in mind? I’d love to hear from you.
      </p>

      <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
        {SOCIALS.map((social) => {
          const external = social.href.startsWith("http");

          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-[var(--ink)]/10 bg-[var(--surface)] p-6 transition-all hover:-translate-y-1 hover:border-[var(--ink)]/40 motion-reduce:transform-none"
              >
                <span className="rounded-full border border-[var(--ink)]/15 p-3 transition-colors group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)]">
                  {social.icon}
                </span>
                <span className="font-semibold">{social.label}</span>
                <span className="break-all text-sm text-[var(--muted)]">
                  {social.handle}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
