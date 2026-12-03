import { CALENDLY_URL } from "@/lib/site";
import { Roll } from "./roll";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid">
        <div className="hero__copy">
          <h1 aria-label="We build the software your business runs on.">
            <span className="ln" aria-hidden="true"><span>We build the</span></span>
            <span className="ln" aria-hidden="true"><span>software your</span></span>
            <span className="ln" aria-hidden="true"><span>business <em>runs on.</em></span></span>
          </h1>
          <p className="hero__sub">OutboundOS is a software studio for service businesses. We design, build and run custom software and AI systems, from agents that answer your phones to the tools your office uses every day.</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"><Roll>Book a 30-min call</Roll><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a className="btn btn--ghost" href="#services"><Roll>See what we build</Roll></a>
          </div>
          <div className="hero__meta"><span><i></i>Designed, built &amp; run in-house</span><span><i></i>AWS serverless + Next.js</span></div>
        </div>

        <figure className="hero__field field" style={{ margin: 0 }}>
          <p className="demo-note">Drawing A-001 · a system we run</p>
          <div className="diagram-wrap" id="diagramWrap">
            <svg className="diagram" id="diagram" viewBox="0 0 760 600" role="img" aria-labelledby="dgTitle dgDesc">
              <title id="dgTitle">AI Receptionist system architecture</title>
              <desc id="dgDesc">An inbound call reaches a voice agent, passes through an API gateway to a worker function, which reads the Business Brain database, books a calendar slot, texts the customer a confirmation, and writes every action to an audit log.</desc>
              <defs>
                <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path className="arrow" d="M0 1 L10 5 L0 9 z" /></marker>
                <marker id="dt" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M2 8 L8 2" stroke="currentColor" style={{ stroke: "var(--field-line)" }} strokeWidth="1.4" /></marker>
              </defs>

              {/* dimension line: end to end */}
              <g className="fade dimg">
                <path className="dim" d="M40 22 V36 M720 22 V36" />
                <path className="dim" d="M40 29 H720" markerStart="url(#dt)" markerEnd="url(#dt)" />
                <rect x="290" y="21" width="180" height="16" style={{ fill: "var(--field)" }} />
                <text className="dim-t" x="380" y="33" textAnchor="middle">One call, end to end</text>
              </g>
              <g className="fade dimg">
                <path className="dim" d="M734 368 H748 M734 544 H748" />
                <path className="dim" d="M741 368 V544" markerStart="url(#dt)" markerEnd="url(#dt)" />
              </g>

              {/* edges */}
              <path className="edge draw" id="e-ab" pathLength="1" d="M208 92 H296" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-bc" pathLength="1" d="M396 128 V212" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-cd" pathLength="1" d="M496 248 H552" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-de" pathLength="1" d="M636 284 V368" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-df" pathLength="1" d="M584 284 V330 H420 V368" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-fg" pathLength="1" d="M296 404 H208" markerEnd="url(#ah)" />
              <path className="edge edge--return draw" id="e-ga" pathLength="1" d="M124 368 V128" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-fh" pathLength="1" d="M372 440 V472" markerEnd="url(#ah)" />
              <path className="edge draw" id="e-eh" pathLength="1" d="M552 508 H496" markerEnd="url(#ah)" />

              {/* nodes */}
              <g className="node" id="n-a"><rect className="draw" pathLength="1" x="40" y="56" width="168" height="72" /><g className="fade"><text className="t" x="56" y="86">Inbound call</text><text className="s" x="56" y="108">(214) 555-0143</text></g></g>
              <g className="node" id="n-b"><rect className="draw" pathLength="1" x="296" y="56" width="200" height="72" /><g className="fade"><text className="t" x="312" y="86">Voice agent</text><text className="s" x="312" y="108">Vapi · ElevenLabs</text></g></g>
              <g className="node" id="n-c"><rect className="draw" pathLength="1" x="296" y="212" width="200" height="72" /><g className="fade"><text className="t" x="312" y="242">API Gateway</text><text className="s" x="312" y="264">REST + WebSocket</text></g></g>
              <g className="node" id="n-d"><rect className="draw" pathLength="1" x="552" y="212" width="168" height="72" /><g className="fade"><text className="t" x="568" y="242">Worker</text><text className="s" x="568" y="264">AWS Lambda</text></g></g>
              <g className="node" id="n-e"><rect className="draw" pathLength="1" x="552" y="368" width="168" height="176" />
                <g className="fade">
                  <text className="t" x="568" y="396">Business Brain</text><text className="s" x="568" y="416">DynamoDB</text>
                  <path className="rl" d="M568 430 H704 M568 456 H704 M568 482 H704 M568 508 H704" />
                  <text className="r" x="568" y="447">Pricebook</text><text className="r" x="568" y="473">Service area</text><text className="r" x="568" y="499">Hours · on-call</text><text className="r" x="568" y="525">Escalation</text>
                </g>
              </g>
              <g className="node" id="n-f"><rect className="draw" pathLength="1" x="296" y="368" width="200" height="72" /><g className="fade"><text className="t" x="312" y="398">Calendar</text><text className="s" x="312" y="420">book_appointment()</text></g></g>
              <g className="node" id="n-g"><rect className="draw" pathLength="1" x="40" y="368" width="168" height="72" /><g className="fade"><text className="t" x="56" y="398">SMS</text><text className="s" x="56" y="420">send_sms() · Twilio</text></g></g>
              <g className="node" id="n-h"><rect className="draw" pathLength="1" x="296" y="472" width="200" height="72" /><g className="fade"><text className="t" x="312" y="502">Audit log</text><text className="s" x="312" y="524">logged · reversible</text></g></g>

              {/* callout tags */}
              <g className="tag fade"><circle cx="40" cy="56" r="11" /><text x="40" y="56">1</text></g>
              <g className="tag fade"><circle cx="720" cy="368" r="11" /><text x="720" y="368">2</text></g>
              <g className="tag fade"><circle cx="296" cy="472" r="11" /><text x="296" y="472">3</text></g>

              <circle className="packet" id="packet" r="6" cx="208" cy="92" opacity="0" />
            </svg>
            <div className="xhair" aria-hidden="true"><i className="h"></i><i className="v"></i></div>
          </div>
          <div className="titleblock" aria-live="polite">
            <div><small>Project</small><strong>AI Receptionist</strong></div>
            <div><small>Client</small><strong>Arctic Air (demo)</strong></div>
            <div className="tb-status"><small>Status</small><strong className="mono" id="tbStatus"><span className="status-dot" aria-hidden="true"></span><span id="tbStatusText">Drawing system…</span></strong></div>
            <div><small>Sheet / Rev</small><strong className="mono">A-001 / C</strong></div>
            <div className="tb-xy"><small>Cursor</small><strong className="mono" id="tbXY">X —&nbsp; Y —</strong></div>
          </div>
        </figure>
      </div>
    </section>
  );
}
