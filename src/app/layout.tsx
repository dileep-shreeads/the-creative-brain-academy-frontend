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

export const metadata: Metadata = {
  metadataBase: new URL("https://the-creative-brain-academy.vercel.app"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${SITE_INFO.name} | Rajsamand`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "The Creative Brain Academy — An ISO 9001:2015 certified digitally advanced senior secondary school in Maja, Rajsamand. A Brand of quality education since 2007.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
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
