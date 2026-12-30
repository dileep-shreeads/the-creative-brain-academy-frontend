import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parent & Alumni Reviews",
  description:
    "Read genuine reviews and testimonials from parents and alumni of The Creative Brain Academy (CBSE), Rajsamand & Nathdwara.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
