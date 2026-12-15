import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | Dott.ssa Chiara Micucci, Biologa Nutrizionista" },
      {
        name: "description",
        content:
          "Informativa sull'uso dei cookie del sito Nutrirsi Consapevolmente: nessun cookie di profilazione, marketing o analytics.",
      },
      { property: "og:title", content: "Cookie Policy | Nutrirsi Consapevolmente" },
      {
        property: "og:description",
        content: "Il sito non utilizza cookie di profilazione, marketing o analytics.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiePolicy,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h3 className="font-display text-xl text-ink md:text-2xl">{title}</h3>
      <div className="space-y-3 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

function CookiePolicy() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <main className="mx-auto w-full max-w-3xl px-5 py-16 md:px-10 md:py-24">
        <Link to="/" className="underline-link text-sm text-ink/70">
          ← Torna al sito
        </Link>
        <h1 className="mt-8 font-display text-3xl md:text-4xl">Cookie Policy</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          Questa pagina spiega in modo semplice come il sito della Dott.ssa Chiara Micucci, Biologa
          Nutrizionista, utilizza i cookie e tecnologie simili.
        </p>

        <section className="mt-10 space-y-3 border-l-2 border-sage pl-5">
          <h2 className="font-display text-xl text-ink md:text-2xl">
            Informativa completa sui cookie
          </h2>
          <p className="text-base leading-relaxed text-ink/80">
            Per consultare l&rsquo;informativa completa sui cookie, puoi visitare la versione
            pubblicata su iubenda.
          </p>
          <p>
            <a
              href="https://www.iubenda.com/privacy-policy/97476940/cookie-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-medium text-terra underline underline-offset-4 transition-colors hover:text-ink"
            >
              Leggi la Cookie Policy completa su iubenda
            </a>
          </p>
        </section>

        <div className="mt-12 space-y-10">
          <h2 className="border-t border-ink/15 pt-10 font-display text-2xl text-ink md:text-3xl">
            Sintesi dell&rsquo;informativa cookie
          </h2>

          <Section title="Cosa sono i cookie">
            <p>
              I cookie sono piccoli file di testo che un sito può salvare sul dispositivo
              dell&rsquo;utente durante la navigazione. Tecnologie simili, come il localStorage o il
              sessionStorage del browser, possono svolgere funzioni analoghe.
            </p>
          </Section>

          <Section title="Cookie utilizzati da questo sito">
            <p>
              Nella configurazione attuale, il sito{" "}
              <strong>non utilizza cookie di profilazione, di marketing o di analytics</strong>, né
              strumenti di tracciamento, remarketing o pubblicità.
            </p>
            <p>
              Attualmente non risultano utilizzati cookie o tecnologie analoghe che richiedano il
              consenso preventivo dell&rsquo;utente. Per questo motivo, non è presente un banner per
              la gestione del consenso ai cookie.
            </p>
            <p>
              Il sito può utilizzare esclusivamente tecnologie tecniche strettamente necessarie al
              suo corretto funzionamento e alla sua sicurezza, che non richiedono il consenso
              dell&rsquo;utente.
            </p>
            <p>
              Il sito non contiene video, mappe, post social o altri contenuti incorporati, né
              moduli di contatto, aree riservate o sistemi di autenticazione.
            </p>
            <p>
              Il sito è ospitato tramite Cloudflare, che fornisce l&rsquo;infrastruttura tecnica per
              la sua distribuzione e sicurezza. Nei controlli effettuati durante la normale
              navigazione non sono stati rilevati cookie. Questo non esclude che Cloudflare possa
              impostare cookie tecnici necessari al funzionamento o alla sicurezza, in circostanze
              particolari e in funzione dei servizi attivi.
            </p>
            <p>
              I caratteri tipografici sono ospitati direttamente sul sito e non vengono caricati da
              servizi esterni.
            </p>
          </Section>

          <Section title="Collegamenti a servizi esterni">
            <p>
              Il sito contiene semplici collegamenti verso servizi esterni, come WhatsApp,
              Instagram, Facebook, MioDottore e Google Maps (per gli indirizzi degli studi). Non si
              tratta di contenuti incorporati: prima del clic dell&rsquo;utente, questi servizi non
              vengono caricati tramite il sito.
            </p>
            <p>
              Quando l&rsquo;utente clicca su uno di questi collegamenti e viene trasferito al
              relativo servizio, il trattamento dei dati e l&rsquo;eventuale utilizzo di cookie da
              parte di tale servizio sono regolati dalle informative e dalle policy del relativo
              fornitore.
            </p>
          </Section>

          <Section title="Gestione dei cookie dal browser">
            <p>
              L&rsquo;utente può controllare ed eliminare i cookie eventualmente presenti sul
              proprio dispositivo tramite le impostazioni del proprio browser.
            </p>
          </Section>

          <Section title="Aggiornamenti">
            <p>
              Se in futuro verranno introdotti cookie o strumenti di tracciamento che richiedono il
              consenso dell&rsquo;utente, questa Cookie Policy sarà aggiornata e verrà implementato
              un sistema di gestione del consenso conforme alla normativa applicabile.
            </p>
          </Section>

          <Section title="Contatti">
            <p>Per qualsiasi domanda relativa a questa Cookie Policy è possibile contattare:</p>
            <p>
              <a href="mailto:nutrizionista.chiaramicucci@gmail.com" className="underline-link">
                nutrizionista.chiaramicucci@gmail.com
              </a>
            </p>
          </Section>
        </div>

        <p className="mt-16 border-t border-ink/15 pt-6 text-sm text-ink/75">
          Ultimo aggiornamento: 15 dicembre 2026
        </p>
      </main>
    </div>
  );
}
