import { Check, Copy, FileDown,  MessageCircle, User } from "lucide-react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const PROFILE = {
  name: "Naya Safwan",
  heroHeadline: "Fullstack Developer",
  shortIntro:
    "I design and build bold, thoughtful digital experiences for brands and culture.",
  resumeUrl: "/Naya-Safwan-CV.pdf",
};

const CONTACT_INFO = {
  email: "@nayamsaff@gmail.com",
  github: "https://github.com/nayasafwan",
  linkedin: "https://linkedin.com/in/nayasafwan",
  whatsapp: "",
};

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Keep the email visible if clipboard access is unavailable.
    }
  };

  const handleEmailClick = () => {
    const isTouchDevice = "ontouchstart" in window;

    if (isTouchDevice) {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    } else {
      void copyEmail();
    }
  };

  return (
    <section
      id="home"
      className="flex min-h-screen items-center justify-center px-4 pb-12 pt-24 sm:pt-20 md:pb-16 md:pt-24"
    >


        
      <div className="relative z-10 mx-auto max-w-4xl text-center">

  <img
    src="/Photo.jpeg"
    alt={PROFILE.name}
    className="mx-auto mb-6 h-56 w-56 rounded-full border border-[var(--ink)]/15 object-cover sm:h-64 sm:w-64 md:h-72 md:w-72"
  />



        <h1 className="relative mb-4 break-words text-4xl font-bold tracking-tighter sm:text-5xl md:mb-6 md:text-7xl">
          {PROFILE.name}
        </h1>

        <h2 className="relative mb-4 break-words text-2xl font-bold tracking-tighter sm:text-3xl md:mb-6 md:text-5xl">
          {PROFILE.heroHeadline}
        </h2>

        <p className="mx-auto mb-5 max-w-2xl px-2 text-base text-[var(--muted)] sm:px-4 sm:text-lg md:text-xl">
          {PROFILE.shortIntro}
        </p>

        <div className="flex flex-col items-center gap-4 sm:gap-6">
          <div className="flex justify-center space-x-3 sm:space-x-4">
            <a
              href={PROFILE.resumeUrl}
              download
              className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--paper)] transition-opacity hover:opacity-80 sm:px-6 sm:py-3 sm:text-base"
            >
              <FileDown className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Download CV
            </a>

            <a
              href="#about"
              className="flex items-center gap-2 rounded-full border border-[var(--ink)]/10 bg-[var(--surface)] px-4 py-2.5 text-sm font-medium transition-colors hover:opacity-80 sm:px-6 sm:py-3 sm:text-base"
            >
              <User className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              About Me
            </a>
          </div>

          <button
            type="button"
            onClick={handleEmailClick}
            className="group relative flex cursor-copy items-center gap-2 py-2 pl-8 pr-4 transition-all hover:bg-transparent sm:cursor-pointer"
            aria-label={`Email: ${CONTACT_INFO.email}`}
          >
            <div className="absolute left-0 flex items-center">
              <span className="ml-3 font-mono text-lg text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]">
                ~
              </span>
            </div>

            <span className="ml-4 text-[var(--muted)] transition-colors group-hover:text-[var(--ink)] sm:text-base">
              {CONTACT_INFO.email}
            </span>

            <div className="ml-1 hidden transition-opacity group-hover:opacity-100 sm:block">
              {copied ? (
                <Check className="h-4 w-4 text-green-500" aria-hidden="true" />
              ) : (
                <Copy
                  className="h-4 w-4 text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>
        </div>

        <div className="mx-auto mt-8 grid max-w-xs grid-cols-3 justify-items-center gap-6 sm:mt-12 sm:max-w-none">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-col items-center"
            aria-label="Visit GitHub profile"
          >
            <div className="mb-2 w-full max-w-[200px] rounded-xl p-3 transition-colors">
              {/* <Github className="mx-auto h-5 w-5 text-[var(--muted)] transition-colors group-hover:-translate-y-0.5 group-hover:text-[var(--ink)] sm:h-6 sm:w-6" aria-hidden="true" /> */}
            </div>
            <span className="text-base font-semibold">GitHub</span>
            <span className="text-xs text-[var(--muted)] sm:text-sm">GitHub Projects</span>
          </a>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-col items-center"
            aria-label="Visit LinkedIn profile"
          >
            <div className="mb-2 w-full max-w-[200px] rounded-xl p-3 transition-colors">
              {/* <Linkedin className="mx-auto h-5 w-5 text-[var(--muted)] transition-colors group-hover:-translate-y-0.5 group-hover:text-[var(--ink)] sm:h-6 sm:w-6" aria-hidden="true" /> */}
            </div>
            <span className="text-base font-semibold">LinkedIn</span>
            <span className="text-xs text-[var(--muted)] sm:text-sm">LinkedIn Profile</span>
          </a>

          {CONTACT_INFO.whatsapp ? (
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full flex-col items-center"
              aria-label="Contact via WhatsApp"
            >
              <div className="mb-2 w-full max-w-[200px] rounded-xl p-3 transition-colors">
                <MessageCircle className="mx-auto h-5 w-5 text-[var(--muted)] transition-colors group-hover:-translate-y-0.5 group-hover:text-[var(--ink)] sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <span className="text-base font-semibold">24x7</span>
              <span className="text-xs text-[var(--muted)] sm:text-sm">WhatsApp Me</span>
            </a>
          ) : (
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group flex w-full flex-col items-center"
              aria-label="Send an email"
            >
              <div className="mb-2 w-full max-w-[200px] rounded-xl p-3 transition-colors">
                <MessageCircle className="mx-auto h-5 w-5 text-[var(--muted)] transition-colors group-hover:-translate-y-0.5 group-hover:text-[var(--ink)] sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <span className="text-base font-semibold">Email</span>
              <span className="text-xs text-[var(--muted)] sm:text-sm">Message Me</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
