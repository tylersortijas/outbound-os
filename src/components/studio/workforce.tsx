export function Workforce() {
  return (
    <section className="sheet field flagship" id="workforce">
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>Our flagship product: an AI workforce for home services.</h2>
            <p className="lede">Built first for HVAC, plumbing and electrical shops. Each AI employee owns one job and reads the Business Brain, a single record of how your business runs, before it acts.</p>
          </div>
          <div className="sheet__id"><b>P-200</b>Product sheet</div>
        </div>

        <div className="flagship__grid">
          <div>
            <div className="crew">
              <div className="crew__group"><span>Front Office</span><span>Live from day one</span></div>
              <div className="crew__item"><strong>AI Receptionist</strong><em>Calls</em><span>Answers every call in your company&apos;s voice, quotes from your pricebook and books the job.</span></div>
              <div className="crew__item"><strong>AI Follow-up Specialist</strong><em>Leads</em><span>Texts back missed calls in seconds and follows every unbooked lead until it books or opts out.</span></div>
              <div className="crew__item"><strong>AI Review Manager</strong><em>Reviews</em><span>Requests a review after every job and routes unhappy customers to you first.</span></div>
              <div className="crew__group"><span>Full Workforce</span><span>Add as you grow</span></div>
              <div className="crew__item"><strong>Office Manager · Scheduling &amp; Dispatch</strong><em>Admin</em><span>Keeps records in order and routes jobs against your crews&apos; calendars.</span></div>
              <div className="crew__item"><strong>Estimator · Collections</strong><em>Money</em><span>Drafts estimates for your one-tap approval and follows up on unpaid invoices.</span></div>
            </div>
            <a className="callout" href="#top"><span className="balloon">2</span><span className="leader" aria-hidden="true"></span>Detail: the Business Brain on sheet A-001</a>
          </div>

          <div>
            <div className="console" aria-label="Example trace: the AI Receptionist checks the Business Brain before booking">
              <div className="console__bar"><span>trace · receptionist · arctic air (demo)</span><button type="button" id="replay"><svg aria-hidden="true"><use href="#i-replay" /></svg>Replay call</button></div>
              <div className="console__body" id="console"><span className="console__line"><span className="c">&gt; receptionist.answer(incoming_call)</span></span><span className="console__line dim">  reading the Business Brain before acting…</span><span className="console__line">&nbsp;</span><span className="console__line"><span className="c">&gt; brain.service_area(</span><span className="n">&quot;75034&quot;</span><span className="c">)</span></span><span className="console__line ok">  ✓ in zone · Zone A</span><span className="console__line"><span className="c">&gt; brain.pricebook(</span><span className="n">&quot;ac_diagnostic&quot;</span><span className="c">)</span></span><span className="console__line ok">  ✓ $189 · credited toward the repair</span><span className="console__line"><span className="c">&gt; brain.hours(now)</span></span><span className="console__line ok">  ✓ after-hours rule · on-call tech: Marcus</span><span className="console__line">&nbsp;</span><span className="console__line"><span className="c">&gt; calendar.book(</span><span className="n">&quot;Tue 08:00&quot;</span><span className="c">, truck=2)</span></span><span className="console__line ok">  ✓ booked · confirmation texted</span><span className="console__line dim">  logged · reversible · undo available</span><span className="console__caret" aria-hidden="true"></span></div>
            </div>
            <div className="dimline" style={{ marginTop: "22px" }} aria-hidden="true"><span>Read before every action</span></div>
            <div className="brain" style={{ marginTop: "12px" }} aria-label="What the Business Brain holds">
              <div><small>Record</small><strong>Services &amp; pricebook</strong></div>
              <div><small>Record</small><strong>Service area &amp; zones</strong></div>
              <div><small>Record</small><strong>Hours &amp; after-hours</strong></div>
              <div><small>Record</small><strong>Team, trucks, calendars</strong></div>
              <div><small>Record</small><strong>Policies &amp; FAQs</strong></div>
              <div><small>Record</small><strong>Escalation rules</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
