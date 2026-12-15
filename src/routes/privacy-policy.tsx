import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Dott.ssa Chiara Micucci, Biologa Nutrizionista" },
      {
        name: "description",
        content:
          "Informativa sul trattamento dei dati personali (art. 13 GDPR) del sito Nutrirsi Consapevolmente: Titolare, dati trattati, finalità, diritti dell'interessato.",
      },
      { property: "og:title", content: "Privacy Policy | Nutrirsi Consapevolmente" },
      {
        property: "og:description",
        content:
          "Come vengono trattati i dati personali di chi consulta e contatta il sito della Dott.ssa Chiara Micucci.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicy,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h3 className="font-display text-xl text-ink md:text-2xl">{title}</h3>
      <div className="space-y-3 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-sage">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <main className="mx-auto w-full max-w-3xl px-5 py-16 md:px-10 md:py-24">
        <Link to="/" className="underline-link text-sm text-ink/70">
          ← Torna al sito
        </Link>
        <h1 className="mt-8 font-display text-3xl md:text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento (UE)
          2016/679 (&ldquo;GDPR&rdquo;).
        </p>

        <section className="mt-10 space-y-3 border-l-2 border-sage pl-5">
          <h2 className="font-display text-xl text-ink md:text-2xl">
            Informativa completa sul trattamento dei dati personali
          </h2>
          <p className="text-base leading-relaxed text-ink/80">
            Per consultare l&rsquo;informativa completa sul trattamento dei dati personali, puoi
            visitare la versione pubblicata su iubenda.
          </p>
          <p>
            <a
              href="https://www.iubenda.com/privacy-policy/97476940"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-medium text-terra underline underline-offset-4 transition-colors hover:text-ink"
            >
              Leggi la Privacy Policy completa su iubenda
            </a>
          </p>
        </section>

        <div className="mt-12 space-y-10">
          <h2 className="border-t border-ink/15 pt-10 font-display text-2xl text-ink md:text-3xl">
            Sintesi dell&rsquo;informativa privacy
          </h2>

          <Section title="1. Titolare del trattamento">
            <p>Il Titolare del trattamento dei dati personali è:</p>
            <div className="space-y-1 border-l-2 border-sage/60 pl-4 text-ink">
              <p className="font-medium">Dott.ssa Chiara Micucci</p>
              <p>Codice Fiscale: MCCCHR99S65I156U</p>
              <p>P. IVA: 02154610436</p>
              <p>
                Iscritta all'Ordine Nazionale dei Biologi Marche e Emilia-Romagna – identificativo
                n. 5298
              </p>
              <p>
                E-mail:{" "}
                <a href="mailto:nutrizionista.chiaramicucci@gmail.com" className="underline-link">
                  nutrizionista.chiaramicucci@gmail.com
                </a>
              </p>
              <p>
                PEC:{" "}
                <a href="mailto:chiara.micucci@pec.it" className="underline-link">
                  chiara.micucci@pec.it
                </a>
              </p>
            </div>
            <p>
              Il Titolare tratta i dati personali nel rispetto dei principi di liceità, correttezza,
              trasparenza, adeguatezza, pertinenza e minimizzazione previsti dalla normativa
              applicabile in materia di protezione dei dati personali.
            </p>
          </Section>

          <Section title="2. Dati personali trattati attraverso il sito">
            <p>
              Il sito non contiene moduli di contatto, aree riservate o sistemi di autenticazione e
              non raccoglie direttamente dati personali tramite moduli o strumenti di tracciamento.
              Restano i dati tecnici necessari al funzionamento e alla sicurezza dell'infrastruttura
              Cloudflare e i dati che l'utente comunica volontariamente attraverso i canali di
              contatto esterni.
            </p>
            <p>
              Il sito può tuttavia comportare il trattamento di alcuni dati personali attraverso i
              normali sistemi tecnici di funzionamento e, qualora l'utente scelga volontariamente di
              utilizzare i recapiti presenti sul sito, dei dati comunicati dall'interessato.
            </p>
            <p>In particolare, possono essere trattati:</p>
            <Bullets
              items={[
                "dati tecnici relativi alla navigazione, quali indirizzo IP, user-agent, data e ora della richiesta e pagina richiesta, nei limiti necessari al funzionamento, alla sicurezza e alla gestione tecnica del sito;",
                "dati forniti volontariamente dall'utente quando sceglie di contattare il Titolare tramite e-mail, telefono o WhatsApp;",
                "eventuali dati contenuti nei messaggi inviati volontariamente dall'utente;",
                "eventuali dati relativi alla salute o altre categorie particolari di dati personali che l'utente scelga autonomamente di comunicare nei propri messaggi.",
              ]}
            />
            <p>
              Si raccomanda di non inserire nei messaggi attraverso i normali canali di contatto del
              sito informazioni relative alla propria salute o altre informazioni particolarmente
              sensibili che non siano necessarie per formulare la richiesta.
            </p>
            <p>
              Qualora l'utente comunichi volontariamente informazioni relative alla propria salute,
              tali informazioni saranno trattate esclusivamente nei limiti e per le finalità
              connesse alla richiesta ricevuta e, ove applicabile, alla successiva instaurazione del
              rapporto professionale.
            </p>
          </Section>

          <Section title="3. Finalità del trattamento">
            <p>I dati personali possono essere trattati per le seguenti finalità:</p>
            <Bullets
              items={[
                "consentire la corretta visualizzazione e il funzionamento del sito;",
                "garantire la sicurezza del sito e prevenire accessi o utilizzi illeciti;",
                "rispondere alle richieste ricevute tramite e-mail, telefono o WhatsApp;",
                "fornire informazioni relative all'attività professionale e ai servizi offerti;",
                "consentire, qualora richiesto dall'interessato, il contatto attraverso piattaforme o servizi esterni indicati sul sito, come WhatsApp, Instagram, Facebook o MioDottore;",
                "adempiere agli obblighi previsti dalla legge e dalla normativa applicabile;",
                "qualora l'utente diventi successivamente paziente/cliente, gestire il rapporto professionale e il trattamento dei dati necessari all'erogazione della prestazione professionale, secondo quanto previsto dalla specifica informativa fornita al paziente.",
              ]}
            />
            <p>
              Il trattamento dei dati relativi alla salute eventualmente comunicati dall'interessato
              attraverso i canali di contatto non è finalizzato alla raccolta indiscriminata di
              informazioni sanitarie tramite il sito. Tali dati possono essere trattati
              esclusivamente nei limiti necessari alla gestione della richiesta e, successivamente,
              nell'ambito del rapporto professionale e secondo la relativa informativa.
            </p>
          </Section>

          <Section title="4. Base giuridica del trattamento">
            <p>
              Il trattamento dei dati tecnici necessari al funzionamento e alla sicurezza del sito
              trova la propria base giuridica nella necessità di consentire il corretto
              funzionamento del servizio e nel legittimo interesse del Titolare alla sicurezza dei
              propri sistemi.
            </p>
            <p>
              Per i dati forniti volontariamente dall'utente attraverso e-mail, telefono o WhatsApp,
              la base giuridica è costituita, a seconda dei casi, dall'esecuzione di misure
              precontrattuali adottate su richiesta dell'interessato, dalla gestione della richiesta
              ricevuta e dall'adempimento degli obblighi di legge.
            </p>
            <p>
              Qualora vengano comunicati dati relativi alla salute, il relativo trattamento avverrà
              nel rispetto delle condizioni previste dall'art. 9 del GDPR e della normativa
              applicabile, nell'ambito delle finalità connesse alla prestazione professionale.
            </p>
            <p>
              L'eventuale instaurazione di un rapporto professionale con il Titolare comporterà
              l'applicazione della specifica informativa privacy fornita al paziente.
            </p>
          </Section>

          <Section title="5. Modalità del trattamento">
            <p>
              Il trattamento potrà essere effettuato sia con strumenti elettronici sia, ove
              necessario, in forma cartacea.
            </p>
            <p>
              Il trattamento sarà effettuato adottando misure tecniche e organizzative adeguate a
              garantire un livello di sicurezza proporzionato al rischio e a prevenire, per quanto
              possibile, la distruzione, la perdita, la modifica, la divulgazione non autorizzata o
              l'accesso accidentale o illecito ai dati personali.
            </p>
          </Section>

          <Section title="6. Comunicazione e destinatari dei dati">
            <p>
              I dati personali potranno essere trattati dal Titolare e, nei limiti strettamente
              necessari, da soggetti che forniscono servizi tecnici o necessari alla gestione del
              sito e delle comunicazioni.
            </p>
            <p>
              Il sito è pubblicato tramite Cloudflare (Cloudflare, Inc.), che fornisce il servizio
              di hosting e l'infrastruttura tecnica necessaria alla sua distribuzione, sicurezza e
              funzionamento. Nell'ambito di tale servizio possono essere trattati dati tecnici
              relativi alle richieste inviate al sito, quali indirizzo IP, informazioni sul browser
              e sul dispositivo (user-agent), data e ora della richiesta e pagina richiesta.
            </p>
            <p>
              Il trattamento di tali dati da parte di Cloudflare avviene secondo le condizioni e
              l'informativa privacy del fornitore, consultabili sul sito di Cloudflare.
            </p>
            <p>
              Qualora l'utente scelga volontariamente di utilizzare collegamenti presenti sul sito
              verso servizi esterni, quali WhatsApp, Instagram, Facebook, MioDottore o Google Maps,
              il trattamento dei dati successivamente effettuato da tali soggetti avverrà secondo le
              rispettive informative privacy e sotto la responsabilità dei relativi fornitori.
            </p>
            <p>
              Il semplice inserimento di un collegamento verso tali servizi non comporta, prima del
              clic dell'utente, l'invio automatico di dati a tali piattaforme.
            </p>
            <p>I dati non saranno diffusi al pubblico.</p>
            <p>
              Potranno essere comunicati a soggetti pubblici, professionisti o altri soggetti quando
              ciò sia necessario per adempiere a obblighi di legge o per l'esecuzione delle finalità
              sopra indicate, nel rispetto della normativa vigente.
            </p>
          </Section>

          <Section title="7. WhatsApp">
            <p>
              Il sito contiene due collegamenti esterni verso wa.me. Il clic mostra un avviso:
              WhatsApp viene aperto soltanto se l'utente sceglie di proseguire. Non è presente un
              widget WhatsApp incorporato.
            </p>
            <p>
              I collegamenti non consentono al sito di leggere o raccogliere preventivamente le
              conversazioni dell'utente. Quando l'utente sceglie di proseguire, viene aperto il
              servizio WhatsApp e il successivo trattamento dei dati avviene secondo le modalità e
              le condizioni previste da WhatsApp/Meta.
            </p>
            <p>
              WhatsApp è un servizio esterno al sito. Prima dell'apertura di WhatsApp il sito mostra
              un avviso che ricorda di non inviare tramite questo canale informazioni sulla salute o
              altri dati particolari; l'utente può scegliere se annullare o proseguire. Quando
              l'utente decide di aprire WhatsApp, il trattamento dei dati avviene secondo
              l'informativa privacy di WhatsApp.
            </p>
            <p>
              Il Titolare riceverà i dati che l'utente decide volontariamente di comunicare
              attraverso tale canale, compreso il numero di telefono associato all'account, il nome
              del profilo e il contenuto dei messaggi.
            </p>
            <p>
              Considerato che i messaggi inviati tramite WhatsApp potrebbero contenere dati relativi
              alla salute o altre categorie particolari di dati personali, si invita l'utente a non
              comunicare attraverso questo canale informazioni sanitarie o altri dati sensibili non
              necessari per la richiesta di contatto.
            </p>
            <p>
              Qualora l'utente comunichi volontariamente dati relativi alla salute, tali dati
              saranno trattati nel rispetto della normativa applicabile e, qualora venga instaurato
              un rapporto professionale, secondo quanto previsto dalla specifica informativa privacy
              fornita al paziente.
            </p>
            <p>
              Per quanto riguarda il trattamento effettuato da WhatsApp/Meta, si rinvia alle
              informative e alle condizioni applicabili al servizio.
            </p>
          </Section>

          <Section title="8. Collegamenti verso social network e altri servizi">
            <p>
              Il sito può contenere semplici collegamenti alle pagine o ai profili del Titolare
              presenti su servizi esterni, tra cui Instagram e Facebook, nonché collegamenti verso
              eventuali servizi di prenotazione o contatto come MioDottore, e collegamenti a Google
              Maps per visualizzare l'indirizzo degli studi.
            </p>
            <p>Tali collegamenti non costituiscono contenuti incorporati nel sito.</p>
            <p>
              L'apertura del collegamento comporta l'accesso al servizio esterno scelto dall'utente,
              il quale applicherà la propria informativa privacy e le proprie modalità di
              trattamento dei dati.
            </p>
          </Section>

          <Section title="9. Cookie e strumenti di tracciamento">
            <p>
              Il sito, nella configurazione attuale, non utilizza cookie di profilazione, cookie
              pubblicitari, strumenti di analytics o sistemi di tracciamento per finalità di
              marketing o profilazione.
            </p>
            <p>
              Non vengono utilizzati Google Analytics, Google Tag Manager, Meta Pixel, sistemi
              analoghi di monitoraggio o contenuti incorporati provenienti dai social network.
            </p>
            <p>
              I caratteri tipografici utilizzati dal sito sono ospitati direttamente sul dominio del
              sito e non vengono caricati dai server di Google Fonts.
            </p>
            <p>
              Cloudflare può utilizzare cookie o altre tecnologie tecniche necessari al
              funzionamento e alla sicurezza del sito, in funzione dei servizi attivi. Nei controlli
              effettuati non sono stati rilevati cookie durante la normale navigazione; non è
              escluso il loro utilizzo in circostanze particolari. Per maggiori dettagli si rinvia
              alla{" "}
              <Link to="/cookie-policy" className="underline-link">
                Cookie Policy
              </Link>
              .
            </p>
          </Section>

          <Section title="10. Periodo di conservazione">
            <p>
              I dati personali saranno conservati per il periodo necessario a perseguire le finalità
              per le quali sono stati raccolti.
            </p>
            <p>
              I dati contenuti nelle richieste di contatto saranno conservati per il tempo
              necessario a gestire la richiesta e, qualora dalla stessa derivi un rapporto
              professionale, per il periodo previsto per la gestione e conservazione della
              documentazione relativa alla prestazione professionale e agli obblighi di legge.
            </p>
            <p>
              Per i trattamenti connessi al rapporto professionale si applicano inoltre i tempi di
              conservazione indicati nella specifica informativa fornita al paziente.
            </p>
          </Section>

          <Section title="11. Diritti dell'interessato">
            <p>
              L'interessato può esercitare, nei casi previsti dalla normativa, i diritti
              riconosciuti dagli articoli 15 e seguenti del GDPR, tra cui:
            </p>
            <Bullets
              items={[
                "ottenere la conferma dell'esistenza o meno di dati personali che lo riguardano;",
                "ottenere l'accesso ai propri dati personali;",
                "chiedere la rettifica dei dati inesatti o l'integrazione di quelli incompleti;",
                "chiedere la cancellazione dei dati nei casi previsti dalla legge;",
                "chiedere la limitazione del trattamento nei casi previsti dalla normativa;",
                "opporsi al trattamento nei casi previsti;",
                "richiedere la portabilità dei dati nei casi previsti;",
                "proporre reclamo al Garante per la protezione dei dati personali.",
              ]}
            />
            <p>
              Le richieste possono essere rivolte al Titolare ai recapiti indicati nella presente
              informativa.
            </p>
          </Section>

          <Section title="12. Autorità di controllo">
            <p>
              L'interessato che ritenga che il trattamento dei propri dati personali avvenga in
              violazione della normativa applicabile può proporre reclamo al Garante per la
              protezione dei dati personali, secondo le modalità previste dalla normativa vigente.
            </p>
          </Section>

          <Section title="13. Aggiornamenti della presente informativa">
            <p>
              La presente Privacy Policy può essere modificata o aggiornata qualora cambino le
              caratteristiche del sito, i servizi utilizzati o la normativa applicabile.
            </p>
            <p>La versione aggiornata sarà pubblicata su questa pagina.</p>
          </Section>
        </div>

        <p className="mt-16 border-t border-ink/15 pt-6 text-sm text-ink/75">
          Ultimo aggiornamento: 15 dicembre 2026
        </p>
      </main>
    </div>
  );
}
