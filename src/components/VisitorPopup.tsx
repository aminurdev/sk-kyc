import { useEffect, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import { BRAND_NAME, PERSON_NAME, TELEGRAM_URL } from "@/lib/contact";

const STORAGE_KEY = "sk_kyc_popup_dismissed";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

const VisitorPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    if (!mediaQuery.matches || sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      if (mediaQuery.matches) setShow(true);
    }, 3500);

    const handleChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setShow(false);
    };
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      clearTimeout(timer);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const handleClose = () => {
    setShow(false);
    sessionStorage.setItem(STORAGE_KEY, "true");
  };

  if (!show) return null;

  return (
    <aside
      role="dialog"
      aria-label={`Message ${PERSON_NAME}`}
      className="animate-fade-up fixed bottom-6 right-6 z-[60] hidden w-[21rem] rounded-2xl border border-border bg-white/95 p-4 text-foreground shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] backdrop-blur-xl md:block"
    >
      <button
        onClick={handleClose}
        aria-label="Close"
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-3 pr-7">
        <div className="relative shrink-0">
          <img
            src={logo}
            alt={`${BRAND_NAME} logo`}
            className="h-11 w-11 rounded-full border border-border object-cover"
            width={44}
            height={44}
          />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-verified" />
        </div>
        <div>
          <p className="font-display text-sm font-bold leading-tight">{PERSON_NAME}</p>
          <p className="eyebrow mt-0.5 text-[0.62rem] text-primary">{BRAND_NAME} · Online</p>
        </div>
      </div>

      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
        Need help with KYC or AML verification? Send me a direct message on Telegram and I&apos;ll
        guide you step by step.
      </p>

      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClose}
        className="btn btn-primary mt-4 h-11 w-full text-sm"
      >
        <Send className="h-4 w-4" />
        DM me on Telegram
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </aside>
  );
};

export default VisitorPopup;
