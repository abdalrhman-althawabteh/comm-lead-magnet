"use client";

import { useEffect, useRef, useState } from "react";
import type { Content, Lang } from "@/lib/content";

const PDF_PATH = process.env.NEXT_PUBLIC_PDF_PATH || "/lead-magnet.pdf";

type Status = "idle" | "submitting" | "success" | "error";

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}
function isValidUrl(v: string) {
  if (!v.trim()) return true; // optional
  try {
    const u = v.includes("://") ? v : `https://${v}`;
    new URL(u);
    return true;
  } catch {
    return false;
  }
}

function triggerDownload() {
  const a = document.createElement("a");
  a.href = PDF_PATH;
  a.download = "Nexora-AI-Playbook.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function LeadModal({
  open,
  onClose,
  t,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  t: Content;
  lang: Lang;
}) {
  const m = t.modal;
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Reset state each time the modal re-opens.
  useEffect(() => {
    if (open) {
      setStatus("idle");
      setErrorMsg("");
      setFieldError(null);
      setTimeout(() => firstFieldRef.current?.focus(), 60);
    }
  }, [open]);

  // Close on Escape + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const company = String(form.get("company") || "").trim();

    if (!name) return setFieldError(m.errorName);
    if (!isValidEmail(email)) return setFieldError(m.errorEmail);
    if (!isValidUrl(company)) return setFieldError(m.errorUrl);
    setFieldError(null);
    setStatus("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company_url: company, lang }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok && !data?.ok) {
        throw new Error(data?.error || m.errorGeneric);
      }
      setStatus("success");
      triggerDownload();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : m.errorGeneric);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center p-4"
      role="dialog"
      aria-modal="true"
      dir={t.dir}
    >
      {/* backdrop */}
      <button
        aria-label={m.close}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-foreground/40 backdrop-blur-sm"
      />

      <div className="pop-in relative w-full max-w-md overflow-hidden rounded-[2rem] bg-card shadow-soft ring-2 ring-border-soft">
        {/* colorful header strip */}
        <div className="relative bg-gradient-to-br from-orange via-orange-deep to-pink px-7 pb-10 pt-7 text-white">
          <button
            onClick={onClose}
            aria-label={m.close}
            className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/20 text-lg hover:bg-white/30"
          >
            ✕
          </button>
          {status !== "success" ? (
            <>
              <h3 className="font-display text-2xl font-700">{m.title}</h3>
              <p className="mt-1 text-sm text-white/85">{m.subtitle}</p>
            </>
          ) : (
            <>
              <h3 className="font-display text-2xl font-700">{m.successTitle}</h3>
              <p className="mt-1 text-sm text-white/85">{m.successText}</p>
            </>
          )}
        </div>

        <div className="-mt-5 rounded-t-[1.5rem] bg-card px-7 pb-7 pt-6">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 py-2 text-center">
              <div className="text-6xl">🎉</div>
              <button
                onClick={triggerDownload}
                className="btn-lift w-full rounded-full bg-orange px-6 py-3.5 font-display font-600 text-white hover:bg-orange-deep"
              >
                ⬇️ {m.downloadAgain}
              </button>
              <button onClick={onClose} className="text-sm font-700 text-foreground/55 hover:text-foreground">
                {m.close}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <Field
                ref={firstFieldRef}
                name="name"
                label={m.nameLabel}
                placeholder={m.namePlaceholder}
                type="text"
                required
              />
              <Field
                name="email"
                label={m.emailLabel}
                placeholder={m.emailPlaceholder}
                type="email"
                required
              />
              <Field
                name="company"
                label={m.companyLabel}
                placeholder={m.companyPlaceholder}
                type="text"
              />

              {(fieldError || (status === "error" && errorMsg)) && (
                <p className="rounded-xl bg-pink-soft px-3 py-2 text-sm font-700 text-pink">
                  {fieldError || errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-lift mt-1 w-full rounded-full bg-orange px-6 py-3.5 font-display font-600 text-white shadow-[0_10px_24px_-8px_rgba(255,122,61,0.9)] hover:bg-orange-deep disabled:opacity-70"
              >
                {status === "submitting" ? `⏳ ${m.submitting}` : `⬇️ ${m.submit}`}
              </button>
              <p className="text-center text-xs text-foreground/45">{m.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const Field = ({
  ref,
  label,
  name,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  ref?: React.Ref<HTMLInputElement>;
}) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-sm font-700 text-foreground/70">{label}</span>
    <input
      ref={ref}
      name={name}
      className="rounded-2xl bg-background px-4 py-3 text-foreground ring-2 ring-border-soft outline-none transition-shadow placeholder:text-foreground/35 focus:ring-orange"
      {...props}
    />
  </label>
);
