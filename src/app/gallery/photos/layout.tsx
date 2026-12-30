import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery — Campus, Events & Celebrations",
  description:
    "Browse 51 official photo albums showcasing campus infrastructure, sports, annual functions, festivals, and student activities at The Creative Brain Academy (CBSE), Rajsamand.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
