import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notable Alumni Directory",
  description:
    "Explore The Creative Brain Academy (CBSE), Rajsamand alumni studying and leading at AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, PwC, KPMG, TCS, Infosys & Accenture.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
