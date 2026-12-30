"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useAchievements } from "@/components/AchievementsProvider";
import { ACHIEVEMENT_CATEGORIES } from "@/data/achievements";

export default function AchievementsHubPage() {
  const { categories, customCategories, addCategory, removeCategory } =
    useAchievements();
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");

  const builtInSlugs = new Set(ACHIEVEMENT_CATEGORIES.map((c) => c.slug));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    addCategory({ label, description });
    setLabel("");
    setDescription("");
    setShowForm(false);
  };

  return (
    <>
      <PageHero
        eyebrow="School Honours"
        title="Achievements"
        description="Explore Academic, Sports, and Other Achievements of The Creative Brain Academy — or add a new submenu category."
        breadcrumbs={[{ label: "Achievements" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                Achievement Categories
              </h2>
              <p className="text-sm text-muted mt-1">
                Every category listed here appears inside the Achievements menu dropdown.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="rounded-lg bg-cream border border-sand p-6 space-y-4 max-w-2xl"
            >
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Add New Achievement Category
                </h3>
                <p className="text-xs text-muted mt-1">
                  New categories appear immediately under the Achievements dropdown in this browser. To publish permanently for all visitors, add them to <code className="font-mono text-navy">src/data/achievements.ts</code>.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold text-navy mb-1.5">
                    Category Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="e.g. Cultural Achievements"
                    className="w-full rounded-md border border-sand bg-white px-3.5 py-2 text-sm text-ink focus:border-navy"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold text-navy mb-1.5">
                    Short Description
                  </span>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Dance, music & stage honours"
                    className="w-full rounded-md border border-sand bg-white px-3.5 py-2 text-sm text-ink focus:border-navy"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-gold text-white hover:bg-gold-dark px-5 py-2 text-sm font-semibold transition-colors"
                >
                  Save Category
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="inline-flex items-center rounded-md border border-sand bg-white text-ink hover:border-navy/40 px-5 py-2 text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const isCustom = !builtInSlugs.has(cat.slug);
              return (
                <div
                  key={cat.slug}
                  id={cat.slug}
                  className="group card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy hover:border-t-gold overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] bg-cream overflow-hidden border-b border-sand">
                    <img
                      src={cat.thumbnail}
                      alt={cat.label}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                        {isCustom ? "Custom Category" : "Achievements"}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-navy mt-1">
                        {cat.label}
                      </h3>
                      <p className="text-sm text-muted mt-1.5 leading-relaxed">
                        {cat.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-sand/70">
                      {isCustom ? (
                        <span className="text-xs font-medium text-muted">
                          Added to Achievements menu
                        </span>
                      ) : (
                        <Link
                          href={cat.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
                        >
                          <span>View details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => removeCategory(cat.slug)}
                          aria-label={`Remove ${cat.label}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-900 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {customCategories.length > 0 && (
            <p className="text-xs text-muted">
              Showing {customCategories.length} custom {customCategories.length === 1 ? "category" : "categories"} saved in this browser.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
