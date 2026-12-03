"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { CONTACT_EMAIL } from "@/lib/site";

const PROJECT_TYPES = [
  "Not sure yet",
  "AI agents & voice",
  "Workflow automation",
  "Internal tool",
  "Website or web app",
  "Integrations",
  "AI Workforce (home services)",
] as const;

const SEND_FAILED = `We couldn't send your note. Check your connection and try again, or email ${CONTACT_EMAIL}.`;

type Status = "idle" | "sending" | "done" | "error";
type Errors = { name?: string; email?: string; message?: string };

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", company: "", type: PROJECT_TYPES[0] as string, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [alertText, setAlertText] = useState("");
  const [sentTo, setSentTo] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  useEffect(() => {
    if (status !== "done" || !doneRef.current) return;
    doneRef.current.focus();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) animate(doneRef.current, { opacity: [0, 1], y: [12, 0] }, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
  }, [status]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    const next: Errors = {};
    if (!name) next.name = "Enter your name so we know who to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email like jane@company.com.";
    if (!message) next.message = "Tell us in a sentence or two what the software should do.";
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.email) return emailRef.current?.focus();
    if (next.message) return messageRef.current?.focus();

    setStatus("sending");
    setAlertText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company: values.company.trim(), type: values.type, message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        console.error("Contact form: /api/contact responded", res.status, data);
        setAlertText(typeof data.error === "string" && res.status !== 500 ? data.error : SEND_FAILED);
        setStatus("error");
        return;
      }
      setSentTo(email);
      setStatus("done");
    } catch (err) {
      console.error("Contact form: request failed", err);
      setAlertText(SEND_FAILED);
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <div className="form">
      <div className="form__head"><span>Project note</span><span>Replies by email</span></div>

      {status !== "done" && (
        <form className="form__body" id="form" noValidate onSubmit={onSubmit}>
          <div className={`fld${errors.name ? " has-error" : ""}`}>
            <label htmlFor="f-name">Name</label>
            <input
              id="f-name" name="name" autoComplete="name" required placeholder="e.g. Jane Ortiz"
              ref={nameRef} value={values.name} onChange={set("name")}
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "e-name" : undefined}
            />
            <span className="fld__err" id="e-name">{errors.name}</span>
          </div>
          <div className={`fld${errors.email ? " has-error" : ""}`}>
            <label htmlFor="f-email">Email</label>
            <input
              id="f-email" name="email" type="email" autoComplete="email" required placeholder="e.g. jane@company.com"
              ref={emailRef} value={values.email} onChange={set("email")}
              aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "e-email" : undefined}
            />
            <span className="fld__err" id="e-email">{errors.email}</span>
          </div>
          <div className="fld">
            <label htmlFor="f-company">Company <span>(optional)</span></label>
            <input id="f-company" name="company" autoComplete="organization" placeholder="e.g. Ortiz Plumbing" value={values.company} onChange={set("company")} />
          </div>
          <div className="fld">
            <label htmlFor="f-type">Looking for</label>
            <select id="f-type" name="type" value={values.type} onChange={set("type")}>
              {PROJECT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className={`fld fld--full${errors.message ? " has-error" : ""}`}>
            <label htmlFor="f-msg">What should the software do?</label>
            <textarea
              id="f-msg" name="message" required placeholder="e.g. We lose calls after 5pm and our office manager re-types every job into QuickBooks…"
              ref={messageRef} value={values.message} onChange={set("message")}
              aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "e-msg" : undefined}
            ></textarea>
            <span className="fld__err" id="e-msg">{errors.message}</span>
          </div>
          <div className={`form__alert${status === "error" ? " on" : ""}`} id="formAlert" role="alert">{alertText}</div>
          <div className="form__foot">
            <p>We only use this to reply to you.</p>
            <button className={`btn btn--primary${sending ? " is-sending" : ""}`} type="submit" id="submitBtn" disabled={sending}>
              <span className="spin" aria-hidden="true"></span>
              <span className="lbl">{sending ? "Sending…" : "Send project note"}</span>
            </button>
          </div>
        </form>
      )}

      {status === "done" && (
        <div className="form__done on" id="formDone" role="status" tabIndex={-1} ref={doneRef}>
          <svg aria-hidden="true"><use href="#i-check" /></svg>
          <h3>Note received.</h3>
          <p>We&apos;ll reply to <strong id="doneEmail">{sentTo}</strong> by email. If it&apos;s urgent, book a call and we&apos;ll talk this week.</p>
        </div>
      )}
    </div>
  );
}
