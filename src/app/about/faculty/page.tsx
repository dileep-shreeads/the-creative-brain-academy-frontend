import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FacultyDirectoryClient } from "@/components/FacultyDirectoryClient";

export const metadata: Metadata = {
  title: "Our Dedicated Faculty & Teaching Staff",
  description:
    "Meet the qualified, dedicated educators guiding Science, Commerce, Humanities, Languages, and Computer Science students at The Creative Brain Academy (CBSE), Rajsamand.",
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Educators"
        title="Our Dedicated and Devoted Faculties"
        description="Meet the experienced mentors and lifelong learners guiding every student at The Creative Brain Academy."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Faculty" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <FacultyDirectoryClient />
        </div>
      </section>
    </>
  );
}
