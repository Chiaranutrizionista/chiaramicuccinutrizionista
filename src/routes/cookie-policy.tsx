import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | Dott.ssa Chiara Micucci, Biologa Nutrizionista" },
      { name: "description", content: "Informativa sull'uso dei cookie del sito Nutrirsi Consapevolmente: nessun cookie di profilazione, marketing o analytics." },
      { property: "og:title", content: "Cookie Policy | Nutrirsi Consapevolmente" },
      { property: "og:description", content: "Il sito non utilizza cookie di profilazione, marketing o analytics." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiePolicy,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl text-ink md:text-2xl">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

function CookiePolicy() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <main className="mx-auto w-full max-w-3xl px-5 py-16 md:px-10 md:py-24">
        <Link to="/" className="underline-link text-sm text-ink/70">← Torna al sito</Link>
        <h1 className="mt-8 font-display text-3xl md:text-4xl">Cookie Policy</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          Questa pagina spiega in modo semplice come il sito della Dott.ssa Chiara Micucci, Biologa Nutrizionista, utilizza i cookie e le tecnologie simili.
        </p>

        <div className="mt-12 space-y-10">
          <Section title="Cosa sono i cookie">
            <p>I cookie sono piccoli file di testo che un sito può salvare sul dispositivo dell'utente durante la navigazione. Tecnologie simili, come il localStorage o il sessionStorage del browser, svolgono funzioni analoghe.</p>
          </Section>

          <Section title="Cookie utilizzati da questo sito">
            <p>Il sito <strong>non utilizza cookie di profilazione, di marketing o di analytics</strong>, né strumenti di tracciamento, remarketing o pubblicità.</p>
            <p>Nella configurazione attuale <strong>non vengono utilizzati cookie che richiedono il consenso preventivo dell'utente</strong>. Per questo motivo non è presente un banner cookie.</p>
            <p>Il sito può utilizzare esclusivamente eventuali tecnologie tecniche strettamente necessarie al suo corretto funzionamento e alla sua sicurezza, che non richiedono il consenso dell'utente.</p>
            <p>I caratteri tipografici sono ospitati direttamente sul sito: non vengono caricati da servizi esterni.</p>
          </Section>

          <Section title="Collegamenti a servizi esterni">
            <p>Il sito contiene semplici collegamenti verso servizi esterni, come WhatsApp, Instagram, Facebook e MioDottore. Non si tratta di contenuti incorporati: prima del clic dell'utente questi servizi non installano cookie tramite il sito.</p>
            <p>Quando l'utente clicca su uno di questi collegamenti e viene trasferito al relativo servizio, il trattamento dei dati e l'eventuale uso di cookie da parte di quel servizio sono regolati dalle sue informative e policy.</p>
          </Section>

          <Section title="Gestione dei cookie dal browser">
            <p>L'utente può in ogni momento controllare ed eliminare i cookie tramite le impostazioni del proprio browser.</p>
          </Section>

          <Section title="Aggiornamenti">
            <p>Se in futuro verranno introdotti cookie o strumenti di tracciamento che richiedono il consenso dell'utente, questa Cookie Policy sarà aggiornata e verrà implementato un sistema di gestione del consenso conforme alla normativa applicabile.</p>
          </Section>

          <Section title="Contatti">
            <p>Per qualsiasi domanda: <a href="mailto:nutrizionista.chiaramicucci@gmail.com" className="underline-link">nutrizionista.chiaramicucci@gmail.com</a></p>
          </Section>
        </div>

        <p className="mt-16 border-t border-ink/15 pt-6 text-sm text-ink/60">Ultimo aggiornamento: 7 ottobre 2026</p>
      </main>
    </div>
  );
}
