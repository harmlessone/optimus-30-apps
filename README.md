# Optimus 30 Apps

A practical application-development portfolio by **David Adewuyi**, AI Automation and Integration Specialist and founder of **Optimus Solution**.

This repository is intentionally transparent. Release 0.1 contains six functional, browser-based MVPs and twenty-four documented product specifications. The MVPs are not presented as production deployments: they use local browser storage so reviewers can run them without accounts or paid services.

## Run locally

```bash
npm run dev
```

Open `http://localhost:4173`. No dependency installation is required.

```bash
npm test
npm run validate
```

## Release 0.1: functional MVPs

| App | Problem solved | Key capabilities | Status |
|---|---|---|---|
| [OptimusFlow](./apps/optimusflow/) | Client project coordination | Project records, ownership, budgets, deadlines, status filtering and export | Functional MVP |
| [InvoicePilot](./apps/invoicepilot/) | Invoice and payment follow-up | Invoice tracking, due dates, amounts, payment status and export | Functional MVP |
| [ClinicDesk AI](./apps/clinicdesk-ai/) | Appointment request operations | Service requests, scheduling, urgency and appointment status | Functional MVP |
| [FieldOps Mobile](./apps/fieldops-mobile/) | Field job tracking | Mobile-first job records, assignees, priority and completion tracking | Functional MVP |
| [VoiceAgent QA](./apps/voiceagent-qa/) | Voice-agent call review | Call outcomes, transcript notes, QA scoring and issue tracking | Functional MVP |
| [WebhookLab](./apps/webhooklab/) | Webhook testing history | Endpoint records, payload validation, response status and latency tracking | Functional MVP |

Each MVP includes:

- responsive desktop and mobile UI;
- local persistence with resettable demo data;
- create, edit and delete workflows;
- search and status filtering;
- required-field validation;
- CSV export;
- no fabricated integrations or results.

## Product roadmap

| # | App | Category | Status |
|---:|---|---|---|
| 1 | OptimusFlow | Full-stack web | Functional MVP |
| 2 | InvoicePilot | Full-stack web | Functional MVP |
| 3 | LeadRoute CRM | Sales | Specification |
| 4 | ClinicDesk AI | Healthcare operations | Functional MVP |
| 5 | PropertyPulse CRM | Real estate | Specification |
| 6 | HireFlow Onboarding | HR operations | Specification |
| 7 | SupportDesk AI | Customer support | Specification |
| 8 | ContentOps Planner | Marketing operations | Specification |
| 9 | StockRoom Manager | Inventory | Specification |
| 10 | CourseHub | Education | Specification |
| 11 | FieldOps Mobile | Mobile operations | Functional MVP |
| 12 | InspectPro | Mobile inspections | Specification |
| 13 | BookEasy Mobile | Mobile booking | Specification |
| 14 | VoiceTasks | Mobile productivity | Specification |
| 15 | ExpenseSnap | Mobile finance | Specification |
| 16 | EventCheck | Mobile events | Specification |
| 17 | StockScan | Mobile inventory | Specification |
| 18 | CareCall Companion | Mobile care support | Specification |
| 19 | DeliveryProof | Mobile logistics | Specification |
| 20 | HabitSprint | Mobile productivity | Specification |
| 21 | WorkflowWatch | Automation operations | Specification |
| 22 | WebhookLab | Developer tooling | Functional MVP |
| 23 | APIBridge | Integration tooling | Specification |
| 24 | VoiceAgent QA | Voice AI | Functional MVP |
| 25 | InboxClassifier | AI operations | Specification |
| 26 | DocumentRouter | Document automation | Specification |
| 27 | CRM Cleaner | Data operations | Specification |
| 28 | PromptTest Bench | AI evaluation | Specification |
| 29 | Automation Library | Developer portal | Specification |
| 30 | IncidentHub | Reliability operations | Specification |

See [the complete product catalog](./docs/PRODUCT_CATALOG.md) and [production roadmap](./docs/PRODUCTION_ROADMAP.md).

## Architecture

The first release uses dependency-free web standards so every reviewer can run it immediately. A shared application engine in `packages/workspace` supplies the UI shell, validation, local persistence, filtering and export. Each functional app owns its data model and presentation configuration.

Production versions will replace local storage with authenticated APIs and managed databases. The roadmap identifies the security, testing, accessibility, deployment and observability work required before real customer data is introduced.

## Author

David Adewuyi  
Founder, Optimus Solution  
[Website](https://optimusolutions.org) · [LinkedIn](https://www.linkedin.com/in/david-adewuyi-269b8a382)
