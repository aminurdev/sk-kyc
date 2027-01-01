import { ArrowUpRight, MessageCircle, Phone, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  BRAND_NAME,
  PHONE_HREF,
  PHONE_LABEL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  WHATSAPP_URL,
} from "@/lib/contact";

const channels = [
  {
    icon: Send,
    label: "Telegram (Fastest)",
    value: TELEGRAM_HANDLE,
    href: TELEGRAM_URL,
    external: true,
    accent: "text-primary bg-primary/15 border-primary/30",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_LABEL,
    href: WHATSAPP_URL,
    external: true,
    accent: "text-emerald-verified bg-emerald-verified/15 border-emerald-verified/30",
  },
  {
    icon: Phone,
    label: "Direct Phone",
    value: PHONE_LABEL,
    href: PHONE_HREF,
    external: false,
    accent: "text-sky-300 bg-sky-400/15 border-sky-400/30",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-[#0c1a33] via-[#091224] to-[#060b16] p-7 shadow-[0_30px_80px_-28px_rgba(14,165,233,0.4)] sm:p-10 md:p-14">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-primary">05 / Direct Contact</p>
              <h2 className="display mt-3 text-[2.2rem] sm:text-5xl lg:text-[3.5rem]">
                Get verified with{" "}
                <span className="text-gradient">confidence.</span>
              </h2>
              <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
                Facing issues with KYC or AML verification? Reach out to{" "}
                <strong className="font-semibold text-foreground">{BRAND_NAME}</strong> directly on
                Telegram or WhatsApp for fast, private assistance.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary sm:px-7"
                >
                  <Send className="h-4 w-4" />
                  Message on Telegram
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary sm:px-7"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-verified" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={80}>
              <ul className="space-y-3">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:border-primary/45 hover:bg-white/[0.07]"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${c.accent}`}
                      >
                        <c.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block text-[0.66rem] text-muted-foreground">
                          {c.label}
                        </span>
                        <span className="mt-0.5 block truncate text-base font-semibold text-foreground sm:text-lg">
                          {c.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
