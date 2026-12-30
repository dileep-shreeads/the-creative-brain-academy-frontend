import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import type { AchievementCategory } from "@/data/achievements";

export function AchievementCategoryView({
  category,
}: {
  category: AchievementCategory;
}) {
  return (
    <>
      <PageHero
        eyebrow={category.eyebrow}
        title={category.label}
        description={category.summary}
        breadcrumbs={[
          { label: "Achievements", href: "/achievements" },
          { label: category.label },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          {category.highlights.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.highlights.map((item) => (
                <div
                  key={item.title}
                  className="card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-6 sm:p-7 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-md bg-white border border-sand flex items-center justify-center text-gold shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-ink/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {category.photos.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-sand">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  {category.label} Gallery
                </h2>
                <Link
                  href="/achievements"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
                >
                  <span>All categories</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <PhotoGrid
                columns={category.photos.length === 1 ? 2 : Math.min(3, category.photos.length) as 2 | 3}
                aspectClass="aspect-[4/3]"
                imageFit="contain"
                images={category.photos}
              />
            </div>
          )}

          <div className="rounded-lg bg-cream border border-sand p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Explore All Achievement Categories
              </h3>
              <p className="text-sm text-muted mt-1">
                Browse Academic, Sports, Other Achievements, or add a new category.
              </p>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-6 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>Manage Achievements</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
