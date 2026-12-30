import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Gallery — Campus Films & Events",
  description:
    "Watch official campus tour videos, sports day highlights, and cultural celebrations from The Creative Brain Academy (CBSE), Rajsamand on our YouTube channel.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
