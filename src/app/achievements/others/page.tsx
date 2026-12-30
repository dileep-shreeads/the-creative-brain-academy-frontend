import type { Metadata } from "next";
import { AchievementCategoryView } from "@/components/AchievementCategoryView";
import { getAchievementCategory } from "@/data/achievements";

const category = getAchievementCategory("others")!;

export const metadata: Metadata = {
  title: category.label,
  description: category.summary,
};

export default function OtherAchievementsRoute() {
  return <AchievementCategoryView category={category} />;
}
