"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ACHIEVEMENT_CATEGORIES,
  type AchievementCategory,
} from "@/data/achievements";

const STORAGE_KEY = "cba_custom_achievement_categories";

interface CustomAchievementInput {
  label: string;
  description: string;
}

interface AchievementsContextValue {
  categories: AchievementCategory[];
  customCategories: AchievementCategory[];
  addCategory: (input: CustomAchievementInput) => AchievementCategory;
  removeCategory: (slug: string) => void;
}

const AchievementsContext = createContext<AchievementsContextValue | null>(null);

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const [customCategories, setCustomCategories] = useState<AchievementCategory[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCustomCategories(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = useCallback((next: AchievementCategory[]) => {
    setCustomCategories(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const addCategory = useCallback(
    (input: CustomAchievementInput) => {
      const baseSlug = slugify(input.label) || "custom-category";
      const existingSlugs = new Set([
        ...ACHIEVEMENT_CATEGORIES.map((c) => c.slug),
        ...customCategories.map((c) => c.slug),
      ]);
      let slug = baseSlug;
      let counter = 2;
      while (existingSlugs.has(slug)) {
        slug = `${baseSlug}-${counter++}`;
      }

      const category: AchievementCategory = {
        slug,
        label: input.label.trim(),
        href: `/achievements#${slug}`,
        description: input.description.trim() || "Custom achievement category",
        eyebrow: "Achievements",
        summary:
          input.description.trim() ||
          `Highlights and milestones under ${input.label.trim()}.`,
        thumbnail: "/images/gallery/77522104_-20230910-WA0001.webp",
        highlights: [],
        photos: [],
      };

      persist([...customCategories, category]);
      return category;
    },
    [customCategories, persist]
  );

  const removeCategory = useCallback(
    (slug: string) => {
      persist(customCategories.filter((c) => c.slug !== slug));
    },
    [customCategories, persist]
  );

  const categories = useMemo(
    () => [...ACHIEVEMENT_CATEGORIES, ...customCategories],
    [customCategories]
  );

  return (
    <AchievementsContext.Provider
      value={{ categories, customCategories, addCategory, removeCategory }}
    >
      {children}
    </AchievementsContext.Provider>
  );
}

export function useAchievements() {
  const ctx = useContext(AchievementsContext);
  if (!ctx) {
    throw new Error("useAchievements must be used within AchievementsProvider");
  }
  return ctx;
}
