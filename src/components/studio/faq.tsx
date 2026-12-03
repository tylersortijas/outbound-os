export function Faq() {
  return (
    <section className="sheet faq" id="faq">
      <span className="crop crop--tl"></span><span className="crop crop--tr"></span>
      <div className="wrap faq__grid">
        <div>
          <h2>Questions owners ask first.</h2>
          <p className="lede">Anything else, ask on the call.</p>
        </div>
        <div>
          <details>
            <summary>What kinds of businesses do you work with?<span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span></summary>
            <p>Businesses that run on people and phones rather than software teams. Most of our work today is with HVAC, plumbing and electrical companies; the same approach fits any service business.</p>
          </details>
          <details>
            <summary>Do I have to learn or manage new software?<span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span></summary>
            <p>No. We host, monitor and maintain what we build. You get a report on what it did and a person to call when you want something changed.</p>
          </details>
          <details>
            <summary>Will this replace the tools we already use?<span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span></summary>
            <p>Usually not. We integrate with what you already run, such as Jobber, Housecall Pro, ServiceTitan, Google Calendar and Stripe, and build around it.</p>
          </details>
          <details>
            <summary>How do you keep AI from making bad decisions?<span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span></summary>
            <p>It works from your Business Brain, hands judgment calls to your team under escalation rules you set, and logs every action so any of them can be undone.</p>
          </details>
          <details>
            <summary>What does a custom project cost?<span className="svc__icon" aria-hidden="true"><svg><use href="#i-plus" /></svg></span></summary>
            <p>AI Workforce plans have published pricing above. Custom builds get a fixed quote once we&apos;ve scoped the problem together on a call.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
