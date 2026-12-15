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

        <div className="mt-12 space-y-10">
          <h2 className="border-t border-ink/15 pt-10 font-display text-2xl text-ink md:text-3xl">
            Informativa sulla privacy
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

          <Section title="2. Il sito e i dati personali trattati">
            <p>
              Il sito presenta l'attività professionale della Dott.ssa Chiara Micucci, Biologa
              Nutrizionista, i servizi offerti, gli studi in cui riceve e le modalità per chiedere
              informazioni o contattare la professionista.
            </p>
            <p>Il sito non dispone di:</p>
            <Bullets
              items={[
                "moduli di contatto;",
                "registrazione o aree riservate;",
                "sistemi di autenticazione;",
                "funzionalità di prenotazione integrate: l'eventuale prenotazione avviene attraverso i recapiti indicati o il servizio esterno MioDottore;",
                "un database per la raccolta di dati degli utenti;",
                "strumenti di tracciamento o di analisi del traffico.",
              ]}
            />
            <p>
              Il sito, quindi, non raccoglie direttamente dati personali tramite moduli o strumenti
              di tracciamento. Possono essere trattati soltanto:
            </p>
            <Bullets
              items={[
                "i dati tecnici di navigazione necessari al funzionamento e alla sicurezza dell'infrastruttura che ospita il sito, descritti nella sezione 7;",
                "i dati che l'utente comunica volontariamente quando sceglie di contattare il Titolare tramite e-mail, telefono, WhatsApp o gli altri canali esterni indicati sul sito, come nome, recapiti e contenuto dei messaggi;",
                "eventuali dati relativi alla salute o altre categorie particolari di dati personali che l'utente comunichi spontaneamente nei propri messaggi.",
              ]}
            />
            <p>
              Si raccomanda di non inserire nei messaggi inviati attraverso i canali di contatto
              indicati sul sito informazioni relative alla propria salute o altre informazioni
              particolarmente sensibili che non siano necessarie per formulare la richiesta.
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
                "rispondere alle richieste ricevute tramite e-mail, telefono, WhatsApp o gli altri canali di contatto scelti dall'utente;",
                "fornire informazioni relative all'attività professionale e ai servizi offerti;",
                "adempiere agli obblighi previsti dalla legge e dalla normativa applicabile;",
                "qualora l'utente diventi successivamente paziente/cliente, gestire il rapporto professionale e il trattamento dei dati necessari all'erogazione della prestazione professionale, secondo quanto previsto dalla specifica informativa fornita al paziente.",
              ]}
            />
            <p>
              Il sito non è finalizzato alla raccolta di informazioni sanitarie. I dati relativi
              alla salute eventualmente comunicati dall'interessato attraverso i canali di contatto
              possono essere trattati esclusivamente nei limiti necessari alla gestione della
              richiesta e, successivamente, nell'ambito del rapporto professionale e secondo la
              relativa informativa.
            </p>
          </Section>

          <Section title="4. Base giuridica del trattamento">
            <p>Le basi giuridiche del trattamento variano a seconda della finalità.</p>
            <p>
              Il trattamento dei dati tecnici necessari al funzionamento e alla sicurezza del sito
              trova la propria base giuridica nel legittimo interesse del Titolare a rendere il sito
              consultabile e a proteggere i propri sistemi (art. 6, par. 1, lett. f, del GDPR).
            </p>
            <p>
              Per i dati forniti volontariamente dall'utente attraverso e-mail, telefono, WhatsApp o
              gli altri canali di contatto, la base giuridica è costituita, a seconda dei casi,
              dall'esecuzione di misure precontrattuali adottate su richiesta dell'interessato,
              necessarie per rispondere alla richiesta ricevuta (art. 6, par. 1, lett. b, del GDPR),
              e dall'adempimento degli obblighi di legge (art. 6, par. 1, lett. c, del GDPR).
            </p>
            <p>
              I dati relativi alla salute appartengono alle categorie particolari di dati personali,
              il cui trattamento è ammesso soltanto in presenza di una delle condizioni previste
              dall'art. 9 del GDPR e dalla normativa nazionale applicabile. Qualora tali dati
              vengano comunicati, il Titolare li tratta nel rispetto di tali condizioni, nei limiti
              necessari a gestire la richiesta e, ove instaurato, il rapporto professionale.
            </p>
            <p>
              L'eventuale instaurazione di un rapporto professionale con il Titolare comporta
              l'applicazione della specifica informativa privacy fornita al paziente.
            </p>
          </Section>

          <Section title="5. Natura del conferimento dei dati">
            <p>
              La consultazione del sito non richiede all'utente di comunicare alcun dato personale.
              I soli dati tecnici di navigazione sono trasmessi automaticamente dal browser e sono
              necessari per raggiungere e visualizzare il sito.
            </p>
            <p>
              Contattare il Titolare è una scelta libera dell'utente. Se l'utente decide di farlo, i
              dati di contatto e il contenuto della richiesta sono necessari per poter rispondere:
              in loro assenza non è possibile dare riscontro.
            </p>
            <p>
              Per chiedere informazioni non è necessario comunicare dati relativi alla salute. I
              dati necessari alla prestazione professionale vengono raccolti nell'ambito del
              rapporto professionale, secondo la specifica informativa fornita al paziente.
            </p>
          </Section>

          <Section title="6. Modalità del trattamento">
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
            <p>
              Attraverso il sito non vengono effettuati processi decisionali automatizzati né
              attività di profilazione degli utenti. Questa precisazione riguarda esclusivamente il
              sito web, non la gestione dei pazienti o l'attività professionale.
            </p>
          </Section>

          <Section title="7. Cloudflare e dati tecnici di navigazione">
            <p>
              Il sito è pubblicato tramite Cloudflare (Cloudflare, Inc.), fornitore
              dell'infrastruttura tecnica utilizzata per l'hosting, la distribuzione e la protezione
              del traffico del sito.
            </p>
            <p>
              Durante la normale navigazione, nell'ambito di tale servizio possono essere trattati
              dati tecnici quali:
            </p>
            <Bullets
              items={[
                "indirizzo IP;",
                "informazioni sul browser e sul dispositivo (user-agent);",
                "dati relativi alle richieste inviate al server, come data, ora e pagina richiesta;",
                "informazioni tecniche necessarie alla sicurezza e al funzionamento del servizio.",
              ]}
            />
            <p>
              Tali dati sono trattati per consentire la consultazione del sito e per proteggerlo.
              Sul sito non sono installati strumenti di analisi statistica dei visitatori.
            </p>
            <p>
              Il trattamento di tali dati da parte di Cloudflare avviene secondo le condizioni
              contrattuali e l'informativa privacy del fornitore, consultabili sul sito di
              Cloudflare, alle quali si rinvia anche per i tempi di conservazione dei dati tecnici e
              per gli eventuali trasferimenti internazionali (sezione 13).
            </p>
          </Section>

          <Section title="8. Comunicazione e destinatari dei dati">
            <p>
              I dati personali sono trattati dal Titolare e, nei limiti strettamente necessari, dai
              soggetti che forniscono i servizi tecnici utilizzati per il sito e per le
              comunicazioni: il fornitore dell'infrastruttura del sito (Cloudflare) e i fornitori
              dei servizi di comunicazione attraverso i quali l'utente sceglie di scrivere al
              Titolare, come la posta elettronica e WhatsApp. Tra questi fornitori è compreso
              Google, esclusivamente per il servizio di posta elettronica Gmail utilizzato per
              ricevere e gestire le comunicazioni all'indirizzo di contatto. Questo riferimento non
              riguarda strumenti Google di analisi o tracciamento del sito.
            </p>
            <p>
              Qualora l'utente scelga volontariamente di utilizzare collegamenti presenti sul sito
              verso servizi esterni, quali WhatsApp, Instagram, Facebook, MioDottore o Google Maps,
              il trattamento dei dati successivamente effettuato da tali soggetti avverrà secondo le
              rispettive informative privacy e sotto la responsabilità dei relativi fornitori.
            </p>
            <p>I dati non saranno diffusi al pubblico.</p>
            <p>
              Potranno essere comunicati a soggetti pubblici, professionisti o altri soggetti quando
              ciò sia necessario per adempiere a obblighi di legge o per l'esecuzione delle finalità
              sopra indicate, nel rispetto della normativa vigente.
            </p>
          </Section>

          <Section title="9. WhatsApp">
            <p>
              WhatsApp è un servizio esterno al sito e il suo utilizzo è volontario. Il sito
              contiene due semplici collegamenti verso wa.me: non è presente un widget WhatsApp
              incorporato e, prima del clic dell'utente, il sito non trasmette alcun dato a
              WhatsApp.
            </p>
            <p>
              Al clic il sito mostra un avviso che invita a non inviare tramite questo canale
              informazioni sulla salute o altri dati particolari. WhatsApp viene aperto soltanto se
              l'utente sceglie di proseguire.
            </p>
            <p>
              Quando l'utente scrive, il Titolare riceve il numero di telefono associato
              all'account, il nome del profilo e il contenuto dei messaggi.
            </p>
            <p>
              Nonostante l'avviso, i messaggi possono contenere anche dati relativi alla salute,
              comunicati spontaneamente dall'utente o dal paziente. Si invita comunque a non
              trasmettere informazioni sanitarie non necessarie.
            </p>
            <p>
              Quando vengono ricevuti dati relativi alla salute, il loro trattamento avviene nel
              rispetto delle condizioni previste dall'art. 9 del GDPR e della normativa applicabile.
              In caso di instaurazione di un rapporto professionale si applica anche la specifica
              informativa consegnata al paziente.
            </p>
            <p>
              Per il trattamento effettuato da WhatsApp/Meta si rinvia alle informative e alle
              condizioni applicabili al servizio.
            </p>
          </Section>

          <Section title="10. Collegamenti verso altri servizi esterni">
            <p>
              Il sito contiene semplici collegamenti alle pagine o ai profili del Titolare su
              Instagram e Facebook, al profilo su MioDottore e a Google Maps, per visualizzare
              l'indirizzo degli studi.
            </p>
            <p>
              Tali collegamenti non costituiscono contenuti incorporati nel sito: prima del clic
              dell'utente non comportano l'invio automatico di dati a tali piattaforme.
            </p>
            <p>
              Il servizio esterno viene aperto soltanto quando l'utente decide di cliccare sul
              relativo collegamento. Da quel momento il trattamento dei dati dipende dal fornitore
              scelto, che applica la propria informativa privacy e le proprie modalità di
              trattamento.
            </p>
          </Section>

          <Section title="11. Cookie e strumenti di tracciamento">
            <p>
              Il sito, nella configurazione attuale, non utilizza cookie di profilazione, cookie
              pubblicitari, strumenti di analisi del traffico o sistemi di tracciamento per finalità
              di marketing o profilazione.
            </p>
            <p>
              Non sono installati Google Analytics, Google Tag Manager, Meta Pixel, sistemi di
              remarketing, strumenti pubblicitari o widget social incorporati.
            </p>
            <p>
              I caratteri tipografici utilizzati dal sito sono ospitati direttamente sul dominio del
              sito e non vengono caricati dai server di Google Fonts.
            </p>
            <p>
              Cloudflare può utilizzare cookie o altre tecnologie tecniche necessari al
              funzionamento e alla sicurezza del sito, in funzione dei servizi attivi. Nei controlli
              effettuati non sono stati rilevati cookie durante la normale navigazione; non è
              escluso il loro utilizzo in circostanze particolari, legate alla sicurezza o alla
              gestione del traffico. Per maggiori dettagli si rinvia alla{" "}
              <Link to="/cookie-policy" className="underline-link">
                Cookie Policy
              </Link>
              .
            </p>
          </Section>

          <Section title="12. Periodo di conservazione">
            <p>
              I dati personali sono conservati per il periodo necessario a perseguire le finalità
              per le quali sono stati raccolti, secondo i criteri seguenti.
            </p>
            <Bullets
              items={[
                "Dati tecnici di navigazione e log del server: sono trattati da Cloudflare e conservati secondo i tempi previsti dal fornitore per il servizio utilizzato. Il sito non dispone di un proprio database in cui tali dati vengano archiviati.",
                "Richieste di informazioni ricevute tramite e-mail, WhatsApp o altri canali di contatto: sono conservate per il tempo necessario a gestire la richiesta e a fornire riscontro. Se alla richiesta non segue un rapporto professionale, non sono conservate oltre quanto necessario a tale scopo, salvo obblighi di legge o esigenze di tutela dei diritti del Titolare.",
                "Dati relativi alla salute comunicati spontaneamente: sono conservati soltanto se e per quanto necessario a gestire la richiesta. Se alla richiesta segue un rapporto professionale, rientrano nel trattamento relativo a tale rapporto.",
                "Dati trattati nell'ambito di un rapporto professionale con il paziente: sono conservati per il periodo previsto dagli obblighi di legge applicabili all'attività professionale e indicato nella specifica informativa fornita al paziente.",
              ]}
            />
          </Section>

          <Section title="13. Trasferimenti di dati fuori dallo Spazio Economico Europeo">
            <p>
              Alcuni dei fornitori coinvolti operano a livello internazionale: in particolare
              Cloudflare (Cloudflare, Inc., con sede negli Stati Uniti) e WhatsApp, servizio del
              gruppo Meta. È quindi possibile che i dati tecnici di navigazione e i dati scambiati
              tramite WhatsApp siano trattati anche in Paesi esterni allo Spazio Economico Europeo.
            </p>
            <p>
              In tali casi il trasferimento è ammesso soltanto in presenza di uno degli strumenti
              previsti dal Capo V del GDPR, come una decisione di adeguatezza della Commissione
              europea o le clausole contrattuali tipo. I Paesi coinvolti e lo strumento
              concretamente applicato dipendono dal servizio utilizzato e sono indicati dai
              rispettivi fornitori nella propria documentazione contrattuale e nelle proprie
              informative.
            </p>
            <p>
              L'interessato può chiedere al Titolare maggiori informazioni sui trasferimenti che lo
              riguardano, ai recapiti indicati nella presente informativa.
            </p>
          </Section>

          <Section title="14. Diritti dell'interessato">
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
              Le richieste possono essere rivolte al Titolare, tramite e-mail o PEC, ai recapiti
              indicati nella presente informativa.
            </p>
          </Section>

          <Section title="15. Autorità di controllo">
            <p>
              L'interessato che ritenga che il trattamento dei propri dati personali avvenga in
              violazione della normativa applicabile può proporre reclamo al Garante per la
              protezione dei dati personali, secondo le modalità previste dalla normativa vigente.
            </p>
          </Section>

          <Section title="16. Aggiornamenti della presente informativa">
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
