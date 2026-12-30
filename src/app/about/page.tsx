import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AboutCampusSlider } from "@/components/AboutCampusSlider";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us — Best CBSE School in Rajsamand Since 2007",
  description:
    "Learn about The Creative Brain Academy (CBSE), Rajsamand — ISO 9001:2015 certified senior secondary school focused on individual learning, values, sports & excellence since 2007.",
};

const SUB_LINKS = [
  { label: "From the Desk of Director Sir", href: "/about/director-message", desc: "Mr. Shiv Hari Sharma" },
  { label: "From the Core of Co-Director Sir", href: "/about/co-director-message", desc: "Mr. Abhidev Sharma" },
  { label: "From the Pen of Principal Ma'am", href: "/about/principal-message", desc: "Mrs. Sheetal Gurjar" },
];

const ABOUT_SLIDER_PHOTOS = [
  {
    src: "/images/gallery/35290504_7834747_1.webp",
    category: "Activities",
    caption: "Activity Week & Campus Learning",
  },
  {
    src: "/images/gallery/41159614_at_13.46.08__1_.webp",
    category: "Functions",
    caption: "Annual Function at the Auditorium",
  },
  {
    src: "/images/gallery/83409696__8.46.41_AM__1_.webp",
    category: "Infrastructure",
    caption: "3D Theatre & Auditorium Hall",
  },
  {
    src: "/images/gallery/29019557__at_10.10.56_AM.webp",
    category: "Functions",
    caption: "Cultural Group Dance & Stage Performance",
  },
  {
    src: "/images/gallery/69086241_12.10.00_PM__1_.webp",
    category: "Celebrations",
    caption: "Navratri Festival Celebration",
  },
  {
    src: "/images/gallery/12139479_9_at_8.00.18_AM.webp",
    category: "Activities",
    caption: "Student Outing & Movie Day",
  },
  {
    src: "/images/gallery/43418827_16-0203.webp",
    category: "Campus Life",
    caption: "Joyful Moments Across Campus",
  },
  {
    src: "/images/gallery/84194249_Gujrat_Tour_6.webp",
    category: "Activities",
    caption: "Educational Tour & Student Exposure",
  },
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

          <AboutCampusSlider images={ABOUT_SLIDER_PHOTOS} />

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
