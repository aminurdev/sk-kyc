import { ArrowUpRight, CheckCircle2, Send, Star } from "lucide-react";
import verifiedImg from "@/assets/verified.jpeg";
import Reveal from "@/components/Reveal";
import { BRAND_NAME, PERSON_NAME, TELEGRAM_URL } from "@/lib/contact";

const testimonials = [
  {
    name: "Alex K.",
    platform: "Binance",
    text: `${PERSON_NAME} completed my KYC verification guidance within 24 hours. Highly professional and dependable.`,
  },
  {
    name: "Sarah M.",
    platform: "Kraken",
    text: "After weeks of struggle, everything was handled smoothly with constant updates. Excellent service.",
  },
  {
    name: "David R.",
    platform: "Coinbase",
    text: `Very knowledgeable about verification requirements across platforms. Will definitely work with ${BRAND_NAME} again.`,
  },
  {
    name: "Maria L.",
    platform: "Bybit",
    text: "Fast, reliable, and stress-free process. Outstanding communication from start to approval.",
  },
  {
    name: "James T.",
    platform: "OKX",
    text: `My account was stuck in review for days. ${PERSON_NAME} sorted it out quickly and explained every single step.`,
  },
  {
    name: "Priya S.",
    platform: "KuCoin",
    text: "Smooth, secure and fast. I got my Identity Verification approved without any back and forth.",
  },
  {
    name: "Omar H.",
    platform: "Bitget",
    text: "Great support and honest guidance. My verification was approved the very same day.",
  },
  {
    name: "Lena W.",
    platform: "Gate.io",
    text: `Professional from start to finish. I recommend ${BRAND_NAME} to anyone needing reliable KYC assistance.`,
  },
];

const TestimonialsSection = () => {
  return (
    <section
      id="testimonials"
      className="border-y border-white/[0.07] bg-surface-alt py-20 md:py-28"
    >
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-primary">04 / Client Feedback</p>
          <h2 className="display mt-3 text-[2rem] md:text-5xl">
            Verified results &amp; client trust
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Trusted by individuals and businesses worldwide for fast, private, and reliable KYC
            verification support.
          </p>
        </Reveal>

        {/* Spotlight Proof Card */}
        <Reveal className="mt-10 md:mt-14">
          <figure className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-surface-elevated via-surface to-background p-6 shadow-[0_24px_60px_-24px_rgba(14,165,233,0.3)] md:p-8">
            <div className="grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-10">
              <div className="relative mx-auto w-full max-w-[343px]">
                <img
                  src={verifiedImg}
                  alt="Identity Verification status showing Verified"
                  loading="lazy"
                  width={343}
                  height={160}
                  className="w-full rounded-xl border border-white/15 shadow-2xl"
                />
                <span className="absolute -bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-verified/40 bg-background/95 px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-emerald-verified shadow-lg">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Approved
                </span>
              </div>

              <figcaption className="flex flex-col items-start justify-center pt-2 md:pt-0">
                <p className="eyebrow text-emerald-verified">Proven Track Record</p>
                <p className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  Real client result: Identity Verification approved.
                </p>
                <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                  Want to see recent approval proofs and completed verification examples before you
                  begin? Send a quick message on Telegram and I&apos;ll share verified samples directly.
                </p>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-verified mt-6 text-sm"
                >
                  <Send className="h-4 w-4" />
                  Request Proof on Telegram
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        {/* Mobile swipeable row, Desktop 4-col grid */}
        <div className="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:mt-8 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="glass-card-hover flex w-[82%] shrink-0 snap-start flex-col justify-between p-5 sm:w-[60%] md:w-auto"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3.5">
                  <p className="text-pretty text-[0.95rem] leading-relaxed text-slate-200">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </blockquote>
              </div>
              <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                <span className="text-sm font-semibold text-foreground">{t.name}</span>
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-medium text-primary">
                  {t.platform}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="eyebrow mt-3 text-muted-foreground md:hidden">Swipe for more →</p>
      </div>
    </section>
  );
};

export default TestimonialsSection;
