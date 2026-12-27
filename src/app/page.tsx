import { HeroSection } from "@/components/home/HeroSection";
import { SportsShowcase } from "@/components/home/SportsShowcase";
import { TrustRibbon } from "@/components/home/TrustRibbon";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { LeadershipDesk } from "@/components/home/LeadershipDesk";
import { AcademicsBand } from "@/components/home/AcademicsBand";
import { EventsNewsSection } from "@/components/home/EventsNewsSection";
import { FacilitiesExplorer } from "@/components/home/FacilitiesExplorer";
import { MediaShowcase } from "@/components/home/MediaShowcase";
import { AlumniShowcase } from "@/components/home/AlumniShowcase";
import { FacultyMarquee } from "@/components/home/FacultyMarquee";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SportsShowcase />
      <TrustRibbon />
      <HighlightsBento />
      <LeadershipDesk />
      <AcademicsBand />
      <EventsNewsSection />
      <FacilitiesExplorer />
      <MediaShowcase />
      <AlumniShowcase />
      <FacultyMarquee />
      <EnquirySection />
    </>
  );
}
