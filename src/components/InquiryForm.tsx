"use client";

import { useState, type FormEvent } from "react";
import {
  BENGALURU_LOCALITIES,
  PROJECT_TYPES,
  STUDIO_INFO,
} from "@/data/mimar";

export function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [locality, setLocality] = useState<string>(BENGALURU_LOCALITIES[0]);
  const [notes, setNotes] = useState("");
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "Hi Mimar & Co., I'd like to book a site visit.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Project: ${projectType}`,
      `Locality: ${locality}`,
    ];
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }
    setWaUrl(
      `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
        lines.join("\n")
      )}`
    );
  }

  return (
    <section id="enquiry" className="border-t border-[#e4dfd6] py-7">
      <div className="rounded-[14px] border border-[#e4dfd6] bg-white p-5 shadow-[0_12px_30px_rgba(20,20,19,0.05)] sm:p-7">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#85603b]">
          30-Second Project Enquiry
        </div>
        <h2 className="font-serif text-[30px] font-semibold leading-tight text-[#141413]">
          Request a Bengaluru Site Visit
        </h2>
        <p className="mt-1 text-sm text-[#5c5953]">
          Share your property details below to prepare an instant WhatsApp
          project brief.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <div>
            <label
              htmlFor="lead-name"
              className="mb-1 block text-xs font-bold text-[#141413]"
            >
              Your Name
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className="w-full rounded-[10px] border border-[#d5cfc4] bg-[#fcfbf9] px-3 py-2.5 text-sm text-[#141413] focus:border-[#a67c52] focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
            />
          </div>

          <div>
            <label
              htmlFor="lead-phone"
              className="mb-1 block text-xs font-bold text-[#141413]"
            >
              Phone / WhatsApp
            </label>
            <input
              id="lead-phone"
              type="tel"
              required
              pattern="[0-9+\s()-]{8,16}"
              title="Enter a valid 10-digit phone or WhatsApp number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-[10px] border border-[#d5cfc4] bg-[#fcfbf9] px-3 py-2.5 text-sm text-[#141413] focus:border-[#a67c52] focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
            />
          </div>

          <div>
            <label
              htmlFor="lead-type"
              className="mb-1 block text-xs font-bold text-[#141413]"
            >
              Project Type
            </label>
            <select
              id="lead-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full rounded-[10px] border border-[#d5cfc4] bg-[#fcfbf9] px-3 py-2.5 text-sm text-[#141413] focus:border-[#a67c52] focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="lead-locality"
              className="mb-1 block text-xs font-bold text-[#141413]"
            >
              Bengaluru Locality
            </label>
            <select
              id="lead-locality"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full rounded-[10px] border border-[#d5cfc4] bg-[#fcfbf9] px-3 py-2.5 text-sm text-[#141413] focus:border-[#a67c52] focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
            >
              {BENGALURU_LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="lead-notes"
              className="mb-1 block text-xs font-bold text-[#141413]"
            >
              Scope / Expected Timeline (Optional)
            </label>
            <textarea
              id="lead-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 2,400 sq.ft villa, possession next month"
              className="w-full rounded-[10px] border border-[#d5cfc4] bg-[#fcfbf9] px-3 py-2.5 text-sm text-[#141413] focus:border-[#a67c52] focus:outline-none focus:ring-2 focus:ring-[#a67c52]/30"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#141413] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2c2b28] sm:w-auto"
            >
              Request Free Site Visit
            </button>
          </div>
        </form>

        {waUrl && (
          <div className="mt-4 rounded-[10px] border border-[#b9dfc0] bg-[#eef6ef] p-3.5 text-sm text-[#1f4d28]">
            <strong>Enquiry Prepared!</strong> Your brief is ready — tap below
            to send it directly to Mimar &amp; Co. on WhatsApp:
            <div className="mt-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-[#1f7a4c] px-4 py-2 text-xs font-bold text-white hover:bg-[#17603b]"
              >
                Send Brief on WhatsApp →
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
