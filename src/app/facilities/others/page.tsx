import type { Metadata } from "next";
import Link from "next/link";
import {
  Cctv,
  Megaphone,
  Droplets,
  Sparkle,
  BriefcaseMedical,
  Shield,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Other Campus Safety & Hygiene Facilities",
  description:
    "CCTV Surveillance, Central Announcement System, RO Purified Drinking Water, Hygienic Rest Rooms, Medical Room & Fenced Campus at The Creative Brain Academy (CBSE), Rajsamand.",
};

const OTHER_AMENITIES = [
  {
    icon: Cctv,
    title: "CCTV Surveillance",
    description:
      "Round-the-clock camera coverage across classrooms, playgrounds, corridors, administrative areas, and school buses monitored by management.",
    href: "/facilities/cctv-surveillance",
  },
  {
    icon: Megaphone,
    title: "Central Announcement",
    description:
      "Integrated campus-wide public address system ensuring clear, timely announcements and emergency coordination across every block.",
  },
  {
    icon: Droplets,
    title: "RO Purified Drinking Water",
    description:
      "Clean, safe, and hygienically maintained RO purified drinking water stations conveniently accessible for students and staff.",
  },
  {
    icon: Sparkle,
    title: "Hygienic Rest Rooms",
    description:
      "Well-ventilated, clean, and regularly sanitized rest rooms maintained separately for boys, girls, and staff throughout school hours.",
  },
  {
    icon: BriefcaseMedical,
    title: "Medical Room",
    description:
      "Dedicated first-aid and medical room on campus to attend promptly to student health needs and minor injuries during school hours.",
  },
  {
    icon: Shield,
    title: "Fenced Campus",
    description:
      "Securely fenced boundary wall with monitored entry and exit gates alongside dedicated security personnel for complete student safety.",
  },
];

const MORE_LINKS = [
  { label: "School Building", href: "/facilities/infrastructure" },
  { label: "Sports & Games Facilities", href: "/facilities/sports" },
  { label: "Smart Classroom & Labs", href: "/facilities/well-equipped-labs" },
  { label: "3D Theatre", href: "/facilities/auditorium" },
  { label: "Creative Corner", href: "/facilities/creative-corner" },
  { label: "Library", href: "/facilities/library" },
  { label: "Computer Lab", href: "/facilities/computer-lab" },
  { label: "Smart Classes", href: "/facilities/smart-classes" },
  { label: "Smart School Software", href: "/facilities/smart-school-software" },
  { label: "Wi-Fi Campus", href: "/facilities/wifi-campus" },
  { label: "Conveyance", href: "/facilities/conveyance" },
  { label: "Counseling", href: "/facilities/counseling" },
];

export default function OtherFacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Facilities"
        title="Other Facilities & Safety Amenities"
        description="Essential infrastructure designed for student safety, hygiene, health, and smooth daily campus operations."
        breadcrumbs={[
          { label: "Facilities", href: "/facilities" },
          { label: "Others" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {OTHER_AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="w-10 h-10 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h2 className="font-serif text-xl font-semibold text-navy">
                      {item.title}
                    </h2>
                    <p className="text-sm text-ink/85 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-8 border-t border-sand">
            <h2 className="font-serif text-2xl font-semibold text-navy mb-5">
              All Campus Facilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-sand">
              {MORE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group py-3.5 pr-4 border-b border-sand flex items-center justify-between text-sm font-medium text-navy hover:text-gold transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-gold group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
