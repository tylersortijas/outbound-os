export function Notes() {
  return (
    <section className="sheet notes" id="notes">
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>General notes. They apply to everything we ship.</h2>
          </div>
          <div className="sheet__id"><b>G-500</b>General notes</div>
        </div>
        <div className="notes__grid">
          <ol>
            <li><div><strong>Every action is on the record.</strong><span>Automated actions are logged and can be reversed. You can always see what happened and why.</span></div></li>
            <li><div><strong>Facts before actions.</strong><span>AI works from your services, prices, hours and rules, not from generic guesses.</span></div></li>
            <li><div><strong>People make the judgment calls.</strong><span>Escalation rules are drawn up with you. The system knows its limits.</span></div></li>
            <li><div><strong>No lock-in to one provider.</strong><span>Every outside service sits behind an adapter, so swapping a vendor never means a rewrite.</span></div></li>
            <li><div><strong>Your tools stay.</strong><span>We connect to the platforms you already run instead of asking you to replace them.</span></div></li>
            <li><div><strong>One team, start to finish.</strong><span>The people who draw it build it and run it. No hand-offs between agencies.</span></div></li>
          </ol>
          <div>
            <svg className="stamp" id="stamp" viewBox="0 0 240 240" role="img" aria-label="Stamp: checked, logged, reversible">
              <defs><path id="ring" d="M120 120 m-88 0 a88 88 0 1 1 176 0 a88 88 0 1 1 -176 0" /></defs>
              <circle cx="120" cy="120" r="112" fill="none" stroke="currentColor" strokeWidth="3" />
              <circle cx="120" cy="120" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <text><textPath href="#ring" startOffset="0">CHECKED · LOGGED · REVERSIBLE · </textPath></text>
              <path d="M90 122 l20 20 l42 -46" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
            </svg>
            <p className="stamp-cap">Stamped on every system<br />before it goes live</p>
          </div>
        </div>
      </div>
    </section>
  );
}
