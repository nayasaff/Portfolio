import { useEffect, useRef, useState } from "react";

const EXPERIENCE = [
	{
		role: "Fullstack Developer",
		company: "N3xora",
		period: "2025 – Present",
		logo: "/Nexora.png",
		descriptions: [    
  "Working across the full stack on multi-tenant SaaS applications for B2B and B2C, from interface to services.",
    "Integrated with multiple third-party services and data sources .",
    "Deployed and maintained backend services on AWS and CI/CD pipelines on GitHub Actions.",]
	},
	{
		role: "Fullstack Developer",
		company: "Botit",
		period: "2024-2025",
		logo: "/Botit.png",
		descriptions: [
       "Built and shipped internal applications for cross-functional teams, including promo code and notification systems.",
       "Built and optimized MongoDB pipelines for data querying and cleaning.",
    ],
	},
	{
		role: "Software Engineer Intern",
		company: "ECS",
		period: "2023",
		logo: "/Ecs.jpeg",
				descriptions: [
			'Gained hands-on experience in React and Django by developing end-to-end modules.',
      'Implemented Websockets for real-time communication for support chat group module.',
		],
	},

	
];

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
			{ rootMargin: "-50% 0px -50% 0px" }
		);

		items.current.forEach((el) => el && observer.observe(el));
		return () => observer.disconnect();
	}, []);

	return (
		<section id="experience" className="px-4 py-16 md:py-24">
			<div className="mx-auto max-w-4xl">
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
									className={`flex items-start gap-4 rounded-xl border p-4 transition-colors duration-300 ${
										isActive
											? "border-[var(--ink)]/20 bg-[var(--surface)]"
											: "border-transparent"
									}`}
								>
									{item.logo ? (
										<img
											src={item.logo}
											alt={`${item.company} logo`}
											className="h-12 w-12 shrink-0 rounded-lg border border-[var(--ink)]/10 object-contain p-1"
										/>
									) : (
										<div
											className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-dashed border-[var(--ink)]/30 bg-[var(--paper)] text-sm font-bold"
											aria-label={`${item.company} logo placeholder`}
										>
											{item.company
												.split(" ")
												.map((word) => word[0])
												.join("")
												.slice(0, 2)
												.toUpperCase()}
										</div>
									)}

									<div className="min-w-0">
										<p className="text-sm text-[var(--muted)]">
											{item.period}
										</p>
										<h3 className="text-xl font-semibold">{item.role}</h3>
										<p className="mb-2 font-medium">{item.company}</p>
										<ul className="list-disc pl-5 text-sm text-[var(--muted)]">
											{item.descriptions.map((desc, idx) => (
												<li key={idx}>{desc}</li>
											))}
										</ul>
									</div>
								</div>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}