import { BadgeCheck, Globe2, MessageSquare, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

const steps = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Reach Out",
    body: "Message me on Telegram or WhatsApp with the platform you need verification support for.",
  },
  {
    step: "02",
    icon: Globe2,
    title: "Confirm Coverage",
    body: "We verify that your region, platform tier, and document type are supported before starting.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Guided Process",
    body: "I walk you through every requirement step by step while keeping your data strictly private.",
  },
  {
    step: "04",
    icon: BadgeCheck,
    title: "Verified & Ready",
    body: "Receive confirmation quickly — most verification requests are completed within 24–48 hours.",
  },
];

const ProcessSection = () => {
  return (
    <section
      id="process"
      className="relative border-y border-white/[0.07] bg-surface-alt py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-3xl bg-primary/10 blur-[110px]"
      />

      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary">02 / How It Works</p>
          <h2 className="display mt-3 text-[2rem] md:text-5xl">
            Four clear steps, zero guesswork.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            A streamlined, transparent workflow so you always know exactly where your verification stands.
          </p>
        </Reveal>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-12 hidden h-px bg-gradient-to-r from-primary/10 via-primary/40 to-emerald-verified/40 lg:block"
          />

          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <li className="glass-card-hover relative flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-background text-primary shadow-[0_0_24px_-8px_rgba(14,165,233,0.7)]">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs font-medium text-primary">
                    STEP {s.step}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
