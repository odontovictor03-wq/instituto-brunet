import { useEffect, useRef } from "react";
import baseImg from "@/assets/dente-base.jpg";
import capImg from "@/assets/dente-camada.png";
import { site } from "@/content/site";

// Distância (em % da altura da imagem) que a camada externa desce até encaixar no dente.
const FIT_OFFSET = 8.9;

export function ToothHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      const p = reduce.matches ? 1 : raw;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="inicio" ref={ref} className="tooth-hero relative h-[115vh] md:h-[170vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative h-full md:grid md:grid-cols-[46%_54%]">

          {/* Tooth panel: full-bleed background on mobile, right column on desktop */}
          <div className="absolute inset-0 md:static md:order-2 md:overflow-hidden">
            <div className="tooth-frame relative h-full w-full">
              <img
                src={baseImg}
                alt="Modelo anatômico de dente com a camada externa se encaixando"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fetchPriority="high"
              />
              <img
                src={capImg}
                alt=""
                aria-hidden="true"
                className="tooth-cap absolute inset-0 h-full w-full object-cover object-center"
                style={{ transform: `translateY(calc(var(--p) * ${FIT_OFFSET}%))` }}
                fetchPriority="high"
              />
              {/* Vignette cinematográfico */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,transparent_30%,rgb(0_0_0/0.4)_100%)]" />
              {/* Gradiente para texto legível no mobile */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-background via-background/80 to-transparent md:hidden" />
            </div>
          </div>

          {/* Text panel */}
          <div className="hero-text absolute bottom-0 left-0 right-0 z-10 px-7 pb-16 pt-32 md:static md:flex md:flex-col md:justify-center md:px-12 md:py-16 lg:px-16 xl:px-20">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-copper-strong sm:text-sm">{site.name}</p>
            <h1 className="font-display text-[2.6rem] leading-[1.05] text-balance text-primary sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
              {site.hero.title}
            </h1>
            <p className="mt-5 max-w-xs text-sm text-muted-foreground sm:max-w-sm sm:text-base md:max-w-md">
              {site.hero.text}
            </p>
            <a
              href="#cuidado"
              className="mt-8 inline-flex w-fit items-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {site.hero.cta}
            </a>
          </div>

        </div>

        <div className="scroll-hint pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          Role para ver
          <span className="mx-auto mt-2 block h-8 w-px bg-copper/60" />
        </div>
      </div>
    </section>
  );
}
