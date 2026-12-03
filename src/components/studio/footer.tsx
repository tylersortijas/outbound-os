import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__block">
          <div className="foot__brand">
            <a className="brand" href="#top"><svg aria-hidden="true"><use href="#i-mark" /></svg>OutboundOS</a>
            <p>Custom software, AI systems and automation for service businesses. Designed, built and run in-house.</p>
          </div>
          <div><small>Sheet index</small>
            <ul><li><a href="#services">S-100 Services</a></li><li><a href="#workforce">P-200 AI Workforce</a></li><li><a href="#process">R-300 Process</a></li><li><a href="#engagements">E-400 Pricing</a></li></ul></div>
          <div><small className="foot__spacer">&nbsp;</small>
            <ul><li><a href="#notes">G-500 General notes</a></li><li><a href="#faq">Q-600 FAQ</a></li><li><a href="#contact">C-700 Contact</a></li></ul></div>
          <div><small>Contact</small>
            <ul><li><a href={`mailto:${CONTACT_EMAIL}`}>Email</a></li><li><a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a call</a></li></ul></div>
          <div className="foot__meta"><div><small>Drawn by</small><b>F. Roncalli</b></div><div><small>Rev</small><b>D · 2026</b></div></div>
        </div>
        <div className="foot__legal"><span>© 2026 OutboundOS</span><span>Scale: not to scale</span></div>
      </div>
    </footer>
  );
}
