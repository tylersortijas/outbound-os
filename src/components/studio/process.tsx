export function Process() {
  return (
    <section className="sheet" id="process">
      <span className="crop crop--tl"></span><span className="crop crop--tr"></span>
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>Drawn before it&apos;s built. Run after it ships.</h2>
            <p className="lede">Every project moves through the same five revisions. You sign off on the drawing before we write the code.</p>
          </div>
          <div className="sheet__id"><b>R-300</b>Revision table</div>
        </div>

        <div className="revs" id="revs">
          <div className="revs__dim" aria-hidden="true"><span className="revs__rail"></span><span className="revs__fill"></span><span className="revs__lbl">Scope to run</span></div>
          <div className="rtable__head" aria-hidden="true"><span>Rev</span><span>Description</span><span>You receive</span><span>Sign-off</span></div>
          <div className="rev"><svg className="rev__tri" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 2 L32 28 H2 Z" /><text x="17" y="23">A</text></svg><span className="sr">Rev A</span><div className="rev__desc"><h3>Scope</h3><p>We map how the work happens today, where the hours and the missed revenue go, and write down what the software must do.</p></div><div className="rev__cell"><small className="rcell-l">You receive</small>Written scope</div><div className="rev__cell"><small className="rcell-l">Sign-off</small>You approve</div></div>
          <div className="rev"><svg className="rev__tri" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 2 L32 28 H2 Z" /><text x="17" y="23">B</text></svg><span className="sr">Rev B</span><div className="rev__desc"><h3>Draw</h3><p>Architecture, data and screens, drawn up before any code. Nothing moves to build until you approve the drawing.</p></div><div className="rev__cell"><small className="rcell-l">You receive</small>System drawing</div><div className="rev__cell"><small className="rcell-l">Sign-off</small>You approve</div></div>
          <div className="rev"><svg className="rev__tri" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 2 L32 28 H2 Z" /><text x="17" y="23">C</text></svg><span className="sr">Rev C</span><div className="rev__desc"><h3>Build</h3><p>Built in short increments on infrastructure we run every day. You see working software early, not a big reveal at the end.</p></div><div className="rev__cell"><small className="rcell-l">You receive</small>Working increments</div><div className="rev__cell"><small className="rcell-l">Sign-off</small>You review</div></div>
          <div className="rev"><svg className="rev__tri" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 2 L32 28 H2 Z" /><text x="17" y="23">D</text></svg><span className="sr">Rev D</span><div className="rev__desc"><h3>Launch</h3><p>Tested against your real workflows, then switched on with you watching and a rollback ready.</p></div><div className="rev__cell"><small className="rcell-l">You receive</small>Live system</div><div className="rev__cell"><small className="rcell-l">Sign-off</small>You approve</div></div>
          <div className="rev"><svg className="rev__tri" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 2 L32 28 H2 Z" /><text x="17" y="23">E</text></svg><span className="sr">Rev E</span><div className="rev__desc"><h3>Run</h3><p>We host, monitor and improve it. Every automated action is logged and can be reversed.</p></div><div className="rev__cell"><small className="rcell-l">You receive</small>Monthly report</div><div className="rev__cell"><small className="rcell-l">Sign-off</small>Ongoing</div></div>
        </div>
      </div>
    </section>
  );
}
