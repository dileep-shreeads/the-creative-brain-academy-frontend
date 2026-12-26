import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
};

const SUB_LINKS = [
  { label: "Our History", href: "/about/history", desc: "Founded in 2007 — our philosophy & journey" },
  { label: "Vision & Mission", href: "/about/vision-mission", desc: "Guiding principles & future-ready focus" },
  { label: "Director's Message", href: "/about/director-message", desc: "Mr. Shiv Hari Sharma" },
  { label: "Principal's Message", href: "/about/principal-message", desc: "Mrs. Sheetal Gurjar" },
  { label: "Faculty", href: "/about/faculty", desc: "Dedicated & experienced educators" },
  { label: "Alumni", href: "/about/alumni", desc: "61+ accomplished alumni across India & abroad" },
  { label: "Reviews", href: "/about/reviews", desc: "Share your feedback with CBA" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the School"
        title="About Us"
        description="Focused on individual learning abilities, nurturing confident, compassionate, and independent citizens since 2007."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-4xl border-l-2 border-gold pl-6">
            <p className="text-base sm:text-xl leading-relaxed text-ink">
              {ABOUT_CONTENT.overview.text}
            </p>
          </div>

          <PhotoGrid
            columns={2}
            images={ABOUT_CONTENT.overview.images.map((src, i) => ({
              src,
              caption: i === 0 ? "The Creative Brain Academy Campus" : "Campus Activity",
            }))}
          />

          <div className="pt-8 border-t border-sand">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
              Explore About CBA
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-sand">
              {SUB_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group py-5 pr-6 border-b border-sand flex items-start justify-between gap-4 hover:text-gold transition-colors"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-gold transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-sm text-muted mt-1">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-gold group-hover:translate-x-0.5 transition-all shrink-0 mt-1.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
