# RoofX End-to-End Product Flow

```mermaid
flowchart TD
  %% Organization setup and entry
  subgraph setup["Organization setup and access"]
    register["Register organization"] --> createOrg["Create owner and organization"]
    createOrg --> session{"Session returned?"}
    session -->|No| login["Regular login"]
    session -->|Yes| verify["Verify email"]
    verify --> verified{"Email verified?"}
    verified -->|No / retry| verify
    verified -->|Yes| activePlan{"Active subscription?"}
    activePlan -->|No| choosePlan["Select plan and billing interval"]
    choosePlan --> checkout["Provider checkout"]
    checkout --> syncPlan["Sync subscription"]
    activePlan -->|Yes| onboardingGate{"Onboarding complete?"}
    syncPlan --> onboardingGate
    onboardingGate -->|No| employeeSetup["Add employees or skip"]
    employeeSetup --> roleResolve["Resolve role and permissions"]
    onboardingGate -->|Yes| roleResolve
    login --> profile["Load profile, scope, and permissions"]
    profile --> authGuard{"Owner verification, billing, or onboarding incomplete?"}
    authGuard -->|Yes| verify
    authGuard -->|No / employee| roleResolve
    roleResolve --> role{"User scope"}
    role -->|"Owner / admin"| adminHome["Admin dashboard"]
    role -->|Manager| managerHome["Manager dashboard"]
    role -->|Staff| staffHome["Staff dashboard"]
    role -->|Trainee| traineeHome["Trainee route (ComingSoon in registry)"]
    subLogin["Subcontractor login / invitation setup"] --> subHome["Subcontractor dashboard and jobs"]
  end

  %% Admin configuration
  subgraph admin["Admin and organization operations"]
    adminHome --> settings["Company and operational settings"]
    settings --> roleSettings["Roles and permissions"]
    settings --> catalogs["Templates, trades, materials, schedules"]
    settings --> defaults["Company, tax, calendar, and workflow defaults"]
    catalogs --> estimate
    defaults --> capture
    adminHome --> workforce["Manage employees and subcontractors"]
    workforce --> roleSettings
    workforce --> subInvite["Invite subcontractor"]
    subInvite --> subLogin
    roleSettings --> roleResolve
    adminHome --> billing["Plan, seats, billing history"]
    billing --> planAction{"Change plan / seats / cancel?"}
    planAction -->|Yes| billingApi["Billing API and provider"]
    planAction -->|No| billing
    billingApi --> billing
  end

  %% Core CRM and sales
  subgraph crm["CRM lead-to-cash"]
    adminHome --> lead["Create or open retail / insurance lead"]
    managerHome --> lead
    staffHome --> lead
    lead --> capture["Capture customer, property, and job requirements"]
    capture --> appoint["Appointment / inspection as needed"]
    appoint --> estimate["Prepare estimate and proposal"]
    capture --> estimate
    estimate --> sendProposal["Send proposal link"]
    sendProposal --> homeownerProposal["Proposal link: homeowner reviews quotes and scope"]
    homeownerProposal --> decision{"Accept, reject, or revise?"}
    decision -->|Reject / revise| followup["Follow up or revise proposal"]
    followup --> estimate
    decision -->|Accept and sign| production["Accepted work / production handoff"]
    production --> schedule["Schedule job and field work"]
    schedule --> tasks["Tasks, checklists, purchase/work orders"]
    tasks --> field["Inspect, execute, and record completion"]
    field --> scopeChange{"Scope change?"}
    scopeChange -->|Yes| changeOrder["Create and send change order"]
    changeOrder --> homeownerChange["Homeowner reviews and signs"]
    homeownerChange --> changeDecision{"Accepted?"}
    changeDecision -->|No / revise| changeOrder
    changeDecision -->|Yes| field
    scopeChange -->|No| completion["Complete work"]
    field --> completion
    completion --> invoice["Create and send invoice"]
    invoice --> collect["Record / collect payment"]
    collect --> close["Project and payment status from API"]
  end

  %% Calendar and field execution
  subgraph fieldOps["Scheduling and field operations"]
    calendar["Calendar: appointments, jobs, tasks, inspections"]
    appoint --> calendar
    schedule --> calendar
    calendar --> inspection["Inspection checklist and records"]
    calendar --> taskEdit["Create or update tasks"]
    calendar --> jobDetail["Scheduled job details"]
    jobDetail --> orders["Purchase orders and work orders"]
    orders --> subWork["Assigned subcontractor work-order view"]
    subHome --> subWork
    subWork --> field
    jobDetail --> changeOrder
    jobDetail --> completionChecklist["Completion checklist"]
    completionChecklist --> completion
    stagePlaceholder["Work Sequence Final Invoice / Paid in Full views: ComingSoon"]
  end

  %% Customer-facing surfaces
  subgraph customer["Homeowner and client experience"]
    customerLink["Client project link"] --> projectPortal["Project, proposals, schedules, change orders, invoices"]
    projectPortal --> homeownerProposal
    projectPortal --> homeownerChange
    projectPortal --> invoiceView["Invoice details and payment records"]
    projectPortal --> contact["Contact-us form"]
    capture --> projectPortal
  end

  %% LMS
  subgraph learning["Separate LMS workspace"]
    adminHome --> courseAdmin["Resources > LMS management"]
    courseAdmin --> course["Create course: details, modules, assessment"]
    course --> aiAuthor["AI-assisted MCQs and script generation"]
    aiAuthor --> reviewContent["Creator reviews and edits content"]
    course --> reviewContent
    reviewContent --> assignCourse["Assign / expose learning (API-controlled)"]
    assignCourse --> myLearning["Trainee: My Learning"]
    traineeHome --> myLearning
    myLearning --> learnCourse["Take course and submit assessments"]
    myLearning --> mockCall["Start voice mock-call practice"]
    mockCall --> elevenLabs["ElevenLabs conversation client"]
    elevenLabs --> mockResult["Submit session and view available results"]
    learnCourse --> progress["Progress and scores (API-controlled)"]
  end

  %% Copilot and other AI
  subgraph ai["AI assistance"]
    adminHome --> copilot["Roof Copilot / AI"]
    managerHome --> copilot
    staffHome --> copilot
    copilot --> prompt["Prompt with optional page context, files, knowledge, or dictation"]
    prompt --> stream["Stream response, entity cards, and prepared actions"]
    stream --> actionGate{"Action needs confirmation?"}
    actionGate -->|Yes| humanDecision["User approves or cancels"]
    humanDecision --> crmAction["CRM action result / activity history"]
    actionGate -->|No| crmAction
    crmAction --> crmUpdate["Relevant CRM record updated / operation completed"]
    lead --> intelligence["Lead intelligence from API"]
    inspectionDemo["Inspection AI analysis: local demo only"]
  end

  %% State and implementation caveats
  dataApi["Backend/API boundary: persistence, transitions, and access enforcement must be verified"]
  close -. API-backed state .-> dataApi
  roleSettings -. Frontend filtering is not authorization .-> dataApi
  mockResult -. Results are API-dependent .-> dataApi
  crmAction -. AI runtime and tools are backend-dependent .-> dataApi
  completion -. Work Sequence view .-> stagePlaceholder

  classDef decision fill:#fff4d6,stroke:#c28a00,color:#252525;
  classDef api fill:#eaf3ff,stroke:#4775ad,stroke-dasharray:5 4,color:#252525;
  classDef placeholder fill:#fff0f0,stroke:#b54d4d,stroke-dasharray:5 4,color:#252525;
  class session,verified,activePlan,onboardingGate,authGuard,role,planAction,decision,scopeChange,changeDecision,actionGate decision;
  class syncPlan,billingApi,dataApi api;
  class traineeHome,stagePlaceholder,inspectionDemo placeholder;
```
