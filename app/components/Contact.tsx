import { Mail } from "lucide-react";

const EMAIL = "nayamsaff@gmail.com";

// Brand icons are inline SVGs because newer lucide-react versions removed them
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6",
  "aria-hidden": true,
};

const SOCIALS = [
  {
    label: "Email",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Mail className="h-6 w-6" aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    handle: "in/nayasafwan",
    href: "https://linkedin.com/in/nayasafwan",
    icon: (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "@nayasafwan",
    href: "https://github.com/nayasafwan",
    icon: (
      <svg {...iconProps}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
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