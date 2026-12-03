"use client";

import { useRef, useState } from "react";
import { animate } from "framer-motion";
import { Draft } from "./draft";
import { SERVICES, type Service } from "./services-data";

const EASE = [0.16, 1, 0.3, 1] as const;

function ServiceRow({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    const panel = panelRef.current;
    const body = panel?.firstElementChild as HTMLElement | null;
    if (!panel || !body) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.documentElement.classList.contains("js") && !reduce) {
      const from = panel.offsetHeight;
      animate(panel, { height: next ? [from, body.offsetHeight] : [from, 0] }, { duration: 0.55, ease: EASE }).then(() => {
        if (next) panel.style.height = "auto";
      });
      animate(
        body,
        { opacity: next ? [0, 1] : [1, 0], y: next ? [-8, 0] : [0, -4] },
        { duration: 0.4, ease: EASE, delay: next ? 0.08 : 0 },
      );
    } else {
      panel.style.height = next ? "auto" : "0px";
    }
  };

  return (
    <div className={`svc${open ? " is-open" : ""}`}>
      <button className="svc__row" type="button" aria-expanded={open} aria-controls={service.panelId} onClick={toggle}>
        <span className="svc__id">{service.id}</span>
        <span className="svc__name">{service.name}</span>
        <span className="svc__desc">{service.desc}</span>
        <span className="svc__stack">{service.stack}</span>
        <span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span>
      </button>
      <div className="svc__panel" id={service.panelId} role="region" aria-label={service.name} ref={panelRef}>
        <div className="svc__body">
          <span className="sp"></span>
          <div>
            <p className="svc__label">Deliverables</p>
            <ul>
              {service.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <p className="svc__example">{service.example}</p>
          <span className="sp"></span>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="sheet" id="services">
      <span className="crop crop--tl"></span><span className="crop crop--tr"></span>
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>One studio for the software behind the work.</h2>
            <p className="lede">We take a problem in your operation, draw the system that fixes it, build it, and keep it running. Most projects combine two or three of these.</p>
          </div>
          <div className="sheet__id"><b>S-100</b>Schedule of services<br /><Draft>Draft copy · confirm</Draft></div>
        </div>

        <div className="dimline dimline--block" aria-hidden="true"><span>Six services · one accountable team</span></div>
        <div className="schedule" id="schedule">
          <div className="schedule__head" aria-hidden="true"><span>Item</span><span>Service</span><span>What it does for you</span><span>Typical stack</span><span></span></div>
          {SERVICES.map((s) => (
            <ServiceRow key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
