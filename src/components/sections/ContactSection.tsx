"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Info,
  Loader2,
  Mail,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type FieldName = "name" | "email" | "subject" | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
}

type SubmitFeedback =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "fallback"; message: string }
  | { kind: "error"; message: string };

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy approach
    }
  }

  if (typeof document === "undefined") return false;

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function validateClient(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter your name (2–80 characters).";
  }

  if (!email || email.length > 120 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address (up to 120 characters).";
  }

  if (subject.length < 3 || subject.length > 120) {
    errors.subject = "Please enter a subject (3–120 characters).";
  }

  if (message.length < 10 || message.length > 2_000) {
    errors.message = "Please enter a message (10–2,000 characters).";
  }

  return errors;
}

export function ContactSection() {
  const { profile, contactSection, siteConfig } = portfolioData;
  const hasApprovedResume = Boolean(
    profile.resume.filePath &&
      profile.resume.isLatestApproved &&
      siteConfig.privacy.enablePublicResumeDownload
  );

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback>({ kind: "idle" });
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);

  const mountedAtRef = useRef<number>(0);
  const emailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    return () => {
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    };
  }, []);

  const mailtoHref = useMemo(() => {
    const trimmedSubject = values.subject.trim();
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();

    const bodyLines = [
      trimmedMessage,
      "",
      ...(trimmedName ? [`— ${trimmedName}`] : []),
      ...(trimmedEmail ? [trimmedEmail] : []),
    ];

    const queryParts: string[] = [];
    if (trimmedSubject) {
      queryParts.push(`subject=${encodeURIComponent(trimmedSubject)}`);
    }
    if (trimmedMessage || trimmedName || trimmedEmail) {
      queryParts.push(`body=${encodeURIComponent(bodyLines.join("\n"))}`);
    }

    return queryParts.length > 0
      ? `mailto:${profile.email}?${queryParts.join("&")}`
      : `mailto:${profile.email}`;
  }, [profile.email, values.email, values.message, values.name, values.subject]);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (field !== "company" && fieldErrors[field]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleCopyEmail = async () => {
    const copied = await copyTextToClipboard(profile.email);
    if (!copied) return;

    setEmailCopied(true);
    if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    emailTimerRef.current = setTimeout(() => setEmailCopied(false), 2200);
  };

  const handleCopyMessage = async () => {
    const formatted = [
      `To: ${profile.email}`,
      `From: ${values.name.trim()} <${values.email.trim()}>`,
      `Subject: ${values.subject.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");

    const copied = await copyTextToClipboard(formatted);
    if (!copied) return;

    setMessageCopied(true);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    messageTimerRef.current = setTimeout(() => setMessageCopied(false), 2400);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateClient(values);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setFeedback({
        kind: "error",
        message: "Please check the highlighted fields and try again.",
      });
      const fieldOrder: FieldName[] = ["name", "email", "subject", "message"];
      const firstKey = fieldOrder.find((key) => Boolean(validationErrors[key]));
      if (firstKey) {
        document.getElementById(`contact-${firstKey}`)?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setFeedback({ kind: "idle" });

    const elapsedMs =
      mountedAtRef.current > 0 ? Math.max(0, Date.now() - mountedAtRef.current) : 0;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          company: values.company,
          elapsedMs,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fallback?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (response.ok && data?.ok) {
        setValues(INITIAL_VALUES);
        setFieldErrors({});
        setFeedback({
          kind: "success",
          message: data.message || "Thank you — your message has been sent.",
        });
        mountedAtRef.current = Date.now();
        return;
      }

      if (response.status === 503 && data?.fallback === "mailto") {
        setFeedback({
          kind: "fallback",
          message:
            data.error ||
            "Direct server email delivery is not configured yet. Please send your message directly using your email app below.",
        });
        return;
      }

      if (data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      setFeedback({
        kind: "error",
        message:
          data?.error ||
          "Something went wrong while sending your message. Please try again or email directly.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message:
          "Network error while sending your message. Please check your connection or use the email link directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const externalLinks = [
    {
      label: "LinkedIn",
      display: "linkedin.com/in/sakshi-wadgaonkar-5bb4ab308",
      href: profile.linkedInUrl,
    },
    {
      label: "GitHub",
      display: "github.com/SakshiWadgaokar",
      href: profile.githubUrl,
    },
    {
      label: "Venture",
      display: "secureforgetechnologies.com",
      href: profile.secureForgeUrl,
      subtitle: "Secure Forge Technologies",
    },
  ];

  const inputBaseClass =
    "mt-2 block w-full min-h-[44px] rounded-xl border bg-[var(--bg-input)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-input-focus)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-24 pb-20 md:px-8 md:pt-32 md:pb-24 lg:pt-36 xl:px-12">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-5">
          <p className="eyebrow-pill">
            <span className="eyebrow-pill-tag">10</span>
            <span>Contact</span>
          </p>

          <h2
            id="contact-heading"
            className="text-[clamp(2.25rem,4.8vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-[var(--text-primary)]"
          >
            {contactSection.headlinePrefix}
            <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
              {contactSection.headlineEmphasis}
            </em>
            {contactSection.headlineSuffix}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-[1.0625rem]">
            {contactSection.supportingText}
          </p>
        </div>

        {/* 12-Column Contact Layout */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column — Direct Links (No phone number) */}
          <div className="lg:col-span-5">
            <div className="border-t border-[var(--border-subtle)]">
              {/* Email Row + One-click Copy */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] py-5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-[0.09em] text-[var(--text-muted)] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1.5 inline-flex min-h-[32px] max-w-full items-center gap-2 text-[0.95rem] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-text)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)]"
                  aria-label={emailCopied ? "Email copied to clipboard" : "Copy email address"}
                >
                  {emailCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[var(--badge-success-text)]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* External Profile & Venture Links */}
              {externalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-[var(--border-subtle)] py-5 transition-colors duration-200 hover:border-[var(--border-strong)]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] tracking-[0.09em] text-[var(--text-muted)] uppercase">
                      {link.label}
                    </p>
                    <p className="mt-1.5 truncate text-[0.95rem] font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-text)]">
                      {link.subtitle ?? link.display}
                    </p>
                    {link.subtitle ? (
                      <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                        {link.display}
                      </p>
                    ) : null}
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </a>
              ))}

              {/* Resume PDF Download Row (Active Only When Approved) */}
              {hasApprovedResume && profile.resume.filePath ? (
                <a
                  href={profile.resume.filePath}
                  download="Sakshi-Wadgaokar-Resume.pdf"
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-[var(--border-subtle)] py-5 transition-colors duration-200 hover:border-[var(--border-strong)]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] tracking-[0.09em] text-[var(--text-muted)] uppercase">
                      Resume (PDF)
                    </p>
                    <p className="mt-1.5 truncate text-[0.95rem] font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-text)]">
                      Download Latest Resume
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                      Sakshi-Wadgaokar-Resume.pdf
                    </p>
                  </div>
                  <Download
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </a>
              ) : null}
            </div>
          </div>

          {/* Right Column — Accessible Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 backdrop-blur-sm md:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Accessible Visually Hidden Honeypot */}
                <div aria-hidden="true" className="sr-only">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={(event) => handleFieldChange("company", event.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-secondary)] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(event) => handleFieldChange("name", event.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      className={`${inputBaseClass} ${
                        fieldErrors.name
                          ? "border-[var(--status-error-border)] focus:border-[var(--status-error-text)] focus-visible:outline-[var(--status-error-text)]"
                          : "border-[var(--border-subtle)]"
                      }`}
                    />
                    {fieldErrors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                      >
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-secondary)] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(event) => handleFieldChange("email", event.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      className={`${inputBaseClass} ${
                        fieldErrors.email
                          ? "border-[var(--status-error-border)] focus:border-[var(--status-error-text)] focus-visible:outline-[var(--status-error-text)]"
                          : "border-[var(--border-subtle)]"
                      }`}
                    />
                    {fieldErrors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                      >
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-secondary)] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Security research, collaboration, or inquiry"
                    value={values.subject}
                    onChange={(event) => handleFieldChange("subject", event.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                    className={`${inputBaseClass} ${
                      fieldErrors.subject
                        ? "border-[var(--status-error-border)] focus:border-[var(--status-error-text)] focus-visible:outline-[var(--status-error-text)]"
                        : "border-[var(--border-subtle)]"
                    }`}
                  />
                  {fieldErrors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      {fieldErrors.subject}
                    </p>
                  ) : null}
                </div>

                {/* Message */}
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-secondary)] uppercase"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                      {values.message.length} / 2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2000}
                    placeholder="Share a brief overview of what you'd like to discuss..."
                    value={values.message}
                    onChange={(event) => handleFieldChange("message", event.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    className={`${inputBaseClass} resize-y py-3 leading-relaxed ${
                      fieldErrors.message
                        ? "border-[var(--status-error-border)] focus:border-[var(--status-error-text)] focus-visible:outline-[var(--status-error-text)]"
                        : "border-[var(--border-subtle)]"
                    }`}
                  />
                  {fieldErrors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {/* Submit Row */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--cta-bg)] px-7 text-sm font-medium text-[var(--cta-text)] transition-colors duration-200 hover:bg-[var(--cta-hover-bg)] hover:text-[var(--cta-hover-text)] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

                {/* Accessible Status Live Region */}
                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className={feedback.kind === "idle" ? "sr-only" : "pt-1"}
                >
                  {feedback.kind === "success" ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-[var(--badge-success-border)] bg-[var(--badge-success-bg)] p-4 text-sm text-[var(--badge-success-text)]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--badge-success-text)]"
                        aria-hidden="true"
                      />
                      <p>{feedback.message}</p>
                    </div>
                  ) : null}

                  {feedback.kind === "fallback" ? (
                    <div className="space-y-3 rounded-xl border border-[var(--badge-pending-border)] bg-[var(--badge-pending-bg)] p-4 text-sm text-[var(--badge-pending-text)]">
                      <div className="flex items-start gap-2.5">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--badge-pending-text)]"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed">{feedback.message}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--badge-pending-text)] px-5 text-xs font-medium text-[var(--bg-base)] transition-opacity duration-200 hover:opacity-90"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--badge-pending-border)] bg-[var(--bg-input)] px-5 text-xs font-medium text-[var(--badge-pending-text)] transition-colors duration-200 hover:bg-[var(--bg-input-focus)]"
                        >
                          {messageCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-[var(--badge-success-text)]"
                                aria-hidden="true"
                              />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {feedback.kind === "error" ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-4 text-sm text-[var(--status-error-text)]">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-error-text)]"
                        aria-hidden="true"
                      />
                      <p>{feedback.message}</p>
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
