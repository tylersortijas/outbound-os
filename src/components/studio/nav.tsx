"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CALENDLY_URL, NAV_LINKS } from "@/lib/site";
import { Roll } from "./roll";

type Theme = "light" | "dark";

const THEME_KEY = "oos-theme";

// The theme lives on <html data-theme>, set before paint by the inline script in layout.tsx.
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
const getServerTheme = (): Theme => "light";

function applyTheme(next: Theme) {
  const root = document.documentElement;
  if (next === root.getAttribute("data-theme")) return;
  const apply = () => root.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Private mode or blocked storage: the choice just won't persist.
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !reduce) document.startViewTransition(apply);
  else apply();
}

export function Nav() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a className="sr" href="#main">Skip to content</a>

      <header className="nav">
        <div className="wrap nav__row">
          <a className="brand" href="#top" aria-label="OutboundOS home">
            <svg aria-hidden="true"><use href="#i-mark" /></svg>OutboundOS
          </a>
          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="nav__right">
            <div className="mode" role="group" aria-label="Color mode">
              <button type="button" aria-pressed={theme === "light"} onClick={() => applyTheme("light")}>
                <svg aria-hidden="true"><use href="#i-sun" /></svg><span className="lbl">Blueline</span>
              </button>
              <button type="button" aria-pressed={theme === "dark"} onClick={() => applyTheme("dark")}>
                <svg aria-hidden="true"><use href="#i-moon" /></svg><span className="lbl">Blueprint</span>
              </button>
            </div>
            <a className="btn btn--primary btn--sm" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Roll>Book a call</Roll>
            </a>
            <button
              className="btn btn--ghost btn--sm menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="drawer"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
            >
              <svg aria-hidden="true"><use href="#i-menu" /></svg><span className="lbl">Menu</span>
            </button>
          </div>
        </div>
        <div className="progress" aria-hidden="true">
          <div className="progress__bar"></div>
          <div className="progress__tick"></div>
        </div>
      </header>

      <div className={`drawer${open ? " on" : ""}`} id="drawer">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label} <span>{l.code}</span>
          </a>
        ))}
        <a className="btn btn--primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Book a 30-min call
        </a>
      </div>
    </>
  );
}
