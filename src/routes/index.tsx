import recepcao from "@/assets/clinica-recepcao.jpg";
import neodentLogo from "@/assets/neodent-logo.png";
import radioCuritibaLogo from "@/assets/radio-curitiba-logo.png";
import { createFileRoute } from "@tanstack/react-router";
import { ToothHero } from "@/components/ToothHero";
import { Reveal } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { site } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Instituto Brunet Odontologia — Facetas, restaurações e estética dental" },
      { name: "description", content: site.hero.text },
      { property: "og:title", content: "Instituto Brunet Odontologia" },
      { property: "og:description", content: site.hero.text },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const c = site.contato;
  return (
    <main className="bg-background text-foreground">
      <ScrollProgress />
      <ToothHero />

      <section id="cuidado" className="mx-auto max-w-5xl px-6 py-28 md:py-40 2xl:max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-copper">Nosso cuidado</p>
          <h2 className="mt-4 font-display text-4xl text-primary md:text-6xl">{site.cuidado.title}</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{site.cuidado.text}</p>
        </Reveal>
      </section>

      <section id="tratamentos" className="bg-sage/40 py-28">
        <div className="mx-auto max-w-7xl px-6 2xl:max-w-[100rem]">
          <Reveal><h2 className="font-display text-4xl text-primary md:text-5xl">Áreas de atendimento</h2></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.areas.map((a, i) => (
              <Reveal key={a.title} delay={(i % 4) * 100}>
                <article className="h-full rounded-3xl border border-border bg-card p-8 transition hover:-translate-y-1">
                  <span className="font-display text-2xl text-copper">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-2xl text-primary">{a.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{a.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="border-y border-border bg-card py-10">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-copper">Patrocinadores oficiais</p>
          <div className="mt-7 flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <img src={neodentLogo} alt="Neodent" className="h-14 w-auto object-contain" />
              <p className="max-w-[14rem] text-xs text-muted-foreground">Implantes de titânio com tecnologia e qualidade reconhecidas mundialmente.</p>
            </div>
            <span className="hidden h-20 w-px bg-border sm:block" aria-hidden="true" />
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex items-center gap-2.5" aria-label="Radiocenter Curitiba Radiodiagnóstico Digital">
                <svg viewBox="0 0 22 40" className="h-10 w-auto shrink-0" aria-hidden="true">
                  <path d="M17,1 Q-2,20 17,39 Q5,31 5,20 Q5,9 17,1Z" fill="oklch(0.78 0.12 65)" opacity="0.8"/>
                </svg>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2">
                    <p className="font-sans text-[1.6rem] font-light leading-tight tracking-wide text-neutral-900">radiocenter</p>
                    <p className="font-sans text-[1.6rem] font-light leading-tight tracking-wide text-orange-500">curitiba</p>
                  </div>
                </div>
                <div className="mx-1 h-8 w-px bg-neutral-300" aria-hidden="true" />
                <p className="max-w-[12rem] text-left text-xs leading-snug text-muted-foreground">Radiodiagnóstico digital de alta precisão para diagnósticos odontológicos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="profissionais" className="mx-auto max-w-7xl px-6 py-28">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-copper">Nossa equipe</p>
          <h2 className="mt-4 text-center font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl">Profissionais</h2>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-6">
          {site.equipe.map((m, i) => (
            <li key={m.nome} className="sm:col-span-2 sm:[&:nth-child(4)]:col-start-2">
              <Reveal delay={i * 80} className="flex h-full flex-col items-center text-center">
                <img src={m.foto} alt={m.nome} loading="lazy" className="aspect-square w-full max-w-44 rounded-full border border-border object-cover object-[50%_20%]" />
                <h3 className="mt-5 min-h-[3.5rem] font-display text-xl leading-tight text-balance text-primary sm:text-2xl">{m.nome}</h3>
                {m.especialidade && <p className="mt-2 text-sm text-muted-foreground">{m.especialidade}</p>}
                <p className="mt-1 h-4 text-xs uppercase tracking-[0.2em] text-copper">{m.cro}</p>
                <div className="mt-auto flex w-full max-w-44 flex-col gap-2 pt-5 text-sm">
                  {m.whatsapp ? (
                    <a href={`https://wa.me/${m.whatsapp}?text=Oi%2C%20tudo%20bem%3F%20Eu%20vim%20pelo%20site%20e%20gostaria%20de%20marcar%20uma%20consulta%2C%20qual%20dia%20e%20hor%C3%A1rio%20teria%20disponibilidade%3F`} target="_blank" rel="noreferrer" aria-label={`WhatsApp de ${m.nome}`} className="flex items-center justify-center gap-2 rounded-full border border-border px-3 py-2 text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
                      <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02z"/></svg>
                      WhatsApp
                    </a>
                  ) : (
                    <div className="h-9" aria-hidden="true" />
                  )}
                  {m.instagram ? (
                    <a href={`https://www.instagram.com/${m.instagram}`} target="_blank" rel="noreferrer" aria-label={`Instagram de ${m.nome}`} className="flex min-w-0 items-center justify-center gap-2 rounded-full border border-border px-3 py-2 text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
                      <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
                      <span className="truncate">@{m.instagram}</span>
                    </a>
                  ) : (
                    <div className="h-9" aria-hidden="true" />
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-primary py-36 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-copper">Como funciona</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl lg:text-8xl">
              Jornada do<br />paciente
            </h2>
          </Reveal>

          <ol className="mt-24">
            {site.jornada.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <li className="relative border-t border-primary-foreground/15 py-14 md:grid md:grid-cols-[38%_1fr] md:gap-12 md:py-20">
                  {/* Ghost number */}
                  <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-display text-[22vw] leading-none text-primary-foreground/[0.04] md:static md:translate-y-0 md:text-[11rem] lg:text-[14rem]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {/* Content */}
                  <div className="relative flex flex-col justify-center">
                    <span className="text-[0.6rem] uppercase tracking-[0.35em] text-copper">Etapa {i + 1}</span>
                    <h3 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{s.title}</h3>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/70">{s.text}</p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/40">{s.detalhe}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={300}>
            <p className="mt-20 border-t border-primary-foreground/15 pt-10 font-display text-xl italic text-primary-foreground/35 md:text-2xl">
              "Cada detalhe importa. Cada sorriso é único."
            </p>
          </Reveal>
        </div>
      </section>

      <section id="contato" className="mx-auto max-w-6xl px-6 py-28 text-center">
        <Reveal>
          <h2 className="font-display text-4xl text-primary md:text-6xl">Vamos conversar?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Agende uma avaliação e conte para nós o que você procura.</p>
          {(c.whatsapp || c.telefone) && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {c.whatsapp && (
                <a href={`https://wa.me/${c.whatsapp}?text=Oi%2C%20tudo%20bem%3F%20Eu%20vim%20pelo%20site%20e%20gostaria%20de%20marcar%20uma%20consulta%2C%20qual%20dia%20e%20hor%C3%A1rio%20teria%20disponibilidade%3F`} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">Agendar pelo WhatsApp</a>
              )}
              {c.telefone && (
                <a href={`tel:${c.telefone.replace(/[^\d+]/g, "")}`} className="rounded-full border border-primary px-7 py-3.5 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">Ligar: {c.telefone}</a>
              )}
            </div>
          )}
          <div className="mt-16 text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-copper">Endereço</p>
            <p className="mt-2 font-display text-2xl text-primary md:text-3xl">{c.endereco}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <img src={recepcao} alt="Recepção do Instituto Brunet Odontologia" loading="lazy" className="aspect-[4/3] w-full rounded-3xl border border-border object-cover" />
              <iframe title="Mapa do Instituto Brunet" src={`https://www.google.com/maps?q=${encodeURIComponent("Brunet Odontologia, " + c.endereco)}&output=embed`} loading="lazy" className="aspect-[4/3] w-full rounded-3xl border border-border" />
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Brunet Odontologia, " + c.endereco)}`} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full border border-primary px-5 py-2 text-sm uppercase tracking-[0.2em] text-primary transition hover:bg-primary hover:text-primary-foreground">Como chegar</a>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border bg-sage/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 text-sm text-muted-foreground md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-primary">{site.name}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-copper">Visite</p>
            <p className="mt-3">{c.endereco}</p>
            {c.horarios && <p className="mt-2">{c.horarios}</p>}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-copper">Fale com a gente</p>
            <ul className="mt-3 space-y-2">
              {c.telefone && <li><a href={`tel:${c.telefone.replace(/[^\d+]/g, "")}`} className="hover:text-primary">{c.telefone}</a></li>}
              {c.whatsapp && <li><a href={`https://wa.me/${c.whatsapp}?text=Oi%2C%20tudo%20bem%3F%20Eu%20vim%20pelo%20site%20e%20gostaria%20de%20marcar%20uma%20consulta%2C%20qual%20dia%20e%20hor%C3%A1rio%20teria%20disponibilidade%3F`} target="_blank" rel="noreferrer" className="hover:text-primary">WhatsApp</a></li>}
              <li><a href="#contato" className="hover:text-primary">{site.navCta}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {site.name}</p>
            {site.responsavelTecnico.nome && (
              <p>Responsável técnico: {site.responsavelTecnico.nome}{site.responsavelTecnico.cro && ` · ${site.responsavelTecnico.cro}`}</p>
            )}
          </div>
        </div>
      </footer>
    </main>
  );
}
