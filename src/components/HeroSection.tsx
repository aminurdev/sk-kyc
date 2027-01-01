import { ArrowRight, CheckCircle2, Lock, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import { BRAND_NAME, BRAND_TAGLINE, PERSON_NAME, PHONE_LOCAL, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/contact";

const stats = [
  { value: "500+", label: "Successful Verifications", sub: "Completed across global accounts" },
  { value: "50+", label: "Supported Platforms", sub: "Exchanges, wallets & fintech apps" },
  { value: "100%", label: "Approval Focus", sub: "Guided end-to-end compliance support" },
];

const platforms = [
  "Binance",
  "Kraken",
  "Coinbase",
  "Bybit",
  "OKX",
  "KuCoin",
  "Bitget",
  "Gate.io",
  "MEXC",
  "Payoneer",
];

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      {/* Subtle ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[32rem] w-[32rem] rounded-full bg-primary/[0.07] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-44 h-[22rem] w-[22rem] rounded-full bg-accent/[0.06] blur-[100px]"
      />

      <div className="container relative grid gap-12 pb-14 pt-32 md:pb-20 md:pt-36 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          {/* Clean editorial eyebrow */}
          <p className="eyebrow animate-fade-up inline-flex items-center gap-2.5 text-primary">
            <span className="h-px w-6 bg-primary" aria-hidden="true" />
            {BRAND_NAME} · KYC &amp; AML Verification Support
          </p>

          <h1 className="display animate-fade-up animate-delay-100 mt-5 text-[2.5rem] sm:text-6xl lg:text-[4.25rem]">
            Seamless, private &amp; reliable{" "}
            <span className="text-primary">identity verification.</span>
          </h1>

          <p className="animate-fade-up animate-delay-200 mt-6 max-w-xl text-pretty text-[1.03rem] leading-relaxed text-muted-foreground md:text-lg">
            Hi, I&apos;m <strong className="font-semibold text-foreground">{PERSON_NAME}</strong>. I
            help individuals and businesses complete KYC and AML verification smoothly across crypto
            exchanges, digital wallets, and fintech platforms.
          </p>

          <div className="animate-fade-up animate-delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary sm:px-7"
            >
              Get Verification Assistance
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary sm:px-7"
            >
              <MessageCircle className="h-4 w-4 text-emerald-verified" />
              WhatsApp · {PHONE_LOCAL}
            </a>
          </div>

          <ul className="animate-fade-up animate-delay-400 mt-8 flex flex-wrap gap-3 font-mono text-[0.76rem] text-foreground/80">
            {[
              { icon: Lock, label: "Strict Privacy" },
              { icon: Zap, label: "24–48h Turnaround" },
              { icon: CheckCircle2, label: "High Approval Rate" },
            ].map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 rounded-lg border border-border bg-surface-alt px-3 py-1.5"
              >
                <item.icon className="h-3.5 w-3.5 text-primary" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right emblem showcase */}
        <figure className="animate-fade-in animate-delay-200 lg:col-span-5">
          <div className="relative mx-auto flex max-w-[21rem] flex-col items-center sm:max-w-[24rem]">
            {/* Soft botanical halo */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-primary/15 blur-2xl"
            />
            {/* Clean dashed orbit */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-dashed border-border"
            />

            <div className="relative aspect-square w-full overflow-hidden rounded-full border-4 border-white bg-slate-950 p-1 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.28)] ring-1 ring-border">
              <img
                src={logo}
                alt={`${BRAND_TAGLINE} — ${BRAND_NAME} by ${PERSON_NAME}`}
                className="h-full w-full rounded-full object-cover"
                width={384}
                height={384}
              />
            </div>

            {/* Floating status cards (desktop/tablet) */}
            <div className="absolute -right-2 top-6 hidden items-center gap-2.5 rounded-xl border border-border bg-white/95 px-3.5 py-2.5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.18)] backdrop-blur-md sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-verified/10 text-emerald-verified">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-foreground">Verified Specialist</p>
                <p className="font-mono text-[0.65rem] text-muted-foreground">KYC &amp; AML Point</p>
              </div>
            </div>

            <div className="absolute -left-2 bottom-6 hidden items-center gap-2.5 rounded-xl border border-border bg-white/95 px-3.5 py-2.5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.18)] backdrop-blur-md sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Zap className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-foreground">Fast Response</p>
                <p className="font-mono text-[0.65rem] text-muted-foreground">Direct TG &amp; WA</p>
              </div>
            </div>
          </div>

          <figcaption className="eyebrow mt-8 text-center text-muted-foreground">
            {BRAND_NAME} · Safe · Verified · Worldwide
          </figcaption>
        </figure>
      </div>

      {/* Stats Strip */}
      <div className="container relative">
        <dl className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card relative overflow-hidden p-5 md:p-6"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-primary/75" />
              <dd className="font-display text-3xl font-bold tracking-tight text-foreground tabular-nums md:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-sm font-semibold text-primary">{stat.label}</dt>
              <p className="mt-1 text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </dl>
      </div>

      {/* Platform Marquee */}
      <div
        className="mt-12 overflow-hidden border-y border-border bg-surface-alt py-4"
        aria-label="Platforms supported"
      >
        <div className="animate-marquee flex w-max whitespace-nowrap font-mono text-[0.78rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {[...platforms, ...platforms, ...platforms, ...platforms].map((p, i) => (
            <span key={i} className="flex items-center" aria-hidden={i >= platforms.length}>
              <span className="px-6 transition-colors hover:text-primary">{p}</span>
              <span className="text-primary/70">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
