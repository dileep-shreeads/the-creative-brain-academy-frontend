import Link from "next/link";
import { ArrowRight, ShieldCheck, Clapperboard, Trophy, Bus } from "lucide-react";

const FACTS = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 Certified",
    detail: "CBSE Affiliation No. 1731224",
    href: "/mandatory-disclosure",
  },
  {
    icon: Clapperboard,
    title: "3D Theatre & Auditorium",
    detail: "600–800 seat JBL & Yamaha setup",
    href: "/facilities/auditorium",
  },
  {
    icon: Trophy,
    title: "Multiple Outdoor & Indoor Games",
    detail: "Trained coaches across 14+ sports",
    href: "/facilities/sports",
  },
  {
    icon: Bus,
    title: "GPS & CCTV Bus Fleet",
    detail: "20+ buses covering Rajsamand & Nathdwara",
    href: "/facilities/conveyance",
  },
];

export function TrustRibbon() {
  return (
    <section className="bg-cream border-b border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-sand/90">
          {FACTS.map((fact) => {
            const Icon = fact.icon;
            return (
              <Link
                key={fact.title}
                href={fact.href}
                className="group py-5 sm:py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-center justify-between gap-3 hover:bg-white/75 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-md bg-white border border-sand text-navy group-hover:bg-gold-pale group-hover:border-gold/35 group-hover:text-gold flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy group-hover:text-gold transition-colors leading-snug">
                      {fact.title}
                    </p>
                    <p className="text-xs text-muted mt-0.5 leading-snug">{fact.detail}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted group-hover:text-gold group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
