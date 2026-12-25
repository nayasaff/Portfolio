import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-mt-16 snap-start snap-always transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 scale-100 opacity-100 blur-none"
          : "translate-y-10 scale-[0.985] opacity-0 blur-[2px]"
      }`}
    >
      {children}
    </div>
  );
}