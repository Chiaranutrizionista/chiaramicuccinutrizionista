import { useEffect, useRef, useState, type ReactNode } from "react";

const WHATSAPP_URL = "https://wa.me/393791158056";

type Props = {
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

/**
 * Plain external link to WhatsApp. Nothing from WhatsApp is loaded by the site:
 * on click a notice asks the visitor to confirm before WhatsApp opens.
 */
export function WhatsAppLink({ className, ariaLabel, children }: Props) {
  const [open, setOpen] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={ariaLabel}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-5"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-notice-title"
            className="w-full max-w-md rounded-2xl bg-paper p-7 text-ink shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="whatsapp-notice-title" className="font-display text-xl">
              Stai per aprire WhatsApp
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              WhatsApp è un servizio esterno: aprendolo, i tuoi dati saranno trattati secondo
              l&rsquo;informativa di WhatsApp/Meta.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              Ti invito a non inviare tramite WhatsApp informazioni sulla tua salute o altri dati
              particolari: scrivi solo quanto serve per la tua richiesta di contatto.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                ref={cancelRef}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-ink/30 px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
              >
                Annulla
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-full bg-terra px-5 py-2.5 text-center text-sm text-paper"
              >
                Continua su WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
