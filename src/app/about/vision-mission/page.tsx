import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Explore the vision and mission of The Creative Brain Academy (CBSE), Rajsamand — empowering confident, responsible, value-driven learners for tomorrow.",
};

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Purpose & Values"
        title={ABOUT_CONTENT.visionMission.title}
        description="Integrating conceptual technology and dedicated mentorship to empower every student."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Vision & Mission" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-6">
            {ABOUT_CONTENT.visionMission.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 1
                    ? "font-serif text-xl sm:text-2xl text-navy border-l-2 border-gold pl-5"
                    : "text-base sm:text-[17px] leading-relaxed text-ink"
                }
              >
                {p}
              </p>
            ))}
          </div>

          <PhotoGrid
            columns={3}
            images={ABOUT_CONTENT.visionMission.images.map((src, i) => ({
              src,
              caption: `Vision & Mission in Action ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
