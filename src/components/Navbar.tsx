import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import { BRAND_NAME, PERSON_NAME, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/contact";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Regions", href: "#regions" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const mobileRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.32;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const el = mobileRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const isActive = (href: string) => active === href.slice(1);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-background/85 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-background/65 backdrop-blur-md"
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-primary/50 transition-transform duration-200 group-hover:scale-105">
            <img
              src={logo}
              alt={`${BRAND_NAME} logo`}
              className="h-full w-full rounded-full object-cover"
              width={36}
              height={36}
            />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-[0.98rem] font-bold tracking-tight text-foreground">
              {BRAND_NAME}
            </span>
            <span className="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
              {PERSON_NAME}
            </span>
          </div>
        </a>

        {/* Desktop floating pill nav */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                isActive(link.href)
                  ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px_rgba(14,165,233,0.35)]"
                  : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
              }`}
              aria-current={isActive(link.href) ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:border-emerald-verified/50 hover:bg-emerald-verified/10 hover:text-emerald-verified"
          >
            <MessageCircle className="h-[1.1rem] w-[1.1rem]" />
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary h-10 rounded-xl px-4 text-sm"
          >
            <Send className="h-3.5 w-3.5" />
            Telegram DM
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile action */}
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on Telegram"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 text-slate-950 shadow-[0_6px_20px_-6px_rgba(14,165,233,0.75)] md:hidden"
        >
          <Send className="h-[1.05rem] w-[1.05rem] -translate-x-px translate-y-px" />
        </a>
      </div>

      {/* Mobile horizontal pill row */}
      <nav aria-label="Mobile" className="border-t border-white/[0.06] md:hidden">
        <ul
          ref={mobileRef}
          className="container no-scrollbar flex h-9 items-center gap-2 overflow-x-auto whitespace-nowrap"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`eyebrow inline-flex h-6 items-center rounded-full px-2.5 text-[0.65rem] transition-colors ${
                  isActive(link.href)
                    ? "bg-primary/15 font-semibold text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-current={isActive(link.href) ? "true" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
