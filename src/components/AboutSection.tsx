import { ArrowUpRight, Lock, MessagesSquare, ShieldCheck, Zap } from "lucide-react";
import logo from "@/assets/sk-kyc-logo.jpg";
import Reveal from "@/components/Reveal";
import { BRAND_NAME, BRAND_TAGLINE, PERSON_NAME, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contact";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified & Accurate",
    description: "Every submission is carefully reviewed and guided to maximize approval success.",
  },
  {
    icon: Lock,
    title: "Strict Confidentiality",
    description: "Personal information and verification documents are handled with full discretion.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Most verification requests are guided to completion within 24–48 hours.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    description: "Direct updates and step-by-step guidance from first inquiry to final approval.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Specialist Profile Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/15 blur-3xl"
              />

              <div className="relative flex items-center gap-4">
                <img
                  src={logo}
                  alt={`${PERSON_NAME} — ${BRAND_NAME}`}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-full border-2 border-primary/50 object-cover shadow-lg"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-verified/15 px-2.5 py-0.5 font-mono text-[0.66rem] font-medium uppercase tracking-wider text-emerald-verified">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-verified" />
                    Verified Specialist
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground">
                    {PERSON_NAME}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    Founder · {BRAND_NAME} ({BRAND_TAGLINE})
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Brand</dt>
                  <dd className="font-mono font-medium text-foreground">{BRAND_NAME}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Specialty</dt>
                  <dd className="font-medium text-foreground">KYC &amp; AML Verification</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Telegram</dt>
                  <dd className="font-mono text-primary">{TELEGRAM_HANDLE}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Avg. Turnaround</dt>
                  <dd className="font-medium text-emerald-verified">24–48 Hours</dd>
                </div>
              </dl>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary mt-6 h-11 w-full text-sm"
              >
                Connect with {PERSON_NAME}
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </a>
            </div>
          </Reveal>

          {/* Bio + 2x2 Feature Bento Grid */}
          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <p className="eyebrow text-primary">01 / About {BRAND_NAME}</p>
              <h2 className="display mt-3 text-[2rem] md:text-5xl">
                Dedicated KYC &amp; AML verification specialist
              </h2>
              <div className="mt-5 space-y-4 text-pretty text-[1.02rem] leading-relaxed text-muted-foreground md:text-lg">
                <p>
                  Hello, I&apos;m <strong className="font-semibold text-foreground">{PERSON_NAME}</strong>{" "}
                  — founder of <strong className="font-semibold text-foreground">{BRAND_NAME}</strong>{" "}
                  ({BRAND_TAGLINE}). I specialize in helping individuals and businesses navigate KYC
                  and AML verification requirements across leading crypto exchanges, digital wallets,
                  and fintech platforms.
                </p>
                <p>
                  My service is built on accuracy, privacy, and honest communication — ensuring every
                  verification process is smooth, transparent, and hassle-free.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={100 + i * 50}>
                  <div className="glass-card-hover flex h-full flex-col p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-foreground">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {f.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
