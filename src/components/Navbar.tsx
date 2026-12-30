"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ArrowUpRight,
  MessageCircle,
  School,
  UserRound,
  UserCheck,
  GraduationCap,
  Layers,
  BookOpen,
  Trophy,
  ClipboardCheck,
  CalendarDays,
  Building2,
  Dumbbell,
  FlaskConical,
  Clapperboard,
  Palette,
  ShieldCheck,
  Medal,
  Award,
  Images,
  Video,
  type LucideIcon,
} from "lucide-react";
import { NAV_ITEMS, SITE_INFO, type NavItem } from "@/data/site";
import { useAchievements } from "@/components/AchievementsProvider";

const SUBMENU_ICONS: Record<string, LucideIcon> = {
  "/about": School,
  "/about/director-message": UserRound,
  "/about/co-director-message": UserCheck,
  "/about/principal-message": GraduationCap,
  "/academics/courses": Layers,
  "/academics/curriculum": BookOpen,
  "/academics/achievements": Trophy,
  "/academics/assessment-examination": ClipboardCheck,
  "/academics/calendar": CalendarDays,
  "/facilities/infrastructure": Building2,
  "/facilities/sports": Dumbbell,
  "/facilities/well-equipped-labs": FlaskConical,
  "/facilities/auditorium": Clapperboard,
  "/facilities/creative-corner": Palette,
  "/facilities/others": ShieldCheck,
  "/achievements/academic": Medal,
  "/achievements/sports": Trophy,
  "/achievements/others": Award,
  "/gallery/photos": Images,
  "/gallery/videos": Video,
};

function getSubmenuIcon(href: string): LucideIcon {
  return SUBMENU_ICONS[href] ?? Award;
}

export function Navbar() {
  const pathname = usePathname();
  const { categories: achievementCategories } = useAchievements();
  const resolvedNavItems = useMemo<NavItem[]>(
    () =>
      NAV_ITEMS.map((item) =>
        item.label === "Achievements"
          ? {
              ...item,
              children: achievementCategories.map((c) => ({
                label: c.label,
                href: c.href,
                description: c.description,
                image: c.thumbnail,
              })),
            }
          : item
      ),
    [achievementCategories]
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("About Us");
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLElement | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickGuardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const justOpenedByHoverRef = useRef<boolean>(false);

  const openMenuOnHover = (label: string) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    if (openDropdown !== label) {
      justOpenedByHoverRef.current = true;
      if (clickGuardTimerRef.current) clearTimeout(clickGuardTimerRef.current);
      clickGuardTimerRef.current = setTimeout(() => {
        justOpenedByHoverRef.current = false;
      }, 450);
      setOpenDropdown(label);
    }
  };

  const scheduleCloseMenu = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      justOpenedByHoverRef.current = false;
    }, 180);
  };

  const toggleMenuOnClick = (label: string) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    // Prevent immediate close when a user clicks right after mouseenter opened the menu
    if (openDropdown === label && justOpenedByHoverRef.current) {
      justOpenedByHoverRef.current = false;
      return;
    }
    setOpenDropdown(openDropdown === label ? null : label);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (clickGuardTimerRef.current) clearTimeout(clickGuardTimerRef.current);
    };
  }, []);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href?: string, children?: { href: string }[]) => {
    if (href) {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    }
    if (children) {
      return children.some(
        (c) =>
          !c.href.startsWith("http") &&
          (pathname === c.href || pathname.startsWith(`${c.href}/`))
      );
    }
    return false;
  };

  return (
    <>
      <header ref={navRef} className="sticky top-0 z-50 w-full">
        {/* Top Institutional Bar */}
        <div className="bg-navy-deep text-white/85 text-xs border-b border-white/10">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5 min-w-0">
              <span className="whitespace-nowrap truncate font-medium text-white/90">
                <span className="sm:hidden">Est. {SITE_INFO.founded} · CBSE #{SITE_INFO.cbseAffiliation}</span>
                <span className="hidden sm:inline">
                  ISO 9001:2015 Certified · CBSE Affiliation No. {SITE_INFO.cbseAffiliation} · Est. {SITE_INFO.founded}
                </span>
              </span>
              <div className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap text-white/80">
                <Phone className="w-3 h-3 shrink-0" />
                {SITE_INFO.phones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center">
                    {idx > 0 && <span className="mr-1.5 text-white/45">,</span>}
                    <a
                      href={`tel:+91${phone}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  </span>
                ))}
              </div>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <Link
                href="/academics/calendar"
                className="hidden sm:inline-block py-1.5 whitespace-nowrap text-white/85 hover:text-white transition-colors"
              >
                Calendar
              </Link>
              <Link
                href="/contact"
                className="py-1.5 whitespace-nowrap font-semibold text-gold-light hover:text-white transition-colors"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div
          className={`w-full bg-white border-b transition-shadow duration-200 ${
            scrolled ? "border-sand shadow-sm" : "border-sand/90"
          }`}
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-[72px] sm:h-[76px] flex items-center justify-between gap-4">
            {/* School Crest & Name */}
            <Link href="/" className="flex items-center gap-3 shrink-0 min-w-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md border border-sand/80 bg-white p-0.5 flex items-center justify-center shrink-0">
                <img
                  src={SITE_INFO.logo}
                  alt={`${SITE_INFO.name} logo`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight min-w-0">
                <span className="block font-serif text-[14px] sm:text-[16px] xl:text-[16px] 2xl:text-[17.5px] font-semibold text-navy tracking-tight whitespace-nowrap truncate">
                  {SITE_INFO.name}{" "}
                  <span className="font-sans text-[11px] sm:text-xs font-semibold text-gold">
                    (CBSE)
                  </span>
                </span>
                <span className="block text-[10px] sm:text-[11px] text-muted font-medium whitespace-nowrap truncate">
                  Senior Secondary School, Rajsamand
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <nav
              className="hidden xl:flex items-center gap-0.5 shrink-0"
              aria-label="Main navigation"
            >
              {resolvedNavItems.map((item) => {
                const active = isActive(item.href, item.children);
                if (!item.children) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href || "/"}
                      className={`px-1.5 2xl:px-2.5 py-2 text-[12.5px] 2xl:text-[13.5px] font-medium whitespace-nowrap border-b-2 transition-colors ${
                        active
                          ? "text-navy border-gold font-semibold"
                          : "text-ink/85 border-transparent hover:text-navy hover:border-sand"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const isOpen = openDropdown === item.label;
                const isFacilities = item.label === "Facilities";
                const isAchievements = item.label === "Achievements";
                const alignRight = item.label === "Gallery";

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => openMenuOnHover(item.label)}
                    onMouseLeave={scheduleCloseMenu}
                  >
                    <button
                      type="button"
                      onClick={() => toggleMenuOnClick(item.label)}
                      className={`inline-flex items-center gap-1 px-1.5 2xl:px-2.5 py-2 text-[12.5px] 2xl:text-[13.5px] font-medium whitespace-nowrap border-b-2 transition-colors ${
                        active || isOpen
                          ? "text-navy border-gold font-semibold"
                          : "text-ink/85 border-transparent hover:text-navy hover:border-sand"
                      }`}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                          isOpen ? "rotate-180 text-gold" : "text-muted"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        className={`absolute top-full pt-1.5 z-50 ${
                          isFacilities
                            ? "w-[600px] left-1/2 -translate-x-1/2"
                            : alignRight
                            ? "w-72 right-0"
                            : "w-80 left-0"
                        }`}
                      >
                        <div className="rounded-lg bg-white border border-sand shadow-lg shadow-navy/10 p-2 max-h-[75vh] overflow-y-auto slim-scrollbar">
                          {isFacilities && (
                            <div className="px-3 py-2 mb-1 border-b border-sand/80 flex items-center justify-between">
                              <span className="text-xs font-semibold text-muted">
                                Campus Facilities
                              </span>
                              <Link
                                href="/facilities"
                                onClick={() => setOpenDropdown(null)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold transition-colors"
                              >
                                View all <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          )}
                          {isAchievements && (
                            <div className="px-3 py-2 mb-1 border-b border-sand/80 flex items-center justify-between">
                              <span className="text-xs font-semibold text-muted">
                                School Honours
                              </span>
                              <Link
                                href="/achievements"
                                onClick={() => setOpenDropdown(null)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold transition-colors"
                              >
                                Add / Manage <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          )}
                          <div
                            className={
                              isFacilities ? "grid grid-cols-2 gap-0.5" : "flex flex-col"
                            }
                          >
                            {item.children.map((sub) => {
                              const Icon = getSubmenuIcon(sub.href);
                              const activeSub = pathname === sub.href;
                              return sub.external ? (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  role="menuitem"
                                  className="group/item flex items-center gap-3 rounded-md px-2.5 py-2.5 hover:bg-cream transition-colors"
                                >
                                  <span className="w-9 h-9 rounded-md bg-cream border border-sand text-navy group-hover/item:bg-gold-pale group-hover/item:border-gold/30 group-hover/item:text-gold flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                                  </span>
                                  <span className="min-w-0 flex flex-col">
                                    <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-navy">
                                      {sub.label}
                                      <ArrowUpRight className="w-3 h-3 opacity-60 shrink-0" />
                                    </span>
                                    {sub.description && (
                                      <span className="text-xs text-muted mt-0.5 leading-snug line-clamp-2">
                                        {sub.description}
                                      </span>
                                    )}
                                  </span>
                                </a>
                              ) : (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  role="menuitem"
                                  onClick={() => setOpenDropdown(null)}
                                  className={`group/item flex items-center gap-3 rounded-md px-2.5 py-2.5 transition-colors ${
                                    activeSub
                                      ? "bg-cream text-navy"
                                      : "hover:bg-cream"
                                  }`}
                                >
                                  <span
                                    className={`w-9 h-9 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                      activeSub
                                        ? "bg-gold-pale border-gold/35 text-gold"
                                        : "bg-cream border-sand text-navy group-hover/item:bg-gold-pale group-hover/item:border-gold/30 group-hover/item:text-gold"
                                    }`}
                                  >
                                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                                  </span>
                                  <span className="min-w-0 flex flex-col">
                                    <span className="text-[13.5px] font-medium text-navy leading-snug">
                                      {sub.label}
                                    </span>
                                    {sub.description && (
                                      <span className="text-xs text-muted mt-0.5 leading-snug line-clamp-2">
                                        {sub.description}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`tel:+91${SITE_INFO.primaryPhone}`}
                aria-label="Call school office"
                className="hidden sm:inline-flex xl:hidden items-center justify-center w-10 h-10 rounded-md border border-sand bg-white text-navy hover:border-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <div
                className="relative hidden sm:block"
                onMouseEnter={() => openMenuOnHover("__enquire__")}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  onClick={() => toggleMenuOnClick("__enquire__")}
                  aria-expanded={openDropdown === "__enquire__"}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy text-white px-4 py-2.5 text-[13px] font-semibold whitespace-nowrap hover:bg-navy-soft transition-colors"
                >
                  <span>Enquire Now</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                      openDropdown === "__enquire__" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openDropdown === "__enquire__" && (
                  <div role="menu" className="absolute top-full right-0 pt-1.5 z-50 w-60">
                    <div className="rounded-lg bg-white border border-sand shadow-lg shadow-navy/10 p-1.5 flex flex-col">
                      <Link
                        href="/contact"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="rounded-md px-3 py-2.5 hover:bg-cream transition-colors"
                      >
                        <span className="block text-[13.5px] font-medium text-navy">
                          For Job Opportunity
                        </span>
                        <span className="block text-xs text-muted mt-0.5">
                          Teaching &amp; staff careers
                        </span>
                      </Link>
                      <Link
                        href="/admissions"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="rounded-md px-3 py-2.5 hover:bg-cream transition-colors"
                      >
                        <span className="block text-[13.5px] font-medium text-navy">
                          For Admission Enquiry
                        </span>
                        <span className="block text-xs text-muted mt-0.5">
                          Nursery to Class XII
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-sand bg-white text-navy hover:border-gold transition-colors shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-navy-deep/60"
            onClick={() => setMobileOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md h-full bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-sand shrink-0">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 min-w-0"
              >
                <div className="w-10 h-10 rounded-md border border-sand/80 bg-white p-0.5 shrink-0 flex items-center justify-center">
                  <img
                    src={SITE_INFO.logo}
                    alt={SITE_INFO.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="leading-tight min-w-0">
                  <span className="block font-serif text-sm font-semibold text-navy truncate">
                    {SITE_INFO.name}{" "}
                    <span className="font-sans text-[10px] font-semibold text-gold">
                      (CBSE)
                    </span>
                  </span>
                  <span className="block text-[10px] text-muted font-medium">
                    Est. {SITE_INFO.founded} · Rajsamand
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-md border border-sand text-navy hover:bg-cream flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 divide-y divide-sand/70 slim-scrollbar">
              {resolvedNavItems.map((item) => {
                if (!item.children) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href || "/"}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3.5 px-2 text-[15px] font-semibold transition-colors ${
                        pathname === item.href ? "text-gold" : "text-navy hover:text-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="w-full flex items-center justify-between py-2.5 px-2 text-[15px] font-semibold text-navy"
                      aria-expanded={expanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted transition-transform duration-150 ${
                          expanded ? "rotate-180 text-gold" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="pb-2 pl-4 space-y-0.5">
                        {item.label === "Facilities" && (
                          <Link
                            href="/facilities"
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 px-2 text-xs font-semibold text-gold"
                          >
                            View all facilities →
                          </Link>
                        )}
                        {item.label === "Achievements" && (
                          <Link
                            href="/achievements"
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 px-2 text-xs font-semibold text-gold"
                          >
                            Manage / Add category →
                          </Link>
                        )}
                        {item.children.map((sub) => {
                          const Icon = getSubmenuIcon(sub.href);
                          const activeSub = pathname === sub.href;
                          return sub.external ? (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between py-2 px-2 text-sm text-ink hover:text-navy"
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="w-7 h-7 rounded-md bg-cream border border-sand text-navy flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                                </span>
                                <span>{sub.label}</span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                            </a>
                          ) : (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center gap-2.5 py-2 px-2 rounded-md text-sm transition-colors ${
                                activeSub
                                  ? "bg-cream text-navy font-semibold"
                                  : "text-muted hover:text-navy"
                              }`}
                            >
                              <span
                                className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 ${
                                  activeSub
                                    ? "bg-gold-pale border-gold/35 text-gold"
                                    : "bg-cream border-sand text-navy"
                                }`}
                              >
                                <Icon className="w-4 h-4" strokeWidth={1.75} />
                              </span>
                              <span>{sub.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-cream border-t border-sand space-y-2 shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted px-0.5">
                Enquire Now
              </p>
              <Link
                href="/admissions"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center rounded-md bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                For Admission Enquiry
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center rounded-md border border-sand bg-white text-navy px-5 py-2.5 text-sm font-semibold hover:border-navy/40 transition-colors"
              >
                For Job Opportunity
              </Link>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:+91${SITE_INFO.primaryPhone}`}
                  className="flex items-center justify-center gap-1.5 rounded-md border border-sand bg-white text-navy px-3 py-2 text-xs font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Office</span>
                </a>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-md bg-gold text-white hover:bg-gold-dark px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
