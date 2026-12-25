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
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
					ad minim veniam, quis nostrud exercitation ullamco laboris.
				</p>

				<p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
					Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
					cupidatat non proident, sunt in culpa qui officia deserunt mollit
					anim id est laborum.
				</p>
			</div>
		</section>
	);
}
