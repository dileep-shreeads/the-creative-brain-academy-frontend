import type { Metadata } from "next";
import { AchievementCategoryView } from "@/components/AchievementCategoryView";
import { getAchievementCategory } from "@/data/achievements";

const category = getAchievementCategory("sports")!;

export const metadata: Metadata = {
  title: category.label,
  description: category.summary,
};

export default function SportsAchievementsRoute() {
  return <AchievementCategoryView category={category} />;
}
