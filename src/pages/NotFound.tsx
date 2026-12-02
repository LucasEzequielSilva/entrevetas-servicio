import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import logo from "@/assets/ev-logo-stacked.webp";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <a href="/" aria-label="Entre Vetas">
          <img src={logo} alt="Entre Vetas" className="h-[120px] w-auto mx-auto mb-10" />
        </a>
        <p className="text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">404</p>
        <h1 className="font-serif text-[32px] md:text-[40px] tracking-tight leading-tight mb-4 text-foreground">
          {t("notfound.title")}
        </h1>
        <p className="text-muted-foreground font-light mb-8">{t("notfound.text")}</p>
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
        >
          {t("notfound.back")}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
