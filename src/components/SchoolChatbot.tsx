"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  ArrowRight,
  Phone,
  MessageCircle,
} from "lucide-react";
import { SITE_INFO, LEADERSHIP, ACADEMICS_CONTENT } from "@/data/site";
import { usePdfViewer } from "@/components/PdfViewerProvider";
import { FACILITIES } from "@/data/facilities";
import { TEACHERS, EVENTS_AND_NEWS } from "@/data/liveContent";
import { ALUMNI } from "@/data/alumni";
import { DISCLOSURE_DOCUMENTS } from "@/data/media";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  actions?: ChatAction[];
}

const QUICK_QUESTIONS = [
  "Admissions open?",
  "Fee structure",
  "Courses & streams",
  "School transport",
  "Board results",
  "Contact & address",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "bot",
  text: `Hello! Welcome to ${SITE_INFO.name}. Ask me about admissions, fees, courses, transport, board results, faculty, facilities, or contact details.`,
  actions: [
    { label: "Admission Form", href: "/admissions" },
    { label: "Fee Structure", href: "/academics/fee-structure" },
  ],
};

function getBotReply(rawQuery: string): Omit<ChatMessage, "id" | "sender"> {
  const q = rawQuery.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/.test(q)) {
    return {
      text: `Namaste! How can I help you today with ${SITE_INFO.name}? You can ask about admissions, fee structure, classes, buses, results, or campus facilities.`,
      actions: [
        { label: "Admissions", href: "/admissions" },
        { label: "Contact Office", href: "/contact" },
      ],
    };
  }

  // Thanks / Bye
  if (/(thank|thanks|thx|bye|goodbye)/.test(q)) {
    return {
      text: `You're welcome! If you need anything else, our school office is happy to help on +91 ${SITE_INFO.primaryPhone}.`,
      actions: [{ label: "Call Office", href: `tel:+91${SITE_INFO.primaryPhone}`, external: true }],
    };
  }

  // Admissions
  if (/(admis|admisi|enroll|join|apply|registration|seat|nursery|lkg|ukg|new student)/.test(q)) {
    return {
      text: `Admissions are open from Nursery to Class XII (English & Hindi medium options). Senior Secondary offers Science, Commerce, and Humanities streams. You can submit an enquiry online or speak with our admissions desk directly.`,
      actions: [
        { label: "Open Admission Form", href: "/admissions" },
        { label: "View Courses", href: "/academics/courses" },
        { label: "Call +91 " + SITE_INFO.primaryPhone, href: `tel:+91${SITE_INFO.primaryPhone}`, external: true },
      ],
    };
  }

  // Fees
  if (/(fee|fees|tuition|cost|price|charge|payment|installment)/.test(q)) {
    return {
      text: `You can view the official updated Fee Structure PDF published under CBSE Mandatory Disclosure in the same window or on our Fee Structure page.`,
      actions: [
        { label: "Fee Structure Page", href: "/academics/fee-structure" },
        { label: "View Fee PDF", href: SITE_INFO.feeStructurePdf, external: true },
      ],
    };
  }

  // Calendar / Holidays / Exams
  if (/(calendar|holiday|schedule|session|exam|vacation|date\s*sheet)/.test(q)) {
    return {
      text: `The official Academic Calendar for session 2025–26 is available to view directly in this window, including holidays and major academic dates.`,
      actions: [
        { label: "School Calendar Page", href: "/academics/calendar" },
        { label: "View Calendar PDF", href: SITE_INFO.academicCalendarPdf, external: true },
      ],
    };
  }

  // Courses / Streams / Curriculum / Classes
  if (/(course|stream|subject|class|science|commerce|art|biology|math|curriculum|syllabus)/.test(q)) {
    const wings = ACADEMICS_CONTENT.courses.map((c) => `${c.level} (${c.label})`).join(", ");
    return {
      text: `We offer classes across ${wings}. Class XI & XII offer Science, Commerce, and Humanities streams.`,
      actions: [
        { label: "Academic Courses", href: "/academics/courses" },
        { label: "Our Curriculum", href: "/academics/curriculum" },
      ],
    };
  }

  // Transport / Bus / Conveyance
  if (/(bus|transport|conveyance|route|pickup|drop|gps|van)/.test(q)) {
    return {
      text: `CBA operates its own fleet of GPS-tracked, CCTV-equipped buses covering Rajsamand and Nathdwara with reverse parking cameras, police-verified staff, and 24x7 accidental insurance.`,
      actions: [
        { label: "Conveyance Details", href: "/facilities/conveyance" },
        { label: "Ask Route on WhatsApp", href: SITE_INFO.whatsappUrl, external: true },
      ],
    };
  }

  // Results / Toppers
  if (/(result|topper|board|score|mark|grade|percentage|10th|12th)/.test(q)) {
    return {
      text: `You can browse verified board result sheets and topper analysis for Classes 10th and 12th — filterable by class and session year.`,
      actions: [
        { label: "All Board Results", href: "/results" },
        { label: "Class 10th Results", href: "/results?class=10th" },
        { label: "Class 12th Results", href: "/results?class=12th" },
      ],
    };
  }

  // Principal
  if (/(principal|sheetal|gurjar|mam)/.test(q)) {
    return {
      text: `Our Principal is ${LEADERSHIP.principal.name}. Read her full message on nurturing academics, discipline, creativity, and values at CBA.`,
      actions: [{ label: "From the Pen of Principal Ma'am", href: "/about/principal-message" }],
    };
  }

  // Co-Director
  if (/(co-?director|abhidev)/.test(q)) {
    return {
      text: `Our Co-Director is ${LEADERSHIP.coDirector.name}. Read the message from the core of Co-Director Sir on nurturing individuality, values, holistic growth, and CBA's CBSE Senior Secondary affiliation for 2026–27.`,
      actions: [{ label: "From the Core of Co-Director Sir", href: "/about/co-director-message" }],
    };
  }

  // Director
  if (/(director|shiv\s*hari|sharma|founder|sir)/.test(q)) {
    return {
      text: `Our Director is ${LEADERSHIP.director.name}. Founded in ${SITE_INFO.founded}, CBA focuses on process-driven learning, inquiry, and life skills.`,
      actions: [
        { label: "From the Desk of Director Sir", href: "/about/director-message" },
        { label: "About CBA", href: "/about" },
      ],
    };
  }

  // Faculty / Teachers
  if (/(teacher|faculty|staff|educator|professor|mentor|job|career|vacancy|hiring)/.test(q)) {
    return {
      text: `Our teaching directory lists ${TEACHERS.length} dedicated educators across Science, Commerce, Humanities, Languages, Computers, and Drawing. You can search by name, subject, or qualification.`,
      actions: [
        { label: "Faculty Directory", href: "/about/faculty" },
        { label: "Contact Office", href: "/contact" },
      ],
    };
  }

  // Alumni
  if (/(alumni|alumnus|old student|ex student|iit|aiims|iim|srcc|nlu|ca)/.test(q)) {
    return {
      text: `We feature ${ALUMNI.length}+ accomplished alumni across AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, and leading global firms like PwC, KPMG, TCS, Infosys, and Accenture.`,
      actions: [{ label: "Explore Alumni", href: "/about/alumni" }],
    };
  }

  // Specific Facilities
  if (/(sport|game|playground|football|cricket|basketball|tennis|swimming|skating|yoga)/.test(q)) {
    return {
      text: `CBA offers Multiple Outdoor & Indoor Games Facilities with trained coaches — including Horse Riding, Swimming Pool, Lawn Tennis, Basket Ball, Cricket, Table Tennis, Volley Ball, Soft Ball, Skating, Yoga, Carrom, Chess, Billiards, and Dart game.`,
      actions: [{ label: "Sports Facilities", href: "/facilities/sports" }],
    };
  }
  if (/(lab|physics|chemistry|biology|computer|coding|software|map|smart\s*class|wifi|wi-fi|cctv|security|safety|library|book|auditorium|theatre|3d|creative|drama|music|dance|counsel)/.test(q)) {
    const match = FACILITIES.find((f) => {
      const hay = `${f.title} ${f.slug} ${f.tagline}`.toLowerCase();
      return q.split(/\s+/).some((w) => w.length >= 3 && hay.includes(w));
    });
    if (match) {
      return {
        text: `${match.title}: ${match.tagline}`,
        actions: [
          { label: `View ${match.shortTitle}`, href: `/facilities/${match.slug}` },
          { label: "All Facilities", href: "/facilities" },
        ],
      };
    }
    return {
      text: `Our campus features ${FACILITIES.length} modern facilities including labs (Physics, Chemistry, Biology, 1:1 Computer Lab), Smart Classes, 3D Theatre cum Auditorium, Library, Wi-Fi, 100% CCTV surveillance, Counseling, and Sports.`,
      actions: [{ label: "Explore All Facilities", href: "/facilities" }],
    };
  }

  // General facilities
  if (/(facilit|campus|infra|building|hostel|ground|acre)/.test(q)) {
    return {
      text: `CBA features a modern eco-friendly campus with Multiple Outdoor & Indoor Games Facilities — offering ${FACILITIES.length} facilities including laboratories, 3D auditorium, smart classes, library, Wi-Fi, CCTV, and GPS buses.`,
      actions: [
        { label: "Infrastructure", href: "/facilities/infrastructure" },
        { label: "All Facilities", href: "/facilities" },
      ],
    };
  }

  // CBSE / Disclosure / Documents / Affiliation
  if (/(cbse|affil|disclosure|document|certificate|noc|iso|pta|smc|report)/.test(q)) {
    return {
      text: `${SITE_INFO.name} is an ISO 9001:2015 certified school with CBSE Affiliation No. ${SITE_INFO.cbseAffiliation}. ${DISCLOSURE_DOCUMENTS.length} official compliance documents are available on our Mandatory Disclosure page.`,
      actions: [{ label: "Mandatory Disclosure", href: "/mandatory-disclosure" }],
    };
  }

  // Events / News
  if (/(event|news|notice|update|announcement|celebration|festival)/.test(q)) {
    const latest = EVENTS_AND_NEWS[0] || "Check our bulletin for the latest announcements.";
    const short = latest.length > 180 ? `${latest.slice(0, 177)}...` : latest;
    return {
      text: `Latest update: ${short}`,
      actions: [{ label: "Events & News Page", href: "/events-news" }],
    };
  }

  // Gallery / Photos / Videos
  if (/(photo|video|gallery|album|tour|film|youtube|image|pic)/.test(q)) {
    return {
      text: `Browse 51 official event & campus photo albums and watch campus films in our Gallery section.`,
      actions: [
        { label: "Video Gallery", href: "/gallery/videos" },
        { label: "YouTube Channel", href: SITE_INFO.youtube, external: true },
        { label: "Photo Gallery", href: "/gallery/photos" },
      ],
    };
  }

  // Contact / Address / Location / Phone / Email / Map
  if (/(contact|address|location|where|map|nathdwara|rajsamand|maja|phone|number|call|email|mail|whatsapp|reach|visit|timing|time|open)/.test(q)) {
    return {
      text: `${SITE_INFO.name}\n${SITE_INFO.address}\n\nPhone: +91 ${SITE_INFO.phones.join(" / +91 ")}\nEmail: ${SITE_INFO.email}\n\nConveniently located 10 minutes from Nathdwara and 15 minutes from Rajsamand.`,
      actions: [
        { label: "Contact & Map", href: "/contact" },
        { label: "Call Office", href: `tel:+91${SITE_INFO.primaryPhone}`, external: true },
        { label: "WhatsApp", href: SITE_INFO.whatsappUrl, external: true },
      ],
    };
  }

  // Parent Guidance & Contact
  if (/(feedback|parent|guideline|suggestion)/.test(q)) {
    return {
      text: `You can view our guidelines for parents or contact the school office directly with any feedback or queries.`,
      actions: [
        { label: "Suggestions to Parents", href: "/academics/suggestions-to-parents" },
        { label: "Contact Office", href: "/contact" },
      ],
    };
  }

  // Fallback
  return {
    text: `I couldn't find an exact answer for "${rawQuery}". Please choose a quick topic below, or reach our school office directly on +91 ${SITE_INFO.primaryPhone} or WhatsApp.`,
    actions: [
      { label: "Admissions", href: "/admissions" },
      { label: "Contact Office", href: "/contact" },
      { label: "WhatsApp", href: SITE_INFO.whatsappUrl, external: true },
    ],
  };
}

export function SchoolChatbot() {
  const { openPdf } = usePdfViewer();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userId = nextIdRef.current++;
    const botId = nextIdRef.current++;
    const userMsg: ChatMessage = {
      id: `u-${userId}`,
      sender: "user",
      text: trimmed,
    };
    const reply = getBotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${botId}`,
      sender: "bot",
      ...reply,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput("");
  };

  return (
    <>
      {/* Chat Launcher — docked bottom-right so left stats stay unobstructed */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open school help chat"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 rounded-full bg-navy text-white px-4 h-11 shadow-lg border border-white/15 hover:bg-navy-soft transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-gold-light shrink-0" />
          <span className="text-xs sm:text-[13px] font-semibold whitespace-nowrap">
            Ask CBA
          </span>
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="CBA Help Desk Chat"
          className="fixed bottom-16 right-4 left-4 sm:left-auto sm:bottom-[72px] sm:right-5 sm:w-[370px] h-[min(520px,calc(100svh-120px))] z-50 rounded-lg bg-white border border-sand shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-navy-deep text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-md bg-white p-0.5 shrink-0 flex items-center justify-center">
                <img
                  src={SITE_INFO.logo}
                  alt={SITE_INFO.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="font-serif text-sm font-semibold text-white truncate">
                  CBA Help Desk
                </p>
                <p className="text-[11px] text-white/70 truncate">
                  Admissions &amp; School Info
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="Start new chat"
                className="w-8 h-8 rounded-md hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-md hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-cream/60 slim-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-navy text-white"
                      : "bg-white border border-sand text-ink"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.actions.map((action) =>
                      /\.pdf(\?|$)/i.test(action.href) ? (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => openPdf(action.label, action.href)}
                          className="inline-flex items-center gap-1 rounded-md border border-sand bg-white hover:border-navy hover:text-navy px-2.5 py-1 text-xs font-medium text-navy transition-colors"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3 h-3 text-muted" />
                        </button>
                      ) : action.external ? (
                        <a
                          key={action.label}
                          href={action.href}
                          target={action.href.startsWith("http") ? "_blank" : undefined}
                          rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 rounded-md border border-sand bg-white hover:border-navy hover:text-navy px-2.5 py-1 text-xs font-medium text-navy transition-colors"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3 h-3 text-muted" />
                        </a>
                      ) : (
                        <Link
                          key={action.label}
                          href={action.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-md border border-sand bg-white hover:border-navy hover:text-navy px-2.5 py-1 text-xs font-medium text-navy transition-colors"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3 h-3 text-muted" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Quick Suggestions */}
            {messages.length <= 2 && (
              <div className="pt-1">
                <p className="text-[11px] font-semibold text-muted mb-2">
                  Quick topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-md border border-sand bg-white hover:bg-navy hover:text-white hover:border-navy px-2.5 py-1.5 text-xs font-medium text-navy transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Direct Office Strip */}
          <div className="px-4 py-2 bg-white border-t border-sand/70 flex items-center justify-between text-[11px] text-muted shrink-0">
            <span>Need a person?</span>
            <div className="flex items-center gap-3 font-semibold">
              <a
                href={`tel:+91${SITE_INFO.primaryPhone}`}
                className="inline-flex items-center gap-1 text-navy hover:text-gold transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>Call</span>
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gold hover:text-navy transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-sand flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Ask a question about the school"
              className="flex-1 rounded-md border border-sand bg-cream/40 px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-navy focus:bg-white transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-md bg-navy text-white hover:bg-navy-soft disabled:opacity-40 flex items-center justify-center transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
