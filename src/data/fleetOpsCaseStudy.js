export const fleetOpsCaseStudy = {
  summary: "FleetOps puts the office’s daily plan and the driver’s work in the same system. An office web app brings exceptions into one queue, while a driver PWA accepts reports and requests even when signal drops.",
  users: [
    { role: "Owner", goal: "Know which operational issues still need attention and who handled the previous ones.", workflow: "Escalations, audit history, and administrative controls." },
    { role: "Office staff", goal: "See what needs action today while keeping drivers, vehicles, shifts, and absences in view.", workflow: "An Attention queue for exceptions, plus planning, readiness checks, timesheet approval, and payroll exports." },
    { role: "Driver", goal: "Report an issue or check an upcoming shift without waiting for a phone call or reliable signal.", workflow: "A PWA for shifts, absences, documents, and offline defect reporting." },
  ],
  defectFlow: [
    { title: "Record the defect", detail: "The driver records the issue from the PWA. If the device is offline, the command waits on the device until it can sync." },
    { title: "Surface it to the office", detail: "When the report arrives, it appears in the Attention queue with the vehicle and report details." },
    { title: "Acknowledge or escalate", detail: "Staff can acknowledge the report. An escalation job checks for defects still awaiting acknowledgement." },
    { title: "Follow through in maintenance", detail: "The office tracks the defect in the vehicle’s maintenance workflow, with an audit trail for changes." },
  ],
  requirements: [
    { title: "Offline actions survive a retry", detail: "A driver can submit with no signal. The queued command is replayed once a connection returns, and repeat delivery is handled without recording the same action twice." },
    { title: "Alerts have an owner", detail: "An open defect needs an acknowledgement path and an escalation path. Acknowledged items exit the escalation workflow." },
    { title: "Jobs follow the company’s local day", detail: "A morning digest uses company time. Its delivery is recorded by date so a retry does not send an extra digest." },
  ],
  architecture: [
    { title: "Office web + driver PWA", detail: "Two TypeScript clients share a generated OpenAPI client. The driver app queues commands locally." },
    { title: "Modular ASP.NET Core API", detail: "Fifteen backend modules own their feature rules and expose contracts for cross-module calls." },
    { title: "PostgreSQL", detail: "One database backs the API. Migration, runtime, and retention duties use separate roles." },
  ],
  decisions: [
    { title: "Modular monolith", reason: "One API deployment keeps operations manageable while module contracts give domain rules a clear home.", tradeoff: "Feature modules deploy and scale together. Architecture tests enforce boundaries inside the same process." },
    { title: "Generated API client", reason: "Both frontends use the same typed API contract.", tradeoff: "Contract changes require regenerating and checking in the client." },
    { title: "Offline command queue", reason: "A weak signal should never force a driver to rewrite a report.", tradeoff: "Ordering, retries, and duplicate delivery become part of the application design." },
    { title: "Notification adapters", reason: "Email, push, and SMS can be exercised in demos without contacting real recipients.", tradeoff: "Real delivery needs provider configuration and integration verification." },
    { title: "Separate database roles", reason: "The API, migration runner, and retention process have different responsibilities.", tradeoff: "Deployment must manage each role and its credentials independently." },
    { title: "Retry-safe scheduled jobs", reason: "Digest delivery and escalation can be invoked through jobs without a permanently running worker.", tradeoff: "A scheduler or operator must trigger those jobs." },
  ],
};
