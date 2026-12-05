"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PiPauseBold, PiPlayBold } from "react-icons/pi";

type Feature = {
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    title: "Relaciones comerciales transparentes",
    description:
      "Promovemos acuerdos basados en la comunicación clara, el respeto mutuo y condiciones comerciales que generen valor para ambas partes.",
  },
  {
    title: "Conocemos a quienes trabajan con nosotros",
    description:
      "Conocer a nuestros clientes y proveedores nos permite construir relaciones de confianza y trabajar con información clara desde el inicio.", // ← ejemplo, ajusta
  },
  {
    title: "Atención al origen de los minerales",
    description:
      "La procedencia de los minerales es un aspecto importante de nuestra actividad. Promovemos la revisión de información y documentación que permita conocer su origen.",
  },
  {
    title: "Responsabilidad en cada operación",
    description:
      "Asumimos cada relación comercial con seriedad y compromiso, procurando que nuestras actividades se desarrollen bajo criterios de transparencia y responsabilidad.",
  },
];

const DURATION_MS = 6000;
const pad = (n: number) => String(n).padStart(2, "0");

function SealIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-6 shrink-0 transition-transform duration-300 ${
        active ? "scale-110" : "scale-100"
      }`}
    >
      <path
        d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1L12 1.5z"
        className={`transition-colors duration-300 ${
          active ? "fill-accent" : "fill-gray"
        }`}
      />
      <path
        d="M8 12.4l2.7 2.7L16.2 9.5"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-colors duration-300 ${
          active ? "stroke-white" : "stroke-primary/60"
        }`}
      />
    </svg>
  );
}

export default function FeatureAccordion() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false); // solo mouse
  const [keyboardFocus, setKeyboardFocus] = useState(false); // solo teclado
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = !reducedMotion;
  const paused = userPaused || hovered || keyboardFocus || !inView;

  const next = () => setActive((i) => (i + 1) % FEATURES.length);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = FEATURES.length - 1;
    let target: number | null = null;

    if (e.key === "ArrowDown") target = i === last ? 0 : i + 1;
    if (e.key === "ArrowUp") target = i === 0 ? last : i - 1;
    if (e.key === "Home") target = 0;
    if (e.key === "End") target = last;

    if (target !== null) {
      e.preventDefault();
      setActive(target);
      buttonRefs.current[target]?.focus();
    }
  }

  return (
    <div
      ref={rootRef}
      className="w-full max-w-160 rounded-4xl border border-gray bg-white px-6 pt-2 sm:px-10 sm:pt-4"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocusCapture={(e) =>
        setKeyboardFocus(e.target.matches(":focus-visible"))
      }
      onBlurCapture={() => setKeyboardFocus(false)}
    >
      <ul className="divide-y divide-primary/15">
        {FEATURES.map((feature, i) => {
          const isActive = i === active;
          const buttonId = `${baseId}-btn-${i}`;
          const panelId = `${baseId}-panel-${i}`;

          return (
            <li key={feature.title} className="relative">
              <h3>
                <button
                  ref={(el) => {
                    buttonRefs.current[i] = el;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group flex w-full items-center gap-4 rounded-lg py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <SealIcon active={isActive} />
                  <span
                    className={`text-[clamp(1.0625rem,1rem+0.4vw,1.375rem)] font-semibold leading-tight tracking-tight transition-colors duration-300 ${
                      isActive
                        ? "text-black"
                        : "text-muted group-hover:text-black"
                    }`}
                  >
                    {feature.title}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isActive
                    ? "visible grid-rows-[1fr] opacity-100"
                    : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  {/* pl-10 = icono (size-6) + gap-4, alineado con el título */}
                  <p className="max-w-[44ch] pb-6 pl-10 text-base leading-relaxed text-darkGray">
                    {feature.description}
                  </p>
                </div>
              </div>

              {isActive && autoplay && (
                <span
                  aria-hidden="true"
                  onAnimationEnd={next}
                  className="feature-progress absolute inset-x-0 bottom-0 h-0.5 origin-left"
                  style={{
                    animationDuration: `${DURATION_MS}ms`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>

      {/* Pie: posición + control de pausa */}
      <div className="flex items-center justify-between border-t border-primary/15 py-4">
        <p
          aria-live="polite"
          className="text-xs font-bold tracking-wider text-darkGray tabular-nums"
        >
          <span className="text-black">{pad(active + 1)}</span> /{" "}
          {pad(FEATURES.length)}
        </p>

        {autoplay && (
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-label={
              userPaused ? "Reanudar rotación automática" : "Pausar rotación automática"
            }
            className="flex size-8 items-center justify-center rounded-full border border-black/15 text-black outline-none transition-colors duration-200 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-accent"
          >
            {userPaused ? (
              <PiPlayBold aria-hidden="true" className="size-3.5" />
            ) : (
              <PiPauseBold aria-hidden="true" className="size-3.5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}