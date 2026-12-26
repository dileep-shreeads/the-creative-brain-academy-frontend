"use client";

import { useState, type FormEvent } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ALUMNI } from "@/data/alumni";
import { PARENT_REVIEWS } from "@/data/liveContent";
import { SmartAvatar } from "@/components/SmartAvatar";

interface ReviewItem {
  name: string;
  role: string;
  rating: number;
  message: string;
}

const inputClass =
  "w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy transition-colors";

export default function ReviewsPage() {
  const [rating, setRating] = useState(5);
  const [form, setForm] = useState({ name: "", role: "Parent", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);

  const featuredQuotes = ALUMNI.filter((a) => a.quote).slice(0, 6);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCustomReviews((prev) => [{ ...form, rating }, ...prev]);
    setSubmitted(true);
    setForm({ name: "", role: "Parent", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Feedback"
        title="Parent & Alumni Reviews"
        description="Share your experience with The Creative Brain Academy and read reflections from our school community."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Reviews" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-cream border border-sand p-6 sm:p-8 lg:sticky lg:top-32">
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                Share Your Review
              </h2>
              <p className="text-sm text-muted mb-6">
                Your feedback helps us continuously improve for every child.
              </p>

              {submitted && (
                <div className="mb-5 rounded-md bg-teal-pale border border-teal/20 p-4 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-navy">
                    Thank you for your review! It has been added to the page preview below.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-navy mb-1.5">
                    Your Rating
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= rating ? "fill-gold text-gold" : "text-sand"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-name" className="block text-xs font-semibold text-navy mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rev-role" className="block text-xs font-semibold text-navy mb-1.5">
                    You are a
                  </label>
                  <select
                    id="rev-role"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Parent">Parent</option>
                    <option value="Student">Student</option>
                    <option value="Alumni">Alumni</option>
                    <option value="Visitor">Visitor</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rev-msg" className="block text-xs font-semibold text-navy mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    id="rev-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write about your experience with CBA..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-sand border-t border-sand">
            {PARENT_REVIEWS.map((rev) => (
              <article key={rev.name} className="py-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-2">
                  Parent Review
                </p>
                <p className="font-serif text-lg sm:text-xl text-navy leading-relaxed">
                  &ldquo;{rev.message}&rdquo;
                </p>
                <p className="mt-3 text-sm font-semibold text-muted">— {rev.name}</p>
              </article>
            ))}

            {customReviews.map((rev, idx) => (
              <article key={`custom-${idx}`} className="py-7 bg-gold-pale/40 px-4 -mx-4">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: rev.rating }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                  <span className="ml-2 text-xs font-medium text-muted">New review</span>
                </div>
                <p className="text-base text-ink leading-relaxed">&ldquo;{rev.message}&rdquo;</p>
                <p className="mt-3 text-sm font-semibold text-navy">
                  {rev.name} <span className="text-muted font-normal">· {rev.role}</span>
                </p>
              </article>
            ))}

            {featuredQuotes.map((member) => (
              <article key={member.name} className="py-7">
                <p className="text-base sm:text-lg text-ink leading-relaxed">
                  &ldquo;{member.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-sand shrink-0">
                    <SmartAvatar
                      src={member.image}
                      name={member.name}
                      fallbackClassName="w-full h-full text-xs font-serif font-semibold"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{member.name}</p>
                    <p className="text-xs text-muted">
                      {member.institution}
                      {member.location ? ` · ${member.location}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
