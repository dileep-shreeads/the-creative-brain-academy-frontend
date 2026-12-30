import type { Metadata } from "next";
import { AchievementCategoryView } from "@/components/AchievementCategoryView";
import { getAchievementCategory } from "@/data/achievements";

const category = getAchievementCategory("academic")!;

export const metadata: Metadata = {
  title: category.label,
  description: category.summary,
};

export default function AcademicAchievementsRoute() {
  return <AchievementCategoryView category={category} />;
}
