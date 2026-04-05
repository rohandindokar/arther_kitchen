"use client";

import { useState, useCallback } from "react";

type FormErrors = Record<string, string>;
type FormStatus = "idle" | "submitting" | "success" | "error";

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function ReservationsPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = useCallback((form: HTMLFormElement): FormErrors => {
    const errs: FormErrors = {};
    const data = new FormData(form);

    const dateVal = data.get("date") as string;
    if (!dateVal) {
      errs.date = "Please select a date.";
    } else if (dateVal < getTodayStr()) {
      errs.date = "Date cannot be in the past.";
    }
    if (!data.get("time")) errs.time = "Please select a time.";
    if (!data.get("guests")) errs.guests = "Please select number of guests.";
    if (!data.get("location")) errs.location = "Please select a location.";

    const name = (data.get("name") as string)?.trim();
    if (!name) errs.name = "Please enter your name.";

    const email = (data.get("email") as string)?.trim();
    if (!email) {
      errs.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address.";
    }

    const phone = (data.get("phone") as string)?.trim();
    if (!phone) {
      errs.phone = "Please enter your phone number.";
    } else if (!/^[\d\s+\-()]{7,}$/.test(phone)) {
      errs.phone = "Please enter a valid phone number.";
    }

    return errs;
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(form);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0];
      const el = form.querySelector(`[name="${firstKey}"]`) as HTMLElement;
      el?.focus();
      return;
    }

    setStatus("submitting");
    try {
      // Simulate network request
      await new Promise((res) => setTimeout(res, 1500));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setStatus("idle");
    setErrors({});
  }

  return (
    <div className="min-h-screen parchment-bg flex flex-col items-center justify-center" style={{ paddingTop: '7rem', paddingBottom: '4rem' }}>
      {/* Form */}
      <div className="w-full" style={{ maxWidth: '820px', padding: '0 1.5rem' }}>
        {status === "success" ? (
          <div className="menu-card text-center" style={{ padding: '3.5rem 2.5rem' }}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-green-700/30 mb-8">
              <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-heading text-[2rem] font-light text-maroon-dark tracking-wide mb-4">
              Reservation Request Sent
            </h2>
            <p className="font-body text-brown-light/60 text-sm leading-relaxed mb-4">
              Thank you for your reservation request. We&apos;ll send a
              confirmation to your email shortly.
            </p>
            <p className="font-body text-brown-light/40 text-[12px] leading-relaxed mb-10">
              Need to modify or cancel? Call us at{" "}
              <a href="tel:02026152710" className="text-maroon underline underline-offset-2">
                020 26152710
              </a>
            </p>
            <button
              onClick={resetForm}
              className="border border-maroon/30 text-maroon hover:bg-maroon hover:text-cream px-10 py-4 text-xs uppercase tracking-[0.2em] font-body transition-[background-color,color] duration-500"
            >
              Make Another Reservation
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="menu-card"
            style={{ padding: '2.5rem 2.5rem' }}
          >
            {/* Error banner */}
            {status === "error" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 text-sm font-body" role="alert">
                Something went wrong. Please try again or call us at{" "}
                <a href="tel:02026152710" className="font-semibold underline">020 26152710</a>.
              </div>
            )}

            {/* Heading */}
            <div className="text-center" style={{ marginBottom: '1.5rem' }}>
              <h2 className="font-heading text-[1.5rem] font-light text-maroon-dark tracking-wide">
                Reservations Booking
              </h2>
              <p className="font-body text-brown-light/50 text-sm mt-1 leading-relaxed">
                Secure your table at Arthur&apos;s Theme. Please provide your details below.
              </p>
            </div>

            {/* Two-column grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
              <Field id="res-date" label="Date" error={errors.date}>
                <input
                  id="res-date"
                  type="date"
                  name="date"
                  required
                  min={getTodayStr()}
                  autoComplete="off"
                  className={`form-input ${errors.date ? "!border-red-400" : ""}`}
                  onChange={() => errors.date && setErrors((p) => { const { date: _, ...r } = p; return r; })}
                />
              </Field>

              <Field id="res-time" label="Time" error={errors.time}>
                <select
                  id="res-time"
                  name="time"
                  required
                  autoComplete="off"
                  className={`form-input ${errors.time ? "!border-red-400" : ""}`}
                  onChange={() => errors.time && setErrors((p) => { const { time: _, ...r } = p; return r; })}
                >
                  <option value="">Select Time (e.g., 7:00 PM)</option>
                  <optgroup label="Lunch">
                    {["11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Dinner">
                    {["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </optgroup>
                </select>
              </Field>

              <Field id="res-guests" label="Guest Count" error={errors.guests}>
                <select
                  id="res-guests"
                  name="guests"
                  required
                  autoComplete="off"
                  className={`form-input ${errors.guests ? "!border-red-400" : ""}`}
                  onChange={() => errors.guests && setErrors((p) => { const { guests: _, ...r } = p; return r; })}
                >
                  <option value="">Number of Guests (e.g., 2)</option>
                  {[2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                    <option key={n} value={n}>{n} Guests</option>
                  ))}
                </select>
              </Field>

              <Field id="res-location" label="Location" error={errors.location}>
                <select
                  id="res-location"
                  name="location"
                  required
                  autoComplete="off"
                  className={`form-input ${errors.location ? "!border-red-400" : ""}`}
                  onChange={() => errors.location && setErrors((p) => { const { location: _, ...r } = p; return r; })}
                >
                  <option value="">Select Location</option>
                  <option value="koregaon">Koregaon Park, Pune</option>
                  <option value="baner">Baner, Pune</option>
                  <option value="goa">Candolim, Goa</option>
                </select>
              </Field>

              <Field id="res-name" label="Full Name" error={errors.name}>
                <input
                  id="res-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Full Name"
                  className={`form-input ${errors.name ? "!border-red-400" : ""}`}
                  onChange={() => errors.name && setErrors((p) => { const { name: _, ...r } = p; return r; })}
                />
              </Field>

              <Field id="res-email" label="Email Address" error={errors.email}>
                <input
                  id="res-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="Email address"
                  className={`form-input ${errors.email ? "!border-red-400" : ""}`}
                  onChange={() => errors.email && setErrors((p) => { const { email: _, ...r } = p; return r; })}
                />
              </Field>

              <Field id="res-phone" label="Phone Number" error={errors.phone}>
                <input
                  id="res-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  placeholder="Phone Number"
                  inputMode="tel"
                  className={`form-input ${errors.phone ? "!border-red-400" : ""}`}
                  onChange={() => errors.phone && setErrors((p) => { const { phone: _, ...r } = p; return r; })}
                />
              </Field>

              <Field id="res-requests" label="Special Requests">
                <textarea
                  id="res-requests"
                  name="requests"
                  rows={2}
                  autoComplete="off"
                  placeholder="Special Requests"
                  className="form-input resize-none"
                />
              </Field>
            </div>

            {/* Submit */}
            <div className="flex justify-center" style={{ marginTop: '1.5rem' }}>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="bg-maroon hover:bg-maroon-dark disabled:bg-maroon/60 text-cream text-sm uppercase tracking-[0.25em] font-body font-medium transition-[background-color] duration-500 flex items-center justify-center gap-3"
                style={{ padding: '0.875rem 3rem' }}
              >
                {status === "submitting" ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Confirm Reservation"
                )}
              </button>
            </div>
          </form>
        )}
        </div>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ padding: '0.875rem 0', borderBottom: '1px solid rgba(201,169,110,0.15)' }}>
      <label
        htmlFor={id}
        className="block font-body text-xs font-medium text-brown-light/70"
        style={{ marginBottom: '0.375rem' }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="font-body text-xs text-red-600 mt-1.5" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
