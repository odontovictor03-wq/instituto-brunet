import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-[110rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:px-6 lg:flex lg:justify-between lg:gap-6 lg:px-12 2xl:px-20">
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:shrink-0"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-primary bg-primary font-display text-2xl font-semibold text-primary-foreground ring-1 ring-copper/50 ring-offset-2 ring-offset-background sm:size-14 sm:text-3xl">
            IB
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-sm font-bold uppercase tracking-normal text-primary sm:text-base">
              Instituto Brunet
            </span>
            <span className="mt-2 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-copper-strong sm:text-xs">
              Odontologia
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções do site">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-primary/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contato"
            className="hidden whitespace-nowrap rounded-full border border-primary/40 px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:inline-block"
          >
            {site.navCta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Abrir menu"
            className="grid size-10 place-items-center rounded-full border border-primary/25 text-primary lg:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d={open ? "M3 3l10 10M13 3L3 13" : "M2 4h12M2 8h12M2 12h12"}
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-md lg:hidden"
          aria-label="Seções do site"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-3 py-2.5 text-sm text-primary/85 transition-colors hover:bg-sage/50 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-3 block whitespace-nowrap rounded-full border border-primary/40 px-5 py-3 text-center text-[0.68rem] font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {site.navCta}
          </a>
        </nav>
      )}
    </header>
  );
}
