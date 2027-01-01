import { Globe, Info, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import { TELEGRAM_URL } from "@/lib/contact";

const regions = [
  {
    name: "Asia",
    description:
      "Verification support using official national IDs, passports, and driving licenses across South & Southeast Asia.",
    countries: ["Bangladesh", "India", "Philippines", "More"],
  },
  {
    name: "Europe",
    description:
      "Assistance with KYC and AML procedures across both EU and non-EU documentation standards.",
    countries: ["United Kingdom", "Germany", "France", "More"],
  },
  {
    name: "Americas",
    description:
      "Guidance for identity verification workflows using North and South American official documents.",
    countries: ["United States", "Canada", "Brazil", "More"],
  },
  {
    name: "Middle East",
    description:
      "KYC assistance tailored for Gulf and Middle Eastern platform compliance requirements.",
    countries: ["UAE", "Saudi Arabia", "Qatar", "More"],
  },
];

const RegionsSection = () => {
  return (
    <section id="regions" className="bg-background py-20 md:py-28">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary">03 / Global Coverage</p>
            <h2 className="display mt-3 text-[2rem] md:text-5xl">
              Worldwide verification coverage
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              Multi-region KYC support tailored to exchange and wallet standards. Reach out first to
              confirm availability for your specific country and platform.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface-alt px-4 py-2 font-mono text-xs font-medium text-foreground/80 md:self-auto">
            <Globe className="h-4 w-4 text-primary" />
            4 Major Regions Supported
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
          {regions.map((r, i) => (
            <Reveal key={r.name} delay={i * 35}>
              <article className="glass-card-hover flex h-full flex-col justify-between p-6 md:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                      {r.name}
                    </h3>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                    {r.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {r.countries.map((country) => (
                    <li
                      key={country}
                      className="rounded-full border border-border bg-surface-alt px-3 py-1 font-mono text-[0.72rem] font-medium text-foreground/80"
                    >
                      {country}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col items-start gap-3 rounded-2xl border border-primary/20 bg-surface-elevated/75 p-5 sm:flex-row sm:items-center md:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Info className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed text-foreground/80">
              <strong className="font-semibold text-foreground">Need a specific country?</strong>{" "}
              Platform rules change frequently — please{" "}
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline decoration-primary/45 underline-offset-4 transition-colors hover:text-[#086145]"
              >
                message me on Telegram
              </a>{" "}
              in advance to confirm availability before proceeding.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default RegionsSection;
