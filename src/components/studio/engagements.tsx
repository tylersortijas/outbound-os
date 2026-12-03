import { CALENDLY_URL } from "@/lib/site";
import { Roll } from "./roll";
import { Draft } from "./draft";

export function Engagements() {
  return (
    <section className="sheet" id="engagements">
      <span className="crop crop--tl"></span><span className="crop crop--tr"></span>
      <div className="wrap">
        <div className="sheet__head">
          <div>
            <h2>Priced against the hire you&apos;d make anyway.</h2>
            <p className="lede">A one-time build plus a flat monthly to run it. A front-desk hire runs $3,000–4,000 a month and still misses calls after five.</p>
          </div>
          <div className="sheet__id"><b>E-400</b>Engagements</div>
        </div>

        <div className="plans">
          <article className="plan">
            <h3>Custom build</h3>
            <p className="plan__tagline">Software scoped to one problem: an agent, a tool, an integration or an app.</p>
            <div className="plan__price"><div className="dimline"><span>Build · one-time</span></div><strong>Fixed quote</strong></div>
            <div className="plan__setup plan__setup--text">After a scoping call <Draft>Draft · confirm</Draft></div>
            <ul>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Written scope and system drawing</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Design sign-off before build</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Build, test and launch</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Optional run &amp; maintain plan</li>
            </ul>
            <a className="btn btn--ghost" href="#contact"><Roll>Describe your project</Roll></a>
            <div className="plan__strip"><div><small>Sheet</small><b className="mono">E-401</b></div><div><small>For</small><b>Any business</b></div><div><small>Rev</small><b className="mono">D</b></div></div>
          </article>
          <article className="plan plan--field">
            <h3>AI Front Office</h3>
            <p className="plan__tagline">Receptionist, follow-up and reviews, staffed around the clock.</p>
            <div className="plan__price"><div className="dimline"><span>Run · monthly</span></div><strong>$1,200–1,800</strong><span>/mo</span></div>
            <div className="plan__setup">+ $3,000–4,000 one-time build</div>
            <ul>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Receptionist, Follow-up &amp; Review Manager</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Business Brain build &amp; onboarding</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>CRM &amp; phone integration</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Human escalation rules</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Monthly report, fully managed</li>
            </ul>
            <a className="btn btn--primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"><Roll>Book a demo</Roll><svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <div className="plan__strip"><div><small>Sheet</small><b className="mono">E-402</b></div><div><small>For</small><b>Home services</b></div><div><small>Rev</small><b className="mono">D</b></div></div>
          </article>
          <article className="plan">
            <h3>AI Full Workforce</h3>
            <p className="plan__tagline">An entire office team for the cost of a single hire.</p>
            <div className="plan__price"><div className="dimline"><span>Run · monthly</span></div><strong>$3,000–4,500</strong><span>/mo</span></div>
            <div className="plan__setup">+ $6,000–9,000 one-time build</div>
            <ul>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Everything in Front Office</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Office Manager, Scheduling &amp; Dispatch</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Estimator (with your approval)</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Collections</li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg>Priority support, quarterly reviews</li>
            </ul>
            <a className="btn btn--ghost" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"><Roll>Book a demo</Roll></a>
            <div className="plan__strip"><div><small>Sheet</small><b className="mono">E-403</b></div><div><small>For</small><b>Home services</b></div><div><small>Rev</small><b className="mono">D</b></div></div>
          </article>
        </div>
        <p className="plans-note">Multi-location or 50+ employees: custom quote.</p>
      </div>
    </section>
  );
}
