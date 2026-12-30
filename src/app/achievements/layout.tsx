import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Achievements",
  description:
    "Discover Academic, Sports, and Co-Curricular Achievements at The Creative Brain Academy (CBSE), Rajsamand — Science Fair, Priyadarshini, Gargi Awards, Olympiads & more.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
