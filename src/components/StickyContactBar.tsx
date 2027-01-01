import { useEffect, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/lib/contact";

/** Mobile-only action bar that appears once the visitor scrolls past the hero. */
const StickyContactBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 pt-3 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="grid grid-cols-[1fr_auto] gap-2.5">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="btn btn-primary"
        >
          <Send className="h-4 w-4" />
          Get Help on Telegram
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          aria-label="Chat on WhatsApp"
          className="btn btn-secondary w-12 px-0 text-emerald-verified"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
};

export default StickyContactBar;
