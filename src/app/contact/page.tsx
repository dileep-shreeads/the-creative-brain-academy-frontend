"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, MessageCircle, CheckCircle2, Globe } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

const inputClass =
  "w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy transition-colors";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        description="Visit our campus just 10 minutes from Nathdwara and 15 minutes from Rajsamand, or send us a message below."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-sand border border-sand border-t-[3px] border-t-navy rounded-lg bg-cream shadow-[0_4px_16px_rgba(0,17,110,0.04)]">
            <div className="p-6">
              <span className="w-9 h-9 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-3">
                <MapPin className="w-4 h-4" />
              </span>
              <h2 className="font-serif text-lg font-semibold text-navy">Address</h2>
              <p className="text-sm text-muted mt-1 leading-relaxed">{SITE_INFO.address}</p>
            </div>
            <div className="p-6">
              <span className="w-9 h-9 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-3">
                <Phone className="w-4 h-4" />
              </span>
              <h2 className="font-serif text-lg font-semibold text-navy">Phone</h2>
              <div className="mt-1 space-y-1">
                {SITE_INFO.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:+91${p}`}
                    className="block text-sm font-medium text-navy hover:text-gold transition-colors"
                  >
                    +91 {p}
                  </a>
                ))}
              </div>
            </div>
            <div className="p-6">
              <span className="w-9 h-9 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-3">
                <Mail className="w-4 h-4" />
              </span>
              <h2 className="font-serif text-lg font-semibold text-navy">Email</h2>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block text-sm font-medium text-navy hover:text-gold transition-colors mt-1 break-all"
              >
                {SITE_INFO.email}
              </a>
            </div>
            <div className="p-6">
              <span className="w-9 h-9 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-3">
                <Globe className="w-4 h-4" />
              </span>
              <h2 className="font-serif text-lg font-semibold text-navy">Online</h2>
              <p className="text-sm text-muted mt-1">{SITE_INFO.websiteUrl}</p>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-navy mt-2 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-9">
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                Send a Message
              </h2>
              <p className="text-sm text-muted mb-6">
                Fill in the form below to reach the school administration.
              </p>

              {submitted ? (
                <div className="rounded-md bg-gold-pale border border-gold/30 p-7 text-center">
                  <CheckCircle2 className="w-10 h-10 text-gold mx-auto mb-3" />
                  <h3 className="font-serif text-xl font-semibold text-navy">Message Sent</h3>
                  <p className="text-sm text-muted mt-2">
                    Thank you, {form.name || "Parent"}. For urgent queries, call us at +91 {SITE_INFO.primaryPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="mt-5 rounded-md bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-1.5">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy mb-1.5">
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit number"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-navy mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your question..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="rounded-md bg-navy text-white px-7 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                    >
                      Send Message
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ name: "", email: "", phone: "", message: "" })}
                      className="rounded-md border border-sand bg-cream text-navy px-6 py-2.5 text-sm font-medium hover:border-navy/40 transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="lg:col-span-6 rounded-lg overflow-hidden border border-sand bg-cream min-h-[380px]">
              <iframe
                src={SITE_INFO.mapEmbedUrl}
                title="The Creative Brain Academy Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
