# FlowScore — Credit Intelligence Platform (Prototype)

Cash-flow-native credit underwriting for India's MSME lenders. Interactive product
prototype accompanying the *AI Innovation in Financial Services* group assignment
(SPJIMR, Group 4): it walks the full underwriter journey for a live demo case —
**Sharma Textiles**, a Ludhiana fabric wholesaler requesting ₹22 L working capital.

## The end-to-end flow

1. **Application Queue** — 142 received, 108 auto-decisioned; search, sort, filters, live SLA countdowns.
2. **AI Analysis** — 9-stage pipeline (~15 s): consent → data pull → bank/GST/bureau parsing → cash-flow LSTM → fraud → SHAP → decision, with a live engine terminal.
3. **Decision Dashboard** — FlowScore 742 ring, PD/DSCR/EL/pricing, six charts (turnover, cash flows, risk gauge, SHAP waterfall, peer radar, percentile), narrative risk flags, audit timeline. Click any metric for a SHAP-grounded explanation.
4. **Credit Memo** — auto-typed memo; Export PDF, Download JSON, Send to LOS, Approve (with confetti) / Reject — every button does something real.

Plus: portfolio & early-warning dashboards, AI copilot, Ctrl+K command palette,
keyboard shortcuts, dark mode, notification centre, onboarding tour.

## Run locally

```bash
npm install
npm run dev
```

Built with React + Vite + Chart.js. All data is a hardcoded demo dataset — no backend.

Deployed automatically to GitHub Pages from `main` via `.github/workflows/deploy.yml`.
