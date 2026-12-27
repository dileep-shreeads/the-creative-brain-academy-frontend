"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { PARENT_REVIEWS } from "@/data/liveContent";

const inputClass =
  "w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy transition-colors";

export function EnquirySection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="enquire" className="py-16 sm:py-24 bg-cream border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10">
        {PARENT_REVIEWS.length > 0 && (
          <div className="rounded-lg bg-white border border-sand p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl border-l-2 border-gold pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-1.5">
                Parent Review
              </p>
              {PARENT_REVIEWS.map((rev) => (
                <div key={rev.name}>
                  <p className="font-serif text-lg sm:text-xl text-navy leading-relaxed">
                    &ldquo;{rev.message}&rdquo;
                  </p>
                  <p className="text-sm font-medium text-muted mt-1.5">— {rev.name}</p>
                </div>
              ))}
            </div>
            <Link
              href="/about/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors shrink-0"
            >
              <span>Share a review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-7 rounded-lg bg-white border border-sand p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-1.5">
              Admissions &amp; General Enquiry
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-2">
              Send an Enquiry
            </h2>
            <p className="text-sm text-muted mb-6">
              Have questions about admissions, classes, transport, or visiting the school? Write to us below.
            </p>

            {submitted ? (
              <div className="rounded-md bg-gold-pale border border-gold/30 p-7 text-center">
                <CheckCircle2 className="w-10 h-10 text-gold mx-auto mb-3" />
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Thank you, {form.name || "Parent"}.
                </h3>
                <p className="text-sm text-muted mt-2 max-w-md mx-auto">
                  Your enquiry has been recorded in this preview. For immediate assistance, please call{" "}
                  <a href={`tel:+91${SITE_INFO.primaryPhone}`} className="font-semibold text-navy underline">
                    +91 {SITE_INFO.primaryPhone}
                  </a>{" "}
                  or reach us on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-5 rounded-md bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="home-enq-name"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="home-enq-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-enq-email"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="home-enq-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="home-enq-subject"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="home-enq-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Admission for Class 6th"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-enq-message"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="home-enq-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="rounded-md bg-navy text-white px-7 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                  >
                    Submit Enquiry
                  </button>
                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
                  >
                    <span>Open full admission form</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-5 rounded-lg bg-white border border-sand p-6 sm:p-9 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-1.5">
                Campus Office
              </p>
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Contact Details
              </h3>
            </div>

            <ul className="space-y-4 text-sm divide-y divide-sand/70">
              <li className="flex items-start gap-3 pb-4">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-navy mb-0.5">Address</p>
                  <p className="text-muted leading-relaxed">{SITE_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 py-4">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-navy mb-0.5">Phone</p>
                  {SITE_INFO.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:+91${p}`}
                      className="block text-muted hover:text-navy transition-colors"
                    >
                      +91 {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3 pt-4">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="font-semibold text-navy mb-0.5">Email</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-muted hover:text-navy transition-colors break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </li>
            </ul>

            <p className="text-xs text-muted border-t border-sand pt-4">
              Located 10 minutes from Nathdwara and 15 minutes from Rajsamand.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:+91${SITE_INFO.primaryPhone}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft py-2.5 text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Office</span>
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-gold text-navy-deep hover:bg-gold-light py-2.5 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
