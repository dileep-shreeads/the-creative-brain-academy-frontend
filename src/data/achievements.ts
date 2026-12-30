export interface AchievementHighlight {
  title: string;
  description: string;
}

export interface AchievementPhoto {
  src: string;
  caption: string;
}

export interface AchievementCategory {
  slug: string;
  label: string;
  href: string;
  description: string;
  eyebrow: string;
  summary: string;
  thumbnail: string;
  highlights: AchievementHighlight[];
  photos: AchievementPhoto[];
}

/**
 * Single source of truth for the Achievements menu and pages.
 * To permanently add a new submenu category for all visitors,
 * append an entry to ACHIEVEMENT_CATEGORIES below.
 */
export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  {
    slug: "academic",
    label: "Academic Achievements",
    href: "/achievements/academic",
    description: "Awards, scholarships & selections",
    eyebrow: "Achievements",
    summary:
      "Celebrating Science Fair Awards, Priyadarshini & Gargi Awards, scholarships, college selections, and CA Foundation, NEET & JEE milestones.",
    thumbnail: "/images/gallery/52707617_-19_07-56-16-564.webp",
    highlights: [
      {
        title: "Science Fair Awards",
        description:
          "Consistent recognition at district and state-level science exhibitions and innovation fairs for creative, concept-driven student projects.",
      },
      {
        title: "Alumni Selection in Top Colleges",
        description:
          "Graduates securing admissions across premier institutions including AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, and Nirma University.",
      },
      {
        title: "Priyadarshini Awards",
        description:
          "Honouring meritorious girl students recognised with the prestigious Indira Priyadarshini Award for academic dedication and excellence.",
      },
      {
        title: "Gargi Awards",
        description:
          "Multiple cohorts of girl scholars honoured annually with the Gargi Puraskar for outstanding academic performance and perseverance.",
      },
      {
        title: "Scholarships & Olympiads",
        description:
          "Merit scholarships and national Olympiad honours — including SOF Gold Medal winners and academic distinction recognitions.",
      },
      {
        title: "CA Foundation, NEET & JEE Selections",
        description:
          "Strong competitive foundation leading to selections in Chartered Accountancy (7 CAs & 50+ CA Foundation qualifiers), NEET, and JEE.",
      },
    ],
    photos: [
      {
        src: "/images/gallery/52707617_-19_07-56-16-564.webp",
        caption: "SOF NSO Olympiad — 99 Gold Medal Winners",
      },
      {
        src: "/images/gallery/15186748_2_at_9.20.52_AM.webp",
        caption: "CA Nayan Madrecha — Alumni Milestone",
      },
    ],
  },
  {
    slug: "sports",
    label: "Sports Achievements",
    href: "/achievements/sports",
    description: "Athletics, tournaments & team honours",
    eyebrow: "Achievements",
    summary:
      "Recognising student excellence across outdoor and indoor sports, inter-school tournaments, fitness challenges, and district/state representation.",
    thumbnail: "/images/gallery/44425086_-27_07-53-16-370.webp",
    highlights: [
      {
        title: "Inter-School & Team Competitions",
        description:
          "Active participation and winning performances across athletics, ball games, skating, and team events at district and regional levels.",
      },
      {
        title: "Horse Riding & Adventure Training",
        description:
          "Dedicated equestrian training sessions nurturing balance, courage, confidence, and disciplined horsemanship among students.",
      },
      {
        title: "Swimming, Skating & Fitness",
        description:
          "Guided coaching across swimming, skating, yoga, and physical education programmes promoting endurance and lifelong wellness.",
      },
      {
        title: "Indoor Games Excellence",
        description:
          "Focus, strategy, and sportsmanship cultivated through carrom, chess, billiards, and dart competitions within campus.",
      },
    ],
    photos: [
      {
        src: "/images/gallery/44425086_-27_07-53-16-370.webp",
        caption: "Human Pyramid Competition Winners",
      },
      {
        src: "/images/gallery/16295684__9.28.58_AM__2_.webp",
        caption: "Horse Riding Training Session",
      },
    ],
  },
  {
    slug: "others",
    label: "Other Achievements",
    href: "/achievements/others",
    description: "Institutional awards & co-curricular honours",
    eyebrow: "Achievements",
    summary:
      "Highlighting school honours, cultural recognitions, environmental awareness competitions, debates, and community milestones.",
    thumbnail: "/images/gallery/77522104_-20230910-WA0001.webp",
    highlights: [
      {
        title: "Institutional Education Honours",
        description:
          "Recognised for meaningful contribution to modern education, student character building, and community impact in Rajsamand district.",
      },
      {
        title: "Cultural & Performing Arts",
        description:
          "Award-winning student performances in annual functions, drama, dance, music, poetry, and stage events.",
      },
      {
        title: "Environmental & Social Initiatives",
        description:
          "Student winners across Earth Day competitions, awareness drives, painting contests, and community-helpers celebrations.",
      },
      {
        title: "Leadership & Communication",
        description:
          "Debates, quizzes, talk shows, and interactive sessions empowering students to express ideas with confidence.",
      },
    ],
    photos: [
      {
        src: "/images/gallery/77522104_-20230910-WA0001.webp",
        caption: "Education Excellence Award Honour",
      },
      {
        src: "/images/gallery/11879821_-30_08-58-12-501.webp",
        caption: "Earth Day Competition Winners",
      },
    ],
  },
];

export function getAchievementCategory(slug: string) {
  return ACHIEVEMENT_CATEGORIES.find((c) => c.slug === slug);
}
