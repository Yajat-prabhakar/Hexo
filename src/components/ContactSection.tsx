"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  CONTACT_INFO,
  ENQUIRY_INTERESTS,
  type EnquiryInterest,
} from "@/data/site";
import type { ContactApiResponse } from "@/app/api/contact/route";
import { ScrollReveal } from "@/components/MotionPrimitives";

type FieldKey = "name" | "email" | "interest" | "message";

interface ContactSectionProps {
  defaultInterest?: EnquiryInterest;
  sourcePage?: string;
  heading?: string;
  intro?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FieldKey, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Enter at least 2 characters for your name.";
  }
  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter an email address in the format name@organisation.com.";
    }
  }
  if (field === "interest") {
    if (!trimmed) return "Please select an area of interest.";
  }
  if (field === "message") {
    if (!trimmed) return "Please enter your enquiry message.";
    if (trimmed.length < 15) {
      return "Please provide at least 15 characters so our team can assist you.";
    }
  }
  return undefined;
}

export function ContactSection({
  defaultInterest = ENQUIRY_INTERESTS[0],
  sourcePage = "/",
  heading = "Connect with HEDEXCO™",
  intro = "Reach out regarding Health Economics & Outcomes Research consulting, oncology diagnostics distribution in India, or US market liaisoning for exporters.",
}: ContactSectionProps) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [values, setValues] = useState({
    name: "",
    organisation: "",
    email: "",
    interest: defaultInterest as string,
    message: "",
    website: "",
  });

  const [dirty, setDirty] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const announcePolite = (text: string) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setLiveAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(text);
    }, 500);
  };

  const handleFieldChange = (field: keyof typeof values, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (
      field === "name" ||
      field === "email" ||
      field === "interest" ||
      field === "message"
    ) {
      setDirty((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
      if (touched[field] || errors[field]) {
        const nextErr = validateField(field, nextValue);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
        if (!nextErr) {
          setLiveAnnouncement("");
        }
      }
    }
  };

  const handleBlur = (field: FieldKey, label: string) => {
    const currentValue = values[field];
    // Defer validation until the user has actually edited the field (mirrors :user-invalid)
    if (!dirty[field] && !touched[field]) {
      return;
    }
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, currentValue);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
    if (fieldError) {
      announcePolite(`${label}: Error: ${fieldError}`);
    }
  };

  const focusFirstInvalid = (fieldErrors: Partial<Record<FieldKey, string>>) => {
    const order: FieldKey[] = ["name", "email", "interest", "message"];
    const first = order.find((k) => Boolean(fieldErrors[k]));
    if (!first || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors: Partial<Record<FieldKey, string>> = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      interest: validateField("interest", values.interest),
      message: validateField("message", values.message),
    };

    const hasClientErrors = Object.values(nextErrors).some(Boolean);
    setTouched({ name: true, email: true, interest: true, message: true });
    setErrors(nextErrors);

    if (hasClientErrors) {
      setStatus("error");
      setServerMessage("Please review the highlighted fields before submitting.");
      focusFirstInvalid(nextErrors);
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          sourcePage,
        }),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          focusFirstInvalid(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.message || "Unable to submit your enquiry. Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId ?? "");
      setServerMessage(data.message);
      setValues({
        name: "",
        organisation: "",
        email: "",
        interest: defaultInterest,
        message: "",
        website: "",
      });
      setDirty({});
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error prevented submission. Please try again or contact abhishek@hedexco.net directly."
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setServerMessage("");
    setReferenceId("");
  };

  const nameId = `${uid}-name`;
  const nameErrId = `${uid}-name-error`;
  const orgId = `${uid}-org`;
  const emailId = `${uid}-email`;
  const emailHintId = `${uid}-email-hint`;
  const emailErrId = `${uid}-email-error`;
  const interestId = `${uid}-interest`;
  const interestErrId = `${uid}-interest-error`;
  const messageId = `${uid}-message`;
  const messageHintId = `${uid}-message-hint`;
  const messageErrId = `${uid}-message-error`;
  const formHeadingId = `${uid}-contact-heading`;

  return (
    <section id="contact" className="border-t border-border bg-white py-20 sm:py-24">
      {/* Centralized polite live region for deferred blur error announcements */}
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <ScrollReveal className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Contact details from baseline HTML */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-dark">
              CONTACT
            </p>
            <h2
              id={formHeadingId}
              className="mt-2.5 font-heading text-3xl font-bold leading-tight tracking-tight text-navy sm:text-[34px]"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>

            <div className="mt-8 space-y-5 rounded-2xl border border-border bg-light p-6">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-dark shadow-2xs ring-1 ring-border"
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-navy">
                    {CONTACT_INFO.addressLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < CONTACT_INFO.addressLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-dark shadow-2xs ring-1 ring-border"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Phone
                  </p>
                  <p className="mt-1 flex flex-col gap-1 text-sm font-medium text-navy sm:flex-row sm:flex-wrap sm:gap-x-2">
                    {CONTACT_INFO.phones.map((phone, i) => (
                      <span key={phone.href}>
                        <a
                          href={phone.href}
                          className="underline decoration-teal/40 underline-offset-4 transition-colors hover:text-teal-dark"
                        >
                          {phone.display}
                        </a>
                        {i === 0 && (
                          <span className="hidden sm:inline" aria-hidden="true">
                            {" "}
                            /{" "}
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-dark shadow-2xs ring-1 ring-border"
                >
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="underline decoration-teal/40 underline-offset-4 transition-colors hover:text-teal-dark"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Validated enquiry form posting to /api/contact */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
              {status === "success" ? (
                <div
                  role="status"
                  className="rounded-xl border border-[#abefc6] bg-[var(--success-bg)] p-6 text-body"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[var(--success)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy">
                        Enquiry submitted successfully
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">
                        {serverMessage}
                      </p>
                      {referenceId && (
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">
                          Reference ID: <span className="text-navy">{referenceId}</span>
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-navy/20 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-light"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  action="/api/contact"
                  method="POST"
                  noValidate
                  onSubmit={handleSubmit}
                  aria-labelledby={formHeadingId}
                  className="space-y-5"
                >
                  {/* Honeypot field hidden from users and assistive tech */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor={`${uid}-website`}>Website</label>
                    <input
                      id={`${uid}-website`}
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => handleFieldChange("website", e.target.value)}
                    />
                  </div>

                  {status === "error" && serverMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-[#fecdca] bg-[var(--error-bg)] p-4 text-sm text-[var(--error)]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{serverMessage}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={nameId} className="text-sm font-semibold text-navy">
                        Full Name <span aria-hidden="true" className="text-[var(--error)]">*</span>
                      </label>
                      <input
                        id={nameId}
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        autoComplete="name"
                        enterKeyHint="next"
                        value={values.name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                        onBlur={() => handleBlur("name", "Full Name")}
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? nameErrId : undefined}
                        className="hedexco-input"
                      />
                      {errors.name && (
                        <p
                          id={nameErrId}
                          className="flex items-start gap-1.5 text-sm font-medium text-[var(--error)]"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            role="img"
                            aria-label="Error"
                          />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={orgId} className="text-sm font-semibold text-navy">
                        Organisation <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input
                        id={orgId}
                        name="organisation"
                        type="text"
                        maxLength={160}
                        autoComplete="organization"
                        enterKeyHint="next"
                        value={values.organisation}
                        onChange={(e) => handleFieldChange("organisation", e.target.value)}
                        aria-invalid="false"
                        className="hedexco-input"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={emailId} className="text-sm font-semibold text-navy">
                        Email Address <span aria-hidden="true" className="text-[var(--error)]">*</span>
                      </label>
                      {/* Hint placed above input so autofill popovers do not cover it */}
                      <span id={emailHintId} className="text-xs text-muted">
                        Format: name@organisation.com
                      </span>
                      <input
                        id={emailId}
                        name="email"
                        type="email"
                        required
                        maxLength={180}
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={values.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        onBlur={() => handleBlur("email", "Email Address")}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? `${emailHintId} ${emailErrId}` : emailHintId
                        }
                        className="hedexco-input"
                      />
                      {errors.email && (
                        <p
                          id={emailErrId}
                          className="flex items-start gap-1.5 text-sm font-medium text-[var(--error)]"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            role="img"
                            aria-label="Error"
                          />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={interestId} className="text-sm font-semibold text-navy">
                        Area of Interest <span aria-hidden="true" className="text-[var(--error)]">*</span>
                      </label>
                      <span className="text-xs text-muted">
                        Select the HEDEXCO™ division relevant to your enquiry
                      </span>
                      <select
                        id={interestId}
                        name="interest"
                        required
                        value={values.interest}
                        onChange={(e) => handleFieldChange("interest", e.target.value)}
                        onBlur={() => handleBlur("interest", "Area of Interest")}
                        aria-invalid={errors.interest ? "true" : "false"}
                        aria-describedby={errors.interest ? interestErrId : undefined}
                        className="hedexco-input"
                      >
                        {ENQUIRY_INTERESTS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.interest && (
                        <p
                          id={interestErrId}
                          className="flex items-start gap-1.5 text-sm font-medium text-[var(--error)]"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            role="img"
                            aria-label="Error"
                          />
                          <span>{errors.interest}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={messageId} className="text-sm font-semibold text-navy">
                      Message <span aria-hidden="true" className="text-[var(--error)]">*</span>
                    </label>
                    <span id={messageHintId} className="text-xs text-muted">
                      Share your objectives, product category, or questions (minimum 15 characters).
                    </span>
                    <textarea
                      id={messageId}
                      name="message"
                      required
                      minLength={15}
                      maxLength={3000}
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      onBlur={() => handleBlur("message", "Message")}
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={
                        errors.message ? `${messageHintId} ${messageErrId}` : messageHintId
                      }
                      className="hedexco-input min-h-[132px] resize-y"
                    />
                    {errors.message && (
                      <p
                        id={messageErrId}
                        className="flex items-start gap-1.5 text-sm font-medium text-[var(--error)]"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          role="img"
                          aria-label="Error"
                        />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted">
                      Fields marked <span className="text-[var(--error)]">*</span> are required.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-teal-dark px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting Enquiry…</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
