import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, stagger } from "motion";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fait monter le bloc (ou ses enfants) à l'entrée dans l'écran. Le contenu reste visible sans JavaScript. */
export function Reveal({ children, className, items = false }: { children: ReactNode; className?: string; items?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || el.getBoundingClientRect().top < window.innerHeight) return;
    const targets = items ? Array.from(el.children) as HTMLElement[] : [el];
    targets.forEach((t) => (t.style.opacity = "0"));
    return inView(el, () => {
      animate(targets, { opacity: [0, 1], y: [48, 0] }, { delay: stagger(0.09), duration: 0.8, ease: [0.22, 1, 0.36, 1] });
    }, { amount: 0.1 });
  }, [items]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Titre qui apparaît mot par mot (CSS : joué dès le premier rendu). */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="word" style={{ animationDelay: `${i * 70}ms` }}>
          {word}{" "}
        </span>
      ))}
    </>
  );
}
