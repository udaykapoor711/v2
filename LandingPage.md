# RoofX Project Overview

> Evidence-based product and design brief for the `swrs-frontend` repository.
> This repository contains the web frontend only. Product behavior that depends
> on the API, billing provider, or external services must be confirmed against
> those systems before it is described as guaranteed.

# Landing Page Brief

- Attention — Powerful headline
- Interest — Problem and solution
- Desire — Benefits and offer
- Trust — Reviews and evidence
- Action — Convert the visitor

## Status Legend

- **Implemented in frontend**: routes, UI, state handling, or API client code are
  present in this repository.
- **Backend-dependent**: the frontend sends or displays data, but the actual
  processing, persistence, authorization, or provider configuration is outside
  this repository.
- **Partial / demo**: a screen or integration is incomplete, uses fallback
  data, or is explicitly labeled as demonstration behavior.
- **Unknown / not evidenced**: this repository does not establish that the
  feature, policy, or capability exists in production.
- **Planned / roadmap unknown**: no confirmed roadmap was found. A route that
  displays a coming-soon page is a placeholder, not a delivery commitment; no
  roadmap items are classified as confirmed planned features in this brief.

## 1. Project Overview

### Introduction, vision, and purpose

RoofX is presented in its in-product legal copy as a "CRM & Field Operations
Platform." The app is built for roofing and related contractor workflows: it
connects customer acquisition and estimating with field scheduling, project
execution, customer updates, and operational administration.

The product vision inferred from the implemented modules is to give a contractor
team one role-aware workspace for moving work from lead to completed job while
keeping office staff, field staff, subcontractors, and homeowners connected.
The repository does not contain a formal product vision statement.

The project is **not a traditional website CMS**. "Content" in the app refers
primarily to business records, proposals, estimate templates, customer
communications, training courses, and related documents - not publishing public
websites or editorial content.

### Core functionality

| Area                      | What the frontend supports                                                                                                                                 | Status                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| CRM and customer pipeline | Retail and insurance leads, customer records, lead tasks, lead details, and project tracking                                                               | Implemented in frontend; records and automation are API-dependent                                      |
| Scheduling and field work | Calendar views for appointments, jobs, tasks, and inspections; job schedules, tasks, checklists, and change orders                                         | Implemented in frontend; API-dependent                                                                 |
| Estimates and proposals   | Proposal creation and viewing, insurance-scope quote details, purchase orders, work orders, customer previews, and digital-signature request screens       | Implemented in frontend; sending, signature capture, and record persistence depend on backend/services |
| Finance                   | Invoices, vendor bills, commissions, payment schedules, and billing-related settings                                                                       | Implemented in frontend; some report areas are placeholders                                            |
| Workforce                 | Employee and subcontractor management, profiles, invitations, and a separate subcontractor experience                                                      | Implemented in frontend; workflows depend on API                                                       |
| Customer-facing portals   | Homeowner proposal/change-order experiences and client views for projects, invoices, schedules, and warranties                                             | Implemented in frontend; public links and data authorization depend on backend                         |
| Learning and training     | Course authoring/management, assessments, mock-call configuration, trainee courses, and trainee assessments                                                | Implemented in frontend; actual training content and assessment behavior depend on API                 |
| Administration            | Company details, roles/permissions, supplier/material/labor catalogs, templates, operational workflow, payment schedules, and subscription/seat management | Implemented in frontend; settings and billing are API-dependent                                        |
| AI assistance             | Roof Copilot / AI chat, contextual CRM requests, action cards, conversation/activity history, attachments, knowledge-source cards, and voice-to-text input | UI and API client implemented; AI runtime/model/tool behavior is backend-dependent                     |
| Lead intelligence         | UI for an AI score, explanation, and recommended action from lead intelligence data                                                                        | API data is mapped/displayed; scoring model and availability are not in this repository                |

### Built-In LMS: A Separate Learning Workspace

RoofX includes a **learning management system (LMS) alongside the CRM**. It is a
distinct product area within the same frontend, not merely a CRM training
record. The routes place staff-facing LMS tools under Resources and provide
separate trainee-facing pages and dashboards.

The LMS features visible in the frontend include:

- **For trainers/content creators:** manage courses, create course content,
  configure assessments, and set up mock-call activities.
- **For trainees:** view a learning dashboard, access courses and course
  details, complete assessments, and participate in mock-call workflows.
- **For the organization:** use the same app shell and permission-aware
  navigation while giving learning tasks their own routes and user experience.

```text
Trainer / content creator
  -> Resources > LMS management
  -> Create or manage courses and assessment/mock-call material
  -> Trainee accesses course and assessment workflows
  -> Results and progress are displayed through LMS/trainee views
```

The frontend supports these screens and workflows; course content, enrollment,
assessment scoring, progress persistence, and feature availability are
backend-dependent. The repository does not establish whether LMS access is
included in every subscription or whether every CRM organization enables it.
For product positioning, present the LMS as an **integrated team-learning
capability**: operational CRM and workforce processes can sit beside structured
employee learning in the same platform. Do not describe mock calls as AI
simulations without verifying their implementation.

### Problems addressed and how the product helps

The modules indicate that the product is designed to address common
contractor-operations problems:

- Work can become fragmented across lead spreadsheets, calendars, estimating
  tools, messages, and accounting workflows. RoofX brings lead, project,
  appointment, proposal, job, and invoice workflows into a shared CRM.
- Office-to-field handoffs can lose context. Job scheduling, inspection
  checklists, work orders, tasks, and role-specific views keep operational
  records connected.
- Homeowners and subcontractors may not have a clear view of next steps. The
  frontend includes dedicated customer/homeowner and subcontractor routes for
  selected project, proposal, change-order, invoice, work-order, and profile
  workflows.
- Repetitive record lookup and follow-up can consume staff time. Roof Copilot / AI
  provides a conversational entry point for selected CRM tasks, while lead
  intelligence data can surface scores and suggested next actions.

These are product-design goals inferred from the software, not measured
customer outcomes. No productivity statistics or customer results are
documented in this repository.

### AI and the product's potential USP

The clearest differentiated capability in the frontend is **Roof Copilot / AI**: an
authenticated, floating CRM assistant that can use page context, stream
responses, return structured business-record cards, and prepare actions for
user review. Lead records can also display AI intelligence supplied by the
backend. The practical proposition is a contractor CRM that combines operating
workflows with an assistant embedded where the work happens - not an AI website
content generator.

Treat this as a product capability, not a verified competitive claim. The
repository does not identify the model provider, quantify benefits, or establish
how broadly the assistant's backend tools are enabled.

## 2. Target Audience

### Primary audiences and ideal customer profiles

| Audience                          | Likely profile                                                                           | Product value visible in the app                                                                                |
| --------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Roofing/contractor business owner | Small or growing organization overseeing pipeline, staff, jobs, and financial operations | Owner dashboard, CRM, reporting, workforce, company settings, role configuration, and plan/seat management      |
| Office or operations manager      | Coordinates appointments, jobs, resources, customer communication, and office staff      | Calendar, work sequence, tasks, proposals, materials, templates, and operational settings                       |
| Sales representative / estimator  | Manages leads, inspections, appointments, quotes, and customer decisions                 | Lead pipeline, lead intelligence display, inspection flows, proposal and quote tools, and assistant entry point |
| Field or project staff            | Needs assigned work, schedules, job context, checklists, and customer/project details    | Staff dashboard, job schedules, tasks, inspections, and project detail routes                                   |
| Subcontractor                     | Receives and completes assigned work, maintains profile, and checks notices              | Separate login/profile, jobs, work orders, and notifications                                                    |
| Homeowner / client                | Reviews project information and makes decisions without using the internal CRM           | Proposal and change-order views, project/job schedule, invoice, warranty, and contact pages                     |
| Trainer / trainee                 | Creates or completes employee learning and assessment workflows                          | Course management, assessments, mock-call configuration, trainee dashboard, and course/assessment pages         |

The repository does not define a minimum company size, geography, supported
trades beyond the roofing emphasis, or a validated ICP. "Roofing and related
contractors" is the safest initial positioning; confirm broader applicability
with product leadership.

### User pain points and use cases

- **Owner:** wants visibility into pipeline, active projects, staffing, and
  financial operations without stitching together disconnected tools.
- **Operations manager:** needs to schedule visits and jobs, coordinate crews,
  track tasks, and standardize estimates and customer communications.
- **Sales/estimating staff:** needs to prioritize leads, document inspections,
  prepare a proposal, and follow up with the homeowner.
- **Field staff/subcontractor:** needs clear assigned work, schedule, scope, and
  task details.
- **Homeowner/client:** needs an accessible way to review a proposal, project
  progress, invoice, or change order.
- **Trainer/trainee:** needs to publish/manage internal course material and
  complete assessments or practice calls.

These are role-based use cases supported by the route/module structure; there
are no customer interviews or usage analytics in this repository.

## 3. AI Capabilities and Integration

### Implemented AI-facing experiences

1. **Roof Copilot / AI chat**
   - Mounted for authenticated users on eligible routes; hidden on routes marked
     to suppress it.
   - Starter prompts include finding a lead, scheduling a visit, drafting a
     proposal, and checking invoices.
   - Can pass the current record/module as context on supported detail routes;
     the user can disable page context.
   - Streams assistant events and renders structured cards for records such as
     leads, jobs, appointments, proposals, invoices, tasks, employees,
     subcontractors, and pending actions.
   - Maintains conversation history and an activity view, with status handling
     for working, completed, failed, cancelled, and confirmation-needed actions.
   - Supports file attachments (frontend limit: five files, 8 MB each) and
     knowledge-source selection through assistant API endpoints.

2. **Reviewable actions**
   - The interface supports approval, cancellation, and in some cases editing
     of a prepared action card.
   - The client posts an explicit `approve` or `cancel` decision to the backend.
     This is evidence of a human decision step for those surfaced pending
     actions, not proof that every AI operation requires approval. The exact
     tool catalog, authorization rules, and server-side safeguards must be
     confirmed with the API team.

3. **Voice input**
   - Browser speech recognition is used when available.
   - A push-to-talk fallback records audio and sends it to an authenticated
     transcription endpoint.
   - The recognized text is placed into the composer; the user can review or
     edit it before sending. This is voice-to-text input, not evidence of a
     fully conversational voice agent.

4. **Lead intelligence display**
   - Lead list/detail UI consumes `aiIntelligence` values such as overall score,
     conversion-likelihood and urgency explanations, ICP-fit explanations, a
     summary, and recommended action.
   - The score and recommendation are mapped from API response fields. The
     frontend does not implement or validate the scoring model.
   - Some lead demo data includes hard-coded scores/actions, so demo content
     must not be represented as live model output.

5. **Inspection AI demonstration**
   - A local mock inspection-analysis object is explicitly marked
     `demo-local` and "not from a live AI run." It contains illustrative damage
     annotations and caveats. Do not market this as an operational image
     analysis feature unless a live backend capability is verified.

### AI workflow and user control

```text
Authenticated user
  -> Open Roof Copilot / AI from an eligible CRM page
  -> Optionally use page/record context, attach files, or select a knowledge source
  -> Type a request or dictate text
  -> Backend streams assistant response and structured cards
  -> User opens a record, reviews a prepared action, or continues the conversation
  -> For confirmation cards: approve, cancel, or edit where offered
  -> Conversation and action activity are available in history
```

AI should be positioned as an assistive interface over business workflows, not
as an autonomous employee or a replacement for professional judgment. Users
retain control over their prompt, can review/edit dictated text, and can decide
whether to approve or cancel supported pending actions. The extent of editing,
source citations, or model explanations varies by backend response and is not
fully specified here.

### Productivity value and boundaries

Potential customer benefits to communicate, once validated, include reducing
navigation for common CRM requests, speeding up record lookups, initiating
routine workflows from natural language, and making suggested lead priorities
more visible. Avoid claims of guaranteed conversion lift, fully automated
estimating, automated damage diagnosis, or a named model/provider: the
repository does not substantiate those.

The repository identifies assistant API routes under `/crm/assistant/...`, but
contains no server implementation or AI-provider configuration. The exact
model(s), retrieval architecture, prompt/data retention policy, tool execution
scope, and AI vendor are **unknown**. `@elevenlabs/react` appears as a package
dependency and the in-product privacy copy names ElevenLabs as a subprocessor;
this repository did not establish a runtime use of that package in the
assistant.

## 4. User and Admin Flow

### Organization onboarding and authentication

The organization registration flow collects business/account information, then
routes the user through email verification. The verification UI supports a
one-time code, resend/cooldown handling, and changing the email address. A
verified account with no active plan proceeds to subscription; one with a plan
can continue to the appropriate dashboard. Registration completion also
includes organization/employee onboarding routes.

```text
Register organization
  -> Verify email with one-time code
  -> If no active plan: choose subscription and continue to checkout
  -> Complete organization/team onboarding
  -> Resolve role-specific dashboard
```

Login, password recovery/reset, profile lookup, token refresh, and a separate
subcontractor authentication scope are present. The API performs credential
validation and returns profile/permission data.

### Dashboard and navigation

After authentication, the app resolves a dashboard path based on user identity
and permissions. The route tree is built from the signed-in profile, normalized
permissions, and route definitions. Shared private layout/navigation wraps most
internal pages. Dashboards include owner/CRM, manager, staff, and trainee
experiences; some role-specific pages are placeholders.

### Core operational workflow

```text
Lead/customer
  -> Appointment and inspection
  -> Proposal / estimate and customer review
  -> Project/job scheduling
  -> Tasks, work orders, checklists, and change orders
  -> Invoice / payment / warranty and reporting
```

This is a useful conceptual journey, not a guarantee that every module is
strictly sequential or enabled for every account. The actual user route set is
permission- and role-dependent.

### Admin and organization management

Administrative surfaces include:

- Company profile, referral channels, company documents, tax details, work
  calendar, and checklists.
- Roles and permission management.
- Operational-flow configuration, insurance providers, customer/job flags, and
  payment schedules.
- Suppliers, materials, labor, trades/work types, discounts, proposal/estimate
  templates, task templates, and customer communication templates.
- Subscription overview, plan changes, seat usage/purchases, and billing
  history.

"Admin dashboard" should not imply one universal console. The code includes
owner, manager, staff, and learning dashboards, with route access governed by
permissions. Backend enforcement must be reviewed separately; frontend route
filtering is not a security boundary on its own.

### Content creation, management, and publishing

The relevant workflows are business-document and training-content workflows:
estimate/proposal templates, customer communication templates, proposals,
purchase/work orders, and LMS course authoring. There is no public page/site
builder or editorial CMS publishing workflow evidenced in this repository.

## 5. UI/UX and Design System

### Visual direction

The existing product UI uses a practical SaaS/admin visual language with dense
tables, cards, filters, dialogs, drawers, and a persistent navigation shell.
The main brand palette is deep navy and orange with pale blue/gray surfaces,
status colors, and occasional secondary accents.

| Token / style              | Current implementation evidence              |
| -------------------------- | -------------------------------------------- |
| Primary navy               | `#00235A`                                    |
| Secondary navy/blue        | `#1F3E71`                                    |
| Brand/action orange        | `#F37021` with darker hover orange `#E55A1A` |
| Pale blue surface          | `#F0F9FD`                                    |
| General page background    | `#F9F9F9`                                    |
| Primary typeface           | Red Hat Display                              |
| Common control/card radius | About 10 px in the shared theme              |
| Component library          | Material UI with Emotion styling             |

Red Hat Display is referenced from Google Fonts and bundled font assets exist.
The site title in `index.html` is "Statewide Roofing Specialist," while legal
and assistant UI use "RoofX." Confirm canonical brand naming and public-facing
product naming before designing the landing page.

### Theme, layout, and components

- The theme provider supports light and dark palette modes, but initializes in
  light mode. A user-facing theme control or persisted preference was not
  established by this review.
- The shared component library includes forms, tables, calendars, modals,
  drawers, uploaders, progress indicators, navigation, charts, and reusable
  CRM-specific controls.
- Layouts use Material UI responsive breakpoints and selected custom responsive
  helpers. Roof Copilot / AI explicitly adjusts its floating button and panel size
  for viewport width and height.
- Icons are predominantly Material UI icons with project SVG assets.
- No formal motion/animation system was found. Do not promise a product-wide
  motion language based on this repository alone.

### Accessibility and responsive design

The frontend uses semantic controls and includes ARIA labels/expanded states in
many reusable components. MUI provides baseline interaction patterns. This is
not an accessibility conformance claim: no WCAG audit, keyboard-only review, or
screen-reader test results were found. Responsive styles exist across the app,
but repository inspection is not a substitute for testing key workflows at
mobile and tablet sizes.

For a marketing landing page, keep the product's navy/orange identity but use
less admin-density: larger type hierarchy, clear workflow storytelling,
readable contrast, direct CTA hierarchy, keyboard-accessible controls, and
real product UI imagery rather than generic AI illustrations.

## 6. Competitive Differentiation

No competitor research or named comparison is present in the repository. The
following is a category-level positioning guide, not a verified market
comparison.

| Capability                        | Traditional website CMS                  | RoofX frontend evidence                                                                 |
| --------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| Public website/page authoring     | Common CMS purpose                       | Not evidenced                                                                           |
| Editorial content workflow        | Common CMS purpose                       | Not the primary product workflow                                                        |
| Contractor CRM records            | Usually requires extensions/integrations | Leads, customers, appointments, proposals, jobs, invoices, and related modules          |
| Field operations and workforce    | Often outside a CMS                      | Scheduling, work orders, tasks, subcontractor and staff experiences                     |
| Homeowner/client project views    | Often custom-built                       | Dedicated customer/homeowner routes are present                                         |
| Conversational AI over operations | Varies by platform                       | Roof Copilot / AI interface is present; backend AI/tooling is not included in this repo |
| Lead scoring/intelligence         | Not a core CMS function                  | UI consumes AI-related lead fields from the API                                         |

The strongest defensible differentiation is **vertical workflow breadth**:
the software is organized around contractor/roofing operations rather than
publishing web pages, with a conversational assistant embedded in CRM surfaces.
That is a positioning opportunity, not proof of superiority over another named
CRM or AI platform.

Against AI-powered CMS platforms, distinguish the use case instead of claiming
feature parity: those tools typically help create or optimize web content;
RoofX's AI-facing UI is oriented toward looking up or acting on CRM/field
operations data. Confirm actual server-side abilities and supported actions
before publishing a feature-by-feature comparison.

Reasons a qualified customer may choose RoofX, if validated in demos:

- Contractor-oriented records and operational modules in one product.
- Role-specific workspaces for internal staff, subcontractors, and customers.
- Proposal, job, and homeowner flows connected to the broader CRM.
- AI assistance presented in the context of the work rather than as a separate
  generic content editor.

No competitive win rates, customer counts, testimonials, or measured ROI are
available in this repository.

## 7. Business and Product Information

### Pricing and subscription model

Registration and Plan & Billing screens support plan selection, monthly/yearly
intervals, seat counts/add-ons, subscription changes, trials (where available),
and billing history. Pricing and plan details are loaded from backend data; no
reliable fixed public price list or tier names/prices are established in the
frontend. Payment checkout is routed to Stripe according to frontend flow and
legal copy. Confirm current plans, amounts, trial terms, taxes, and availability
with the business before publishing them.

### Product availability and development state

This is an active frontend codebase with production/staging/test build modes,
but repository contents do not establish whether the service is generally
available, in beta, or limited to selected customers. Several route entries
render a `ComingSoonPage`, some settings actions have TODO comments, and some
modules retain mock data. Treat these areas as partial until product owners
confirm status.

No explicit product roadmap or confirmed planned-feature list was found.

### Integrations and supported platforms

| Integration                                | Evidence and boundary                                                                                                                                                                                    |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RoofX backend API                          | Required for application data, authentication, assistant, billing, and most business operations; API implementation is not in this repository                                                            |
| Stripe                                     | Checkout/subscription and seat-billing flows are represented in frontend and legal copy; actual account configuration and payment operations are backend/provider-dependent                              |
| Telnyx                                     | Runtime WebRTC browser-calling client and call controls are present; credentials and call control are API-dependent. Legal copy also mentions SMS and call recording, but verify production availability |
| Google Maps                                | Google Maps React package and map/address-autofill components are present; requires a configured Maps key                                                                                                |
| Browser speech recognition / MediaRecorder | Used for assistant dictation/transcription depending on browser support; requires microphone permission and network/API availability                                                                     |
| ElevenLabs                                 | Named in the legal subprocessor text and present as a dependency, but runtime use was not established in the inspected frontend                                                                          |
| Calendar, video, and media packages        | FullCalendar and Video.js/HLS dependencies support calendar/media UI; individual provider/data integrations should be confirmed before listing externally                                                |

### Security and privacy

The frontend implements authenticated API calls, access/refresh-token handling,
route filtering based on permissions, and separate subcontractor auth paths.
These mechanisms are client-side behavior; they do not prove server-side access
control or tenant isolation.

The in-product privacy policy claims tenant isolation, TLS in transit, hashed
password storage, email verification, short-lived refreshable tokens, and
cache-clearing on logout/tenant switch. These statements are product/legal copy,
not independently verified by this frontend repository. Validate them with the
backend and security owner before reusing them as landing-page trust claims.

Legal metadata currently contains a TODO to replace the staging contact
`testAdmin@yopmail.com` and verify the legal entity, jurisdiction, and dates
before production. Treat the contact and legal-policy readiness as unresolved.
No security certifications or audit reports were found.

### Scalability, performance, and limitations

The frontend uses lazy-loaded route components and a Vite production build.
That supports code splitting, but does not establish end-to-end performance,
uptime, load capacity, or backend scalability. This is a browser-based web app;
no native mobile app or offline mode is evidenced.

Known repository limitations:

- No backend source, API schema, infrastructure, AI service implementation, or
  deployment configuration is included.
- A number of pages are placeholders, mock-backed, or have TODO-marked actions.
- AI provider/model, server-side guardrails, retention, and data processing
  details are unknown.
- `vite.config.ts` loads environment files from `config/`, while `.env.example`
  is at the repository root and `config/` is ignored by Git. Local setup needs
  environment values in the expected location; the example should be reconciled.
- The README still contains mostly Vite starter-template guidance.

## 8. Landing Page Strategy

### Objective and core message

**Primary objective:** turn qualified roofing/contractor visitors into
organization sign-ups or another confirmed sales-intake action.

**Suggested core message:** "Run roofing jobs from first lead to final
invoice - with your team, customers, and field work connected in one CRM."

**Supporting AI message:** "Ask Roof Copilot / AI to find records and help move CRM
work forward." Keep it secondary to the operational value until the team can
demonstrate the live assistant and confirm its available actions.

### Value proposition and features to prioritize

1. Show the end-to-end workflow: lead -> appointment/inspection -> proposal ->
   scheduled job -> invoice/customer follow-through.
2. Highlight practical team coordination: calendars, job schedules, tasks,
   work orders, checklists, subcontractors, and customer-facing project views.
3. Present Roof Copilot / AI as contextual assistance for CRM work, with visible
   review/approval where a prepared action requires it.
4. Include proposal and homeowner experiences, as these make the product's
   roofing workflow tangible.
5. Give the built-in LMS its own section: explain course management,
   assessments, mock-call activities, and the trainee experience. Position it as
   integrated team enablement, not as an AI feature or public course marketplace.
6. Cover role-based access and plan/seat administration as supporting
   features.

Translate features into customer outcomes carefully: less switching between
tools, clearer handoffs, and easier project communication are reasonable
benefits to test. Do not state quantified savings or guaranteed revenue impact
without evidence.

### Calls to action and trust

- **Primary CTA:** "Create your account" / "Get started," linking to the
  implemented `/register` route.
- **Secondary CTA:** "See how it works" linking to a real product tour or demo
  only if the business has one available. A "Talk to sales" action should only
  be used if a staffed contact path exists.
- No customer testimonials, logos, case studies, ratings, usage statistics,
  awards, or certifications were found. Do not invent or imply them.
- Suitable trust content to source before launch: real workflow screenshots,
  verified customer references, actual support/contact details, current legal
  documents, and security documentation approved by the security owner.

### Likely objections and Faq topics

- Is this for roofing contractors specifically, or other trades too?
- Does RoofX replace our website CMS, accounting platform, or phone system?
- Which workflows can Roof Copilot / AI actually perform, and what requires
  approval?
- Which AI model/provider processes prompts, recordings, and attachments?
- How are homeowner, employee, and subcontractor records protected?
- What does each plan cost, how are seats billed, and is a trial available?
- Can homeowners and subcontractors use the product without a full staff
  account?
- What training, onboarding, and migration support are available?

Answers should be supplied by product, sales, and security owners; avoid
presenting unverified integrations or policies as facts.

### Tone and recommended page structure

Use a confident, practical, trade-aware voice: clear, helpful, operational, and
specific. Avoid generic "revolutionary AI" language or unsubstantiated
promises. Use real product terminology and explain technical features in
customer terms.

Recommended section order:

1. **Hero:** contractor-specific outcome, product screenshot, primary CTA.
2. **Problem:** fragmented lead, estimate, schedule, and customer workflows.
3. **Workflow overview:** show lead-to-job lifecycle with real UI.
4. **Core features:** CRM, proposals, scheduling/field work, customer
   portals, workforce and finance.
5. **Built-in LMS:** a dedicated learning section for course creation,
   assessments, mock-call activities, and the trainee experience. Show how it
   complements workforce operations without implying every CRM account has it
   enabled.
6. **Roof Copilot / AI:** concrete prompts, contextual record lookup, action review,
   and transparent AI boundaries.
7. **Role-based experiences:** owner/office, field team, subcontractor, and
   homeowner/client.
8. **Trust and proof:** verified customer stories, product demo, and approved
   security details when available.
9. **Plans:** current backend-approved subscription information or a clear
   contact path.
10. **Faq:** address scope, AI, data, integrations, onboarding, and billing.
11. **Final CTA:** repeat the organization registration action and include
    support/legal links.

## 9. Technical Overview

### Frontend stack

| Layer                | Technology                                                                            |
| -------------------- | ------------------------------------------------------------------------------------- |
| UI runtime           | React 19, TypeScript 5.8                                                              |
| Build/dev server     | Vite 7                                                                                |
| Routing              | React Router 7                                                                        |
| Shared state         | Redux Toolkit, Redux, React Redux, thunk middleware                                   |
| Component styling    | Material UI 7, Emotion, shared custom theme                                           |
| Forms and validation | Formik and Yup                                                                        |
| API clients          | Axios-based shared request layer; `fetch` for assistant streaming                     |
| Data/UI utilities    | FullCalendar, date-fns/Day.js, MUI X charts/date pickers, drag-and-drop, Video.js/HLS |

### Architecture

```text
Browser SPA
  - React entry point and global theme/store providers
  - Permission-aware route registry with lazy-loaded page modules
  - Shared UI components and role-specific layouts
  - Redux feature domains (auth, CRM, LMS, onboarding, billing, etc.)
  - API clients / integrations
      - VITE_API_URL -> RoofX backend
      - Stripe checkout redirect / billing API
      - Telnyx WebRTC client
      - Google Maps / browser speech features
```

The backend is external to this repository. Authentication, business records,
subscription operations, assistant responses, AI models, and most integrations
are API- or provider-backed. No backend language/framework, database, hosting
provider, or model vendor can be identified from this frontend alone.

### Environment and commands

The Vite config reads `VITE_API_URL`, `VITE_APP_NAME`, `VITE_APP_ENV`, and
`VITE_APP_GOOGLE_MAP_API_KEY` from `config/`. A developer environment also needs
a reachable backend and valid provider configuration for integrated workflows.

```bash
npm install
npm run dev
npm run lint
npm run build
```

Mode-specific scripts include `dev:stg`, `dev:prod`, `dev:test`,
`build:dev`, `build:stg`, and `build:test`. No test/spec files were found in
the repository during this review.

## Sources and Verification Notes

This brief is based on the frontend repository, including route definitions,
page/component implementations, API clients, package manifest, theme/styles,
environment template, and in-product legal copy. Important entry points include
`src/routes/allRoutes.ts`, `src/pages/index.tsx`,
`src/components/CrmAssistant/CrmAssistant.tsx`,
`src/components/CrmAssistant/api.ts`, `src/themes/ThemeContext.tsx`,
`src/redux/auth/`, `src/redux/crm/settings/planAndBilling/`,
`src/components/modals/LegalDocumentsModal/`, `vite.config.ts`, and
`package.json`.

Before using this as external marketing copy, confirm with product/backend
owners: canonical brand name, product availability, enabled modules, supported
trades, prices/trials, AI model/provider and tool scope, AI/data retention
practices, security claims, live integrations, customer proof, and contact
details.
