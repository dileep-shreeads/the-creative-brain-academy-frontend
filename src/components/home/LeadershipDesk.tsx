import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEADERSHIP } from "@/data/site";
import { SmartAvatar } from "@/components/SmartAvatar";

export function LeadershipDesk() {
  const leaders = [
    {
      name: LEADERSHIP.director.name,
      role: LEADERSHIP.director.role,
      image: LEADERSHIP.director.image,
      shortQuote: LEADERSHIP.director.shortQuote,
      href: "/about/director-message",
      headingLabel: "From the Desk of Director Sir",
      ctaLabel: "Read Director's note",
    },
    {
      name: LEADERSHIP.coDirector.name,
      role: LEADERSHIP.coDirector.role,
      image: LEADERSHIP.coDirector.image,
      imageClassName: "w-full h-full object-cover object-[68%_32%]",
      shortQuote: LEADERSHIP.coDirector.shortQuote,
      href: "/about/co-director-message",
      headingLabel: LEADERSHIP.coDirector.label,
      ctaLabel: "Read Co-Director's note",
    },
    {
      name: LEADERSHIP.principal.name,
      role: LEADERSHIP.principal.role,
      image: LEADERSHIP.principal.image,
      imageClassName: "w-full h-full object-cover object-[50%_40%]",
      shortQuote: LEADERSHIP.principal.shortQuote,
      href: "/about/principal-message",
      headingLabel: "From the Pen of Principal Ma'am",
      ctaLabel: "Read Principal's note",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-cream border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              School Leadership
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
            From the Director, Co-Director &amp; Principal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {leaders.map((leader) => (
            <article
              key={leader.role}
              className="group card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy hover:border-t-gold overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-navy overflow-hidden">
                  <SmartAvatar
                    src={leader.image || undefined}
                    name={leader.name}
                    alt={`Portrait of ${leader.name}, ${leader.role}`}
                    className={`${leader.imageClassName ?? "w-full h-full object-cover object-top"} transition-transform duration-500 group-hover:scale-[1.03]`}
                    fallbackClassName="w-full h-full text-4xl font-serif font-semibold"
                  />
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold mb-2.5">
                    {leader.headingLabel}
                  </p>
                  <blockquote className="text-sm leading-relaxed text-ink/90 border-l-2 border-gold pl-3.5 line-clamp-5">
                    &ldquo;{leader.shortQuote}&rdquo;
                  </blockquote>
                </div>
              </div>

              <div className="px-6 py-4 bg-cream/60 border-t border-sand/80 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-semibold text-navy truncate">
                    {leader.name}
                  </h3>
                  <p className="text-xs text-muted font-medium">{leader.role}</p>
                </div>
                <Link
                  href={leader.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold transition-colors shrink-0 py-1.5"
                >
                  <span>{leader.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
