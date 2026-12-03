export function Parts() {
  return (
    <section className="parts" aria-label="Technology we build on">
      <div className="parts__label">Parts list</div>
      <div className="parts__viewport">
        <div className="parts__track" id="partsTrack">
          <ul>
            <li>AWS Lambda <span>compute</span></li>
            <li>API Gateway <span>REST · WS</span></li>
            <li>DynamoDB <span>data</span></li>
            <li>Terraform <span>infra</span></li>
            <li>Next.js <span>web</span></li>
            <li>Vercel <span>hosting</span></li>
            <li>Vapi <span>voice</span></li>
            <li>ElevenLabs <span>speech</span></li>
            <li>Twilio <span>sms</span></li>
            <li>OpenAI <span>llm</span></li>
            <li>Anthropic <span>llm</span></li>
            <li>Stripe <span>billing</span></li>
            <li>Google Calendar <span>booking</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
