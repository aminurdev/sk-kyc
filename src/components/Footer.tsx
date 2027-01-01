import { MessageCircle, Send } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import { BRAND_NAME, BRAND_TAGLINE, PERSON_NAME, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/contact";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface-alt pb-28 pt-10 text-muted-foreground md:pb-10">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt={`${BRAND_NAME} logo`}
            className="h-9 w-9 rounded-full border border-border object-cover"
            width={36}
            height={36}
          />
          <div>
            <p className="font-display text-sm font-bold text-foreground">
              {BRAND_NAME} · {PERSON_NAME}
            </p>
            <p className="font-mono text-[0.68rem] text-muted-foreground">
              {BRAND_TAGLINE} — KYC &amp; AML Verification Support
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            <Send className="h-3.5 w-3.5 text-primary" />
            Telegram
          </a>
          <span className="text-border">•</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-emerald-verified"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-verified" />
            WhatsApp
          </a>
          <span className="hidden text-border sm:inline">•</span>
          <p className="w-full text-xs text-muted-foreground sm:w-auto">
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
