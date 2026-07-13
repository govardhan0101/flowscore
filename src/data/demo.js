// ============================================================
// FlowScore demo dataset — all figures consistent with the
// Group 4 deck: Sharma Textiles, FlowScore 742, ₹22L WC request
// ============================================================

export const fmtL = (lakh) =>
  lakh >= 100 ? `₹${(lakh / 100).toFixed(2)} Cr` : `₹${lakh % 1 === 0 ? lakh : lakh.toFixed(1)} L`;

const AVATAR_COLORS = ['#2a63c9', '#0d8a63', '#c47207', '#7c3aed', '#0e7490', '#b91c1c', '#4d7c0f', '#a21caf'];
export const avatarColor = (name) =>
  AVATAR_COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];

export const initials = (name) =>
  name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// ---------- Application queue ----------
export const applications = [
  { id: 'FS-2941', name: 'Sharma Textiles', sector: 'Textile Wholesale', city: 'Ludhiana', product: 'Working Capital', amountL: 22, tenureM: 24, priority: 'High', status: 'Refer to Analyst', slaMin: 47, vintage: '4 yrs', gstin: '03AABCS1429B1ZX', preScore: null, hero: true },
  { id: 'FS-2946', name: 'Krishna Agro Foods', sector: 'Food Processing', city: 'Indore', product: 'Term Loan', amountL: 45, tenureM: 36, priority: 'High', status: 'Refer to Analyst', slaMin: 12, vintage: '6 yrs', preScore: null },
  { id: 'FS-2939', name: 'Patel Machine Works', sector: 'Light Engineering', city: 'Rajkot', product: 'Equipment Finance', amountL: 38, tenureM: 48, priority: 'High', status: 'In Review', slaMin: 95, vintage: '9 yrs', preScore: null },
  { id: 'FS-2950', name: 'Meenakshi Silks', sector: 'Textile Retail', city: 'Kanchipuram', product: 'Working Capital', amountL: 15, tenureM: 18, priority: 'Medium', status: 'Refer to Analyst', slaMin: 138, vintage: '3 yrs', preScore: null },
  { id: 'FS-2944', name: 'Verma Auto Components', sector: 'Auto Ancillary', city: 'Gurugram', product: 'Working Capital', amountL: 55, tenureM: 24, priority: 'Medium', status: 'In Review', slaMin: 210, vintage: '7 yrs', preScore: null },
  { id: 'FS-2952', name: 'Coastal Marine Exports', sector: 'Seafood Export', city: 'Kochi', product: 'Export Credit', amountL: 72, tenureM: 12, priority: 'High', status: 'New', slaMin: 322, vintage: '5 yrs', preScore: null },
  { id: 'FS-2937', name: 'Gupta Packaging Industries', sector: 'Packaging', city: 'Noida', product: 'Term Loan', amountL: 30, tenureM: 36, priority: 'Low', status: 'Auto-Approved', slaMin: null, vintage: '8 yrs', preScore: 811 },
  { id: 'FS-2948', name: 'Sunrise Pharma Distributors', sector: 'Pharma Distribution', city: 'Ahmedabad', product: 'Working Capital', amountL: 26, tenureM: 24, priority: 'Low', status: 'Auto-Approved', slaMin: null, vintage: '11 yrs', preScore: 838 },
  { id: 'FS-2943', name: 'Anand Dairy Products', sector: 'Dairy', city: 'Anand', product: 'Working Capital', amountL: 18, tenureM: 24, priority: 'Medium', status: 'New', slaMin: 402, vintage: '5 yrs', preScore: null },
  { id: 'FS-2935', name: 'Kavya Garments', sector: 'Apparel Mfg', city: 'Tiruppur', product: 'Working Capital', amountL: 12, tenureM: 18, priority: 'Low', status: 'Auto-Declined', slaMin: null, vintage: '1.5 yrs', preScore: 412 },
  { id: 'FS-2951', name: 'Bharat Steel Traders', sector: 'Steel Trading', city: 'Raipur', product: 'Working Capital', amountL: 64, tenureM: 12, priority: 'Medium', status: 'New', slaMin: 355, vintage: '6 yrs', preScore: null },
  { id: 'FS-2942', name: 'Lakshmi Rice Mills', sector: 'Agro Processing', city: 'Guntur', product: 'Term Loan', amountL: 41, tenureM: 48, priority: 'Low', status: 'Auto-Approved', slaMin: null, vintage: '14 yrs', preScore: 796 },
];

export const queueKpis = [
  { label: 'Received today', value: 142, delta: '+18% vs avg', dir: 'up', icon: 'inbox' },
  { label: 'Auto-decisioned', value: 108, suffix: '', delta: '76% straight-through', dir: 'up', icon: 'zap' },
  { label: 'Awaiting analyst', value: 14, delta: '4 breaching SLA soon', dir: 'down', icon: 'clock' },
  { label: 'Median TAT', value: 3.2, suffix: ' hrs', decimals: 1, delta: 'vs 11 days manual', dir: 'up', icon: 'trend' },
];

// ---------- Hero applicant: Sharma Textiles ----------
export const hero = {
  id: 'FS-2941',
  name: 'Sharma Textiles',
  proprietor: 'Rakesh Sharma',
  city: 'Ludhiana, Punjab',
  sector: 'Textile Wholesale (fabric)',
  vintage: '4 years 3 months',
  gstin: '03AABCS1429B1ZX',
  udyam: 'UDYAM-PB-06-0031472',
  requestL: 22,
  tenureM: 24,
  purpose: 'Working capital — festive season inventory build',

  flowScore: 742,
  band: 'B+ · Moderate-Low Risk',
  recommendation: 'Approve with conditions',
  pd: 3.8,
  dscr: 1.62,
  expectedLossL: 0.84,
  rate: 14.5,
  approvedL: 20,
  peerPercentile: 78,
  cohort: 'North-India textile wholesalers, 3–6 yr vintage (n = 1,240)',

  metrics: {
    flowScore: {
      title: 'FlowScore 742 / 1000',
      body: 'Composite of the gradient-boosted model (55%), cash-flow LSTM (30%) and peer-cohort benchmark (15%). Sits in band B+ — above the 700 approve-with-conditions threshold, below the 780 straight-through line. Top positive driver: 96% GST–bank reconciliation.',
    },
    pd: {
      title: 'Probability of Default — 3.8%',
      body: '12-month PD calibrated on 42,000 MSME outcomes. Cohort median is 6.1%; Sharma Textiles sits in the best quartile, driven by 23 months of positive operating cash flow out of 24.',
    },
    dscr: {
      title: 'DSCR — 1.62×',
      body: 'Reconstructed from bank-verified cash flows, not declared financials: average monthly free cash of ₹1.94L against a proposed EMI of ₹1.20L. Policy floor is 1.25×; the buffer absorbs a 23% revenue shock.',
    },
    el: {
      title: 'Expected Loss — ₹0.84L',
      body: 'EL = PD (3.8%) × LGD (65%, unsecured working capital) × EAD (₹20L amortising, avg ₹17.1L). Prices to a 2.1% credit-cost margin within the 14.5% recommended rate.',
    },
    rate: {
      title: 'Recommended rate — 14.5% p.a.',
      body: 'Risk-based price: 8.2% cost of funds + 2.6% opex + 2.1% credit cost + 1.6% margin. Compare 18–24% the borrower would face from informal channels, and 16.5% NBFC-sector average for this band.',
    },
    turnover: {
      title: 'Monthly turnover (GST-verified)',
      body: 'GSTR-3B declared turnover cross-checked against bank credits — 96% reconciliation. Clear festive seasonality: Sep–Nov contributes 38% of annual sales. FY26 annualised turnover ₹4.6 Cr, +19% YoY.',
    },
    cashflow: {
      title: 'Cash inflow vs outflow',
      body: 'From 6,438 classified bank transactions across 24 months. Net cash-positive in 23 of 24 months; the single negative month (Mar 2026) was a planned inventory pre-build, matching a GSTR-2A purchase spike.',
    },
    gauge: {
      title: 'Risk position',
      body: 'FlowScore mapped onto the lender risk appetite scale. 742 clears the approve line (700) with headroom; monitoring covenants close the gap to straight-through (780).',
    },
    shap: {
      title: 'SHAP driver decomposition',
      body: 'Contribution of each feature group to the final score versus the cohort base of 684. Positive drivers add +130; supplier concentration and a thin bureau file cost −72. Retained per-applicant for RBI audit.',
    },
    radar: {
      title: 'Peer comparison radar',
      body: 'Six normalised sub-scores vs the median of 1,240 same-cohort MSMEs. Sharma leads on compliance and cash-flow strength; trails on diversification — the single-supplier exposure.',
    },
    percentile: {
      title: 'Peer percentile — 78th',
      body: 'FlowScore percentile within the matched cohort. 78th percentile means stronger than roughly 4 of 5 comparable textile wholesalers the platform has scored.',
    },
  },

  months: ['Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26'],
  turnover: [31.2, 33.8, 44.6, 52.3, 47.1, 36.4, 32.9, 30.1, 28.4, 33.6, 37.2, 39.8],
  inflow: [29.8, 32.5, 42.9, 50.6, 45.8, 35.2, 31.7, 29.3, 27.1, 32.4, 35.9, 38.4],
  outflow: [27.1, 29.9, 38.2, 44.1, 41.5, 33.0, 29.4, 27.6, 28.9, 29.8, 32.6, 34.7],

  shap: [
    { label: 'GST–bank reconciliation', value: 58 },
    { label: 'EOD balance stability', value: 41 },
    { label: 'Receivables cycle (34 days)', value: 19 },
    { label: 'Seasonality resilience', value: 12 },
    { label: 'Customer concentration', value: -14 },
    { label: 'Thin bureau file', value: -22 },
    { label: 'Supplier concentration', value: -36 },
  ],
  shapBase: 684,

  radar: {
    axes: ['Cash-flow strength', 'Growth', 'GST compliance', 'Balance stability', 'Payment discipline', 'Diversification'],
    applicant: [82, 74, 91, 78, 80, 44],
    peerMedian: [61, 58, 66, 60, 63, 57],
  },

  riskFlags: [
    {
      sev: 'serious', title: 'Supplier concentration — 61% with Rajesh Mills Pvt Ltd',
      impact: '−36 pts',
      body: 'Purchases are heavily concentrated with one Ludhiana yarn supplier (₹1.9 Cr of ₹3.1 Cr annual purchases). A disruption at this counterparty would directly compress margin. Mitigant: 9-year trading relationship, and GSTR-2A shows two secondary suppliers being onboarded since Feb 2026. Covenant: diversification below 50% within 12 months.',
    },
    {
      sev: 'warn', title: 'Thin bureau file — entity has no prior institutional credit',
      impact: '−22 pts',
      body: 'The entity is new-to-credit; only the proprietor holds a personal auto loan (perfect 36-month track). This is the exact segment FlowScore is built for — the cash-flow model compensates where bureau data cannot. Personal guarantee of the proprietor is standard for this band.',
    },
    {
      sev: 'warn', title: 'GSTR-3B filed 11 days late for Nov 2025',
      impact: 'Monitoring',
      body: 'Single late filing in 24 months, during peak festive dispatch. Tax was paid with interest; all other 23 periods filed on time. Treated as an operational lapse, not a compliance pattern. Continuous-monitoring rule set to alert on any future delay.',
    },
    {
      sev: 'low', title: 'Two EOD balance dips below ₹50,000 in Mar 2026',
      impact: 'Contextual',
      body: 'Both dips align with advance payments to the new secondary yarn suppliers (visible in GSTR-2A), i.e. deliberate working-capital deployment rather than distress. Balances recovered within 6 business days.',
    },
  ],
};

// ---------- AI pipeline stages ----------
export const pipelineStages = [
  { key: 'consent', name: 'Consent Verification', desc: 'Account Aggregator · ReBIT FIU handshake', dur: 1.1, icon: 'shield' },
  { key: 'retrieval', name: 'Data Retrieval', desc: 'Bank · GSTN · Bureau · Udyam', dur: 1.9, icon: 'download' },
  { key: 'bank', name: 'Bank Statement Parsing', desc: 'NLP classifier · 6,438 transactions', dur: 2.2, icon: 'doc' },
  { key: 'gst', name: 'GST Analysis', desc: 'GSTR-1 / 3B / 2A · 24 periods', dur: 1.7, icon: 'receipt' },
  { key: 'bureau', name: 'Bureau Assessment', desc: 'CIBIL entity + guarantor pull', dur: 1.2, icon: 'bank' },
  { key: 'cashflow', name: 'Cash Flow Engine', desc: 'LSTM temporal model · 730 daily balances', dur: 2.3, icon: 'wave' },
  { key: 'fraud', name: 'Fraud Detection', desc: 'Circular-flow & statement-tamper checks', dur: 1.5, icon: 'search' },
  { key: 'shap', name: 'SHAP Explainability', desc: 'Per-driver attribution · audit retained', dur: 1.6, icon: 'layers' },
  { key: 'decision', name: 'Decision Engine', desc: 'Ensemble score · policy overlay · pricing', dur: 1.5, icon: 'gavel' },
];

export const terminalScript = [
  { at: 0.1, type: 'info', text: 'flowscore-engine v2.4.1 · session 8f3d2a · applicant FS-2941' },
  { at: 0.4, type: 'ok', text: 'AA consent artefact verified — handle vua:rakesh.sharma@onemoney, purpose 103, valid 11 mo' },
  { at: 0.9, type: 'plain', text: 'FIP handshake: HDFC Bank (CA ****4417) · Punjab National Bank (CC ****9022)' },
  { at: 1.5, type: 'ok', text: 'Fetched 24 mo statements — 6,438 txns · 2.4 MB · sha256 verified' },
  { at: 2.1, type: 'plain', text: 'GSTN pull: GSTR-1 ×24, GSTR-3B ×24, GSTR-2A ×24 for 03AABCS1429B1ZX' },
  { at: 2.6, type: 'plain', text: 'CIBIL: entity NTC · guarantor score 761 · 1 active tradeline' },
  { at: 3.2, type: 'info', text: 'txn-classifier: batch 1/7 … narration lang mix en/hi/pa detected' },
  { at: 3.9, type: 'ok', text: 'classified 6,438/6,438 txns · confidence 98.2% · 114 flagged for ensemble re-vote' },
  { at: 4.4, type: 'plain', text: 'top counterparty: RAJESH MILLS PVT LTD → supplier · textile-yarn · 61.3% of purchases' },
  { at: 5.0, type: 'plain', text: 'revenue seasonality index 1.84 (festive) · receivables cycle 34.2 days' },
  { at: 5.6, type: 'ok', text: 'GSTR-3B ↔ bank-credit reconciliation: 96.1% over 24 periods' },
  { at: 6.1, type: 'warn', text: 'GSTR-3B period 2025-11 filed T+11 days — flag raised (severity: monitor)' },
  { at: 6.7, type: 'plain', text: 'bureau overlay: NTC entity → cash-flow weights boosted per policy MSME-NTC-07' },
  { at: 7.4, type: 'info', text: 'lstm-cashflow: 730-day balance series → embedding · baseline deviation σ 0.41' },
  { at: 8.1, type: 'ok', text: 'projected 24-mo free cash ₹1.94L/mo · DSCR @ ₹22L request = 1.62' },
  { at: 8.8, type: 'plain', text: 'fraud-suite: circular-flow ✕ none · statement-tamper ✕ none · GST-shell ✕ none' },
  { at: 9.5, type: 'ok', text: 'fraud composite 0.03 — well below 0.20 review threshold' },
  { at: 10.2, type: 'info', text: 'shap: computing attributions over 214 features → 7 driver groups' },
  { at: 11.0, type: 'plain', text: 'top+ gst_bank_recon +58 · eod_stability +41 | top− supplier_conc −36' },
  { at: 11.8, type: 'ok', text: 'explainability artefact persisted · audit id AUD-2941-0712' },
  { at: 12.4, type: 'info', text: 'ensemble: gbt 0.55 · lstm 0.30 · cohort 0.15 → raw 0.742' },
  { at: 13.0, type: 'plain', text: 'policy overlay: band B+ · limit model caps exposure at ₹20L (0.43× ann. free cash)' },
  { at: 13.6, type: 'ok', text: 'pricing engine: base 8.2% + risk 6.3% → 14.5% p.a. reducing' },
  { at: 14.2, type: 'ok', text: 'DECISION: FlowScore 742 · REFER-APPROVE with conditions → routing to analyst' },
];

// ---------- Notifications ----------
export const seedNotifications = [
  { id: 1, icon: 'zap', title: 'FS-2946 Krishna Agro breaches SLA in 12 min', body: 'High-priority term loan awaiting analyst pick-up.', time: '2 min ago', unread: true },
  { id: 2, icon: 'shield', title: 'Model v2.4.1 validation report published', body: 'Quarterly independent validation — no material drift.', time: '1 hr ago', unread: true },
  { id: 3, icon: 'trend', title: 'Early warning: Deccan Traders', body: 'EOD balance 41% below baseline for 9 consecutive days.', time: '3 hrs ago', unread: true },
  { id: 4, icon: 'doc', title: '108 applications auto-decisioned today', body: 'Straight-through rate 76% · zero policy exceptions.', time: '5 hrs ago', unread: false },
  { id: 5, icon: 'bank', title: 'AA consent renewals: 96% success', body: 'Monthly re-fetch cycle completed for portfolio monitoring.', time: 'Yesterday', unread: false },
];

// ---------- Portfolio ----------
export const portfolio = {
  kpis: [
    { label: 'MSME AUM', value: 1240, prefix: '₹', suffix: ' Cr', delta: '+4.2% MoM', dir: 'up', icon: 'bank' },
    { label: 'Active accounts', value: 6842, delta: '+312 this month', dir: 'up', icon: 'users' },
    { label: 'Portfolio NPA', value: 2.1, suffix: '%', decimals: 1, delta: '−0.3 pp QoQ', dir: 'up', icon: 'shield' },
    { label: 'Avg FlowScore at origination', value: 731, delta: '+9 vs last quarter', dir: 'up', icon: 'gauge' },
  ],
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  disbursedCr: [74, 81, 96, 88, 102, 118, 64],
  npaTrend: [2.6, 2.5, 2.4, 2.4, 2.3, 2.2, 2.1],
  sectors: [
    { name: 'Textiles & Apparel', share: 24 },
    { name: 'Food & Agro', share: 19 },
    { name: 'Light Engineering', share: 16 },
    { name: 'Trading & Distribution', share: 14 },
    { name: 'Pharma & Chemicals', share: 11 },
    { name: 'Auto Ancillary', share: 9 },
    { name: 'Other', share: 7 },
  ],
  bands: [
    { band: 'A (780+)', share: 22, npa: 0.4 },
    { band: 'B+ (700–779)', share: 38, npa: 1.2 },
    { band: 'B (620–699)', share: 27, npa: 2.8 },
    { band: 'C (540–619)', share: 13, npa: 5.9 },
  ],
};

// ---------- Early warning ----------
export const earlyWarning = {
  kpis: [
    { label: 'Accounts on watchlist', value: 38, delta: '0.6% of book', dir: 'flat', icon: 'eye' },
    { label: 'New signals (7d)', value: 11, delta: '+3 vs prior week', dir: 'down', icon: 'bell' },
    { label: 'Avg detection lead time', value: 54, suffix: ' days', delta: 'before first missed EMI', dir: 'up', icon: 'clock' },
    { label: 'Cured last quarter', value: 61, suffix: '%', delta: 'of flagged accounts', dir: 'up', icon: 'trend' },
  ],
  watchlist: [
    { id: 'FS-1873', name: 'Deccan Traders', city: 'Hyderabad', exposureL: 34, score: 688, drift: -41, signal: 'EOD balance 41% below 90-day baseline for 9 days', sev: 'critical', since: '9 days' },
    { id: 'FS-2104', name: 'Om Sai Fabrics', city: 'Surat', exposureL: 18, score: 701, drift: -28, signal: 'GSTR-3B not filed for Jun 2026 (T+18 and counting)', sev: 'serious', since: '18 days' },
    { id: 'FS-1642', name: 'Galaxy Electronics', city: 'Jaipur', exposureL: 27, score: 715, drift: -19, signal: 'UPI receipt cadence down 32% vs seasonal baseline', sev: 'serious', since: '12 days' },
    { id: 'FS-2287', name: 'Annapurna Sweets', city: 'Pune', exposureL: 9, score: 726, drift: -12, signal: 'New charge registered with existing bank (CERSAI match)', sev: 'warn', since: '4 days' },
    { id: 'FS-1958', name: 'Hindustan Bearings', city: 'Ludhiana', exposureL: 22, score: 733, drift: -8, signal: 'Top buyer (52% of receipts) delayed payments by 21 days', sev: 'warn', since: '6 days' },
  ],
};

// ---------- Audit trail (seed) ----------
export const seedAudit = [
  { time: '09:14:02', text: 'Application FS-2941 received via LOS API (Sharma Textiles)', tone: 'blue' },
  { time: '09:14:05', text: 'AA consent request sent to vua:rakesh.sharma@onemoney', tone: 'blue' },
  { time: '09:21:47', text: 'Borrower approved consent — 24 mo, purpose code 103', tone: 'green' },
  { time: '09:21:58', text: 'Rules pre-screen passed · routed to refer-to-analyst queue', tone: 'amber' },
];

// ---------- Assistant canned answers ----------
export const assistantAnswers = [
  {
    match: /score|742|flowscore/i,
    reply: 'Sharma Textiles scored **742/1000** (band B+). The ensemble starts from the cohort base of 684; strong GST–bank reconciliation (+58) and end-of-day balance stability (+41) lift it, while supplier concentration (−36) and a thin bureau file (−22) pull it back. Anything above 700 qualifies for approve-with-conditions.',
  },
  {
    match: /supplier|concentration|rajesh/i,
    reply: '61% of purchases flow to one counterparty — Rajesh Mills Pvt Ltd (₹1.9 Cr of ₹3.1 Cr annually). That single-supplier dependence costs −36 points. Mitigants: a 9-year relationship, and GSTR-2A shows two new suppliers onboarding since Feb 2026. The memo carries a diversification covenant (<50% within 12 months).',
  },
  {
    match: /dscr|repay|emi|afford/i,
    reply: 'DSCR is **1.62×**, reconstructed from bank-verified cash flows rather than declared financials: ₹1.94L average monthly free cash against a ₹1.20L proposed EMI. Policy floor is 1.25×, so the file absorbs a 23% revenue shock before breaching.',
  },
  {
    match: /pd|default|risk\b/i,
    reply: 'The 12-month probability of default is **3.8%**, versus a cohort median of 6.1% — best quartile. The main statistical drivers are 23/24 cash-positive months and 96% GST-to-bank reconciliation. Expected loss on the ₹20L recommendation works out to ₹0.84L.',
  },
  {
    match: /rate|price|14\.5|interest/i,
    reply: 'The 14.5% p.a. recommendation is built bottom-up: 8.2% cost of funds + 2.6% opex + 2.1% credit cost (from PD×LGD) + 1.6% margin. For context, this borrower\'s realistic alternative is 18–24% from informal channels.',
  },
  {
    match: /bureau|cibil|thin/i,
    reply: 'The entity is new-to-credit — no institutional borrowing history, which costs −22 points. The proprietor\'s personal file (CIBIL 761, perfect 36-month auto-loan track) partially offsets it. This is precisely the thin-file segment the cash-flow model is designed to underwrite.',
  },
  {
    match: /gst|reconcil|filing/i,
    reply: 'GSTR-3B declared turnover reconciles with bank credits at **96.1%** across 24 periods — the single strongest positive driver (+58). One blemish: the Nov 2025 return was filed 11 days late during festive dispatch; tax was paid with interest, and it\'s treated as operational, not behavioural.',
  },
  {
    match: /approve|decision|recommend|condition/i,
    reply: 'The engine recommends **Approve with conditions**: ₹20L (vs ₹22L requested), 24 months at 14.5%, with a personal guarantee, a supplier-diversification covenant, and continuous AA-based monitoring. Score 742 clears the 700 approve line but sits below the 780 straight-through threshold — hence the human-in-the-loop review you\'re doing now.',
  },
];

export const assistantFallback =
  'I can explain any number on this file — try asking about the FlowScore, DSCR, the supplier-concentration flag, pricing, or why the recommendation is conditional. Every answer is grounded in the SHAP attribution retained for audit.';

export const assistantSuggestions = [
  'Why 742?',
  'Biggest risk?',
  'Can he repay?',
  'Why 14.5%?',
];
