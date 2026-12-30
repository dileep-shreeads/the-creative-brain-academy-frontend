import Link from "next/link";
import { ArrowRight, Play, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { EVENTS_AND_NEWS } from "@/data/liveContent";

const STATS = [
  { value: "2007", label: "Year Established" },
  { value: "Modern Infra", label: "Campus & Playgrounds" },
  { value: "200+", label: "Notable Alumni" },
  { value: "Nursery – XII", label: "Science, Commerce & Humanities" },
];

const TOP_UPDATES = EVENTS_AND_NEWS.slice(0, 5).map((item, idx) => {
  const cleaned = item.replace(/\s+/g, " ").trim();
  return {
    id: idx + 1,
    text: cleaned.length > 135 ? `${cleaned.slice(0, 132)}...` : cleaned,
  };
});

export function HeroSection() {
  return (
    <section className="relative bg-navy-deep text-white overflow-hidden">
      {/* Main Full-Bleed Campus Photo Band */}
      <div className="relative min-h-[470px] sm:min-h-[500px] lg:min-h-[500px] lg:h-[calc(100svh-208px)] lg:max-h-[600px] flex flex-col justify-center">
        {/* Bright Full-Color Campus Aerial Photo */}
        <div className="absolute inset-0">
          <img
            src={SITE_INFO.campusPoster}
            alt={`Aerial view of ${SITE_INFO.name} campus in Rajsamand`}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[62%_48%]"
            referrerPolicy="no-referrer"
          />
          {/* Clean left-only scrim so text reads sharply while building stays bright & vibrant */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(0,11,74,0.90) 0%, rgba(0,11,74,0.74) 36%, rgba(0,11,74,0.22) 64%, rgba(0,11,74,0.08) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-navy-deep/45 sm:bg-navy-deep/15 lg:bg-transparent" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy-deep/35 to-transparent" />
        </div>

        {/* Left: Editorial Title & Actions */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="max-w-xl lg:max-w-[540px] xl:max-w-xl">
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="w-7 h-[2px] bg-gold-light shrink-0" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                {SITE_INFO.subtitle} · ISO 9001:2015 Certified
              </p>
            </div>

            <h1 className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.45rem] xl:text-[3.8rem] font-semibold tracking-tight leading-[1.07] text-white drop-shadow-[0_2px_12px_rgba(0,11,74,0.35)]">
              The Creative Brain Academy{" "}
              <span className="inline-block font-sans text-sm sm:text-base lg:text-lg font-bold tracking-wide text-white bg-gold/95 px-2.5 py-0.5 rounded-md align-middle -translate-y-1 shadow-sm">
                CBSE
              </span>
            </h1>

            <p className="mt-4 text-[15px] sm:text-base lg:text-[17px] text-white/90 leading-relaxed max-w-lg drop-shadow-[0_1px_6px_rgba(0,11,74,0.4)]">
              A CBSE-affiliated senior secondary school in Rajsamand focused on strong academics, individual attention, sports, and character building since {SITE_INFO.founded}.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold text-white px-6 py-3 text-sm font-semibold hover:bg-gold-dark shadow-lg shadow-navy-deep/35 transition-all hover:-translate-y-0.5"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/45 bg-navy-deep/55 text-white px-6 py-3 text-sm font-semibold hover:bg-white hover:text-navy-deep transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Watch Campus Film</span>
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-white/85 drop-shadow-[0_1px_4px_rgba(0,11,74,0.45)]">
              <MapPin className="w-3.5 h-3.5 text-gold-light shrink-0" />
              <span>Maja, Rajsamand · 10 min from Nathdwara · CBSE Affil. {SITE_INFO.cbseAffiliation}</span>
            </p>
          </div>
        </div>

        {/* Right: Minimalist Compact Latest Updates (pinned high in sky corner so building pops) */}
        <div className="relative z-10 px-4 pb-8 sm:px-6 lg:p-0 lg:absolute lg:top-5 lg:right-5 xl:right-7 lg:w-[270px] xl:w-[292px]">
          <aside
            aria-label="Latest school updates"
            className="w-full rounded-lg bg-white/95 border border-white/60 border-t-[3px] border-t-gold shadow-xl shadow-navy-deep/25 overflow-hidden text-ink"
          >
            <div className="px-3.5 py-2.5 bg-cream border-b border-sand flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-sm font-semibold text-navy">
                  Latest Updates
                </h2>
              </div>
              <Link
                href="/events-news"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy hover:text-gold transition-colors shrink-0"
              >
                <span>View all</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="relative h-[182px] overflow-hidden bg-white">
              <div className="animate-marquee-vertical">
                {[...TOP_UPDATES, ...TOP_UPDATES].map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    href="/events-news"
                    className="block px-3.5 py-2.5 border-b border-sand/70 hover:bg-gold-pale/60 transition-colors border-l-2 border-l-gold"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-gold tabular-nums mt-0.5 shrink-0">
                        0{item.id}
                      </span>
                      <p className="text-[11.5px] leading-snug text-ink/90 line-clamp-2">
                        {item.text}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-white to-transparent" />
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Institutional Stats Bar */}
      <div className="relative w-full border-t-[3px] border-gold bg-navy-deep">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-white/12">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 ${
                  idx % 2 === 0 ? "pr-4" : "pl-4"
                } ${idx > 0 ? "lg:px-7" : "lg:pr-7 lg:pl-0"} ${
                  idx >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <p className="font-serif text-xl sm:text-2xl font-semibold text-white leading-none flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-light shrink-0" aria-hidden="true" />
                  <span>{stat.value}</span>
                </p>
                <p className="text-xs text-white/70 mt-1.5 pl-3.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
