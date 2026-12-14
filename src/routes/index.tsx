import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Facebook, Instagram, Landmark, Mail, MessageCircle, Phone, Star } from "lucide-react";

const recensioni: [string, string][] = [
  ["Spiegazioni dettagliate e molto attenta alla salute del paziente", "M. S."],
  ["Cordiale, attenta, molto disponibile, mi sono trovata molto bene", "L. P."],
  [
    "La dottoressa ti mette subito a tuo agio, ascolta e spiega tutto senza mai farti sentire giudicata",
    "A. M.",
  ],
  ["La dottoressa ha grande capacità di empatia e ascolto. Mi sono trovata a mio agio", "M. A."],
  ["Sono molto soddisfatta come prima visita, sono sicura che risolverò il mio problema", "M. C."],
  ["Dottoressa attenta e professionale, grande spazio dato al paziente e all'ascolto!", "S. C."],
  ["Visita completa, professionale e molto utile per il benessere alimentare", "A. P."],
  ["Molto attenta e preparata. Ho raggiunto buonissimi risultati", "L. P."],
  ["Bene, soddisfatta, molto professionale, da consigliare", "G. C."],
  [
    "Dottoressa eccellente sotto ogni profilo ma soprattutto molto incoraggiante. Dettagliata nella spiegazione",
    "V. F.",
  ],
];
import {
  portrait,
  collage,
  vegetariana,
  rieducazione,
  donna,
  sportiva,
  logo,
  bioimpedenziometria,
  plicometro,
  metroBilancia,
  studio,
} from "../assets/optimized-images";

const mapsUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nutrirsi Consapevolmente | Biologa Nutrizionista" },
      {
        name: "description",
        content:
          "Percorsi di nutrizione consapevole, personalizzati e fondati sull'ascolto e sulle evidenze scientifiche.",
      },
      { property: "og:title", content: "Nutrirsi Consapevolmente | Biologa Nutrizionista" },
      {
        property: "og:description",
        content:
          "Un rapporto sereno con il cibo, costruito insieme con metodo, ascolto e consapevolezza.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [focus, setFocus] = useState<string | null>(null);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (els.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-sage/40">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10 lg:px-16">
          <a href="#inizio" className="flex min-w-0 items-center gap-3">
            <img
              {...logo}
              sizes="70px"
              loading="eager"
              fetchPriority="high"
              alt="Nutrirsi Consapevolmente"
              className="h-11 w-auto shrink-0 object-contain md:h-12"
            />
            <span className="font-display text-sm leading-tight md:text-base">
              <span className="block text-terra">Dott.ssa Chiara Micucci</span>
              <span className="block">Biologa Nutrizionista</span>
            </span>
          </a>
          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-6 font-display text-base leading-tight text-ink/70 lg:flex xl:text-lg"
          >
            <a href="#approccio" className="underline-link">
              Presentazione
            </a>
            <a href="#percorsi" className="underline-link">
              Metodo
            </a>
            <a href="#chi-sono" className="underline-link">
              Formazione
            </a>
            <a href="#specializzazioni" className="underline-link">
              Specializzazioni
            </a>
            <a href="#strumenti" className="underline-link">
              Strumenti
            </a>
            <a
              href="#prenota"
              className="btn-sheen chrome-ring inline-flex items-center rounded-full bg-terra px-5 py-2 text-paper transition-transform hover:-translate-y-0.5"
            >
              Contatti
            </a>
          </nav>
          <a
            href="#prenota"
            className="btn-sheen chrome-ring inline-flex items-center rounded-full bg-terra px-4 py-2 font-display text-base leading-tight text-paper transition-transform hover:-translate-y-0.5 lg:hidden"
          >
            Contatti
          </a>
        </div>
      </header>

      <main id="inizio">
        <section className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-10 md:px-10 md:pb-4 md:pt-20 lg:px-16 lg:pt-24">
          <div className="grid grid-cols-12 items-center gap-x-0 gap-y-6 md:gap-6">
            <div className="order-2 col-span-12 md:order-1 md:col-span-7">
              <h1 className="anim d2 text-balance font-display text-2xl leading-[1.2] md:text-3xl lg:text-4xl xl:text-[2.75rem]">
                Non esistono cibi buoni o cattivi, ma{" "}
                <span className="text-terra">scelte consapevoli.</span>
              </h1>
              <p className="font-display anim d3 mt-7 max-w-[52ch] text-base leading-relaxed text-ink/70 lg:text-lg">
                Un percorso che unisce rigore scientifico e ascolto, per costruire un rapporto
                sereno con il cibo e abitudini che durano nel tempo.
              </p>
              <p className="font-display anim d3 mt-4 max-w-[52ch] text-base leading-relaxed text-ink/70 lg:text-lg">
                Credo che prendersi cura del corpo inizi dall’ascolto. Per questo ogni indicazione
                nasce dal confronto e si traduce in scelte concrete, comprensibili e compatibili con
                la vita di ogni giorno.
              </p>

              <div className="anim d4 mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#prenota"
                  className="font-display btn-sheen chrome-ring inline-flex rounded-full bg-terra px-6 py-3 text-sm text-paper transition-transform hover:-translate-y-0.5"
                >
                  Prenota un colloquio
                </a>
                <a href="#percorsi" className="font-display underline-link text-sm text-ink">
                  Scopri il percorso →
                </a>
              </div>
            </div>
            <div className="order-1 col-span-12 md:order-2 md:col-span-5">
              <div className="anim d2 float overflow-hidden rounded-media bg-paper">
                <img
                  {...portrait}
                  sizes="(min-width: 1440px) 533px, (min-width: 1024px) calc((100vw - 152px) * 5 / 12), (min-width: 768px) calc((100vw - 104px) * 5 / 12), calc(100vw - 40px)"
                  loading="eager"
                  fetchPriority="high"
                  alt="Dott.ssa Chiara Micucci, biologa nutrizionista, con una mela"
                  className="aspect-[4/5] w-full object-cover mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Recensioni dei pazienti"
          className="reveal marquee-mask overflow-hidden border-y border-ink/10 bg-sage/10 py-6"
        >
          <div className="marquee-track flex w-max gap-4">
            {[...recensioni, ...recensioni].map(([testo, nome], i) => (
              <figure
                key={i}
                className="w-[300px] shrink-0 rounded-media border border-ink/10 bg-paper px-5 py-4 md:w-[340px]"
              >
                <div className="flex gap-0.5 text-terra" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="font-display mt-2 text-sm leading-relaxed text-ink/80">
                  “{testo}”
                </blockquote>
                <figcaption className="font-display mt-2 text-xs text-ink/50">
                  MioDottore
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          id="approccio"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 py-16 md:px-10 md:py-24 lg:px-16 lg:py-28"
        >
          <div className="grid grid-cols-12 items-stretch gap-x-0 gap-y-8 md:gap-8">
            <div className="col-span-12 flex min-w-0 flex-col lg:col-span-6">
              <span className="font-display text-5xl text-sage/60 lg:text-6xl">01</span>
              <h2 className="mt-2 text-balance font-display text-2xl md:text-3xl lg:text-4xl">
                Un metodo, non una dieta
              </h2>
              <div className="mt-8 aspect-[1448/1086] w-full overflow-hidden rounded-media border border-ink/15">
                <img
                  {...studio}
                  sizes="(min-width: 1440px) 638px, (min-width: 1024px) calc((100vw - 160px) / 2), (min-width: 768px) calc(100vw - 82px), calc(100vw - 42px)"
                  loading="lazy"
                  decoding="async"
                  alt="La biologa nutrizionista nel suo studio, seduta alla scrivania"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-12 flex min-w-0 flex-col lg:col-span-6 lg:justify-end">
              <p className="font-display mt-6 text-base leading-relaxed text-ink/70 lg:mt-0 lg:text-lg lg:leading-[1.45]">
                Credo in un percorso costruito su misura, basato sull’ascolto e su obiettivi
                realistici e sostenibili nel tempo. Non propongo diete restrittive, ma percorsi
                personalizzati che aiutano a costruire un rapporto sereno con il cibo, migliorando
                salute, energia e benessere.
                <br />
                Il mio approccio si concentra su un'alimentazione basata sulla dieta mediterranea,
                ponendo maggior attenzione sulle proprietà degli alimenti di origine vegetale.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-4 lg:gap-4">
                {[
                  ["Ascolto", "Spazio alle tue domande, al tuo vissuto e alle tue abitudini."],
                  ["Evidenza", "Scelte fondate sulla scienza, mai sulle mode."],
                  ["Flessibilità", "Un piano che vive con te, non contro di te."],
                  [
                    "Continuità",
                    "Un accompagnamento oltre il primo consulto, con contatti e controlli periodici.",
                  ],
                ].map(([title, copy], index) => (
                  <div
                    key={title}
                    className="group relative overflow-hidden rounded-media border border-ink/10 bg-sage/5 p-4 transition-all duration-500 hover:-translate-y-1 hover:border-terra/40 hover:bg-sage/15 hover:shadow-lg"
                  >
                    <span className="absolute left-0 top-0 h-0 w-[3px] bg-terra transition-[height] duration-500 group-hover:h-full" />
                    <h3 className="relative font-display text-lg transition-colors duration-300 group-hover:text-terra">
                      {title}
                    </h3>
                    <p className="relative font-display mt-2 text-sm text-ink/60 transition-colors duration-300 group-hover:text-ink/80 md:text-sm">
                      {copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="percorsi"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 pb-16 md:px-10 md:pb-24 lg:px-16 lg:pb-28"
        >
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="font-display text-5xl text-sage/60 lg:text-6xl">02</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl">Come funziona?</h2>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {[
              [
                "Primo colloquio",
                "Un primo incontro per conoscerci, fissare i tuoi obiettivi, valutare il tuo stato di salute e stile di vita e definire insieme il punto di partenza, attraverso l'anamnesi e l'utilizzo di strumenti specifici.",
              ],
              [
                "Monitoraggio",
                "Dopo aver preso visione del piano alimentare, ci teniamo aggiornati sugli sviluppi, chiarimenti ed eventuali dubbi o domande sorte durante il percorso.",
              ],
              [
                "Controlli",
                "Dopo un mese e mezzo dal primo colloquio e con successiva cadenza mensile, ci rivediamo per valutare i cambiamenti dei valori antropometrici e modificare il piano alimentare.",
              ],
              [
                "Mantenimento",
                "Una volta raggiunti gli obiettivi prefissati, procediamo con una fase di mantenimento volta a consolidare il percorso fatto finora e a sedimentare uno stile di vita sano ed equilibrato, restando a tua disposizione per controlli e piccoli aggiustamenti quando servono.",
              ],
            ].map(([title, copy], index) => (
              <article
                key={title}
                className={`group relative flex h-full flex-col border-t border-ink/15 px-5 pb-6 pt-5 transition-transform duration-500 hover:-translate-y-1 ${["bg-sage/5", "bg-sage/10", "bg-sage/15", "bg-sage/20"][index]}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-[2px] left-0 h-[3px] bg-terra transition-[width] duration-500 group-hover:w-full ${["w-1/4", "w-1/2", "w-3/4", "w-full"][index]}`}
                />
                <span className="font-display text-xs tracking-[0.24em] text-terra">
                  Passo {index + 1}
                </span>
                <h3 className="mt-2 font-display text-xl md:text-2xl">{title}</h3>
                <p className="font-display mt-3 text-sm leading-relaxed text-ink/70 text-pretty md:text-base">
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="chi-sono"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 pb-16 md:px-10 md:pb-24 lg:px-16 lg:pb-28"
        >
          <div className="grid grid-cols-12 items-center gap-x-0 gap-y-8 md:gap-8">
            <div className="col-span-12 md:col-span-4">
              <img
                {...collage}
                sizes="(min-width: 1440px) 416px, (min-width: 1024px) calc((100vw - 192px) / 3), (min-width: 768px) calc((100vw - 144px) / 3), calc(100vw - 40px)"
                loading="lazy"
                decoding="async"
                alt="Laurea magistrale in Scienze della Nutrizione all'Università di Pisa"
                className="aspect-square w-full rounded-media object-cover"
              />
            </div>
            <div className="col-span-12 min-w-0 md:col-span-8">
              <span className="font-display text-5xl text-sage/60 lg:text-6xl">03</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl">
                La mia formazione
              </h2>
              <p className="font-display mt-5 max-w-[80ch] text-base leading-relaxed text-ink/70 md:text-lg">
                Sono una Biologa Nutrizionista con una laurea triennale in Biologia della Nutrizione
                conseguita presso l'Università di Camerino (L-13) nel 2021 e una laurea magistrale
                in Scienze della Nutrizione ottenuta presso l’Università di Pisa (LM-61) nel 2024.
              </p>
              <p className="font-display mt-4 max-w-[80ch] text-base leading-relaxed text-ink/70 md:text-lg">
                Ho conseguito l’abilitazione come Biologa Nutrizionista tramite l’Esame di Stato
                all’Università del Sannio nel 2024. La mia formazione si è consolidata attraverso
                tirocini privati presso studi di Biologhe Nutrizioniste.
              </p>
              <p className="font-display mt-4 max-w-[80ch] text-base leading-relaxed text-ink/70 md:text-lg">
                Continuo costantemente ad aggiornarmi tramite seminari, corsi ed eventi, sia in
                presenza che online.
              </p>
            </div>
          </div>
        </section>

        <section
          id="specializzazioni"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 py-16 md:px-10 md:py-24 lg:px-16 lg:py-28"
        >
          <div className="max-w-[80ch]">
            <span className="font-display text-5xl text-sage/60 lg:text-6xl">04</span>
            <h2 className="mt-2 text-balance font-display text-2xl md:text-3xl lg:text-4xl">
              Le mie specializzazioni
            </h2>
            <p className="font-display mt-5 max-w-[80ch] text-base leading-relaxed text-ink/70 md:text-lg">
              Affronto diverse tematiche legate all'alimentazione, tra cui gestione della fame
              nervosa, problematiche correlate all'intestino, ricomposizione corporea,{"\u00a0"}e
              varie tipologie di patologie{"\u00a0"}legate ad esempio alla tiroide, al diabete, ma
              anche celiachia, ipercolesterolemia, gastrite e PCOS.{"\u00a0"}Tratto alcune aree di
              approfondimento con percorsi specifici, integrando evidenza scientifica e ascolto
              delle tue condizioni personali.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-12 items-center gap-x-0 gap-y-8 md:gap-8 lg:items-stretch">
            <div className="col-span-12 md:order-1 md:col-span-8">
              <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:content-between">
                {(
                  [
                    [
                      "Alimentazione vegetariana",
                      "Educazione ad un'alimentazione più vegetale e meno basata sulla carne.",
                    ],
                    [
                      "Nutrizione sportiva",
                      "Strategie alimentari in linea con i tuoi obiettivi di allenamento.",
                    ],
                    [
                      "Alimentazione per la donna",
                      "Supporto nutrizionale nelle diverse fasi della vita di una donna, dalla gestione della sindrome premestruale, alle fasi del ciclo mestruale e altre patologie come endometriosi e PCOS, fino alla maternità, allattamento e menopausa.",
                    ],
                    [
                      "Rieducazione alimentare",
                      "Ritrovare un rapporto sereno e bilanciato con il cibo e imparare a fare delle scelte consapevoli sulla qualità dell'alimento e su ciò che lo compone, così come saper interpretare in maniera cosciente le etichette.\nL'obiettivo finale è continuare a mettere in pratica le scelte apprese per uno stile di vita sano.",
                    ],
                  ] as [string, string][]
                ).map(([title, copy]) => (
                  <div
                    key={title}
                    onMouseEnter={() => setFocus(title)}
                    onMouseLeave={() => setFocus(null)}
                    className={`group rounded-media border px-5 py-5 transition-all duration-500 hover:-translate-y-1 hover:border-terra/40 hover:bg-sage/15 hover:shadow-lg ${focus === title ? "-translate-y-1 border-terra/40 bg-sage/15 shadow-lg" : "border-ink/10 bg-sage/5"}`}
                  >
                    <h3
                      className={`font-display text-lg transition-colors duration-300 group-hover:text-terra md:text-xl ${focus === title ? "text-terra" : ""}`}
                    >
                      {title}
                    </h3>
                    <span
                      aria-hidden
                      className={`mt-2 block h-[2px] origin-left bg-terra transition-transform duration-500 ease-out group-hover:scale-x-100 ${focus === title ? "scale-x-100" : "scale-x-0"}`}
                    />
                    <p
                      className={`font-display mt-3 text-sm leading-relaxed transition-colors duration-300 group-hover:text-ink/80 whitespace-pre-line md:text-base ${focus === title ? "text-ink/80" : "text-ink/60"}`}
                    >
                      {copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:order-2 md:col-span-4">
              <div className="grid h-full grid-cols-2 gap-3 lg:content-between">
                {[
                  { img: vegetariana, label: "Alimentazione vegetariana" },
                  { img: sportiva, label: "Nutrizione sportiva" },
                  { img: donna, label: "Alimentazione per la donna" },
                  { img: rieducazione, label: "Rieducazione alimentare" },
                ].map(({ img, label }) => (
                  <figure
                    key={label}
                    onMouseEnter={() => setFocus(label)}
                    onMouseLeave={() => setFocus(null)}
                    className={`transition-all duration-500 ${focus === label ? "-translate-y-1" : ""} ${focus && focus !== label ? "opacity-50" : ""}`}
                  >
                    <img
                      {...img}
                      sizes="(min-width: 1440px) 202px, (min-width: 1024px) calc((100vw - 228px) / 6), (min-width: 768px) calc((100vw - 180px) / 6), calc((100vw - 52px) / 2)"
                      loading="lazy"
                      decoding="async"
                      alt={label}
                      className={`aspect-square w-full rounded-media border object-cover transition-all duration-500 ${focus === label ? "border-terra/60 shadow-lg" : "border-ink/10"}`}
                    />
                    <figcaption
                      className={`mt-2 text-center text-[11px] leading-tight transition-colors duration-500 ${focus === label ? "text-terra" : "text-ink/55"}`}
                    >
                      {label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="strumenti"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 pb-16 md:px-10 md:pb-24 lg:px-16 lg:pb-28"
        >
          <div className="mb-10">
            <span className="font-display text-5xl text-sage/60 lg:text-6xl">05</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl">Gli strumenti</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {[
              [
                "Plicometro",
                "Permette di misurare le pliche cutanee in punti specifici del corpo e di seguire nel tempo i cambiamenti del tessuto adiposo sottocutaneo, attraverso rilevazioni accurate e ripetibili.",
              ],
              [
                "Bioimpedenziometria",
                "Un’analisi semplice e non invasiva della composizione corporea, utile per approfondire la distribuzione dei liquidi e della massa magra e interpretare il percorso nutrizionale in modo più completo.",
              ],
              [
                "Metro e bilancia",
                "La rilevazione del peso e delle circonferenze corporee consente di osservare l’andamento del percorso nel tempo, andando oltre il singolo numero e considerando insieme i diversi cambiamenti.",
              ],
            ].map(([title, copy], index) => (
              <article
                key={title}
                className={`group relative flex flex-col px-5 pb-6 pt-6 transition-all duration-500 hover:-translate-y-1.5 ${index === 1 ? "border-t-2 border-terra bg-sage/10 md:-mt-6" : "border-t border-ink/20 bg-sage/5"}`}
              >
                <h3 className="font-display text-xl transition-colors duration-300 group-hover:text-terra md:text-2xl">
                  {title}
                </h3>

                <p className="font-display mt-3 text-sm leading-relaxed text-ink/65 md:text-base">
                  {copy}
                </p>
                <div className="mt-6 flex aspect-[18/19] w-full items-center justify-center overflow-hidden rounded-media border border-ink/15 bg-paper/60 transition-colors duration-500 group-hover:border-terra/50">
                  {index === 0 ? (
                    <img
                      {...plicometro}
                      sizes="(min-width: 1440px) 380px, (min-width: 1024px) calc((100vw - 302px) / 3), (min-width: 768px) calc((100vw - 254px) / 3), calc(100vw - 82px)"
                      loading="lazy"
                      decoding="async"
                      alt="Rilevazione plicometrica in studio"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                  ) : index === 1 ? (
                    <img
                      {...bioimpedenziometria}
                      sizes="(min-width: 1440px) 380px, (min-width: 1024px) calc((100vw - 302px) / 3), (min-width: 768px) calc((100vw - 254px) / 3), calc(100vw - 82px)"
                      loading="lazy"
                      decoding="async"
                      alt="Rilevazione bioimpedenziometrica in studio"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <img
                      {...metroBilancia}
                      sizes="(min-width: 1440px) 380px, (min-width: 1024px) calc((100vw - 302px) / 3), (min-width: 768px) calc((100vw - 254px) / 3), calc(100vw - 82px)"
                      loading="lazy"
                      decoding="async"
                      alt="Misurazione della circonferenza del braccio e pesata su bilancia in studio"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="prenota"
          className="reveal mx-auto w-full max-w-[1440px] scroll-mt-8 px-5 pb-20 md:px-10 md:pb-28 lg:px-16"
        >
          <div className="chrome-ring rounded-media bg-ink px-7 py-12 text-paper md:px-14 md:py-16">
            <div className="grid grid-cols-12 items-center gap-x-0 gap-y-8 md:gap-8">
              <div className="col-span-12 min-w-0 md:col-span-7">
                <p className="text-xs uppercase tracking-[0.25em] text-sage">06 · Contatti</p>
                <h2 className="mt-4 text-balance font-display text-3xl leading-[1.15] md:text-4xl lg:text-5xl">
                  Iniziamo da un primo colloquio.
                </h2>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-paper/70 md:text-lg">
                  Raccontami brevemente cosa ti porta qui: valuteremo insieme il percorso più adatto
                  alle tue esigenze.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href="https://wa.me/393791158056"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sheen chrome-ring inline-flex items-center justify-center rounded-full bg-terra px-4 py-3 text-center text-sm text-paper transition-transform hover:-translate-y-0.5"
                  >
                    Contattami su WhatsApp
                  </a>
                  <a
                    href="https://ig.me/m/nutrirsiconsapevolmente"
                    target="_blank"
                    rel="noreferrer"
                    className="chrome-ring inline-flex items-center justify-center rounded-full border border-paper/40 px-4 py-3 text-center text-sm text-paper transition-[border-color,background-color,color,transform] hover:-translate-y-0.5 hover:border-paper hover:bg-paper/5"
                  >
                    Scrivimi su Instagram
                  </a>
                  <a
                    href="mailto:nutrizionista.chiaramicucci@gmail.com?subject=Richiesta%20di%20informazioni"
                    className="chrome-ring inline-flex items-center justify-center rounded-full border border-paper/40 px-4 py-3 text-center text-sm text-paper transition-[border-color,background-color,color,transform] hover:-translate-y-0.5 hover:border-paper hover:bg-paper/5"
                  >
                    Inviami un'e-mail
                  </a>
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=61574145247813"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="chrome-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper/80 transition-colors hover:border-paper hover:text-paper hover:bg-paper/5"
                  >
                    <Facebook className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href="https://ig.me/m/nutrirsiconsapevolmente"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="chrome-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper/80 transition-colors hover:border-paper hover:text-paper hover:bg-paper/5"
                  >
                    <Instagram className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href="https://wa.me/393791158056"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="chrome-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper/80 transition-colors hover:border-paper hover:text-paper hover:bg-paper/5"
                  >
                    <MessageCircle className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href="https://www.miodottore.it/profilo/chiara-micucci?utm_campaign=664419&utm_medium=link&utm_source=widget&utm_term=instagram-profile-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="MioDottore"
                    className="chrome-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper/80 transition-colors hover:border-paper hover:text-paper hover:bg-paper/5"
                  >
                    <svg
                      className="h-[18px] w-[18px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 20.3S3.6 14.9 3.6 8.9C3.6 6.1 5.7 4.2 8.2 4.2c1.7 0 3 .9 3.8 2.2.8-1.3 2.1-2.2 3.8-2.2 2.5 0 4.6 1.9 4.6 4.7 0 6-8.4 11.4-8.4 11.4Z"
                        fill="#0CA89A"
                      />
                      <path
                        d="M3.8 12.8h2.7l1.4-2.8 1.9 4.6 1.4-1.8h2.8"
                        stroke="#F7F3EC"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="col-span-12 min-w-0 text-sm leading-relaxed text-paper/65 md:col-span-5 md:text-base">
                <p>In studio e online</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <a
                      href={mapsUrl("Viale Giacomo Leopardi 42, Camerino, MC")}
                      target="_blank"
                      rel="noreferrer"
                      title="Apri in Google Maps"
                      className="text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      Camerino (MC) - Studio Osteopata in Viale Giacomo Leopardi, 42
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <a
                      href={mapsUrl("Corso Vittorio Emanuele 77, Matelica, MC")}
                      target="_blank"
                      rel="noreferrer"
                      title="Apri in Google Maps"
                      className="text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      Matelica (MC) - Farmacia Comunale in Corso Vittorio Emanuele, 77
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <a
                      href={mapsUrl("Largo 815 4, Tolentino, MC")}
                      target="_blank"
                      rel="noreferrer"
                      title="Apri in Google Maps"
                      className="text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      Tolentino (MC) - Farmacia '815 in Largo '815, 4
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <a
                      href={mapsUrl("Via Picena 44, Ripe San Ginesio, MC")}
                      target="_blank"
                      rel="noreferrer"
                      title="Apri in Google Maps"
                      className="text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      Passo Ripe San Ginesio (MC) - Palestra Fitness Revolution in Via Picena, 44
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <a
                      href={mapsUrl("Viale della Resistenza 45, San Severino Marche, MC")}
                      target="_blank"
                      rel="noreferrer"
                      title="Apri in Google Maps"
                      className="text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      San Severino Marche (MC) - Sanitaria Shop in Viale della Resistenza, 45
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <span className="text-paper/55">Online</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <footer className="mt-10 flex flex-col justify-between gap-6 text-sm text-ink sm:flex-row sm:gap-10">
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+393791158056"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-terra"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-terra"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>+39 379 115 8056</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:nutrizionista.chiaramicucci@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-terra"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-terra"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>nutrizionista.chiaramicucci@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:chiara.micucci@pec.it"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-terra"
                >
                  <Landmark
                    className="h-4 w-4 shrink-0 text-terra"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>chiara.micucci@pec.it</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/nutrirsiconsapevolmente/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-terra"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-terra"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>@nutrirsiconsapevolmente</span>
                </a>
              </li>
            </ul>
            <div className="space-y-2.5 text-right">
              <p>
                Iscritta all'Ordine dei Biologi dell'Emilia-Romagna e delle Marche,&nbsp;{"\n"}–
                identificativo n. 5298
              </p>
              <span className="ml-auto block w-fit">P. IVA&nbsp;02154610436</span>
              <Link to="/cookie-policy" className="underline-link ml-auto block w-fit">
                Cookie Policy
              </Link>
              <Link to="/privacy-policy" className="underline-link ml-auto block w-fit">
                Privacy Policy
              </Link>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
