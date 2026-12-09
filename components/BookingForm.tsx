"use client";

import { useEffect, useState } from "react";
import Marker from "@/components/Marker";
import { services } from "@/lib/services";
import { formatPhone, site, whatsappLink } from "@/lib/site";

const options = [...services.map((s) => ({ value: s.slug, label: s.name })), { value: "unsure", label: "Not sure yet" }];

type Errors = { service?: string; name?: string };

function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function toInputDate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export default function BookingForm() {
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => {
    setMinDate(toInputDate(new Date()));
    const param = new URLSearchParams(window.location.search).get("service");
    if (options.some((o) => o.value === param)) setService(param!);
  }, []);

  const serviceLabel = options.find((o) => o.value === service)?.label;
  const lines = [
    "Hi DRe, I'd like to book a shoot.",
    "",
    `Service: ${serviceLabel ?? "..."}`,
    `Name: ${name.trim() || "..."}`,
    `Date: ${date ? formatDate(date) : "Not fixed yet"}`,
    `Location: ${location.trim() || "Not decided yet"}`,
    ...(details.trim() ? [`Details: ${details.trim()}`] : []),
  ];
  const message = lines.join("\n");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!service) next.service = "Choose a service, or pick Not sure yet.";
    if (!name.trim()) next.name = "Enter your name so DRe knows who is booking.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(next.service ? "service-legend" : "name")?.focus();
      return;
    }
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field = "w-full border-b border-ink bg-transparent py-3 text-lg outline-none placeholder:text-muted/60 focus:border-marker";
  const label = "font-mono text-xs text-muted";

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-10 border border-ink p-6 sm:p-10 lg:col-span-7">
        <div className="flex justify-between border-b border-ink pb-4 font-mono text-xs">
          <span>BOOKING SLIP</span>
          <span className="text-muted">{site.wordmark} / {site.city.toUpperCase()}</span>
        </div>

        <fieldset className="flex flex-col gap-4" aria-describedby={errors.service ? "service-error" : undefined}>
          <legend id="service-legend" tabIndex={-1} className={`${label} mb-4 outline-none`}>
            SERVICE <span className="text-marker">*</span>
          </legend>
          <div className="flex flex-wrap gap-x-2 gap-y-3">
            {options.map((o) => (
              <label
                key={o.value}
                className={`relative cursor-pointer px-4 py-3 text-[15px] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-marker ${
                  service === o.value ? "font-medium text-marker" : "hover:text-marker"
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={o.value}
                  checked={service === o.value}
                  onChange={() => {
                    setService(o.value);
                    setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="sr-only"
                />
                {o.label}
                {service === o.value && <Marker key={o.value} className="-top-0.5 -left-1 h-[calc(100%+4px)] w-[calc(100%+8px)]" strokeWidth={2} />}
              </label>
            ))}
          </div>
          {errors.service && (
            <p id="service-error" className="font-mono text-xs text-marker">
              {errors.service}
            </p>
          )}
        </fieldset>

        <div className="flex flex-col gap-1">
          <label htmlFor="name" className={label}>
            YOUR NAME <span className="text-marker">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (e.target.value.trim()) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={field}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 font-mono text-xs text-marker">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          <div className="flex flex-col gap-1">
            <label htmlFor="date" className={label}>
              DATE
            </label>
            <input id="date" type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            <span className="mt-2 text-sm text-muted">Leave blank if it isn&apos;t fixed yet.</span>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="location" className={label}>
              LOCATION
            </label>
            <input
              id="location"
              type="text"
              placeholder={`${site.city}, or another city`}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={field}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="details" className={label}>
            DETAILS
          </label>
          <textarea
            id="details"
            rows={3}
            placeholder="Hours, number of guests, outfit changes, anything DRe should know"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className={`${field} resize-y`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="flex flex-col gap-4 bg-film p-6 text-paper sm:p-8 lg:sticky lg:top-28">
          <span className="font-mono text-xs text-amber">YOUR WHATSAPP MESSAGE</span>
          <p aria-live="polite" className="font-mono text-sm leading-relaxed whitespace-pre-line text-paper/85">
            {message}
          </p>
          <button type="submit" className="mt-2 bg-marker px-6 py-4 font-mono text-sm text-white hover:bg-paper hover:text-ink">
            SEND ON WHATSAPP
          </button>
          {sent ? (
            <p role="status" className="text-sm text-amber">
              WhatsApp opened with your message. Press send there to finish your booking.
            </p>
          ) : (
            <p className="text-sm text-paper/60">Nothing is sent until you press send in WhatsApp.</p>
          )}
        </div>
        <p className="font-mono text-xs leading-relaxed text-muted">
          PREFER TO TALK? CALL{" "}
          {site.phones.map((phone, i) => (
            <span key={phone}>
              <a href={`tel:${phone}`} className="whitespace-nowrap text-ink hover:text-marker">
                {formatPhone(phone)}
              </a>
              {i < site.phones.length - 1 && " OR "}
            </span>
          ))}
        </p>
      </div>
    </form>
  );
}
