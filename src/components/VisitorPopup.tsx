import { useEffect, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import { BRAND_NAME, PERSON_NAME, TELEGRAM_URL } from "@/lib/contact";

const STORAGE_KEY = "sk_kyc_popup_dismissed";

const VisitorPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setShow(true), 3500);
    return () => clearTimeout(timer);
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
      className="animate-fade-up fixed bottom-20 right-4 z-[60] w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-primary/30 bg-surface/95 p-4 text-foreground shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl md:bottom-6 md:right-6"
    >
      <button
        onClick={handleClose}
        aria-label="Close"
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-3 pr-7">
        <div className="relative shrink-0">
          <img
            src={logo}
            alt={`${BRAND_NAME} logo`}
            className="h-11 w-11 rounded-full border border-primary/50 object-cover"
            width={44}
            height={44}
          />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-emerald-verified" />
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
