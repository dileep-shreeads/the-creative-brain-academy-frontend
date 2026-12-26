import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEADERSHIP } from "@/data/site";
import { SmartAvatar } from "@/components/SmartAvatar";

export function LeadershipDesk() {
  const leaders = [
    {
      ...LEADERSHIP.director,
      href: "/about/director-message",
    },
    {
      ...LEADERSHIP.principal,
      href: "/about/principal-message",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-cream border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
            School Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
            From the Director &amp; Principal
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {leaders.map((leader) => (
            <article
              key={leader.name}
              className="rounded-lg bg-white border border-sand overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-[38%] bg-navy shrink-0 aspect-[4/3] sm:aspect-auto sm:min-h-[300px] overflow-hidden">
                <SmartAvatar
                  src={leader.image}
                  name={leader.name}
                  className="w-full h-full object-cover object-top"
                  fallbackClassName="w-full h-full min-h-[240px] text-4xl font-serif font-semibold"
                />
              </div>

              <div className="sm:w-[62%] p-6 sm:p-7 flex flex-col justify-between">
                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-ink/90 border-l-2 border-gold pl-4">
                  &ldquo;{leader.shortQuote}&rdquo;
                </blockquote>

                <div className="mt-6 pt-4 border-t border-sand/80 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-muted font-medium">{leader.role}</p>
                  </div>
                  <Link
                    href={leader.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors shrink-0"
                  >
                    <span>Read message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
