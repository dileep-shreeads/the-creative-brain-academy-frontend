"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  FileText,
  Calendar,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PdfTrigger } from "@/components/PdfViewerProvider";
import { SITE_INFO } from "@/data/site";

const initialForm = {
  studentName: "",
  fatherName: "",
  motherName: "",
  dob: "",
  fatherPhone: "",
  motherPhone: "",
  fatherOccupation: "",
  motherOccupation: "",
  gender: "",
  religion: "",
  category: "",
  admissionClass: "",
  stream: "",
  medium: "English",
  previousSchool: "",
  previousClass: "",
  previousPercentage: "",
  address: "",
};

const CLASSES = [
  "NURSERY",
  "LKG",
  "UKG",
  "1ST",
  "2ND",
  "3RD",
  "4TH",
  "5TH",
  "6TH",
  "7TH",
  "8TH",
  "9TH",
  "10TH",
  "11TH",
  "12TH",
];

const inputClass =
  "w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy transition-colors";
const labelClass = "block text-xs font-semibold text-navy mb-1.5";

export default function AdmissionsPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showStream = form.admissionClass === "11TH" || form.admissionClass === "12TH";

  return (
    <>
      <PageHero
        eyebrow="Admissions Open"
        title="Online Admission Enquiry"
        description="Submit the admission form for Nursery through Class 12th (Science, Commerce & Humanities). Our admissions office will contact you promptly."
        breadcrumbs={[{ label: "Online Admission" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              {submitted ? (
                <div className="rounded-lg bg-cream border border-sand p-8 sm:p-10 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-gold mx-auto" />
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    Admission Form Received
                  </h2>
                  <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
                    Thank you for applying for{" "}
                    <strong className="text-navy">{form.studentName}</strong> (Class{" "}
                    <strong className="text-navy">{form.admissionClass}</strong>). Please also confirm directly with our school office.
                  </p>

                  <div className="rounded-md bg-white border border-sand p-5 text-left max-w-lg mx-auto text-sm space-y-1.5">
                    <p><span className="text-muted">Father&apos;s Name:</span> <strong className="text-navy">{form.fatherName}</strong></p>
                    {form.fatherOccupation && <p><span className="text-muted">Father&apos;s Occupation:</span> <strong className="text-navy">{form.fatherOccupation}</strong></p>}
                    <p><span className="text-muted">Mother&apos;s Name:</span> <strong className="text-navy">{form.motherName}</strong></p>
                    {form.motherOccupation && <p><span className="text-muted">Mother&apos;s Occupation:</span> <strong className="text-navy">{form.motherOccupation}</strong></p>}
                    <p><span className="text-muted">Date of Birth:</span> <strong className="text-navy">{form.dob}</strong></p>
                    <p><span className="text-muted">Contact:</span> <strong className="text-navy">{form.fatherPhone}</strong></p>
                    {form.stream && <p><span className="text-muted">Stream:</span> <strong className="text-navy">{form.stream}</strong></p>}
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`tel:+91${SITE_INFO.primaryPhone}`}
                      className="inline-flex items-center gap-2 rounded-md bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {SITE_INFO.primaryPhone}</span>
                    </a>
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-gold text-white px-5 py-2.5 text-sm font-semibold hover:bg-gold-dark transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Office</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(initialForm);
                      }}
                      className="rounded-md border border-sand bg-white text-navy px-5 py-2.5 text-sm font-medium hover:border-navy/40 transition-colors"
                    >
                      New Application
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-9 space-y-8"
                >
                  <div className="pb-4 border-b border-sand">
                    <h2 className="font-serif text-2xl font-semibold text-navy">
                      Student Admission Form
                    </h2>
                    <p className="text-xs sm:text-sm text-muted mt-1">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
                      1. Student &amp; Parent Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="adm-student-name" className={labelClass}>
                          Student Name *
                        </label>
                        <input
                          id="adm-student-name"
                          type="text"
                          required
                          value={form.studentName}
                          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                          placeholder="Full name of student"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-father-name" className={labelClass}>
                          Father&apos;s Name *
                        </label>
                        <input
                          id="adm-father-name"
                          type="text"
                          required
                          value={form.fatherName}
                          onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-mother-name" className={labelClass}>
                          Mother&apos;s Name *
                        </label>
                        <input
                          id="adm-mother-name"
                          type="text"
                          required
                          value={form.motherName}
                          onChange={(e) => setForm({ ...form, motherName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-dob" className={labelClass}>
                          Date of Birth *
                        </label>
                        <input
                          id="adm-dob"
                          type="date"
                          required
                          value={form.dob}
                          onChange={(e) => setForm({ ...form, dob: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-gender" className={labelClass}>
                          Gender
                        </label>
                        <select
                          id="adm-gender"
                          value={form.gender}
                          onChange={(e) => setForm({ ...form, gender: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="adm-father-phone" className={labelClass}>
                          Father Contact Number *
                        </label>
                        <input
                          id="adm-father-phone"
                          type="tel"
                          required
                          value={form.fatherPhone}
                          onChange={(e) => setForm({ ...form, fatherPhone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-mother-phone" className={labelClass}>
                          Mother Contact Number *
                        </label>
                        <input
                          id="adm-mother-phone"
                          type="tel"
                          required
                          value={form.motherPhone}
                          onChange={(e) => setForm({ ...form, motherPhone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-father-occupation" className={labelClass}>
                          Father Occupation
                        </label>
                        <input
                          id="adm-father-occupation"
                          type="text"
                          value={form.fatherOccupation}
                          onChange={(e) => setForm({ ...form, fatherOccupation: e.target.value })}
                          placeholder="e.g. Business, Service, Agriculture"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-mother-occupation" className={labelClass}>
                          Mother Occupation
                        </label>
                        <input
                          id="adm-mother-occupation"
                          type="text"
                          value={form.motherOccupation}
                          onChange={(e) => setForm({ ...form, motherOccupation: e.target.value })}
                          placeholder="e.g. Homemaker, Teacher, Business"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-religion" className={labelClass}>
                          Religion
                        </label>
                        <select
                          id="adm-religion"
                          value={form.religion}
                          onChange={(e) => setForm({ ...form, religion: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">Select Religion</option>
                          {["Hindu", "Muslim", "Sikh", "Christian", "Jain", "Buddh", "Other"].map(
                            (r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="adm-category" className={labelClass}>
                          Category
                        </label>
                        <select
                          id="adm-category"
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">Select Category</option>
                          {["General", "OBC", "SC", "ST", "EWS", "Other"].map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-sand">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
                      2. Academic Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="adm-class" className={labelClass}>
                          Admission Class *
                        </label>
                        <select
                          id="adm-class"
                          required
                          value={form.admissionClass}
                          onChange={(e) => setForm({ ...form, admissionClass: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">Select Class</option>
                          {CLASSES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="adm-stream" className={labelClass}>
                          Stream {showStream ? "(For Class 11th & 12th)" : "(Optional)"}
                        </label>
                        <select
                          id="adm-stream"
                          value={form.stream}
                          onChange={(e) => setForm({ ...form, stream: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">Select Stream</option>
                          {[
                            "Science (Biology)",
                            "Science (Mathematics)",
                            "Commerce (Economics)",
                            "Commerce (Mathematics)",
                            "Humanities",
                          ].map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="adm-medium" className={labelClass}>
                          Medium
                        </label>
                        <input
                          id="adm-medium"
                          type="text"
                          value={form.medium}
                          onChange={(e) => setForm({ ...form, medium: e.target.value })}
                          placeholder="English / Hindi"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-prev-school" className={labelClass}>
                          Previous School
                        </label>
                        <input
                          id="adm-prev-school"
                          type="text"
                          value={form.previousSchool}
                          onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-prev-class" className={labelClass}>
                          Previous Class
                        </label>
                        <input
                          id="adm-prev-class"
                          type="text"
                          value={form.previousClass}
                          onChange={(e) => setForm({ ...form, previousClass: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="adm-prev-pct" className={labelClass}>
                          Previous Class Percentage
                        </label>
                        <input
                          id="adm-prev-pct"
                          type="text"
                          value={form.previousPercentage}
                          onChange={(e) =>
                            setForm({ ...form, previousPercentage: e.target.value })
                          }
                          placeholder="e.g. 92%"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="adm-address" className={labelClass}>
                          Residential Address
                        </label>
                        <textarea
                          id="adm-address"
                          rows={3}
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          placeholder="Full residential address"
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="submit"
                      className="rounded-md bg-navy text-white px-7 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
                    >
                      Submit Admission Form
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm(initialForm)}
                      className="rounded-md border border-sand bg-cream text-navy px-6 py-2.5 text-sm font-medium hover:border-navy/40 transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-32">
              <div className="rounded-lg bg-cream border border-sand p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
                    Admissions Office
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Need Assistance?
                  </h2>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    Contact our school office for seat availability, transport routes, and fee information.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`tel:+91${SITE_INFO.primaryPhone}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-4 py-2.5 text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+91 {SITE_INFO.primaryPhone}</span>
                  </a>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gold text-white hover:bg-gold-dark px-4 py-2.5 text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-sand flex items-start gap-2.5 text-xs text-muted">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{SITE_INFO.address}</span>
                </div>
              </div>

              <div className="rounded-lg bg-white border border-sand p-6 divide-y divide-sand">
                <PdfTrigger
                  title="Fee Structure PDF"
                  url={SITE_INFO.feeStructurePdf}
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-navy hover:text-gold transition-colors text-left"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gold" />
                    <span>Fee Structure PDF</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted" />
                </PdfTrigger>
                <PdfTrigger
                  title="School Calendar"
                  url={SITE_INFO.academicCalendarPdf}
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-navy hover:text-gold transition-colors text-left"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span>School Calendar</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted" />
                </PdfTrigger>
                <Link
                  href="/academics/courses"
                  className="flex items-center justify-between py-3 text-sm font-medium text-navy hover:text-gold transition-colors"
                >
                  <span>Courses &amp; Streams</span>
                  <ArrowRight className="w-4 h-4 text-muted" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
