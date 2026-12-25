import { useEffect, useRef, useState } from "react";

export default function About() {
	const sectionRef = useRef<HTMLElement>(null);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const section = sectionRef.current;
		if (!section) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(section);
		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={sectionRef}
			id="about"
			className="scroll-mt-16 border-t border-[var(--ink)]/15 px-4 py-16 md:py-24"
		>
			<div
				className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
					isVisible
						? "translate-y-0 opacity-100"
						: "translate-y-10 opacity-0"
				}`}
			>
       
				<h2 className="mb-6 text-3xl font-bold tracking-tighter md:text-5xl">
					About Me
				</h2>

				<p className="mb-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
					Hey there, I’m Naya. I graduated from German International University with a degree in Computer Science. I’m a fullstack developer with 
                   <mark className="rounded-md bg-transparent px-1.5 py-0.5 font-semibold text-[var(--ink)]">
  3+ years of experience
</mark>
                    building web applications from the interface to the database. 
                    <br/>
                    <br/>
                    My work involves multi-tenant SaaS platforms, promocode management systems, and wellbeing tools, as well as other web applications. I have a strong understanding of both front-end and back-end technologies, and I enjoy creating seamless user experiences while ensuring the underlying architecture is robust and scalable.
                
					<br />
					<br />
					I work mainly with React, TypeScript and Tailwind CSS on the front end,
					and{" "}
					Node.js, Django with SQL on the back end ans AWS for cloud deployment.
			
		
				</p>

			<div className="mt-10 grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
  {[
    { value: "3+", label: "Years of experience" },
    { value: "AWS", label: "Certified" },
    { value: "4", label: "Projects shipped" },
  ].map((stat) => (
    <div
      key={stat.label}
      className="group rounded-2xl border border-[var(--ink)]/10 bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#EF6EA7] hover:shadow-lg hover:shadow-fuchsia-500/20 motion-reduce:transform-none"
    >
      <p className="text-3xl font-bold tracking-tight transition-colors group-hover:text-[#EF6EA7]">
        {stat.value}
      </p>
      <p className="mt-1 text-sm text-[var(--muted)]">{stat.label}</p>
    </div>
  ))}
</div>
			</div>
		</section>
	);
}
