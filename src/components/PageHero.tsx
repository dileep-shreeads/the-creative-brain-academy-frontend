import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: Breadcrumb[];
}

const SITE_URL = "https://the-creative-brain-academy.vercel.app";

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: crumb.label,
        ...(crumb.href ? { item: `${SITE_URL}${crumb.href}` } : {}),
      })),
    ],
  };

  return (
    <section className="relative bg-gradient-to-br from-navy-deep via-navy to-navy-soft text-white border-b-[3px] border-gold overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-11 sm:py-16">
        <nav
          className="flex flex-wrap items-center gap-1.5 text-xs text-white/70 mb-5"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-[2px] bg-gold-light shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
              {eyebrow}
            </p>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold tracking-tight text-white leading-[1.12]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
