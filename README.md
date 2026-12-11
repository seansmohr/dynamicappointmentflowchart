# Mohr appointment flow chart

A fillable flow chart agents use live on appointment calls. Call sections run down the left, the agent types answers on the right, and the recommendation switches between three routes from the CNA answers:

- **T65**: not on Medicare yet, retired or retiring soon. Med Supp vs Advantage education, live umbrella pricing, 3-step close with dates from the date of birth.
- **Employer**: still working, over 20 employees, keeping the job. Delay Part A and B, CMS L564, Gold, Silver and Bronze.
- **On Medicare**: Parts A and B already active. Stay on the current plan, Gold, Silver and Bronze.

Guardrails: compliance and scope of appointment checks, no ancillary for California 65+ or dual-eligible (Medi-Cal/Medicaid) clients.

Answers live only in the agent's browser tab (sessionStorage). Nothing is sent to or stored on the server. "Copy call notes" gives a plain-text summary to paste into GoHighLevel.

## Run locally

```
npm start
```

Open http://localhost:3000. No dependencies.

## Deploy on Railway

1. In Railway, New Project, Deploy from GitHub repo, pick this repo.
2. Railway detects Node and runs `npm start`. No build step.
3. Settings, Networking, Generate Domain.
4. Optional sign-in: add variables `APP_USER` and `APP_PASS` and the page asks for them.

Health check path: `/health`.

## Editing the flow

Everything lives in `public/index.html`. The `FLOW` array holds each section and row (label, cue, field type, when it shows). Pricing is in `umb()` and the Gold, Silver and Bronze packages are in `PKG`.
