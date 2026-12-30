import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SchoolChatbot } from "@/components/SchoolChatbot";
import { VideoPipProvider } from "@/components/VideoPipProvider";
import { PdfViewerProvider } from "@/components/PdfViewerProvider";
import { AchievementsProvider } from "@/components/AchievementsProvider";
import { SITE_INFO } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000B4A",
  width: "device-width",
  initialScale: 1,
};

const SITE_URL = "https://the-creative-brain-academy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${SITE_INFO.name} (CBSE) | Best Senior Secondary School in Rajsamand & Nathdwara`,
    template: `%s | ${SITE_INFO.name} (CBSE), Rajsamand`,
  },
  description:
    "The Creative Brain Academy (CBSE Affil. No. 1731224) is an ISO 9001:2015 certified senior secondary school in Maja, Rajsamand (10 min from Nathdwara). Offering Nursery to Class XII in Science, Commerce & Humanities, modern smart classrooms, labs, 3D theatre, horse riding, swimming pool, and 14+ sports since 2007. Registrations open for 2027–28.",
  keywords: [
    "The Creative Brain Academy",
    "CBA Rajsamand",
    "best CBSE school in Rajsamand",
    "best school in Nathdwara",
    "CBSE senior secondary school Rajsamand",
    "CBSE affiliation 1731224",
    "top school in Maja Rajsamand",
    "Nursery to Class 12 school Rajsamand",
    "Science Commerce Humanities school Rajsamand",
    "school with horse riding Rajsamand",
    "school with swimming pool Rajsamand",
    "3D theatre school Rajsamand",
    "ISO 9001:2015 certified school Rajasthan",
    "school admission 2027-28 Rajsamand",
    "best English medium school Rajsamand",
    "smart classroom school Nathdwara",
  ],
  authors: [{ name: SITE_INFO.name }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  category: "education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${SITE_INFO.name} (CBSE)`,
    title: `${SITE_INFO.name} (CBSE) | Senior Secondary School, Rajsamand`,
    description:
      "ISO 9001:2015 certified CBSE senior secondary school in Maja, Rajsamand (10 min from Nathdwara). Nursery to Class XII with Science, Commerce & Humanities, modern labs, 3D theatre, and multiple outdoor & indoor sports.",
    images: [
      {
        url: "/images/gallery/25432821_07__1_.webp",
        width: 1440,
        height: 810,
        alt: "Aerial campus view of The Creative Brain Academy (CBSE), Rajsamand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} (CBSE) | Rajsamand`,
    description:
      "Best CBSE senior secondary school in Rajsamand & Nathdwara since 2007. Registrations open for session 2027–28.",
    images: ["/images/gallery/25432821_07__1_.webp"],
  },
  other: {
    "geo.region": "IN-RJ",
    "geo.placename": "Rajsamand, Rajasthan",
    "geo.position": "24.973115;73.824035",
    ICBM: "24.973115, 73.824035",
  },
};

const SCHOOL_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "School",
      "@id": `${SITE_URL}/#school`,
      name: `${SITE_INFO.name} (CBSE)`,
      alternateName: ["CBA Rajsamand", "The Creative Brain Academy", "CBA School"],
      url: SITE_URL,
      logo: `${SITE_URL}/cba-logo.webp`,
      image: `${SITE_URL}/images/gallery/25432821_07__1_.webp`,
      description:
        "An ISO 9001:2015 certified, CBSE-affiliated (Affiliation No. 1731224) senior secondary school in Maja, Rajsamand offering Nursery to Class XII in Science, Commerce & Humanities.",
      foundingDate: String(SITE_INFO.founded),
      telephone: SITE_INFO.phones.map((p) => `+91-${p}`),
      email: SITE_INFO.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Opp Helipad, Jagan Marble Road, Maja",
        addressLocality: "Rajsamand",
        addressRegion: "Rajasthan",
        postalCode: "313301",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 24.973115,
        longitude: 73.824035,
      },
      areaServed: ["Rajsamand", "Nathdwara", "Kankroli", "Udaipur Division", "Rajasthan"],
      sameAs: [SITE_INFO.facebook, SITE_INFO.instagram, SITE_INFO.youtube],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+91-${SITE_INFO.primaryPhone}`,
        contactType: "admissions",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_INFO.name} (CBSE)`,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#school` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHOOL_JSON_LD) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:text-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <VideoPipProvider>
          <PdfViewerProvider>
            <AchievementsProvider>
              <Navbar />
              <main id="main-content" className="flex-1 w-full">
                {children}
              </main>
              <Footer />
              <SchoolChatbot />
              <FloatingActions />
            </AchievementsProvider>
          </PdfViewerProvider>
        </VideoPipProvider>
      </body>
    </html>
  );
}
