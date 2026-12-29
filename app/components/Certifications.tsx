const CERTIFICATIONS = [{
  title: `AWS Certified Developer - Associate`,
  issuer: "Amazon Web Services",
  year: "2026",
  image: `/certifications/aws.png`,
  url: "https://www.credly.com/badges/99101f59-aa1d-4f19-87e8-212cfd6e623b",
}];

export default function Certifications() {
  return (
    <div id="certifications" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter md:text-5xl">
          Certifications
        </h2>

        <ul className="flex alig-cen-center flex-wrap justify-center gap-6">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.title}
              className="overflow-hidden rounded-xl border border-[var(--ink)]/10 bg-[var(--surface)]"
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                loading="lazy"
                className="aspect-[4/3] w-full bg-[var(--ink)]/5 object-contain bg-gray-100"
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
    </div>
  );
}