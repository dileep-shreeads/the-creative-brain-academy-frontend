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

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-cream border-b border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted mb-5"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-navy transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-navy transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-navy font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
            {eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-navy leading-[1.12]">
            {title}
          </h1>
          {description && (
            <p className="mt-3.5 text-sm sm:text-base text-muted leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
