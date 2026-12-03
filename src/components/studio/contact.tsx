import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/site";
import { ContactForm } from "./contact-form";
import { Roll } from "./roll";

const POINTS = [
  "Walk through how the work happens today",
  "See the AI Receptionist handle a live call",
  "Leave with a first sketch of the system",
];

export function Contact() {
  return (
    <section className="sheet field contact" id="contact">
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>Bring us the problem. We&apos;ll draw the system.</h2>
            <p className="lede">A 30-minute call, no commitment. Tell us what eats your team&apos;s week and we&apos;ll sketch what software could take it off their plate.</p>
          </div>
          <div className="sheet__id"><b>C-700</b>Start a drawing</div>
        </div>
        <div className="contact__grid">
          <div>
            <ul className="contact__list">
              {POINTS.map((p) => (
                <li key={p}><svg aria-hidden="true"><use href="#i-check" /></svg>{p}</li>
              ))}
            </ul>
            <a className="btn btn--primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Roll>Book a 30-min call</Roll><svg aria-hidden="true"><use href="#i-arrow" /></svg>
            </a>
            <p className="contact__mail">Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
