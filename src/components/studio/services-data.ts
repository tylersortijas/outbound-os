export interface Service {
  panelId: string;
  id: string;
  name: string;
  desc: string;
  stack: string;
  deliverables: string[];
  example: string;
}

export const SERVICES: Service[] = [
  {
    "panelId": "svc1",
    "id": "S-101",
    "name": "AI agents & voice",
    "desc": "Agents that answer calls and texts in your company's voice, working from your facts.",
    "stack": "Vapi · Twilio · LLMs",
    "deliverables": [
      "Voice receptionist",
      "SMS follow-up agent",
      "Escalation rules",
      "Audit log with undo"
    ],
    "example": "Example: an AI receptionist that answers after-hours calls, quotes from your pricebook and books the slot on your calendar."
  },
  {
    "panelId": "svc2",
    "id": "S-102",
    "name": "Workflow automation",
    "desc": "The repetitive office work (reminders, follow-ups, data entry) handled by systems that run on their own.",
    "stack": "Lambda · queues · webhooks",
    "deliverables": [
      "Process map",
      "Event-driven jobs",
      "Failure alerts",
      "Run history"
    ],
    "example": "Example: missed-call text-back, a review request after every completed job, and invoice reminders on a schedule."
  },
  {
    "panelId": "svc3",
    "id": "S-103",
    "name": "Internal tools",
    "desc": "The admin panel, job board or report your team actually needs, instead of five spreadsheets.",
    "stack": "Next.js · DynamoDB",
    "deliverables": [
      "Screen designs",
      "Role-based access",
      "Real-time updates",
      "Exports"
    ],
    "example": "Example: a dispatch board that shows every truck, job and open estimate on one screen."
  },
  {
    "panelId": "svc4",
    "id": "S-104",
    "name": "Websites & web apps",
    "desc": "Fast marketing sites and customer-facing apps, designed and engineered in-house.",
    "stack": "Next.js · Vercel",
    "deliverables": [
      "Design system",
      "Responsive build",
      "Forms routed to your inbox",
      "Analytics"
    ],
    "example": "Example: a site that loads fast on a phone between jobs and sends every inquiry to the right person."
  },
  {
    "panelId": "svc5",
    "id": "S-105",
    "name": "Integrations & data",
    "desc": "Connect the platforms you already pay for so data moves without copy and paste.",
    "stack": "Jobber · HCP · ServiceTitan",
    "deliverables": [
      "Provider adapters",
      "Sync jobs",
      "Data model",
      "Error handling"
    ],
    "example": "Example: new jobs in your field-service platform sync to the calendar and billing without anyone re-typing them."
  },
  {
    "panelId": "svc6",
    "id": "S-106",
    "name": "Run & maintain",
    "desc": "We host, monitor and improve what we build. One team stays accountable after launch.",
    "stack": "Terraform · monitoring",
    "deliverables": [
      "Hosting",
      "Monitoring & alerts",
      "Fixes and updates",
      "Change log"
    ],
    "example": "Example: monthly improvements to a live system, with every change written down and reversible."
  }
];
