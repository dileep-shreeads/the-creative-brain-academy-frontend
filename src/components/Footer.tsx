import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.936-1.946C18.155 5.6 12 5.6 12 5.6s-6.155 0-7.864.455A2.75 2.75 0 0 0 2.2 8.001 28.9 28.9 0 0 0 1.75 12c0 1.37.152 2.728.45 3.999a2.75 2.75 0 0 0 1.936 1.946C5.845 18.4 12 18.4 12 18.4s6.155 0 7.864-.455a2.75 2.75 0 0 0 1.936-1.946A28.9 28.9 0 0 0 22.25 12c0-1.37-.152-2.728-.45-3.999ZM10 15.05V8.95L15.25 12 10 15.05Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Admissions Strip */}
        <div className="pb-12 mb-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Registrations Open For Academic Session 2027-28
            </h2>
            <p className="text-white/70 text-sm sm:text-base mt-2 leading-relaxed">
              Nursery to Class XII in Science, Commerce, and Humanities. Visit our campus 10 minutes from Nathdwara and 15 minutes from Rajsamand.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-md bg-gold text-navy-deep px-6 py-3 text-sm font-semibold hover:bg-gold-light transition-colors"
            >
              <span>Register Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 text-white px-6 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <span>Contact Office</span>
            </Link>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src={SITE_INFO.logo}
                  alt={`${SITE_INFO.name} crest`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-serif text-lg font-semibold text-white">
                  {SITE_INFO.name}{" "}
                  <span className="font-sans text-xs font-semibold text-gold-light">
                    (CBSE)
                  </span>
                </span>
                <span className="block text-xs text-white/60">
                  Est. {SITE_INFO.founded} · CBSE Affiliation {SITE_INFO.cbseAffiliation}
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              An ISO 9001:2015 certified senior secondary school committed to strong academics, character, sports, and holistic development in Rajsamand district.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={SITE_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-md border border-white/15 hover:border-gold-light hover:text-gold-light flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md border border-white/15 hover:border-gold-light hover:text-gold-light flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-md border border-white/15 hover:border-gold-light hover:text-gold-light flex items-center justify-center transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-md border border-white/15 hover:border-gold-light hover:text-gold-light flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-light mb-4">
              School
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/about/director-message" className="hover:text-white transition-colors">From the Desk of Director Sir</Link></li>
              <li><Link href="/about/co-director-message" className="hover:text-white transition-colors">From the Core of Co-Director Sir</Link></li>
              <li><Link href="/about/principal-message" className="hover:text-white transition-colors">From the Pen of Principal Ma&apos;am</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-light mb-4">
              Academics &amp; Information
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/academics/courses" className="hover:text-white transition-colors">Academic Programmes</Link></li>
              <li><Link href="/academics/curriculum" className="hover:text-white transition-colors">Our Curriculum</Link></li>
              <li><Link href="/academics/achievements" className="hover:text-white transition-colors">Academic Achievements</Link></li>
              <li><Link href="/academics/assessment-examination" className="hover:text-white transition-colors">Assessment &amp; Examination</Link></li>
              <li><Link href="/academics/calendar" className="hover:text-white transition-colors">Academic Calendar</Link></li>
              <li><Link href="/about/faculty" className="hover:text-white transition-colors">Faculty</Link></li>
              <li><Link href="/facilities" className="hover:text-white transition-colors">Facilities</Link></li>
              <li><Link href="/results" className="hover:text-white transition-colors">Board Results</Link></li>
              <li><Link href="/about/alumni" className="hover:text-white transition-colors">Alumni</Link></li>
              <li><Link href="/events-news" className="hover:text-white transition-colors">Events &amp; News</Link></li>
              <li><Link href="/mandatory-disclosure" className="hover:text-white transition-colors">Mandatory Disclosure</Link></li>
              <li><Link href="/gallery/photos" className="hover:text-white transition-colors">Photo Gallery</Link></li>
              <li>
                <a
                  href={SITE_INFO.feeStructurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Fee Structure PDF <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-light mb-4">
              Address &amp; Contact
            </h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-1" />
                <span className="leading-relaxed">
                  <strong className="text-white block mb-0.5">{SITE_INFO.name}</strong>
                  {SITE_INFO.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-1" />
                <div className="space-y-1">
                  {SITE_INFO.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:+91${p}`}
                      className="block hover:text-white transition-colors"
                    >
                      +91 {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-light shrink-0" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55 text-center sm:text-left">
          <p>{SITE_INFO.copyright}</p>
          <p>{SITE_INFO.websiteUrl}</p>
        </div>
      </div>
    </footer>
  );
}
