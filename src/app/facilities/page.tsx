import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FacilitiesDirectoryClient } from "@/components/FacilitiesDirectoryClient";

export const metadata: Metadata = {
  title: "Facilities & Infrastructure",
};

export default function FacilitiesHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Ecosystem"
        title="Facilities & Infrastructure"
        description="Discover modern laboratories, multiple outdoor & indoor games facilities, 3D theatre cum auditorium, library, smart classrooms, and safe transport."
        breadcrumbs={[{ label: "Facilities" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <FacilitiesDirectoryClient />
        </div>
      </section>
    </>
  );
}
