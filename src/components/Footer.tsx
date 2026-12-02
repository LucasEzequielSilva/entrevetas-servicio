import { useLanguage } from "@/i18n/LanguageContext";
import fullLogo from "@/assets/ev-logo-stacked.webp";
import { WHATSAPP_FORMATTED, WHATSAPP_URL_ZONE } from "@/constants/contact";
import { trackEmailClick, trackInstagramClick, trackEvent, trackWhatsAppClick } from "@/lib/analytics";

const ZONES = ["Altea", "Benidorm", "Calpe", "Polop", "La Nucía", "Albir", "Alfaz del Pi"];

const linkClass = "hover:text-foreground transition-colors duration-300";
const headingClass = "text-[11px] tracking-[0.2em] uppercase text-foreground/70 mb-4";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="pt-14 pb-8 px-6 md:px-10 border-t border-border">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[auto_auto_auto_auto] lg:justify-between gap-10 md:gap-x-10 lg:gap-x-16 items-start text-center md:text-left">
        <img
          src={fullLogo}
          alt="Entre Vetas - Carpintería a medida en Altea"
          className="h-[130px] md:h-[150px] w-auto mx-auto md:mx-0 md:col-span-3 lg:col-span-1"
        />

        <div>
          <h3 className={headingClass}>{t("services.label")}</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {[1, 2, 3, 4].map((n) => (
              <li key={n}>
                <a href="/#services" className={linkClass}>{t(`services.${n}.title`)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={headingClass}>{t("footer.contact.title")}</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                <path d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Altea, Alicante
            </li>
            <li>
              <a href="tel:+34611432419" onClick={() => trackEvent("phone_click")} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                {WHATSAPP_FORMATTED}
              </a>
            </li>
            <li>
              <a href="mailto:monteleonegabrieldino@gmail.com" onClick={trackEmailClick} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
                <span>monteleonegabrieldino<wbr />@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/entrevetas.servicios/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackInstagramClick}
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={headingClass}>{t("footer.zones.title")}</h3>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm text-muted-foreground w-fit mx-auto md:mx-0 text-left">
            {ZONES.map((zone) => (
              <li key={zone}>{zone}</li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL_ZONE}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("footer_zone")}
            className="group inline-flex items-center gap-1.5 mt-5 text-sm text-foreground/80 underline underline-offset-4 decoration-border hover:decoration-foreground hover:text-foreground transition-colors duration-300"
          >
            {t("footer.zones.other")}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto mt-12 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground/70">
        <p>© {new Date().getFullYear()} Entre Vetas</p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="/aviso-legal" className={linkClass}>{t("footer.legal.aviso")}</a>
          <span className="text-border">·</span>
          <a href="/politica-de-privacidad" className={linkClass}>{t("footer.legal.privacidad")}</a>
          <span className="text-border">·</span>
          <a href="/politica-de-cookies" className={linkClass}>{t("footer.legal.cookies")}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
