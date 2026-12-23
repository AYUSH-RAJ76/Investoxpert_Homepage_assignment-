"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, Phone, Calendar, MapPin } from "lucide-react";

interface ModalOptions {
  title?: string;
  subtitle?: string;
  contextLabel?: string;
}

interface ConsultationModalContextValue {
  openModal: (options?: ModalOptions) => void;
  closeModal: () => void;
}

const ConsultationModalContext =
  createContext<ConsultationModalContextValue | null>(null);

export function useConsultationModal() {
  const ctx = useContext(ConsultationModalContext);
  if (!ctx) {
    throw new Error(
      "useConsultationModal must be used within ConsultationModalProvider"
    );
  }
  return ctx;
}

export function ConsultationModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ModalOptions>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Gurgaon");

  const openModal = (opts?: ModalOptions) => {
    setOptions(opts ?? {});
    setSubmitted(false);
    setError("");
    setName("");
    setPhone("");
    setEmail("");
    setCity("Gurgaon");
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, city, context: options.title || "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save your request.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ConsultationModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0b1310] px-6 py-5 text-white">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-xs font-medium uppercase tracking-wider text-[#e51a4b]">
                {options.contextLabel || "InvestoXpert Advisory"}
              </p>
              <h3
                id="consultation-modal-title"
                className="mt-1 text-xl font-semibold"
              >
                {options.title || "Schedule a Free Consultation"}
              </h3>
              <p className="mt-1 text-xs text-white/75">
                {options.subtitle ||
                  "Speak directly with a certified real estate advisor—no fees, no pressure."}
              </p>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#198838]" />
                  <h4 className="mt-3 text-lg font-semibold text-[#111]">
                    Request Received!
                  </h4>
                  <p className="mt-1.5 text-sm text-[#6b7280]">
                    Thank you, {name || "Investor"}. An advisor for{" "}
                    <span className="font-medium text-[#111]">{city}</span> will
                    reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-6 w-full rounded-lg bg-[#e51a4b] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#c91541]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="mb-1 block text-xs font-medium text-[#32353b]"
                    >
                      Full Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rahul Malhotra"
                      className="w-full rounded-lg border border-[#d9d9d9] px-3.5 py-2.5 text-sm text-[#111] outline-none transition focus:border-[#e51a4b] focus:ring-2 focus:ring-[#e51a4b]/15"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="mb-1 block text-xs font-medium text-[#32353b]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98800 83870"
                        className="w-full rounded-lg border border-[#d9d9d9] px-3.5 py-2.5 text-sm text-[#111] outline-none transition focus:border-[#e51a4b] focus:ring-2 focus:ring-[#e51a4b]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-city"
                        className="mb-1 block text-xs font-medium text-[#32353b]"
                      >
                        Preferred City
                      </label>
                      <select
                        id="lead-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-lg border border-[#d9d9d9] bg-white px-3 py-2.5 text-sm text-[#111] outline-none transition focus:border-[#e51a4b] focus:ring-2 focus:ring-[#e51a4b]/15"
                      >
                        <option>Gurgaon</option>
                        <option>Noida</option>
                        <option>Mumbai</option>
                        <option>Pune</option>
                        <option>Bangalore</option>
                        <option>Hyderabad</option>
                        <option>Kolkata</option>
                        <option>Dubai</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="mb-1 block text-xs font-medium text-[#32353b]"
                    >
                      Email Address
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#d9d9d9] px-3.5 py-2.5 text-sm text-[#111] outline-none transition focus:border-[#e51a4b] focus:ring-2 focus:ring-[#e51a4b]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#e51a4b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#c91541]"
                  >
                    <Calendar className="h-4 w-4" />
                    {submitting ? "Submitting..." : "Confirm Consultation"}
                  </button>
                  {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

                  <div className="flex items-center justify-between pt-2 text-[11px] text-[#6b7280]">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#e51a4b]" />
                      +91 98800 83870
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#e51a4b]" />
                      8 Experience Centres
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </ConsultationModalContext.Provider>
  );
}
