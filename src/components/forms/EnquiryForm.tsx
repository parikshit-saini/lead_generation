"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CircleCheck, Loader2 } from "lucide-react";
import {
  industryOptions, serviceOptions, volumeOptions, stepOneFields, validateEnquiry,
  type Enquiry, type EnquiryErrors,
} from "@/lib/enquiry";
import { site } from "@/content/site";
import styles from "./EnquiryForm.module.scss";

const empty: Enquiry = {
  industry: "", service: "", volume: "", markets: "",
  name: "", email: "", phone: "", company: "", message: "",
  consent: false, intent: "general", website: "",
};

const intentCopy: Record<string, { title: string; button: string }> = {
  quote: { title: "Get a free quote", button: "Request my quote" },
  sample: { title: "Request a redacted lead sample", button: "Request my sample" },
  call: { title: "Talk to our team", button: "Request a call" },
  general: { title: "Tell us about your goals", button: "Send enquiry" },
};

/** Two-step enquiry form: qualify first (low friction), contact details second. */
export default function EnquiryForm() {
  const params = useSearchParams();
  const [data, setData] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Prefill from links like /contact?intent=sample&industry=Insurance
  useEffect(() => {
    const intent = params.get("intent");
    const industry = params.get("industry");
    const service = params.get("service");
    setData((d) => ({
      ...d,
      intent: intent && intent in intentCopy ? intent : d.intent,
      industry: industryOptions.find((o) => o === industry) ?? d.industry,
      service: serviceOptions.find((o) => o.toLowerCase() === service?.toLowerCase()) ?? d.service,
      message: params.get("model") ? `Interested in: ${params.get("model")}` : d.message,
    }));
  }, [params]);

  const copy = intentCopy[data.intent] ?? intentCopy.general;

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const focusFirstError = (errs: EnquiryErrors) => {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus());
  };

  const next = () => {
    const errs = validateEnquiry(data, stepOneFields);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    setStep(2);
    requestAnimationFrame(() => document.getElementById("f-name")?.focus());
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) return next();
    const errs = validateEnquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      if (stepOneFields.some((f) => errs[f])) setStep(1);
      return focusFirstError(errs);
    }
    setStatus("sending");
    setServerMsg("");
    try {
      // Static hosting (e.g. GitHub Pages) has no API routes: post straight to Formspree when configured.
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
      const { website, ...fields } = data;
      const res = formspreeId
        ? await fetch(`https://formspree.io/f/${formspreeId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              ...fields,
              _gotcha: website ?? "",
              _replyto: fields.email,
              _subject: `New enquiry from ${fields.name} (${fields.company})`,
            }),
          })
        : await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: EnquiryErrors; message?: string };
      if (!res.ok || !json.ok) {
        if (json.errors && !Array.isArray(json.errors)) setErrors(json.errors);
        setServerMsg(json.message ?? "Something went wrong. Please try again or email us directly.");
        setStatus("error");
        return;
      }
      setStatus("done");
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch {
      setServerMsg("We couldn't reach the server. Please check your connection or email us directly.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className={styles.card}>
        <div className={styles.done}>
          <span className={styles.doneIcon}>
            <CircleCheck size={28} aria-hidden="true" />
          </span>
          <h2 ref={headingRef} tabIndex={-1} className="display-3">
            Thanks, {data.name.split(" ")[0]}. We&apos;ve got it.
          </h2>
          <p className="text-muted-q">
            A specialist will review your details and reply to <strong className="text-ink">{data.email}</strong>{" "}
            {site.contact.responseTime}. In the meantime, you might find these useful:
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center mt-3">
            <Link href="/lead-quality" className="q-btn q-btn--secondary q-btn--sm">
              Our quality standards
            </Link>
            <Link href="/how-it-works" className="q-btn q-btn--secondary q-btn--sm">
              How onboarding works
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const err = (k: keyof Enquiry) =>
    errors[k] ? (
      <p id={`e-${k}`} className={styles.error}>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Enquiry) => ({
    id: `f-${k}`,
    "aria-invalid": Boolean(errors[k]) || undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form className={styles.card} onSubmit={submit} noValidate aria-labelledby="form-title">
      <div className={styles.head}>
        <h2 id="form-title" className={styles.title}>
          {copy.title}
        </h2>
        <div className={styles.progress} aria-label={`Step ${step} of 2`}>
          <span className={styles.progressBar} style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>
        <p className={styles.stepLabel}>
          Step {step} of 2 · {step === 1 ? "Your program" : "Your details"}
        </p>
      </div>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="f-website">Website</label>
        <input id="f-website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.fieldset
            key="s1"
            className={styles.fields}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            <legend className="visually-hidden">Your program</legend>
            <div className={styles.field}>
              <span className={styles.label} id="l-industry">
                Your industry <em>*</em>
              </span>
              <div className={styles.options} role="radiogroup" aria-labelledby="l-industry" aria-describedby={errors.industry ? "e-industry" : undefined}>
                {industryOptions.map((o, i) => (
                  <label key={o} className={`${styles.option} ${data.industry === o ? styles.optionOn : ""}`}>
                    <input
                      type="radio"
                      name="industry"
                      id={i === 0 ? "f-industry" : undefined}
                      value={o}
                      checked={data.industry === o}
                      onChange={() => set("industry", o)}
                    />
                    {o}
                  </label>
                ))}
              </div>
              {err("industry")}
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-service">
                    Service of interest <em>*</em>
                  </label>
                  <select className={styles.input} {...a11y("service")} value={data.service} onChange={(e) => set("service", e.target.value)}>
                    <option value="">Select…</option>
                    {serviceOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  {err("service")}
                </div>
              </div>
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-volume">
                    Leads needed <em>*</em>
                  </label>
                  <select className={styles.input} {...a11y("volume")} value={data.volume} onChange={(e) => set("volume", e.target.value)}>
                    <option value="">Select…</option>
                    {volumeOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  {err("volume")}
                </div>
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="f-markets">
                Target markets <span className={styles.opt}>(optional)</span>
              </label>
              <input
                className={styles.input}
                {...a11y("markets")}
                placeholder="e.g. Texas and Florida, or UK nationwide"
                value={data.markets}
                onChange={(e) => set("markets", e.target.value)}
              />
              {err("markets")}
            </div>

            <button type="submit" className="q-btn q-btn--primary q-btn--block">
              Continue <ArrowRight size={17} aria-hidden="true" />
            </button>
          </motion.fieldset>
        ) : (
          <motion.fieldset
            key="s2"
            className={styles.fields}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.25 }}
          >
            <legend className="visually-hidden">Your details</legend>
            <div className="row g-3">
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-name">
                    Full name <em>*</em>
                  </label>
                  <input className={styles.input} {...a11y("name")} autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
                  {err("name")}
                </div>
              </div>
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-company">
                    Company <em>*</em>
                  </label>
                  <input className={styles.input} {...a11y("company")} autoComplete="organization" value={data.company} onChange={(e) => set("company", e.target.value)} />
                  {err("company")}
                </div>
              </div>
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-email">
                    Work email <em>*</em>
                  </label>
                  <input className={styles.input} {...a11y("email")} type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
                  {err("email")}
                </div>
              </div>
              <div className="col-md-6">
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="f-phone">
                    Phone <span className={styles.opt}>(optional)</span>
                  </label>
                  <input className={styles.input} {...a11y("phone")} type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
                  {err("phone")}
                </div>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="f-message">
                Anything else we should know? <span className={styles.opt}>(optional)</span>
              </label>
              <textarea
                className={styles.input}
                {...a11y("message")}
                rows={4}
                placeholder="Current lead sources, what's not working, ideal start date…"
                value={data.message}
                onChange={(e) => set("message", e.target.value)}
              />
              {err("message")}
            </div>

            <div className={styles.field}>
              <label className={styles.check}>
                <input type="checkbox" {...a11y("consent")} checked={data.consent} onChange={(e) => set("consent", e.target.checked)} />
                <span>
                  I agree that {site.name} may contact me about this enquiry, as described in the{" "}
                  <Link href="/privacy">privacy policy</Link>.
                </span>
              </label>
              {err("consent")}
            </div>

            {status === "error" && (
              <p className={styles.serverError} role="alert">
                {serverMsg}
              </p>
            )}

            <div className="d-flex gap-2">
              <button type="button" className="q-btn q-btn--secondary" onClick={() => setStep(1)} aria-label="Back to step 1">
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button type="submit" className="q-btn q-btn--primary flex-grow-1" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <Loader2 size={17} className={styles.spin} aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    {copy.button} <ArrowRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </motion.fieldset>
        )}
      </AnimatePresence>
      <p className={styles.assure}>No obligation · We never share your details</p>
      <div aria-live="polite" className="visually-hidden">
        {status === "sending" ? "Sending your enquiry" : ""}
      </div>
    </form>
  );
}
