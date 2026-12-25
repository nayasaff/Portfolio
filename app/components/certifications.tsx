const CERTIFICATIONS = [1, 2, 3].map((n) => ({
  title: `Certification ${n}`,
  issuer: "Issuing Organization",
  year: "2026",
  image: `/certifications/cert-${n}.jpg`,
  url: "#",
}));

export default function Certifications() {
  return (
    <section id="certifications" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter md:text-5xl">
          Certifications
        </h2>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.title}
              className="overflow-hidden rounded-xl border border-[var(--ink)]/10 bg-[var(--surface)]"
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                loading="lazy"
                className="aspect-[4/3] w-full bg-[var(--ink)]/5 object-contain"
              />
              <div className="p-4">
                <h3 className="font-semibold">{cert.title}</h3>
                <p className="mb-3 text-sm text-[var(--muted)]">
                  {cert.issuer}, {cert.year}
                </p>
                <a href={cert.url} className="text-sm font-medium underline underline-offset-4">
                  View certificate
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}