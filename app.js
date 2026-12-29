// PCIP Exam Preparation Application Logic (PCI DSS v4.0.1)
// Target Examination: PCIP_New_V4 — Tuesday 29 December 2026
// Preserves all 540 questions, historical localStorage progress, flashcards, audio narration, tell-tales, backup/sync, and sandbox drill.

document.addEventListener('DOMContentLoaded', () => {
  function getQuestions() {
    if (typeof window !== 'undefined' && Array.isArray(window.PCIP_QUESTIONS) && window.PCIP_QUESTIONS.length > 0) {
      return window.PCIP_QUESTIONS;
    }
    if (typeof PCIP_QUESTIONS !== 'undefined' && Array.isArray(PCIP_QUESTIONS) && PCIP_QUESTIONS.length > 0) {
      return PCIP_QUESTIONS;
    }
    return [];
  }

  // ---------------------------------------------------------------------
  // 1. OFFICIAL 7 EXAM REPORT CATEGORIES & SIMPLIFIED 5-GROUP TAXONOMY
  // ---------------------------------------------------------------------
  const EXAM_DATE_ISO = '2026-12-29T09:00:00';
  const PERSONAL_READINESS_TARGET = 85;
  const PERSONAL_CATEGORY_TARGET = 80;
  const DEFAULT_PRACTICE_PASS_THRESHOLD = 75;

  // Ordered by revision priority from 29 Dec 2026 retake vs 23 Oct 2026 original exam report
  // (Section diagnostic percentages only — never weighted into a fake overall exam score)
  const OFFICIAL_CATEGORIES = [
    {
      id: 'SAQ Reporting',
      title: 'SAQ Reporting',
      octExamPct: 57,
      prevExamPct: 57,
      examDelta: 0,
      statusTag: 'Stuck (0%)',
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      sprintWeight: 28,
      balancedWeight: 22,
      dailyBaseCount: 8,
      summary: 'SAQ A, A-EP, B, B-IP, C, C-VT, P2PE, SAQ D (Merchant & Service Provider) selection scenarios, Sections 1–3, AOC & disqualifiers.'
    },
    {
      id: 'PCI DSS Overview',
      title: 'PCI DSS Overview',
      octExamPct: 50,
      prevExamPct: 50,
      examDelta: 0,
      statusTag: 'Stuck (0%)',
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      sprintWeight: 26,
      balancedWeight: 22,
      dailyBaseCount: 8,
      summary: 'High-level structure, 6 control objectives / 12 requirements mapping, Section 7 timeframes, Compensating vs Customised Approach & CDE/segmentation.'
    },
    {
      id: 'PCI Essentials',
      title: 'PCI Essentials',
      octExamPct: 80,
      prevExamPct: 60,
      examDelta: -20,
      statusTag: 'Dropped (-20%)',
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      sprintWeight: 20,
      balancedWeight: 18,
      dailyBaseCount: 7,
      summary: 'Payment ecosystem roles (cardholder, merchant, acquirer, issuer, card brands, processors, TPSPs), auth/clearing/settlement, PCI SSC vs brands & CHD vs SAD.'
    },
    {
      id: 'PCIP Welcome',
      title: 'PCIP Welcome',
      octExamPct: 66,
      prevExamPct: 33,
      examDelta: -33,
      statusTag: 'Dropped (-33%)',
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      sprintWeight: 18,
      balancedWeight: 16,
      dailyBaseCount: 7,
      summary: 'PCIP credential scope/limitations, Code of Professional Responsibility, 365-day retake policy, 14-day expiry grace period & annual CPE maintenance.'
    },
    {
      id: 'Requirements',
      title: 'Requirements',
      octExamPct: 60,
      prevExamPct: 77,
      examDelta: 17,
      statusTag: 'Improved (+17% · Passed!)',
      priority: 'Light Maint.',
      priorityBadge: 'bg-amber-100 text-amber-900 border-amber-300',
      sprintWeight: 8,
      balancedWeight: 12,
      dailyBaseCount: 5,
      summary: 'PCI DSS Requirements 1–12 technical and operational controls, requirement numbers, testing frequencies & exceptions (lighter maintenance rotation).'
    },
    {
      id: 'PCI Standard Overview',
      title: 'PCI Standard Overview',
      octExamPct: 80,
      prevExamPct: 80,
      examDelta: 0,
      statusTag: 'Held (80%)',
      priority: 'Maintenance',
      priorityBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      sprintWeight: 0,
      balancedWeight: 5,
      dailyBaseCount: 3,
      summary: 'Companion PCI SSC standards: PTS (POI/HSM/EPP), P2PE, Software Security Framework (SSF replacing PA-DSS), PIN, 3DS & MPoC.'
    },
    {
      id: 'Reporting Fundamentals',
      title: 'Reporting Fundamentals',
      octExamPct: 100,
      prevExamPct: 100,
      examDelta: 0,
      statusTag: 'Perfect (100%)',
      priority: 'Maintenance',
      priorityBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      sprintWeight: 0,
      balancedWeight: 5,
      dailyBaseCount: 2,
      summary: 'ROC vs AOC vs SAQ reporting rules, 5 ROC verdicts, AOC Part 3 outcomes, representative sampling, TPSP evidence & QSA workpaper retention.'
    }
  ];

  const LOWEST_FOUR_DOMAIN_IDS = ['SAQ Reporting', 'PCI DSS Overview', 'PCI Essentials', 'PCIP Welcome'];
  const LOWEST_FOUR_DOMAIN_SET = new Set(LOWEST_FOUR_DOMAIN_IDS);
  const CRITICAL_THREE_DOMAIN_SET = new Set(['PCIP Welcome', 'PCI DSS Overview', 'SAQ Reporting']);

  function normaliseExamCategoryName(cat) {
    if (cat === 'PCI Welcome' || cat === 'PCIP Welcome') return 'PCIP Welcome';
    return cat || '';
  }

  const OFFICIAL_CATEGORY_MAP = {};
  OFFICIAL_CATEGORIES.forEach(c => { OFFICIAL_CATEGORY_MAP[c.id] = c; });
  OFFICIAL_CATEGORY_MAP['PCI Welcome'] = OFFICIAL_CATEGORY_MAP['PCIP Welcome'];

  const SIMPLIFIED_GROUPS = [
    {
      id: 'PCI Fundamentals',
      title: 'Group 1: PCI Fundamentals',
      includesText: 'PCIP Welcome · PCI Essentials · PCI Standard Overview',
      summary: 'Payment ecosystem roles, transaction flow, PCI SSC vs payment brands, CHD vs SAD, companion standards (PTS, P2PE, SSF) and PCIP rules/ethics.'
    },
    {
      id: 'PCI DSS Overview',
      title: 'Group 2: PCI DSS Overview',
      includesText: 'Applicability · CDE · CHD & SAD · Scope & Segmentation · 6 Goals & 12 Requirements',
      summary: 'How PCI DSS applies, identifying CHD vs SAD, defining CDE boundaries, connected-to/security-impacting systems and scope reduction.'
    },
    {
      id: 'PCI DSS Requirements',
      title: 'Group 3: PCI DSS Requirements',
      includesText: 'Requirements 1–12 · Technical Controls · Control Numbers · Frequencies · Exceptions',
      summary: 'Detailed operational and technical requirements across Requirements 1 to 12, mandatory timeframes, TRAs and applicability rules.'
    },
    {
      id: 'Compliance Reporting',
      title: 'Group 4: Compliance Reporting',
      includesText: 'SAQ Reporting · Reporting Fundamentals · ROC · AOC · QSA · ISA · ASV · Validation',
      summary: 'Selecting the right SAQ, merchant vs service-provider validation rules, ROC/AOC mechanics, Compensating Controls and Customised Approach.'
    },
    {
      id: 'Exam Scenarios',
      title: 'Group 5: Exam Scenarios',
      includesText: 'Mixed Practical Scenarios · Choosing the Right SAQ or Requirement · Close Distractors',
      summary: 'Applied scenario questions drawn across the database without duplication — practise interpreting real-world merchant and service-provider cases.'
    }
  ];

  // Plain-English British English Study Guides for Mode D (Learn and Practise)
  const TOPIC_STUDY_GUIDES = {
    'PCI DSS Overview': {
      title: 'PCI DSS Overview — Core Study Guide',
      intro: 'PCI DSS applies to every entity that stores, processes, or transmits cardholder data (CHD) or sensitive authentication data (SAD), as well as entities that can affect the security of the cardholder data environment (CDE).',
      bullets: [
        'Account Data = CHD (PAN, cardholder name, expiry date, service code) + SAD (full track data, CVV/CVC/CID, PIN/PIN block). Never store SAD after authorisation — even if encrypted (issuers with documented business need are the sole exception under Req 3.3.3).',
        'Scope covers three groups of systems: (1) CDE systems handling CHD/SAD, (2) Connected-to systems, and (3) Security-impacting systems (such as Active Directory, firewalls, DNS/NTP, SIEM, and patch servers).',
        'Network segmentation is not mandatory, but without it a flat network brings the entire corporate network into PCI DSS scope. Merchants test segmentation annually (Req 11.4.5); service providers test segmentation every 6 months (Req 11.4.6).',
        'Masking (Req 3.4.1 — BIN + last 4 digits) applies only to visual displays/receipts. Stored PANs must be rendered unreadable via strong cryptography, keyed one-way hashes, truncation, or index tokens (Req 3.5.1).'
      ],
      trap: 'Outsourcing card processing or using tokenisation/P2PE reduces PCI DSS scope, but never completely eliminates an entity\'s responsibility to validate PCI DSS compliance (e.g. Req 12.8 TPSP oversight).'
    },
    'SAQ Reporting': {
      title: 'SAQ Reporting — Core Study Guide',
      intro: 'Self-Assessment Questionnaires (SAQs) allow eligible merchants and service providers to self-evaluate compliance. Selecting the right SAQ depends strictly on how card data enters the environment and whether any electronic storage exists.',
      bullets: [
        'SAQ A vs SAQ A-EP: SAQ A is for card-not-present merchants that 100% outsource payment pages via URL redirect or third-party hosted iframe. SAQ A-EP applies when the merchant\'s own web server delivers the checkout page, Direct Post form, or JavaScript affecting payment security.',
        'SAQ B vs SAQ B-IP: SAQ B is strictly imprint or analogue dial-up phone-line terminals (no IP). SAQ B-IP is standalone PTS-approved IP terminals isolated from other systems.',
        'SAQ C vs SAQ C-VT: SAQ C is payment application/POS software on an isolated Internet-connected network. SAQ C-VT is manual keyboard entry of single transactions into a third-party browser Virtual Terminal on an isolated PC with no card reader.',
        'SAQ P2PE: Requires a PCI SSC-listed, validated hardware P2PE solution where the merchant has zero access to cleartext data or decryption keys.',
        'Disqualifiers forcing SAQ D: Any electronic storage of CHD forces a merchant onto SAQ D for Merchants. Service providers are NEVER eligible for SAQs A–P2PE and must always use SAQ D for Service Providers.'
      ],
      trap: 'Entities completing an SAQ cannot use the PCI DSS v4.0 Customised Approach (which is restricted to ROC assessments), though they may use Compensating Controls (Appendix B/C) where a legitimate constraint exists.'
    },
    'Requirements': {
      title: 'PCI DSS Requirements 1–12 — Core Study Guide',
      intro: 'The 12 Requirements sit beneath 6 overarching control goals. High examination marks come from distinguishing closely related requirements and knowing exact PCI DSS v4.0.1 timeframes.',
      bullets: [
        'Network & Hardening (Reqs 1–2): Review NSC rulesets every 6 months (Req 1.2.7); block direct Internet-to-CDE traffic; change all vendor defaults and encrypt non-console admin access.',
        'Data at Rest vs Transit (Reqs 3–4): Quarterly review/deletion of stored CHD exceeding retention policy (Req 3.2.1); TLS 1.2/1.3 over open, public networks (Req 4.2.1); never send unprotected PAN via email/SMS/chat.',
        'Malware & Secure Systems (Reqs 5–6): Automated technical anti-phishing mechanisms (Req 5.4.1); critical/high patches within one month (Req 6.3.3); public web app WAF (Req 6.4.2); payment-page script inventory, justification & integrity (Req 6.4.3).',
        'Access, Auth & Physical (Reqs 7–9): 6-monthly user privilege reviews (Req 7.2.4); unique IDs, 90-day inactive account disablement, 15-min idle lock, 12-char passwords (Req 8.3.6), and MFA for ALL access into the CDE (Req 8.4.2); 90-day CCTV & visitor log retention (Req 9).',
        'Logging, Testing & Policy (Reqs 10–12): Daily automated log reviews (Req 10.4.1), 12-month log retention with 3 months immediately available (Req 10.5.1); quarterly rogue wireless, internal authenticated scans & external ASV scans (CVSS < 4.0); annual pen tests & IR plan tests; weekly FIM & payment-page tamper checks (Req 11.6.1).'
      ],
      trap: 'Watch Merchant vs Service Provider frequencies: merchants confirm scope and test segmentation annually (Reqs 12.5.2, 11.4.5); service providers must do both at least every 6 months (Reqs 12.5.2.1, 11.4.6).'
    },
    'PCIP Welcome': {
      title: 'PCIP Welcome & Qualification Rules — Core Study Guide',
      intro: 'Covers PCIP credential scope/limitations, the PCI SSC Code of Professional Responsibility, retake policies, 14-day renewal grace rules, and annual CPE maintenance.',
      bullets: [
        'PCIP Credential & Portability: Individual, sponsorship-free, 3-year credential that stays with you across job moves. Maintain with ≥30 CPEs over 3 years (minimum 10 CPEs every year, logged in 0.5-hour units in the PCI Portal before anniversary; keep proof ≥12 months) + annual maintenance fee.',
        'Retake & Expiry Rules: Failed first exam attempt can be retaken within 365 days by paying the exam retake fee (2nd fail or >365 days = full initial programme fee). Upon expiry, your name is removed from the public List of PCIPs the VERY NEXT DAY, with a strict 14-day renewal grace period.',
        'Authority & Marketing Limits: Active PCIPs may use "PCIP" and the logo next to their own personal name, never to market their employer company as "PCI Certified" or to sign external third-party QSA ROCs.',
        'Code of Professional Responsibility: Requires honesty, competence, due care, confidentiality, written conflict disclosure, and refusing executive pressure to falsify "In Place". Sanctions: Written Warning, Suspension, or Revocation.'
      ],
      trap: 'Unlike ISA (employer-sponsored; ends when you leave that company) and QSA (employed by a QSA Company), PCIP requires ZERO employer sponsorship — and after 14 days expired, maintenance renewal closes!'
    },
    'PCI Welcome': {
      title: 'PCIP Welcome & Qualification Rules — Core Study Guide',
      intro: 'Covers PCIP credential scope/limitations, the PCI SSC Code of Professional Responsibility, retake policies, 14-day renewal grace rules, and annual CPE maintenance.',
      bullets: [
        'PCIP Credential & Portability: Individual, sponsorship-free, 3-year credential maintained with ≥30 CPEs over 3 years (min 10 CPEs/year in 0.5-hr units) + annual fee.',
        'Retake & Expiry Rules: Retake within 365 days (+ retake fee); removed from public List of PCIPs the day after expiry with a strict 14-day renewal grace period.'
      ],
      trap: 'PCIP is personal and portable, cannot sign third-party QSA ROCs, and never certifies your employer company.'
    },
    'PCI Essentials': {
      title: 'PCI Essentials & Payment Ecosystem — Core Study Guide',
      intro: 'Understanding who does what across a card transaction — and who enforces compliance — eliminates some of the most common PCIP exam traps.',
      bullets: [
        'PCI SSC vs Payment Brands: The PCI SSC writes standards (PCI DSS, PTS, P2PE, SSF) and qualifies assessors. It has ZERO enforcement authority and levies NO fines. Payment Brands (Visa CISP, Mastercard SDP, Amex DSOP, Discover DISC) and Acquirers enforce compliance and set merchant/service-provider levels.',
        'Issuer vs Acquirer: The Issuer is the cardholder\'s bank and is the ONLY entity that approves or declines a transaction during authorisation. The Acquirer is the merchant\'s bank that processes merchant settlements and enforces merchant compliance.',
        'Transaction Phases (ACS): (1) Authorisation (real-time approval/decline by Issuer), (2) Clearing (exchange of transaction details), (3) Settlement (movement of funds to Merchant via Acquirer).',
        'Open-Loop (4-Party) vs Closed-Loop (3-Party): Visa and Mastercard are 4-party open networks (separate Issuers and Acquirers); traditional American Express and Discover act directly as both Issuer and Acquirer (3-party).'
      ],
      trap: 'Deploying EMV chip terminals stops counterfeit magnetic-stripe cloning at the terminal, but does NOT exempt a merchant from PCI DSS compliance!'
    },
    'PCI Standard Overview': {
      title: 'PCI Standard Overview — Core Study Guide',
      intro: 'Beyond PCI DSS, the PCI SSC maintains specialised technical standards for payment hardware, commercial payment software, PIN handling, and mobile acceptance.',
      bullets: [
        'PCI PTS (PIN Transaction Security): Hardware security and tamper-resistance standard for POI terminals, Encrypting PIN Pads (EPPs), and Hardware Security Modules (HSMs). Evaluated by labs, not merchants.',
        'PCI P2PE (Point-to-Point Encryption): Hardware-based encryption from a PTS-approved POI device directly to a validated P2PE decryption HSM environment so merchant networks never access cleartext card data or keys.',
        'PCI SSF (Software Security Framework): Formally retired and replaced PA-DSS. Consists of two standards: (1) Secure Software Standard (product security) and (2) Secure Software Lifecycle / Secure SLC Standard (vendor secure development practices).',
        'Other Standards: PCI PIN Security (PIN processing & Key Injection Facilities), PCI 3DS Core (Access Control Server / 3DS Server for e-commerce authentication), and PCI MPoC (Mobile Payments on COTS smartphones/tablets).'
      ],
      trap: 'PCI SSC Information Supplements and guidance documents clarify how to apply standards, but they never override or supersede mandatory PCI DSS requirements.'
    },
    'Reporting Fundamentals': {
      title: 'Reporting Fundamentals — Core Study Guide',
      intro: 'Covers how PCI DSS assessments are documented, signed, sampled, and validated using either the Defined Approach (with Compensating Controls) or the Customised Approach.',
      bullets: [
        'ROC vs SAQ vs AOC: Level 1 entities (and others required by brands/acquirers) undergo an on-site audit documented in a Report on Compliance (ROC). Eligible lower-volume entities complete an SAQ. Both culminate in a signed Attestation of Compliance (AOC).',
        'ROC Findings: In Place, Not Applicable (N/A — requires documented verification that the control/data truly does not exist), Not Tested (only when explicitly permitted by brand/acquirer scope), or Not in Place (results in a Non-Compliant AOC).',
        'Representative Sampling: Permitted only when populations share uniform, standardised configurations and automated controls; assessors must still test every distinct system type/function.',
        'Compensating Controls (Appendix B & C) vs Customised Approach (Appendix D & E): Compensating controls require a legitimate technical or business constraint (financial cost/budget is NEVER valid!) and must meet 4 criteria on a CCW. The Customised Approach requires NO constraint, mandates a formal Targeted Risk Analysis (Req 12.3.2), requires the assessor to derive custom test procedures, and cannot be used on SAQs.'
      ],
      trap: 'Even a single unmet requirement ("Not in Place") without a valid compensating control prevents issuing a full "Compliant" AOC.'
    },
    'PCI Fundamentals': {
      title: 'Group 1: PCI Fundamentals — Study Guide',
      intro: 'Combines PCI Welcome, PCI Essentials, and PCI Standard Overview into one foundational module.',
      bullets: [
        'PCI SSC writes standards and certifies QSAs/ISAs/ASVs/PCIPs; Payment Brands and Acquirers enforce compliance and issue fines.',
        'Issuers (cardholder banks) approve/decline transactions during Authorisation, followed by Clearing and Settlement via Acquirers (merchant banks).',
        'PCIP is an individual 3-year portable credential maintained with CPEs and bound by the Code of Professional Responsibility (Warning, Suspension, Revocation).',
        'Companion standards: PTS (tamper-resistant hardware), P2PE (point-to-point encryption), SSF (Secure Software + Secure SLC replacing PA-DSS), PIN, 3DS, and MPoC.'
      ],
      trap: 'Never confuse PCI SSC (standards body) with Payment Brands (enforcement) or PCIP (individual knowledge credential) with QSA/ISA (assessment roles).'
    },
    'PCI DSS Requirements': {
      title: 'Group 3: PCI DSS Requirements 1–12 — Study Guide',
      intro: 'Focuses on technical controls, exact requirement numbers, testing frequencies, and exceptions across Requirements 1 to 12.',
      bullets: [
        '1 month (30 days): critical/high patches (Req 6.3.3). Daily: automated log review (Req 10.4.1). Weekly: FIM & payment-page tamper alerts (Reqs 11.5.2, 11.6.1).',
        '3 months (quarterly): internal authenticated scans, external ASV scans (CVSS < 4.0), rogue wireless checks, stored CHD disposal checks, 90-day inactive account disablement, 90-day visitor log/CCTV retention.',
        '6 months: NSC ruleset reviews (Req 1.2.7), user access privilege reviews (Req 7.2.4), service-provider scope confirmation (Req 12.5.2.1) & service-provider segmentation pen tests (Req 11.4.6).',
        '12 months: security policy review, TRAs (Req 12.3.1/12.3.2), internal/external pen tests, merchant segmentation pen tests, staff phishing/awareness training, TPSP compliance checks, IR plan test, and 12m log retention (3m immediately available).'
      ],
      trap: 'Req 5.4.1 anti-phishing = automated technical controls; Req 12.6.3 = human security awareness training.'
    },
    'Compliance Reporting': {
      title: 'Group 4: Compliance Reporting — Study Guide',
      intro: 'Combines SAQ Reporting and Reporting Fundamentals: choosing the right SAQ, ROC/AOC rules, Compensating Controls, and the Customised Approach.',
      bullets: [
        'Match SAQ to architecture: A (redirect/iframe), A-EP (merchant web page/JS/Direct Post), B (dial-up/imprint), B-IP (standalone IP PTS terminal), C (segmented POS app), C-VT (browser virtual terminal, no reader), P2PE (listed hardware P2PE), D (any electronic CHD storage or any service provider).',
        'Compensating Controls (Appendix B/C) require a real technical/business constraint (never cost/budget).',
        'Customised Approach (Appendix D/E) needs no constraint, requires a Req 12.3.2 TRA and assessor-built test procedures, and is forbidden on SAQs.'
      ],
      trap: 'Service providers can never use SAQ A, B, or C — even if they store no card data. They must use SAQ D for Service Providers (or a ROC).'
    },
    'Exam Scenarios': {
      title: 'Group 5: Practical Exam Scenarios — Study Guide',
      intro: 'Scenario questions test your ability to read a short case study and identify the governing requirement, scope boundary, ecosystem role, or eligible SAQ.',
      bullets: [
        'Step 1 — Identify the entity: Is it a Merchant or a Service Provider? (Service providers have 6-monthly scope/segmentation duties and can only use SAQ D for Service Providers.)',
        'Step 2 — Check account data state: Is it SAD post-authorisation (always prohibited for merchants), PAN displayed on screen (masking Req 3.4.1), PAN stored at rest (Req 3.5.1 + forces SAQ D), or PAN in transit over public networks (Req 4.2.1)?',
        'Step 3 — Spot the action verb: "Detect and protect" = technical control; "train/educate" = awareness programme; "exploit/simulate attacker" = penetration test; "identify known vulnerabilities" = vulnerability scan.'
      ],
      trap: 'Read every word of all four options before submitting — eliminate options that use financial cost as a constraint or allow encrypted SAD storage post-authorisation.'
    }
  };

  function getQuestionExamCategory(q) {
    if (q && q.examCategory) {
      const norm = normaliseExamCategoryName(q.examCategory);
      if (OFFICIAL_CATEGORY_MAP[norm]) return OFFICIAL_CATEGORY_MAP[norm].id;
    }
    const cat = (q && q.category) || '';
    if (cat.startsWith('Req ')) return 'Requirements';
    if (cat.includes('SAQ')) return 'SAQ Reporting';
    if (cat.includes('Compensating') || cat.includes('Customized')) return 'Reporting Fundamentals';
    if (cat.includes('Other') || cat.includes('P2PE') || cat.includes('PTS')) return 'PCI Standard Overview';
    if (cat.includes('Scope') || cat.includes('Scoping') || cat.includes('CHD') || cat.includes('SAD')) return 'PCI DSS Overview';
    return 'PCI Essentials';
  }

  function getQuestionStudyGroups(q) {
    if (q && Array.isArray(q.studyGroups) && q.studyGroups.length > 0) return q.studyGroups;
    const ec = getQuestionExamCategory(q);
    const groups = [];
    if (ec === 'PCIP Welcome' || ec === 'PCI Welcome' || ec === 'PCI Essentials' || ec === 'PCI Standard Overview') groups.push('PCI Fundamentals');
    else if (ec === 'PCI DSS Overview') groups.push('PCI DSS Overview');
    else if (ec === 'Requirements') groups.push('PCI DSS Requirements');
    else groups.push('Compliance Reporting');
    if (q && q.isScenario) groups.push('Exam Scenarios');
    return groups;
  }

  function getCanonicalDomain(cat) {
    if (!cat) return 'General';
    if (cat.includes('CHD') || cat.includes('SAD')) return 'CHD vs SAD & Account Data';
    if (cat.includes('Foundations') || cat.includes('Roles')) return 'PCI Foundations & Brand Roles';
    if (cat.includes('Scope') || cat.includes('Scoping') || cat.includes('Segmentation')) return 'Scoping & Network Segmentation';
    if (cat.includes('Req 1 & 2')) return 'Req 1 & 2: Network & Hardening';
    if (cat.includes('Req 3 & 4')) return 'Req 3 & 4: Data Protection & Crypto';
    if (cat.includes('Req 5 & 6')) return 'Req 5 & 6: Malware & Secure Systems';
    if (cat.includes('Req 7 & 8')) return 'Req 7 & 8: Access Control & MFA';
    if (cat.includes('Req 9 & 10')) return 'Req 9 & 10: Physical & Logging';
    if (cat.includes('Req 11 & 12')) return 'Req 11 & 12: Testing, Monitoring & Policy';
    if (cat.includes('Compensating') || cat.includes('Customized')) return 'Compensating Controls & TRA';
    if (cat.includes('SAQ')) return 'SAQs & Assessment Validation';
    if (cat.includes('Other') || cat.includes('P2PE') || cat.includes('PTS')) return 'Other Standards (PTS, P2PE, SSF)';
    return cat;
  }

  // ---------------------------------------------------------------------
  // 2. STATE & NON-DESTRUCTIVE LOCALSTORAGE MIGRATION / PERSISTENCE
  // ---------------------------------------------------------------------
  let allQuestions = getQuestions();
  let currentTab = 'dashboard';
  let dashboardCategoryView = localStorage.getItem('pcip_dash_cat_view') || 'official7'; // 'official7' | 'simplified5'

  // Active Practice Mode: 'sprint' | 'quick' | 'weak' | 'balanced' | 'learn' | 'browse'
  let activePracticeMode = 'sprint';
  let sprintConfig = { count: 25, includeReqsMaint: true };
  let quickConfig = { count: 10, target: 'all' };
  let weakConfig = { count: 20 };
  let balancedConfig = { count: 20, useAdaptive: false };
  let learnConfig = { target: 'SAQ Reporting', hideGuide: false };

  let practiceFilter = 'all';
  let practiceSearch = '';
  let practiceStatusFilter = 'unanswered';
  let practiceShuffle = (localStorage.getItem('pcip_practice_shuffle') === 'true');
  let randomiseOptionOrder = (localStorage.getItem('pcip_randomise_options') !== 'false'); // true by default
  let practiceIndex = 0;
  let practiceFilteredList = [];
  let justSubmittedQid = null;

  // Structured Practice Session (used by Quick Practice, Weak Area Practice, Balanced Practice, Wrong Answers Session, Daily Plan)
  let practiceSession = null;
  // { mode, title, subtitle, questions: [...], answers: {}, submitted: {}, results: {}, optionPerms: {}, showSummary: false }

  // Persistent option permutations for Browse / Learn mode so options don't jump while clicking an answer
  let browseOptionPerms = {};

  // Build lookup tables for the verified 160-question bank (IDs 1..160 + legacyId mapping from 700-Q bank)
  const validQidSet = new Set(allQuestions.map(q => Number(q.id)));
  const legacyToNewQidMap = new Map();
  allQuestions.forEach(q => {
    if (q && q.legacyId) legacyToNewQidMap.set(Number(q.legacyId), Number(q.id));
  });

  // 1-Time Safe Non-Destructive Migration from legacy 700-Q localStorage IDs -> curated 160-Q IDs
  const BANK_V8_MIGRATION_KEY = 'pcip_bank_v8_160_migrated';
  if (localStorage.getItem(BANK_V8_MIGRATION_KEY) !== 'true') {
    const rawComp = JSON.parse(localStorage.getItem('pcip_completed_qids') || '[]');
    const rawAns = JSON.parse(localStorage.getItem('pcip_practice_answers') || '{}');
    const rawInc = JSON.parse(localStorage.getItem('pcip_incorrect') || '[]');
    const rawEver = JSON.parse(localStorage.getItem('pcip_ever_incorrect') || '[]');
    const rawBm = JSON.parse(localStorage.getItem('pcip_bookmarks') || '[]');
    const rawRev = JSON.parse(localStorage.getItem('pcip_revision_meta') || '{}');
    const rawNotes = JSON.parse(localStorage.getItem('pcip_question_notes') || '{}');
    const rawAct = JSON.parse(localStorage.getItem('pcip_activity_log') || '[]');

    const hasLegacyProgress = rawComp.length > 0 || Object.keys(rawAns).length > 0 || rawEver.length > 0 || rawBm.length > 0;
    if (hasLegacyProgress && legacyToNewQidMap.size > 0) {
      try {
        localStorage.setItem('pcip_legacy_700q_snapshot', JSON.stringify({
          migratedAt: new Date().toISOString(),
          completedQids: rawComp,
          userAnswers: rawAns,
          incorrectQids: rawInc,
          everIncorrectQids: rawEver,
          bookmarks: rawBm,
          revisionMeta: rawRev,
          questionNotes: rawNotes
        }));
      } catch (_) {}

      const remapArr = arr => Array.from(new Set(
        (arr || []).map(id => legacyToNewQidMap.get(Number(id))).filter(id => id && validQidSet.has(id))
      ));
      const remapObj = obj => {
        const out = {};
        Object.keys(obj || {}).forEach(k => {
          const nid = legacyToNewQidMap.get(Number(k));
          if (nid && validQidSet.has(nid)) out[nid] = obj[k];
        });
        return out;
      };

      const newComp = remapArr(rawComp);
      const newAns = remapObj(rawAns);
      const newSub = {};
      newComp.forEach(id => { newSub[id] = true; });
      const newInc = remapArr(rawInc);
      const newEver = remapArr([...rawEver, ...rawInc]);
      const newBm = remapArr(rawBm);
      const newRev = remapObj(rawRev);
      const newNotes = remapObj(rawNotes);
      const newAct = (rawAct || []).map(ev => {
        if (!ev) return null;
        const nid = legacyToNewQidMap.get(Number(ev.qid)) || (validQidSet.has(Number(ev.qid)) ? Number(ev.qid) : null);
        if (!nid) return null;
        return { ...ev, qid: nid, examCategory: normaliseExamCategoryName(ev.examCategory) };
      }).filter(Boolean);

      localStorage.setItem('pcip_completed_qids', JSON.stringify(newComp));
      localStorage.setItem('pcip_practice_answers', JSON.stringify(newAns));
      localStorage.setItem('pcip_practice_submitted', JSON.stringify(newSub));
      localStorage.setItem('pcip_incorrect', JSON.stringify(newInc));
      localStorage.setItem('pcip_ever_incorrect', JSON.stringify(newEver));
      localStorage.setItem('pcip_bookmarks', JSON.stringify(newBm));
      localStorage.setItem('pcip_revision_meta', JSON.stringify(newRev));
      localStorage.setItem('pcip_question_notes', JSON.stringify(newNotes));
      localStorage.setItem('pcip_activity_log', JSON.stringify(newAct));
    }
    localStorage.setItem(BANK_V8_MIGRATION_KEY, 'true');
  }

  // Historical preserved localStorage keys (strictly validated against validQidSet 1..160)
  let userAnswers = JSON.parse(localStorage.getItem('pcip_practice_answers') || '{}');
  let userSubmitted = JSON.parse(localStorage.getItem('pcip_practice_submitted') || '{}');
  const storedCompleted = JSON.parse(localStorage.getItem('pcip_completed_qids') || '[]');
  let completedQids = new Set(storedCompleted.map(Number).filter(id => validQidSet.has(id)));

  Object.keys(userSubmitted).forEach(qid => {
    const num = Number(qid);
    if (userSubmitted[qid] && validQidSet.has(num)) completedQids.add(num);
    else if (!validQidSet.has(num)) delete userSubmitted[qid];
  });
  Object.keys(userAnswers).forEach(qid => {
    const num = Number(qid);
    if (!validQidSet.has(num)) delete userAnswers[qid];
    else if (Array.isArray(userAnswers[qid]) && userAnswers[qid].length > 0) completedQids.add(num);
  });
  completedQids.forEach(qid => { userSubmitted[qid] = true; });

  let bookmarks = new Set(JSON.parse(localStorage.getItem('pcip_bookmarks') || '[]').map(Number).filter(id => validQidSet.has(id)));
  let incorrectQids = new Set(JSON.parse(localStorage.getItem('pcip_incorrect') || '[]').map(Number).filter(id => validQidSet.has(id)));
  let everIncorrectQids = new Set(JSON.parse(localStorage.getItem('pcip_ever_incorrect') || '[]').map(Number).filter(id => validQidSet.has(id)));
  incorrectQids.forEach(id => everIncorrectQids.add(Number(id)));

  // Smart Revision & Spaced-Repetition Metadata
  let revisionMeta = JSON.parse(localStorage.getItem('pcip_revision_meta') || '{}');
  let activityLog = (JSON.parse(localStorage.getItem('pcip_activity_log') || '[]') || []).map(e => (
    e ? { ...e, examCategory: normaliseExamCategoryName(e.examCategory) } : e
  )).filter(Boolean);
  let mockHistory = JSON.parse(localStorage.getItem('pcip_mock_history') || '[]');
  let balancedRotationIdx = parseInt(localStorage.getItem('pcip_balanced_rotation_idx') || '0', 10) || 0;
  let questionNotes = JSON.parse(localStorage.getItem('pcip_question_notes') || '{}'); // qid -> string
  let practiceStrikes = {}; // qid -> Set of struck origIdx
  let examStrikes = {}; // qid -> Set of struck origIdx
  let isDarkMode = (localStorage.getItem('pcip_dark_mode') === 'true');

  function applyDarkModeUi() {
    const root = document.documentElement || document.body;
    if (root && root.classList) {
      if (isDarkMode) root.classList.add('dark-mode');
      else root.classList.remove('dark-mode');
    }
    const icon = document.getElementById('theme-toggle-icon');
    const lbl = document.getElementById('theme-toggle-label');
    if (icon) icon.textContent = isDarkMode ? '☀️' : '🌙';
    if (lbl) lbl.textContent = isDarkMode ? 'Light' : 'Dark';
  }
  window.toggleDarkMode = function() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('pcip_dark_mode', isDarkMode ? 'true' : 'false');
    applyDarkModeUi();
  };
  applyDarkModeUi();

  window.editQuestionNote = function(qid) {
    const cur = questionNotes[qid] || '';
    const next = typeof prompt === 'function'
      ? prompt(`Personal study note for Question #${qid} (leave empty to clear):`, cur)
      : null;
    if (next === null) return;
    const trimmed = String(next).trim();
    if (trimmed) questionNotes[qid] = trimmed;
    else delete questionNotes[qid];
    localStorage.setItem('pcip_question_notes', JSON.stringify(questionNotes));
    if (currentTab === 'practice') renderPracticeQuestion();
    else if (currentTab === 'review' && typeof renderReviewView === 'function') renderReviewView();
  };

  const DETAILED_REF_SECTION_IDS = new Set([
    'cheat-exam-cram',
    'cheat-12-requirements',
    'cheat-table-frequencies',
    'cheat-saq-decision',
    'cheat-chd-vs-sad',
    'cheat-ecosystem-roles',
    'cheat-top-traps',
    'cheat-scoping-segmentation',
    'cheat-reporting-roc-aoc',
    'cheat-payment-lifecycle-brands',
    'cheat-v401-changes'
  ]);
  let cheatSheetDisplayMode = 'calm';

  window.setCheatSheetDisplayMode = function(mode) {
    cheatSheetDisplayMode = mode === 'full' ? 'full' : 'calm';
    const wrapper = document.getElementById('cheat-detailed-reference-wrapper');
    const toggleBtn = document.getElementById('toggle-detailed-ref-btn');
    const calmBtn = document.getElementById('cheat-mode-calm-btn');
    const fullBtn = document.getElementById('cheat-mode-full-btn');
    if (wrapper && wrapper.classList) {
      if (cheatSheetDisplayMode === 'full') wrapper.classList.remove('hidden');
      else wrapper.classList.add('hidden');
    }
    if (toggleBtn) {
      toggleBtn.textContent = cheatSheetDisplayMode === 'full'
        ? '🌙 Hide Detailed Reference Tables (Simple View) ▲'
        : '📚 Show Detailed Reference Tables (A–J) ▼';
    }
    if (calmBtn && fullBtn) {
      if (cheatSheetDisplayMode === 'calm') {
        calmBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-400 text-slate-950 cursor-pointer shadow-xs';
        fullBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 hover:text-white cursor-pointer';
      } else {
        fullBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-white text-slate-950 cursor-pointer shadow-xs';
        calmBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 hover:text-white cursor-pointer';
      }
    }
  };

  window.toggleCheatSheetDetailedRef = function() {
    window.setCheatSheetDisplayMode(cheatSheetDisplayMode === 'full' ? 'calm' : 'full');
  };
  window.setCheatSheetDisplayMode('calm');

  function ensureCheatSectionVisibleById(sectionId) {
    if (sectionId && DETAILED_REF_SECTION_IDS.has(sectionId) && cheatSheetDisplayMode !== 'full') {
      window.setCheatSheetDisplayMode('full');
    }
  }

  window.jumpToCheatSheetForQuestion = function(qid) {
    const q = allQuestions.find(x => x.id === Number(qid));
    let targetId = 'cheat-12-requirements';
    if (q) {
      const ec = getQuestionExamCategory(q);
      const blob = `${q.category || ''} ${q.v4_ref || ''} ${q.question || ''}`;
      if (ec === 'SAQ Reporting' || /\bSAQ\b/i.test(blob)) targetId = 'cheat-saq-decision';
      else if (ec === 'Reporting Fundamentals' || /\b(ROC|AOC|In Place with Remediation|Not Tested|Sampling|Compensating|Customi[sz]ed)\b/i.test(blob)) targetId = 'cheat-reporting-roc-aoc';
      else if (ec === 'PCIP Welcome' || ec === 'PCI Welcome' || ec === 'PCI Essentials' || /\b(CPE|PCIP|Clearing|Settlement|Open-Loop|Closed-Loop|CISP|SDP|DSOP|DISC|EMV|Luhn|PayFac)\b/i.test(blob)) targetId = 'cheat-payment-lifecycle-brands';
      else if (/\b(CHD|SAD|CVV|PAN|truncat|masking|tokeni[sz])/i.test(blob)) targetId = 'cheat-chd-vs-sad';
      else if (ec === 'PCI Standard Overview' || /\b(Appendix|PTS|SRED|P2PE|SSF|MPoC|3DS|Connected-To|Security-Impacting)\b/i.test(blob)) targetId = 'cheat-scoping-segmentation';
      else if (/\b(every three months|every six months|within 30|within one month|12 months|90 days|15 minutes|quarterly|semi-annual)\b/i.test(blob)) targetId = 'cheat-table-frequencies';
    }
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    ensureCheatSectionVisibleById(targetId);
    const secEl = document.getElementById(targetId);
    if (secEl && typeof secEl.scrollIntoView === 'function') {
      secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.openCheatSheetSection = function(sectionId) {
    const targetId = sectionId || 'cheat-calm-focus';
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    ensureCheatSectionVisibleById(targetId);
    const secEl = document.getElementById(targetId);
    if (secEl && typeof secEl.scrollIntoView === 'function') {
      secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.listenToTelltaleAudio = function(weakTopicId) {
    if (!weakTopicId) return;
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    const weakSec = document.getElementById('cheatsheet-weak-areas-section');
    if (weakSec && typeof weakSec.scrollIntoView === 'function') {
      weakSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (typeof window.playWeakTopicAudio === 'function') {
      window.playWeakTopicAudio(weakTopicId);
    }
  };

  // Safe migration: backfill revisionMeta for any pre-existing answered questions without overwriting existing records
  completedQids.forEach(qid => {
    if (!revisionMeta[qid]) {
      const isWrong = incorrectQids.has(qid);
      const prevAns = userAnswers[qid] || null;
      revisionMeta[qid] = {
        attempts: 1,
        correctCount: isWrong ? 0 : 1,
        wrongCount: isWrong ? 1 : 0,
        consecutiveCorrect: isWrong ? 0 : 1,
        lastResult: !isWrong,
        lastAnswer: prevAns,
        previousWrongAnswer: isWrong ? prevAns : (everIncorrectQids.has(qid) ? prevAns : null),
        confidence: null,
        difficult: false,
        understood: false,
        lastAttemptAt: 0,
        nextReviewAt: isWrong ? 0 : (Date.now() + 24 * 3600 * 1000),
        intervalHours: isWrong ? 0.5 : 24,
        recentResults: [!isWrong]
      };
    }
  });

  function saveAllState() {
    localStorage.setItem('pcip_completed_qids', JSON.stringify([...completedQids]));
    localStorage.setItem('pcip_practice_submitted', JSON.stringify(userSubmitted));
    localStorage.setItem('pcip_practice_answers', JSON.stringify(userAnswers));
    localStorage.setItem('pcip_incorrect', JSON.stringify([...incorrectQids]));
    localStorage.setItem('pcip_ever_incorrect', JSON.stringify([...everIncorrectQids]));
    localStorage.setItem('pcip_bookmarks', JSON.stringify([...bookmarks]));
    localStorage.setItem('pcip_revision_meta', JSON.stringify(revisionMeta));
    localStorage.setItem('pcip_activity_log', JSON.stringify(activityLog.slice(-3000)));
    localStorage.setItem('pcip_mock_history', JSON.stringify(mockHistory.slice(-50)));
    localStorage.setItem('pcip_question_notes', JSON.stringify(questionNotes));
  }
  saveAllState();

  function shuffleArrayCopy(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getIdentityPerm(n) {
    return Array.from({ length: n }, (_, i) => i);
  }

  function getPracticeOptionPerm(q) {
    const n = (q && Array.isArray(q.options)) ? q.options.length : 4;
    if (!randomiseOptionOrder) return getIdentityPerm(n);
    if (practiceSession && practiceSession.optionPerms) {
      if (!practiceSession.optionPerms[q.id]) {
        practiceSession.optionPerms[q.id] = shuffleArrayCopy(getIdentityPerm(n));
      }
      return practiceSession.optionPerms[q.id];
    }
    if (!browseOptionPerms[q.id]) {
      browseOptionPerms[q.id] = shuffleArrayCopy(getIdentityPerm(n));
    }
    return browseOptionPerms[q.id];
  }

  function ensureRevisionEntry(qid) {
    if (!revisionMeta[qid]) {
      revisionMeta[qid] = {
        attempts: 0,
        correctCount: 0,
        wrongCount: 0,
        consecutiveCorrect: 0,
        lastResult: null,
        lastAnswer: null,
        previousWrongAnswer: null,
        confidence: null,
        difficult: false,
        understood: false,
        lastAttemptAt: 0,
        nextReviewAt: 0,
        intervalHours: 0,
        recentResults: []
      };
    }
    return revisionMeta[qid];
  }

  function computeNextIntervalHours(entry, isCorrect, confidence) {
    if (!isCorrect) return 0.5; // Return soon (30 mins)
    if (confidence === 'guessed') return 4; // Guessed correct answers return quickly for verification
    if (confidence === 'unsure') return 16; // Unsure correct answers return within a day
    if (entry.difficult) return 24;
    const streak = Math.max(1, entry.consecutiveCorrect || 1);
    if (streak === 1) return 36;
    if (streak === 2) return 96;
    if (streak === 3) return 192;
    return 336; // 14 days cap — never permanently removed from revision
  }

  function recordQuestionAttempt(q, selectedOrigIndices, isCorrect, modeName) {
    const now = Date.now();
    const qid = Number(q.id);
    const entry = ensureRevisionEntry(qid);

    userAnswers[qid] = [...selectedOrigIndices];
    userSubmitted[qid] = true;
    completedQids.add(qid);

    entry.attempts = (entry.attempts || 0) + 1;
    entry.lastResult = isCorrect;
    entry.lastAnswer = [...selectedOrigIndices];
    entry.lastAttemptAt = now;
    entry.recentResults = [...(entry.recentResults || []), isCorrect].slice(-6);

    if (!isCorrect) {
      entry.wrongCount = (entry.wrongCount || 0) + 1;
      entry.consecutiveCorrect = 0;
      entry.previousWrongAnswer = [...selectedOrigIndices];
      entry.understood = false;
      incorrectQids.add(qid);
      everIncorrectQids.add(qid);
    } else {
      entry.correctCount = (entry.correctCount || 0) + 1;
      entry.consecutiveCorrect = (entry.consecutiveCorrect || 0) + 1;
      if (incorrectQids.has(qid) && !entry.previousWrongAnswer && userAnswers[qid]) {
        entry.previousWrongAnswer = [...selectedOrigIndices];
      }
      incorrectQids.delete(qid);
    }

    const hrs = computeNextIntervalHours(entry, isCorrect, entry.confidence);
    entry.intervalHours = hrs;
    entry.nextReviewAt = now + hrs * 3600 * 1000;

    activityLog.push({
      qid,
      ts: now,
      correct: isCorrect,
      examCategory: getQuestionExamCategory(q),
      mode: modeName || 'practice'
    });

    saveAllState();
  }

  window.setQuestionConfidence = function(qid, confLevel) {
    qid = Number(qid);
    const entry = ensureRevisionEntry(qid);
    entry.confidence = (entry.confidence === confLevel) ? null : confLevel;
    const isCorr = entry.lastResult !== false && !incorrectQids.has(qid);
    const hrs = computeNextIntervalHours(entry, isCorr, entry.confidence);
    entry.intervalHours = hrs;
    entry.nextReviewAt = Date.now() + hrs * 3600 * 1000;
    if (confLevel === 'guessed' || confLevel === 'unsure') {
      entry.understood = false;
    }
    saveAllState();
    updatePracticeStats();
    if (currentTab === 'practice') renderPracticeQuestion();
    if (currentTab === 'review') renderReviewView();
    if (currentTab === 'dashboard') renderDashboard();
  };

  window.toggleQuestionDifficult = function(qid) {
    qid = Number(qid);
    const entry = ensureRevisionEntry(qid);
    entry.difficult = !entry.difficult;
    if (entry.difficult) {
      entry.understood = false;
      entry.nextReviewAt = Math.min(entry.nextReviewAt || Date.now(), Date.now() + 6 * 3600 * 1000);
    }
    saveAllState();
    updatePracticeStats();
    if (currentTab === 'practice') renderPracticeQuestion();
    if (currentTab === 'review') renderReviewView();
    if (currentTab === 'dashboard') renderDashboard();
  };

  window.markQuestionUnderstood = function(qid) {
    qid = Number(qid);
    const entry = ensureRevisionEntry(qid);
    entry.understood = true;
    entry.difficult = false;
    if (entry.confidence === 'guessed' || entry.confidence === 'unsure') {
      entry.confidence = 'confident';
    }
    incorrectQids.delete(qid);
    // Keep in everIncorrectQids and schedule spaced-repetition retest in 3 days (never permanently deleted!)
    entry.intervalHours = 72;
    entry.nextReviewAt = Date.now() + 72 * 3600 * 1000;
    saveAllState();
    updatePracticeStats();
    if (currentTab === 'review') renderReviewView();
    if (currentTab === 'dashboard') renderDashboard();
    if (typeof window.renderCheatsheetWeakAreas === 'function') window.renderCheatsheetWeakAreas();
  };

  window.scheduleQuestionRetestNow = function(qid) {
    qid = Number(qid);
    const entry = ensureRevisionEntry(qid);
    entry.understood = false;
    entry.nextReviewAt = Date.now() - 1000; // Immediately due in spaced repetition
    entry.intervalHours = 0.25;
    saveAllState();
    updatePracticeStats();
    if (currentTab === 'review') renderReviewView();
    if (currentTab === 'dashboard') renderDashboard();
  };

  // ---------------------------------------------------------------------
  // 3. CATEGORY ANALYTICS, READINESS BANDS & SMART ADAPTIVE WEIGHTING
  // ---------------------------------------------------------------------
  function isQuestionRequiringRevision(q) {
    const qid = q.id;
    const m = revisionMeta[qid];
    if (incorrectQids.has(qid)) return true;
    if (!m) return false;
    if (m.understood) {
      return (m.nextReviewAt && m.nextReviewAt <= Date.now());
    }
    if (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure') return true;
    if ((m.wrongCount || 0) >= 2 && (m.consecutiveCorrect || 0) < 2) return true;
    if (everIncorrectQids.has(qid) && (m.consecutiveCorrect || 0) < 2) return true;
    return false;
  }

  function isQuestionUncertain(q) {
    const m = q && revisionMeta[q.id];
    if (!m) return false;
    return !!(m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure');
  }

  function getPerformanceBand(accPct, attemptedCount) {
    if (attemptedCount === 0 || accPct === null) {
      return {
        label: 'Not yet assessed.',
        shortBand: 'Not yet assessed',
        readinessNote: 'Not yet assessed.',
        colorText: 'text-slate-600',
        colorBg: 'bg-slate-100 text-slate-700 border-slate-200',
        barColor: 'bg-slate-300'
      };
    }
    const needMore = attemptedCount < 5;
    if (accPct < 70) {
      return {
        label: 'Needs improvement',
        shortBand: 'Below 70%',
        readinessNote: needMore ? 'More questions needed to assess readiness.' : 'Needs improvement (<70%)',
        colorText: 'text-rose-700',
        colorBg: 'bg-rose-100 text-rose-800 border-rose-300',
        barColor: 'bg-rose-500'
      };
    }
    if (accPct < 85) {
      return {
        label: 'Developing',
        shortBand: '70%–84%',
        readinessNote: needMore ? 'More questions needed to assess readiness.' : 'Developing (70% to <85%)',
        colorText: 'text-amber-700',
        colorBg: 'bg-amber-100 text-amber-900 border-amber-300',
        barColor: 'bg-amber-500'
      };
    }
    return {
      label: 'Practice target achieved',
      shortBand: '≥85%',
      readinessNote: needMore ? 'More questions needed to assess readiness.' : 'Practice target achieved (≥85%)',
      colorText: 'text-emerald-700',
      colorBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      barColor: 'bg-emerald-500'
    };
  }

  function computePoolDetailedStats(pool, prevExamPct = null, catId = null) {
    const total = pool.length;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let realIncorrect = 0;
    let fixedAfterWrong = 0;
    let revisionCount = 0;
    let confRated = 0;
    let confScoreSum = 0;

    pool.forEach(q => {
      const m = revisionMeta[q.id];
      const ans = userAnswers[q.id];
      const isMockBlank = completedQids.has(q.id) && Array.isArray(ans) && ans.length === 0
        && (!m || ((m.correctCount || 0) === 0 && (!Array.isArray(m.lastAnswer) || m.lastAnswer.length === 0) && !m.confidence && !m.difficult));
      if (completedQids.has(q.id)) {
        attempted++;
        if (incorrectQids.has(q.id)) {
          incorrect++;
          if (!isMockBlank) realIncorrect++;
        } else {
          correct++;
        }
      }
      if (!incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !isMockBlank) {
        fixedAfterWrong++;
      }
      if (isQuestionRequiringRevision(q)) revisionCount++;
      if (m && m.confidence) {
        confRated++;
        if (m.confidence === 'confident') confScoreSum += 100;
        else if (m.confidence === 'unsure') confScoreSum += 50;
        else if (m.confidence === 'guessed') confScoreSum += 15;
      }
    });

    const accPct = attempted > 0 ? Math.round((correct / attempted) * 100) : null;
    const improvement = (accPct !== null && prevExamPct !== null && attempted >= 3)
      ? (accPct - prevExamPct)
      : null;

    // Confidence summary
    let confidenceLabel = 'Not yet rated';
    if (confRated > 0) {
      const avgConf = Math.round(confScoreSum / confRated);
      if (avgConf >= 75) confidenceLabel = `High (${confRated} rated)`;
      else if (avgConf >= 45) confidenceLabel = `Moderate (${confRated} rated)`;
      else confidenceLabel = `Low / Guessing (${confRated} rated)`;
    }

    // Recent trend from activityLog for this category (requiring >= 4 logged attempts so 1-2 questions don't skew)
    let trendLabel = 'More questions needed';
    let recentAcc = accPct;
    let declinedFromStrong = false;
    if (catId) {
      const normCatId = normaliseExamCategoryName(catId);
      const catEvents = activityLog.filter(e => normaliseExamCategoryName(e.examCategory) === normCatId);
      if (catEvents.length >= 4) {
        const lastWindow = catEvents.slice(-5);
        recentAcc = Math.round((lastWindow.filter(e => e.correct).length / lastWindow.length) * 100);
        if (catEvents.length >= 6) {
          const prevWindow = catEvents.slice(-10, -5);
          const prevWinAcc = Math.round((prevWindow.filter(e => e.correct).length / prevWindow.length) * 100);
          if (recentAcc >= prevWinAcc + 8) trendLabel = `↑ Improving (${recentAcc}% recent)`;
          else if (recentAcc <= prevWinAcc - 8) trendLabel = `↓ Declining (${recentAcc}% recent)`;
          else trendLabel = `→ Steady (${recentAcc}% recent)`;
        } else if (prevExamPct !== null) {
          if (recentAcc >= prevExamPct + 8) trendLabel = `↑ Up vs Oct exam (${recentAcc}% recent)`;
          else if (recentAcc <= prevExamPct - 8) trendLabel = `↓ Down vs Oct exam (${recentAcc}% recent)`;
          else trendLabel = `→ Steady (${recentAcc}% recent)`;
        }
        if (prevExamPct !== null && prevExamPct >= 80 && recentAcc < 78) {
          declinedFromStrong = true;
        }
      }
    }

    const band = getPerformanceBand(accPct, attempted);
    return {
      total,
      attempted,
      unanswered: Math.max(0, total - attempted),
      correct,
      incorrect,
      realIncorrect,
      fixedAfterWrong,
      totalPastWrong: realIncorrect + fixedAfterWrong,
      revisionCount,
      accPct,
      recentAcc,
      improvement,
      confidenceLabel,
      trendLabel,
      declinedFromStrong,
      band
    };
  }

  function getOfficialCategoryStats(catId) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const def = OFFICIAL_CATEGORY_MAP[catId];
    const pool = allQuestions.filter(q => getQuestionExamCategory(q) === catId);
    return computePoolDetailedStats(pool, def ? def.prevExamPct : null, catId);
  }

  function getSimplifiedGroupStats(groupId) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const pool = allQuestions.filter(q => getQuestionStudyGroups(q).includes(groupId));
    return computePoolDetailedStats(pool, null, null);
  }

  // Smart Adaptive Category Weights across all 7 categories (Addition 4)
  // Avoids knee-jerk changes on 1-2 questions (requires >= 4 attempts before adapting), boosts any declining strong category,
  // tapers extra boost when a weak category stays >= 85% across >= 8 attempts, and never drops any category below 6%.
  function computeAdaptiveCategoryWeights(useAdaptive = true) {
    const rawWeights = {};
    OFFICIAL_CATEGORIES.forEach(c => {
      let w = c.balancedWeight;
      if (useAdaptive) {
        const st = getOfficialCategoryStats(c.id);
        if (st.attempted >= 4 && st.accPct !== null) {
          const effAcc = st.recentAcc !== null ? Math.round((st.accPct + st.recentAcc) / 2) : st.accPct;
          if (effAcc < 70) {
            w += Math.min(14, Math.round((78 - effAcc) * 0.55));
          } else if (effAcc < 80) {
            w += Math.min(8, Math.round((84 - effAcc) * 0.4));
          } else if (effAcc >= 85 && st.attempted >= 8 && st.revisionCount <= 1) {
            // Gradually taper excess boost while keeping regular maintenance coverage (min floor 6)
            w = Math.max(6, Math.round(w * 0.72));
          }
          if (st.declinedFromStrong) {
            w += 8; // Immediately reinforce previously strong category showing practice decline
          }
        }
        if (st.revisionCount >= 3) {
          w += Math.min(6, st.revisionCount);
        }
      }
      rawWeights[c.id] = Math.max(5, w);
    });

    const sum = Object.values(rawWeights).reduce((a, b) => a + b, 0) || 100;
    const pctMap = {};
    OFFICIAL_CATEGORIES.forEach(c => {
      pctMap[c.id] = (rawWeights[c.id] / sum) * 100;
    });
    return pctMap;
  }

  // Allocate `totalCount` questions across all 7 categories with largest-remainder + cross-session rotation
  // so small sessions (10Q, 20Q) rotate remainders fairly and never exclude a 5% category by rounding!
  function allocateBalancedCategoryQuotas(totalCount, useAdaptive = false, advanceRotation = true) {
    const weightsPct = computeAdaptiveCategoryWeights(useAdaptive);
    const nCats = OFFICIAL_CATEGORIES.length;
    const rot = balancedRotationIdx % nCats;
    if (advanceRotation) {
      balancedRotationIdx = (balancedRotationIdx + 1) % nCats;
      localStorage.setItem('pcip_balanced_rotation_idx', String(balancedRotationIdx));
    }

    const quotas = {};
    const remainders = [];
    let assigned = 0;

    OFFICIAL_CATEGORIES.forEach((c, idx) => {
      const exact = (totalCount * weightsPct[c.id]) / 100;
      let base = Math.floor(exact);
      // For sessions >= 14 questions, guarantee at least 1 question from every single one of the 7 categories
      if (totalCount >= 14 && base === 0) {
        base = 1;
      }
      const maxAvail = allQuestions.filter(q => getQuestionExamCategory(q) === c.id).length;
      base = Math.min(base, maxAvail);
      quotas[c.id] = base;
      assigned += base;
      // Rotated tie-break priority so 0.5 remainders alternate across sessions
      const rotOrder = (idx - rot + nCats) % nCats;
      remainders.push({ id: c.id, rem: exact - Math.floor(exact), rotOrder, maxAvail });
    });

    // If minimum-1 rule pushed assigned > totalCount (unlikely), trim from highest quota
    while (assigned > totalCount) {
      const largest = Object.keys(quotas).sort((a, b) => quotas[b] - quotas[a])[0];
      if (quotas[largest] <= 1) break;
      quotas[largest]--;
      assigned--;
    }

    // Distribute remaining slots by fractional remainder + rotated tie-breaker
    // Special rotation safeguard for 10-question sessions: ensure categories with 0 base still rotate in regularly!
    remainders.sort((a, b) => {
      if (Math.abs(b.rem - a.rem) > 0.12) return b.rem - a.rem;
      return a.rotOrder - b.rotOrder;
    });

    for (const r of remainders) {
      if (assigned >= totalCount) break;
      if (quotas[r.id] < r.maxAvail) {
        quotas[r.id]++;
        assigned++;
      }
    }

    // Any final shortfall (e.g. if a small category hit maxAvail) overflows into remaining categories
    let guard = 0;
    while (assigned < totalCount && guard < 100) {
      guard++;
      for (const r of remainders) {
        if (assigned >= totalCount) break;
        if (quotas[r.id] < r.maxAvail) {
          quotas[r.id]++;
          assigned++;
        }
      }
    }
    return quotas;
  }

  // Score & select questions within a pool using spaced repetition, uncertainty, difficulty, and anti-repeat recency
  function selectPrioritisedQuestionsFromPool(pool, count, usedIds, modeHint = 'balanced') {
    if (count <= 0 || !pool.length) return [];
    const now = Date.now();
    const RECENT_COOLDOWN_MS = 15 * 60 * 1000; // Avoid re-showing questions answered in the last 15 mins unless no alternatives exist

    const scored = pool
      .filter(q => !usedIds.has(q.id))
      .map(q => {
        const m = revisionMeta[q.id];
        const isWrong = incorrectQids.has(q.id);
        const isUnans = !completedQids.has(q.id);
        const lastTs = (m && m.lastAttemptAt) ? m.lastAttemptAt : 0;
        const recentlySeen = lastTs > 0 && (now - lastTs) < RECENT_COOLDOWN_MS;
        const dueSr = m && m.nextReviewAt && m.nextReviewAt <= now;
        const isUncertain = m && (m.confidence === 'guessed' || m.confidence === 'unsure' || m.difficult);

        let priorityScore = Math.random() * 6; // Jitter so equal-tier questions vary naturally

        if (modeHint === 'weak') {
          if (isWrong) priorityScore += 100;
          else if (isUncertain && !m.understood) priorityScore += 82;
          else if (dueSr) priorityScore += 70;
          else if (isUnans) priorityScore += 55;
          else if (everIncorrectQids.has(q.id)) priorityScore += 40;
          else priorityScore += Math.min(25, (now - lastTs) / (24 * 3600 * 1000));
        } else if (modeHint === 'fresh_exam') {
          // Mock exams prefer fresh unattempted & scenario questions while still keeping due revision items eligible
          if (isUnans) priorityScore += 75;
          else if (isWrong || dueSr) priorityScore += 55;
          else priorityScore += Math.min(35, (now - lastTs) / (12 * 3600 * 1000));
          if (q.isScenario) priorityScore += 8;
        } else {
          // Quick / Balanced: blend of due wrong/uncertain + fresh unattempted
          if (isWrong && dueSr) priorityScore += 85;
          else if (isUncertain && dueSr) priorityScore += 75;
          else if (isUnans) priorityScore += 70;
          else if (isWrong) priorityScore += 62;
          else if (dueSr) priorityScore += 50;
          else priorityScore += Math.min(30, (now - lastTs) / (12 * 3600 * 1000));
        }

        if (recentlySeen) priorityScore -= 65; // Strong anti-repeat penalty
        return { q, priorityScore };
      })
      .sort((a, b) => b.priorityScore - a.priorityScore);

    const picked = [];
    for (const item of scored) {
      if (picked.length >= count) break;
      usedIds.add(item.q.id);
      picked.push(item.q);
    }
    return picked;
  }

  // ---------------------------------------------------------------------
  // 4. STANDARDISED BRITISH ENGLISH EXPLANATION RENDERER (SECTION 5)
  // ---------------------------------------------------------------------
  function renderStructuredExplanationHtml(q, perm, selectedOrigIndices, opts = {}) {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const correctOrigSet = new Set(q.correct || [0]);
    const selOrigSet = new Set(selectedOrigIndices || []);
    const isCorrect = (correctOrigSet.size === selOrigSet.size) && [...correctOrigSet].every(x => selOrigSet.has(x));

    const correctDisplayParts = [];
    perm.forEach((origIdx, dispIdx) => {
      if (correctOrigSet.has(origIdx)) {
        correctDisplayParts.push(`${letters[dispIdx]}. ${q.options[origIdx]}`);
      }
    });

    const whyCorrectText = q.whyCorrect || q.explanation || '';
    const tipText = q.memoryTip || q.tip || '';
    const refText = q.pciReference || q.v4_ref || 'PCI DSS v4.0.1';

    const otherReasonsHtml = perm.map((origIdx, dispIdx) => {
      const letter = letters[dispIdx];
      const isOptCorrect = correctOrigSet.has(origIdx);
      const wasChosenWrong = !isOptCorrect && selOrigSet.has(origIdx);
      const rawReason = (Array.isArray(q.optionReasons) && q.optionReasons[origIdx])
        ? q.optionReasons[origIdx]
        : (isOptCorrect ? 'Correct option under PCI DSS v4.0.1.' : 'Does not satisfy the applicable PCI DSS v4.0.1 requirement.');
      const cleanReason = rawReason.replace(/^Correct:\s*/i, '');

      if (isOptCorrect) {
        return `
          <div class="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950">
            <strong class="font-extrabold text-emerald-800">${letter} (Correct Answer):</strong> ${cleanReason}
          </div>
        `;
      }
      return `
        <div class="p-2.5 rounded-xl ${wasChosenWrong ? 'bg-rose-50 border border-rose-300 text-rose-950' : 'bg-white border border-slate-200 text-slate-700'} text-xs">
          <strong class="font-extrabold ${wasChosenWrong ? 'text-rose-800' : 'text-slate-900'}">${letter}${wasChosenWrong ? ' (Your Selection)' : ''}:</strong> ${cleanReason}
        </div>
      `;
    }).join('');

    const reviewFlagHtml = q.reviewFlag ? `
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-0.5">
        <span class="font-extrabold uppercase tracking-wider text-[11px] text-amber-900 block">🚩 Manual Review &amp; PCI DSS v4.0.1 Clause Note</span>
        <p class="leading-relaxed">${q.reviewReason || 'Flagged for manual verification of PCI DSS v4.0.1 clause numbering or wording.'}</p>
      </div>
    ` : '';

    const hideHeaderVerdict = !!opts.hideHeaderVerdict;

    return `
      <div class="mt-5 p-5 rounded-2xl border ${hideHeaderVerdict ? 'bg-slate-50 border-slate-200' : (isCorrect ? 'bg-emerald-50/50 border-emerald-300' : 'bg-rose-50/50 border-rose-300')} space-y-4 text-left">
        ${!hideHeaderVerdict ? `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}">
              ${isCorrect ? '✓ Correct Answer' : '✕ Incorrect Answer'}
            </span>
            <span class="text-xs font-bold text-slate-600">Question #${q.id} · ${getQuestionExamCategory(q)}</span>
          </div>
        ` : ''}

        <div class="p-3.5 rounded-xl bg-white border border-emerald-200 space-y-1">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 block">CORRECT ANSWER:</span>
          <p class="text-xs sm:text-sm font-bold text-slate-900">${correctDisplayParts.join(' | ')}</p>
        </div>

        <div class="space-y-1">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 block">WHY THIS IS CORRECT:</span>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${whyCorrectText}</p>
        </div>

        <div class="space-y-2">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 block">WHY THE OTHERS ARE WRONG:</span>
          <div class="space-y-1.5">
            ${otherReasonsHtml}
          </div>
        </div>

        ${tipText ? `
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 space-y-0.5">
            <span class="font-extrabold uppercase tracking-wider text-[11px] text-indigo-800 block">EXAM TIP:</span>
            <p class="leading-relaxed">${tipText}</p>
          </div>
        ` : ''}

        <div class="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div><strong class="font-extrabold text-slate-800 uppercase text-[11px]">PCI DSS REFERENCE:</strong> <span>${refText}</span></div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="window.jumpToCheatSheetForQuestion(${q.id})" class="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-[11px] cursor-pointer">
              📋 Open in Cheat Sheet
            </button>
            <button type="button" onclick="window.editQuestionNote(${q.id})" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[11px] cursor-pointer">
              ✏️ ${questionNotes[q.id] ? 'Edit My Note' : 'Add Note'}
            </button>
            ${q.difficulty ? `<span class="px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 font-semibold text-[11px]">Difficulty: ${q.difficulty}</span>` : ''}
          </div>
        </div>

        ${questionNotes[q.id] ? `
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-0.5">
            <span class="font-extrabold uppercase tracking-wider text-[11px] text-amber-900 block">📝 My Personal Study Note</span>
            <p class="leading-relaxed">${String(questionNotes[q.id]).replace(/</g, '&lt;')}</p>
          </div>
        ` : ''}

        ${reviewFlagHtml}
      </div>
    `;
  }

  // ---------------------------------------------------------------------
  // 5. DASHBOARD & EXAM READINESS TRACKER (SECTIONS 3, 9, 10 & ADDITIONS 5-7)
  // ---------------------------------------------------------------------
  function getDaysRemainingUntilExam() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const examStart = new Date(2026, 11, 29); // Month is 0-indexed: 11 = December
    const diffDays = Math.round((examStart - todayStart) / (24 * 3600 * 1000));
    return diffDays;
  }

  function computeDailyRecommendedPlan() {
    // Base total ~45 questions covering BOTH weak and strong areas (Addition 6), adapted gently by live performance
    const plan = OFFICIAL_CATEGORIES.map(c => {
      const st = getOfficialCategoryStats(c.id);
      let count = c.dailyBaseCount; // Default: 10, 10, 10, 5, 5, 5, 5 = 45
      if (st.attempted >= 5 && st.accPct !== null) {
        if (st.accPct < 70 || st.declinedFromStrong) {
          count = Math.max(count, 10);
        } else if (st.accPct >= 88 && st.attempted >= 10 && st.revisionCount === 0) {
          count = Math.max(5, count - 3);
        }
      }
      return { id: c.id, title: c.title, count, stats: st, priority: c.priority };
    });
    const total = plan.reduce((s, p) => s + p.count, 0);
    return { items: plan, total };
  }

  function computeActionableRecommendation(catStatsMap) {
    const totalAttempted = completedQids.size;
    if (totalAttempted === 0) {
      return {
        headline: 'Ready for Your Post-29 Dec Weak Area Sprint (160 High-Signal Questions).',
        detail: 'Start a 25-question Weak Area Sprint weighted 92% across SAQ Reporting (57%), PCI DSS Overview (50%), PCI Essentials (60%), and PCIP Welcome (33%) + 8% Requirements maintenance.',
        ctaLabel: '🔥 Start 25-Q Weak Area Sprint',
        ctaFn: 'window.startWeakAreaSprint(25, true)'
      };
    }

    const blankSet = new Set(typeof getUnansweredMockBlankQids === 'function' ? getUnansweredMockBlankQids() : []);
    const realActiveWrong = allQuestions.filter(q => incorrectQids.has(q.id) && !blankSet.has(q.id)).length;
    const fixedAfterWrong = allQuestions.filter(q => !incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !blankSet.has(q.id)).length;
    const guessedCount = allQuestions.filter(q => isQuestionUncertain(q)).length;

    // 1. Prioritise active real wrong or "wrong once, fixed after" questions so past mistakes never repeat!
    if (realActiveWrong + fixedAfterWrong > 0) {
      return {
        headline: `You have ${realActiveWrong} active wrong and ${fixedAfterWrong} "wrong once, fixed after" question(s) to lock in.`,
        detail: `Re-verify your past mistakes${guessedCount > 0 ? ` plus ${guessedCount} guessed/unsure question(s)` : ''} alongside your 4 <75% 29 Dec retake domains.`,
        ctaLabel: 'Retest Past Mistakes & Weak Domains (25 Qs)',
        ctaFn: 'window.startCombinedMistakesAndWeakSession(25)'
      };
    }

    // 2. Prioritise the 4 <75% 29 Dec retake categories (33% Welcome, 50% Overview, 57% SAQ, 60% Essentials) below 80%
    const weakRetake = OFFICIAL_CATEGORIES
      .filter(c => LOWEST_FOUR_DOMAIN_SET.has(c.id) && catStatsMap[c.id] && (catStatsMap[c.id].attempted < 5 || catStatsMap[c.id].accPct === null || catStatsMap[c.id].accPct < 80))
      .sort((a, b) => (catStatsMap[a.id].accPct ?? a.prevExamPct) - (catStatsMap[b.id].accPct ?? b.prevExamPct));

    if (weakRetake.length > 0) {
      const targetCat = weakRetake[0];
      const st = catStatsMap[targetCat.id];
      const curStr = st.accPct !== null ? `${st.accPct}% live` : `29 Dec: ${targetCat.prevExamPct}%`;
      return {
        headline: `Focus Domain: ${targetCat.title} (${curStr} · Oct ${targetCat.octExamPct}% ➔ Dec ${targetCat.prevExamPct}%).`,
        detail: `Complete 12 targeted ${targetCat.title} scenario questions or run a 25-Q Weak Area Sprint to lift this section well above the 75% pass mark.`,
        ctaLabel: `Practise 12 ${targetCat.title} Questions`,
        ctaFn: `window.startCategoryQuickSession('${targetCat.id}', 12)`
      };
    }

    // 3. Check Guessed / Unsure items
    if (guessedCount > 0) {
      return {
        headline: `You have ${guessedCount} question(s) marked Guessed, Unsure, or Difficult.`,
        detail: 'Turn lucky guesses into confident knowledge before your exam.',
        ctaLabel: `Drill ${Math.min(25, guessedCount)} Guessed & Unsure Questions`,
        ctaFn: 'window.startUncertainAndGuessedSession(25)'
      };
    }

    // 4. Check if any previously strong category has dipped below 80%
    const declinedStrong = OFFICIAL_CATEGORIES.find(c => catStatsMap[c.id].declinedFromStrong || (catStatsMap[c.id].attempted >= 3 && catStatsMap[c.id].accPct !== null && catStatsMap[c.id].accPct < 80));
    if (declinedStrong) {
      const st = catStatsMap[declinedStrong.id];
      return {
        headline: `Keep ${declinedStrong.title} sharp (currently ${st.accPct}% vs ${declinedStrong.prevExamPct}% on 23 Oct).`,
        detail: `Complete 10 ${declinedStrong.title} questions to restore ≥80% retention.`,
        ctaLabel: `Practise 10 ${declinedStrong.title} Questions`,
        ctaFn: `window.startCategoryQuickSession('${declinedStrong.id}', 10)`
      };
    }

    return {
      headline: 'All assessed categories are at or above 80% with zero unresolved past mistakes!',
      detail: 'Take a timed Mock Exam or listen through the 6 Top Exam Cram Cards to stay sharp.',
      ctaLabel: 'Open Timed Mock Exam',
      ctaFn: "window.switchAppTab('exam')"
    };
  }

  // ---------------------------------------------------------------------
  // MAIN PAGE: 23 OCTOBER ORIGINAL EXAM WEAK-AREAS HUB & STUDY SCHEDULE
  // ---------------------------------------------------------------------
  const SCHEDULE_STORAGE_KEY = 'pcip_study_schedule_checks_v1';
  let scheduleChecks = {};
  try {
    const rawSched = JSON.parse(localStorage.getItem(SCHEDULE_STORAGE_KEY) || '{}');
    if (rawSched && typeof rawSched === 'object') scheduleChecks = rawSched;
  } catch (_) {}

  function saveScheduleChecks() {
    try {
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(scheduleChecks));
    } catch (_) {}
  }

  window.toggleStudyScheduleItem = function(stepId) {
    if (!stepId) return;
    if (scheduleChecks[stepId]) delete scheduleChecks[stepId];
    else scheduleChecks[stepId] = Date.now();
    saveScheduleChecks();
    renderDashboard();
  };

  window.resetStudyScheduleChecks = function() {
    if (!Object.keys(scheduleChecks).length) return;
    if (confirm('Reset all study schedule checkboxes? (Your question progress and scores will NOT be affected.)')) {
      scheduleChecks = {};
      saveScheduleChecks();
      renderDashboard();
    }
  };

  // Detect blank unanswered items stamped by an early-submitted Mock Exam (where userAnswers[qid] is [])
  function getUnansweredMockBlankQids() {
    const blanks = [];
    completedQids.forEach(qid => {
      const ans = userAnswers[qid];
      const entry = revisionMeta[qid];
      const isAnsEmpty = Array.isArray(ans) && ans.length === 0;
      const neverHadRealChoice = !entry || (
        (entry.correctCount || 0) === 0
        && (!Array.isArray(entry.lastAnswer) || entry.lastAnswer.length === 0)
        && !entry.confidence
        && !entry.difficult
      );
      if (isAnsEmpty && neverHadRealChoice) {
        blanks.push(Number(qid));
      }
    });
    return blanks;
  }

  window.cleanUnansweredMockBlanks = function() {
    const blanks = getUnansweredMockBlankQids();
    if (!blanks.length) {
      alert('No unanswered blank mock items found — your stats only reflect answered questions.');
      return;
    }
    const blankSet = new Set(blanks);
    blanks.forEach(qid => {
      completedQids.delete(qid);
      incorrectQids.delete(qid);
      everIncorrectQids.delete(qid);
      delete userAnswers[qid];
      delete userSubmitted[qid];
      delete revisionMeta[qid];
    });
    activityLog = activityLog.filter(ev => !(ev && ev.mode === 'mock_exam' && blankSet.has(Number(ev.qid)) && !ev.correct));
    // Also remove any accidental <20% early-abandoned mock from mockHistory if >=25 blanks were cleaned
    if (blanks.length >= 25 && mockHistory.length > 0) {
      mockHistory = mockHistory.filter(m => !(m && m.total >= 30 && m.pct <= 15));
    }
    saveAllState();
    updatePracticeList();
    renderDashboard();
    alert(`Cleaned ${blanks.length} unanswered blank mock items! Your dashboard and Wrong Answers queue now reflect only questions you genuinely answered.`);
  };

  // Retest ONLY "Wrong Once, Fixed After" Questions (everIncorrectQids that are currently marked right / understood!)
  window.startFixedAfterWrongSession = function(maxCount = 30) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const blankSet = new Set(getUnansweredMockBlankQids());
    const pool = allQuestions.filter(q => !incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !blankSet.has(q.id));
    if (!pool.length) {
      window.startAllPreviouslyWrongSession(maxCount);
      return;
    }
    pool.sort((a, b) => {
      const aTs = (revisionMeta[a.id] && revisionMeta[a.id].lastAttemptAt) || 0;
      const bTs = (revisionMeta[b.id] && revisionMeta[b.id].lastAttemptAt) || 0;
      return aTs - bTs;
    });
    const picked = pool.slice(0, Math.min(Number(maxCount) || 30, pool.length));
    startStructuredSession(
      'weak',
      `Wrong Once, Fixed After — Retention Check (${picked.length} Questions)`,
      'Re-tests questions you got wrong in the past and later fixed, proving you genuinely retained the concept.',
      shuffleArrayCopy(picked)
    );
  };

  // Retest ALL Previously Wrong Questions (including items later answered right / marked understood, to verify retention!)
  window.startAllPreviouslyWrongSession = function(maxCount = 30) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const blankSet = new Set(getUnansweredMockBlankQids());
    let pool = allQuestions.filter(q => (everIncorrectQids.has(q.id) || incorrectQids.has(q.id)) && !blankSet.has(q.id));
    if (!pool.length) {
      pool = allQuestions.filter(q => everIncorrectQids.has(q.id) || incorrectQids.has(q.id));
    }
    if (!pool.length) {
      alert('You have no previously incorrect questions recorded yet! Try a Guessed/Unsure or Weak-Areas drill.');
      return;
    }
    // Put active wrong first, then previously wrong sorted oldest-reviewed first
    pool.sort((a, b) => {
      const aAct = incorrectQids.has(a.id) ? 1 : 0;
      const bAct = incorrectQids.has(b.id) ? 1 : 0;
      if (aAct !== bAct) return bAct - aAct;
      const aTs = (revisionMeta[a.id] && revisionMeta[a.id].lastAttemptAt) || 0;
      const bTs = (revisionMeta[b.id] && revisionMeta[b.id].lastAttemptAt) || 0;
      return aTs - bTs;
    });
    const picked = pool.slice(0, Math.min(Number(maxCount) || 30, pool.length));
    startStructuredSession(
      'weak',
      `All Previously Wrong Retest (${picked.length} Questions)`,
      'Includes both active wrong items AND questions you previously missed and fixed earlier — verifying genuine retention.',
      shuffleArrayCopy(picked)
    );
  };

  // Drill all Guessed, Unsure & Difficult-flagged questions
  window.startUncertainAndGuessedSession = function(maxCount = 25) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const pool = allQuestions.filter(q => isQuestionUncertain(q));
    if (!pool.length) {
      alert('You have no questions marked Unsure, Guessed, or Difficult right now.');
      return;
    }
    // Prioritise 'guessed' first, then 'difficult', then 'unsure'
    pool.sort((a, b) => {
      const ma = revisionMeta[a.id] || {};
      const mb = revisionMeta[b.id] || {};
      const score = m => (m.confidence === 'guessed' ? 3 : 0) + (m.difficult ? 2 : 0) + (m.confidence === 'unsure' ? 1 : 0);
      return score(mb) - score(ma);
    });
    const picked = pool.slice(0, Math.min(Number(maxCount) || 25, pool.length));
    startStructuredSession(
      'weak',
      `Guessed, Unsure & Difficult Drill (${picked.length} Questions)`,
      'Turns lucky guesses and uncertain topics into confident answers with full British English reasoning.',
      shuffleArrayCopy(picked)
    );
  };

  // Combined Master Drill: Active Wrong + Previously Wrong + Guessed/Unsure + 23 Oct Weak Areas
  window.startCombinedMistakesAndWeakSession = function(count = 25) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const target = Math.max(10, Number(count) || 25);
    const blankSet = new Set(getUnansweredMockBlankQids());
    const used = new Set();
    const picked = [];

    // 1. Pull real active wrong first (up to 40% of session)
    const realActiveWrong = shuffleArrayCopy(allQuestions.filter(q => incorrectQids.has(q.id) && !blankSet.has(q.id)));
    realActiveWrong.slice(0, Math.ceil(target * 0.4)).forEach(q => { used.add(q.id); picked.push(q); });

    // 2. Pull guessed / unsure / difficult + historical previously wrong next (up to 75% cumulative)
    const histAndGuessed = shuffleArrayCopy(allQuestions.filter(q =>
      !used.has(q.id) && !blankSet.has(q.id) && (isQuestionUncertain(q) || everIncorrectQids.has(q.id))
    ));
    histAndGuessed.slice(0, Math.max(0, Math.ceil(target * 0.75) - picked.length)).forEach(q => { used.add(q.id); picked.push(q); });

    // 3. Top up remaining slots from the 4 <75% 29 Dec retake weak areas (SAQ, Overview, Essentials, PCIP Welcome)
    if (picked.length < target) {
      const weakPool = allQuestions.filter(q => LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q)));
      picked.push(...selectPrioritisedQuestionsFromPool(weakPool, target - picked.length, used, 'weak'));
    }

    startStructuredSession(
      'sprint',
      `Mistakes, Guesses & 4 Weak-Domains Master Blitz (${picked.length} Questions)`,
      'Combines your wrong answers, previously missed items, guessed/unsure flags, and your 4 <75% 29 Dec retake domains.',
      shuffleArrayCopy(picked.slice(0, target))
    );
  };

  // Dedicated Targeted "Weak Area Sprint" Focus Mode (29 Dec vs 23 Oct Retake Upgrade)
  // Heavily weights SAQ Reporting (28%), PCI DSS Overview (26%), PCI Essentials (20%), PCIP Welcome (18%)
  // while keeping Requirements (8%) on lighter maintenance rotation!
  window.startWeakAreaSprint = function(count = 25, includeReqsMaint = true) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const total = Math.min(allQuestions.length, Math.max(5, Number(count) || sprintConfig.count || 25));
    const useReqs = (includeReqsMaint !== undefined) ? !!includeReqsMaint : sprintConfig.includeReqsMaint;
    sprintConfig.count = total;
    sprintConfig.includeReqsMaint = useReqs;

    const weights = useReqs
      ? [
          { id: 'SAQ Reporting', share: 0.28 },
          { id: 'PCI DSS Overview', share: 0.26 },
          { id: 'PCI Essentials', share: 0.20 },
          { id: 'PCIP Welcome', share: 0.18 },
          { id: 'Requirements', share: 0.08 }
        ]
      : [
          { id: 'SAQ Reporting', share: 0.31 },
          { id: 'PCI DSS Overview', share: 0.28 },
          { id: 'PCI Essentials', share: 0.22 },
          { id: 'PCIP Welcome', share: 0.19 }
        ];

    const quotas = {};
    const remainders = [];
    let assigned = 0;
    weights.forEach((w, idx) => {
      const avail = allQuestions.filter(q => getQuestionExamCategory(q) === w.id).length;
      const exact = total * w.share;
      let base = Math.min(avail, Math.max(1, Math.floor(exact)));
      quotas[w.id] = base;
      assigned += base;
      remainders.push({ id: w.id, rem: exact - Math.floor(exact), idx, avail });
    });

    while (assigned > total) {
      const largest = weights.map(w => w.id).sort((a, b) => quotas[b] - quotas[a])[0];
      if (quotas[largest] <= 1) break;
      quotas[largest]--;
      assigned--;
    }

    remainders.sort((a, b) => (b.rem - a.rem) || (a.idx - b.idx));
    let guard = 0;
    while (assigned < total && guard < 60) {
      guard++;
      for (const r of remainders) {
        if (assigned >= total) break;
        if (quotas[r.id] < r.avail) {
          quotas[r.id]++;
          assigned++;
        }
      }
    }

    const used = new Set();
    const picked = [];
    weights.forEach(w => {
      const pool = allQuestions.filter(q => getQuestionExamCategory(q) === w.id);
      picked.push(...selectPrioritisedQuestionsFromPool(pool, quotas[w.id], used, 'weak'));
    });

    if (picked.length < total) {
      const fallbackPool = allQuestions.filter(q => LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q)));
      picked.push(...selectPrioritisedQuestionsFromPool(fallbackPool, total - picked.length, used, 'weak'));
    }

    const summary = weights.map(w => `${w.id}: ${quotas[w.id]}`).join(' · ');
    startStructuredSession(
      'sprint',
      `🔥 Weak Area Sprint (${picked.length} Questions${useReqs ? ' · +8% Reqs Maint.' : ' · 4 Weak Domains Only'})`,
      `Weighted Mix — ${summary} (prioritising missed, uncertain, scenario & fresh items).`,
      shuffleArrayCopy(picked.slice(0, total))
    );
  };

  // 1-Click Filter Practice View directly to Lowest-Scoring Domains
  window.filterPracticeToLowestDomains = function(presetKey = 'preset:lowest4', statusOverride = null) {
    if (!allQuestions.length) allQuestions = getQuestions();
    practiceSession = null;
    activePracticeMode = 'browse';
    practiceFilter = presetKey || 'preset:lowest4';
    practiceSearch = '';
    const matchPool = allQuestions.filter(q => matchesFilterSelection(q, practiceFilter));
    if (statusOverride) {
      practiceStatusFilter = statusOverride;
    } else {
      const hasUnans = matchPool.some(q => !completedQids.has(q.id));
      practiceStatusFilter = hasUnans ? 'unanswered' : 'all';
    }
    practiceIndex = 0;
    populateCategories();
    if (categoryFilterSelect) categoryFilterSelect.value = practiceFilter;
    const statSel = document.getElementById('practice-status-filter');
    if (statSel) statSel.value = practiceStatusFilter;
    const sInp = document.getElementById('search-questions');
    if (sInp) sInp.value = '';
    if (typeof closeScoreAnalyticsModal === 'function') closeScoreAnalyticsModal();
    if (currentTab !== 'practice') switchTab('practice');
    else {
      renderPracticeModeControls();
      updatePracticeList();
      renderPracticeQuestion();
    }
  };

  // Legacy alias preserved so existing buttons & callers seamlessly launch the 29 Dec Weak Area Sprint
  window.startOriginalExamWeakAreasSession = function(count = 25) {
    window.startWeakAreaSprint(count, true);
  };

  // Targeted combined drill: PCIP Welcome (33%) + PCI Essentials (60%) — the 2 domains that dropped on 29 Dec
  window.startReqsAndWelcomeSession = function(count = 20) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const total = Math.max(8, Number(count) || 20);
    const essCount = Math.round(total * 0.55);
    const welCount = total - essCount;
    const used = new Set();
    const essPool = allQuestions.filter(q => getQuestionExamCategory(q) === 'PCI Essentials');
    const welPool = allQuestions.filter(q => getQuestionExamCategory(q) === 'PCIP Welcome');
    const picked = [
      ...selectPrioritisedQuestionsFromPool(welPool, welCount, used, 'weak'),
      ...selectPrioritisedQuestionsFromPool(essPool, essCount, used, 'weak')
    ];
    startStructuredSession(
      'sprint',
      `PCIP Welcome (33%) & PCI Essentials (60%) Recovery Drill (${picked.length} Questions)`,
      `PCIP Welcome: ${welCount} Qs · PCI Essentials: ${essCount} Qs — fixes the two domains that dropped on 29 Dec.`,
      shuffleArrayCopy(picked)
    );
  };

  // Maintenance drill across the 3 passed domains (Requirements 77% · PCI Standard Overview 80% · Reporting Fundamentals 100%)
  window.startOriginalStrongMaintenanceSession = function(count = 15) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const total = Math.max(6, Number(count) || 15);
    const reqN = Math.round(total * 0.46);
    const stdN = Math.round(total * 0.27);
    const repN = Math.max(1, total - reqN - stdN);
    const used = new Set();
    const picked = [
      ...selectPrioritisedQuestionsFromPool(allQuestions.filter(q => getQuestionExamCategory(q) === 'Requirements'), reqN, used, 'balanced'),
      ...selectPrioritisedQuestionsFromPool(allQuestions.filter(q => getQuestionExamCategory(q) === 'PCI Standard Overview'), stdN, used, 'balanced'),
      ...selectPrioritisedQuestionsFromPool(allQuestions.filter(q => getQuestionExamCategory(q) === 'Reporting Fundamentals'), repN, used, 'balanced')
    ];
    startStructuredSession(
      'balanced',
      `Passed-Domains Maintenance Check (${picked.length} Questions)`,
      `Keeps your 3 passed 29 Dec sections sharp: Requirements (${reqN}) · PCI Standard Overview (${stdN}) · Reporting Fundamentals (${repN}).`,
      shuffleArrayCopy(picked)
    );
  };

  window.playOriginalWeakCategoryAudio = function(catId) {
    const norm = normaliseExamCategoryName(catId);
    const firstTopicByCat = {
      'PCI DSS Overview': 'ov-scoping-cde',
      'SAQ Reporting': 'saq-ecommerce',
      'PCI Essentials': 'ess-lifecycle-brands',
      'PCIP Welcome': 'wel-pcip-ethics',
      'Requirements': 'req-7-8-access-mfa'
    };
    const tid = firstTopicByCat[norm];
    if (tid && typeof window.listenToTelltaleAudio === 'function') {
      window.listenToTelltaleAudio(tid);
    } else if (typeof window.openExamCramWithVoice === 'function') {
      window.openExamCramWithVoice(true);
    }
  };

  window.openTelltaleWordMatcherDrill = function() {
    if (typeof window.switchAppTab === 'function') window.switchAppTab('telltales');
    const dc = document.getElementById('telltale-drill-container');
    if (dc && dc.classList.contains('hidden')) {
      const btn = document.getElementById('toggle-telltale-drill-btn');
      if (btn && typeof btn.click === 'function') btn.click();
      else dc.classList.remove('hidden');
    }
  };

  const ORIGINAL_WEAK_FOCUS_CARDS = [
    {
      id: 'SAQ Reporting',
      rankLabel: 'Sprint #1 · 28% Weight · Stuck',
      octScore: 57,
      decScore: 57,
      deltaStr: '0% (Stuck)',
      drillCount: 16,
      cheatSec: 'cheat-saq-decision',
      mustFixTopics: 'SAQ A (100% redirect/TPSP iframe + v4.0.1 script safety) vs SAQ A-EP (e-comm ONLY, merchant HTML/Direct Post/parent-page JS) vs SAQ D (server RAM/electronic CHD/flat mixed channels), SAQ B (no VoIP!) vs B-IP (standalone PTS IP/4G) vs C vs C-VT (browser VT, no USB reader) vs Listed P2PE + PIM, SAQ Sections 1–3 & Expected Testing, Service Provider = SAQ D-SP only.'
    },
    {
      id: 'PCI DSS Overview',
      rankLabel: 'Sprint #2 · 26% Weight · Stuck',
      octScore: 50,
      decScore: 50,
      deltaStr: '0% (Stuck)',
      drillCount: 15,
      cheatSec: 'cheat-scoping-segmentation',
      mustFixTopics: 'PCI DSS Sections 1–8 table layout (binding Applicability Notes vs non-binding Guidance), 6 Control Objectives ➔ 12 Requirements mapping (Req 9 = Goal 4!), Section 7 timeframes (90–92d / 180–184d) & 6 Significant Change triggers, 3 Scope Buckets (CDE + Connected-To + Security-Impacting; untested firewall ≠ seg; Scope-First rule), Compensating Controls (constraint, SAQ ok) vs Customised Approach (no constraint, 12.3.2 TRA, ROC only).'
    },
    {
      id: 'PCI Essentials',
      rankLabel: 'Sprint #3 · 20% Weight · Dropped',
      octScore: 80,
      decScore: 60,
      deltaStr: '-20% Drop',
      drillCount: 13,
      cheatSec: 'cheat-ecosystem-roles',
      mustFixTopics: 'Acquirer functions (authorisation routing + clearing + settlement services to merchant & compliance enforcement) vs Issuer (issues cards & approves/declines cardholder auth), Authorisation ➔ Clearing ➔ Settlement, 4-Party Open vs 3-Party Closed, PCI SSC (standards/lists, never fines!) vs 5 Brands, Account Data = CHD (PAN, Name, Expiry, 3-digit Service Code) vs SAD (Track/CVV/PIN — never store post-auth 3.3.1, pre-auth crypto 3.3.2, Issuer-only 3.3.3).'
    },
    {
      id: 'PCIP Welcome',
      rankLabel: 'Sprint #4 · 18% Weight · Dropped',
      octScore: 66,
      decScore: 33,
      deltaStr: '-33% Drop',
      drillCount: 12,
      cheatSec: 'cheat-payment-lifecycle-brands',
      mustFixTopics: 'PCIP individual & portable (zero employer sponsorship, unlike employer-bound ISA or QSA Company QSA), 365-day exam retake window (+ retake fee; 2nd fail/>365d = full fee), next-day removal from public List of PCIPs + strict 14-day renewal grace period, 30 CPEs / 3 yrs (min 10/yr in 0.5-hr PCI Portal units + annual fee), personal-only PCIP logo rules, Code of Professional Responsibility (Warning, Suspension, Revocation).'
    }
  ];

  const COUNTDOWN_STUDY_SCHEDULE = [
    {
      phaseKey: 'day1',
      dayBadge: 'Phase 1 · Fix Stuck Domains',
      title: 'Crack SAQ Reporting (57% ➔ 85%+) & PCI DSS Overview (50% ➔ 85%+)',
      matchDaysRem: d => d >= 2 || d < 0,
      steps: [
        {
          id: 'sched-d1-1',
          duration: '15 mins',
          label: 'Audio Warm-Up: 6 Catch-Out Traps + 7 Plain-English Cards',
          note: 'Listen to Hollie/Oliver lock in one-word exam flippers (RAM vs disk, pre- vs post-auth, N/A vs Not Tested).',
          ctaLabel: '🎧 Catch-Out Traps',
          ctaFn: 'window.openCatchOutTrapsWithVoice(true)'
        },
        {
          id: 'sched-d1-2',
          duration: '25 mins',
          label: 'SAQ Reporting Complete Scenario Sweep (All 32 Verified Qs)',
          note: 'Master every SAQ A vs A-EP vs D, B vs B-IP, C vs C-VT, P2PE & SAQ Sections 1–3 scenario.',
          ctaLabel: '▶ 16-Q SAQ Sprint',
          ctaFn: "window.startCategoryQuickSession('SAQ Reporting', 16)"
        },
        {
          id: 'sched-d1-3',
          duration: '25 mins',
          label: 'PCI DSS Overview Complete Scenario Sweep (All 30 Verified Qs)',
          note: 'Master 6 Goals ➔ 12 Reqs, Applicability Notes vs Guidance, Section 7 rules, CDE boundaries & CCW vs Customised.',
          ctaLabel: '▶ 15-Q Overview Sprint',
          ctaFn: "window.startCategoryQuickSession('PCI DSS Overview', 15)"
        },
        {
          id: 'sched-d1-4',
          duration: '25 mins',
          label: 'PCIP Welcome (33%) + PCI Essentials (60%) Recovery Drill',
          note: 'Recover the 2 domains that dropped on 29 Dec (PCIP 14-day grace/365d retake/CPEs + Acquirer vs Issuer & CHD/SAD).',
          ctaLabel: '▶ 20-Q Welcome + Essentials',
          ctaFn: 'window.startReqsAndWelcomeSession(20)'
        },
        {
          id: 'sched-d1-5',
          duration: '15 mins',
          label: 'Cleanup: Review Every Wrong Answer & Distractor Explanation',
          note: 'Read why each distractor was wrong so tricky wording never catches you twice.',
          ctaLabel: '✕ Review Wrong Queue',
          ctaFn: "window.switchAppTab('review')"
        }
      ]
    },
    {
      phaseKey: 'day2',
      dayBadge: 'Phase 2 · Weak Area Sprints',
      title: 'Weighted Weak Area Sprints (92% Weak + 8% Reqs) & Rapid Flashcards',
      matchDaysRem: d => d === 1,
      steps: [
        {
          id: 'sched-d2-1',
          duration: '25 mins',
          label: '25-Question Weighted Weak Area Sprint (+8% Reqs Maint.)',
          note: '28% SAQ · 26% Overview · 20% Essentials · 18% Welcome · 8% Requirements maintenance.',
          ctaLabel: '🔥 25-Q Weak Sprint',
          ctaFn: 'window.startWeakAreaSprint(25, true)'
        },
        {
          id: 'sched-d2-2',
          duration: '15 mins',
          label: '80 Rapid Term ➔ Rule Flashcards & Word-Matcher Drill',
          note: 'Shrink the flashcard pile using ✓ Got It and spot yellow question words ➔ green answer words.',
          ctaLabel: '⚡ Rapid Flashcards',
          ctaFn: "window.switchAppTab('flashcards')"
        },
        {
          id: 'sched-d2-3',
          duration: '20 mins',
          label: 'Retest Past Mistakes + Guessed/Unsure Items',
          note: 'Re-verify every question you ever missed or guessed across the 160-question verified bank.',
          ctaLabel: '🔁 25-Q Mistakes Blitz',
          ctaFn: 'window.startCombinedMistakesAndWeakSession(25)'
        },
        {
          id: 'sched-d2-4',
          duration: '15 mins',
          label: '15-Q Passed-Domains Maintenance Check (77% / 80% / 100%)',
          note: 'Keep Requirements (77%), PCI Standard Overview (80%) & Reporting Fundamentals (100%) sharp.',
          ctaLabel: '🟢 15-Q Maint. Check',
          ctaFn: 'window.startOriginalStrongMaintenanceSession(15)'
        }
      ]
    },
    {
      phaseKey: 'examday',
      dayBadge: 'Phase 3 · 75-Q Dress Rehearsal',
      title: 'Closed-Book 75-Question Timed Mock Exam (Target ≥85%)',
      matchDaysRem: d => d === 0,
      steps: [
        {
          id: 'sched-d3-1',
          duration: '75 mins',
          label: 'Full 75-Question Timed Mock Exam (All 7 Domains)',
          note: 'Closed-book 90-minute Pearson VUE simulation drawn from the tightened 160-question bank.',
          ctaLabel: '⏱️ Start 75-Q Mock',
          ctaFn: "window.switchAppTab('exam')"
        },
        {
          id: 'sched-d3-2',
          duration: '10 mins',
          label: 'Final Skim: Yellow Question ➔ Green Answer Quick Table',
          note: 'Scan key numbers (15m ➔ 3 yrs), 14-day PCIP grace period, SAD rules & SAQ knock-outs.',
          ctaLabel: '⚡ Quick Word Table',
          ctaFn: "window.openCheatSheetSection('cheat-quick-telltales')"
        }
      ]
    }
  ];

  function renderWeakAreasAndScheduleHub(daysRem, catStatsMap) {
    const hubEl = document.getElementById('dashboard-weak-and-schedule-container');
    if (!hubEl) return;

    const allStepIds = [];
    COUNTDOWN_STUDY_SCHEDULE.forEach(p => p.steps.forEach(s => allStepIds.push(s.id)));
    const doneSteps = allStepIds.filter(id => !!scheduleChecks[id]).length;
    const schedPct = allStepIds.length > 0 ? Math.round((doneSteps / allStepIds.length) * 100) : 0;

    const passedCats = [
      { id: 'Requirements', oct: 60, dec: 77, tag: '+17% Passed! · 8% Sprint Maint.' },
      { id: 'PCI Standard Overview', oct: 80, dec: 80, tag: '80% Held' },
      { id: 'Reporting Fundamentals', oct: 100, dec: 100, tag: '100% Perfect' }
    ];

    const lowest4Count = allQuestions.filter(q => LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q))).length;

    const blankMockQids = getUnansweredMockBlankQids();
    const blankSet = new Set(blankMockQids);
    const realActiveWrongCount = allQuestions.filter(q => incorrectQids.has(q.id) && !blankSet.has(q.id)).length;
    const fixedAfterWrongCount = allQuestions.filter(q => !incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !blankSet.has(q.id)).length;
    const realEverWrongCount = realActiveWrongCount + fixedAfterWrongCount;
    const uncertainGuessedCount = allQuestions.filter(q => isQuestionUncertain(q)).length;
    const guessedOnlyCount = allQuestions.filter(q => revisionMeta[q.id] && revisionMeta[q.id].confidence === 'guessed').length;

    hubEl.innerHTML = `
      <!-- 0. PAST MISTAKES (STILL WRONG + WRONG ONCE FIXED AFTER) & GUESSED/UNSURE HUB -->
      <div class="bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xs p-5 sm:p-6 space-y-4">
        ${blankMockQids.length > 0 ? `
          <div class="p-3.5 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div class="space-y-0.5">
              <span class="font-black text-amber-300 uppercase tracking-wide block">🧹 ${blankMockQids.length} Unanswered Mock-Exam Blanks Detected in Your Stats</span>
              <p class="text-amber-100/90">An early-submitted Mock Exam recorded ${blankMockQids.length} blank unanswered questions as "Wrong". Clean them in 1 click to reveal your true accuracy and real wrong answers.</p>
            </div>
            <button type="button" onclick="window.cleanUnansweredMockBlanks()" class="px-3.5 py-2 rounded-xl font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 whitespace-nowrap cursor-pointer shrink-0">
              🧹 Clean ${blankMockQids.length} Blank Mock Items
            </button>
          </div>
        ` : ''}

        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1">
            <span class="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-black uppercase">🔁 Past Mistakes (Incl. Fixed-After) &amp; Guesses</span>
            <h3 class="text-lg sm:text-xl font-black text-white">What You Got Wrong in the Past (Even If Fixed After!) &amp; Guessed Items</h3>
            <p class="text-xs text-slate-300">Questions you missed once and fixed later can still catch you out under exam pressure — re-verify them alongside active errors and guesses.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="window.startCombinedMistakesAndWeakSession(25)" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-xs">
              ⚡ 25-Q Past Mistakes + Failed Areas Blitz
            </button>
            <button type="button" onclick="window.switchFlashcardDeck('missed'); window.switchAppTab('flashcards');" class="px-3.5 py-2.5 rounded-2xl text-xs font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer">
              🃏 Flip Mistake Flashcards
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div class="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2.5">
            <div>
              <span class="text-rose-300 font-bold block">✕ Still Wrong Now</span>
              <strong class="text-xl font-black text-white">${realActiveWrongCount}</strong>
              ${blankMockQids.length > 0 ? `<span class="text-[11px] text-slate-400 block">(+${blankMockQids.length} mock blanks)</span>` : `<span class="text-[11px] text-slate-400 block">Unresolved wrong</span>`}
            </div>
            <button type="button" onclick="window.startWrongAnswersPracticeSession()" class="px-3 py-2 rounded-xl font-extrabold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer whitespace-nowrap">
              ▶ Fix Now
            </button>
          </div>

          <div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-between gap-2.5">
            <div>
              <span class="text-emerald-300 font-bold block">🔄 Wrong Once, Fixed After</span>
              <strong class="text-xl font-black text-white">${fixedAfterWrongCount}</strong>
              <span class="text-[11px] text-emerald-200/80 block">Re-verify you retained it!</span>
            </div>
            <button type="button" onclick="window.startFixedAfterWrongSession(30)" class="px-3 py-2 rounded-xl font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer whitespace-nowrap">
              🔄 Re-Verify
            </button>
          </div>

          <div class="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2.5">
            <div>
              <span class="text-amber-300 font-bold block">🕒 All Past Wrong Total</span>
              <strong class="text-xl font-black text-white">${realEverWrongCount}</strong>
              <span class="text-[11px] text-slate-400 block">Active + Fixed combined</span>
            </div>
            <button type="button" onclick="window.startAllPreviouslyWrongSession(30)" class="px-3 py-2 rounded-xl font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer whitespace-nowrap">
              🔁 Retest All
            </button>
          </div>

          <div class="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2.5">
            <div>
              <span class="text-indigo-300 font-bold block">? Guessed / Unsure</span>
              <strong class="text-xl font-black text-white">${uncertainGuessedCount}</strong>
              <span class="text-[11px] text-slate-400 block">${guessedOnlyCount} marked Guessed</span>
            </div>
            <button type="button" onclick="window.startUncertainAndGuessedSession(25)" class="px-3 py-2 rounded-xl font-extrabold bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer whitespace-nowrap">
              🎯 Guesses
            </button>
          </div>
        </div>
      </div>

      <!-- 1. POST-29 DEC RETAKE SCORE BREAKDOWN & TARGETED WEAK AREA SPRINT HUB -->
      <div class="bg-white rounded-3xl border-2 border-rose-200 shadow-xs p-5 sm:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase">🔥 Targeted Weak Area Sprint · 29 Dec vs 23 Oct</span>
              <span class="text-xs font-bold text-slate-600">160 verified exam-realistic questions · 92% weighted to your 4 &lt;75% domains + 8% Requirements maintenance</span>
            </div>
            <h3 class="text-lg sm:text-xl font-black text-slate-900">29 Dec Retake Breakdown &amp; 1-Click Weak-Domain Quizzes</h3>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="window.startWeakAreaSprint(25, true)" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer shadow-xs">
              🔥 Start 25-Q Weak Area Sprint
            </button>
            <button type="button" onclick="window.startWeakAreaSprint(15, true)" class="px-3 py-2.5 rounded-2xl text-xs font-extrabold bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-300 cursor-pointer">
              ⚡ 15-Q Sprint
            </button>
            <button type="button" onclick="window.startWeakAreaSprint(40, true)" class="px-3 py-2.5 rounded-2xl text-xs font-extrabold bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-300 cursor-pointer">
              💪 40-Q Sprint
            </button>
            <button type="button" onclick="window.filterPracticeToLowestDomains('preset:lowest4', 'all')" class="px-3.5 py-2.5 rounded-2xl text-xs font-extrabold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer">
              🎯 Filter Quiz: 4 Lowest Domains (${lowest4Count} Qs)
            </button>
          </div>
        </div>

        <!-- Compact All-7-Domains Score & Live Accuracy Table (23 Oct -> 29 Dec -> Live Practice vs 75% Pass Mark) -->
        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/70">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 text-slate-600 font-extrabold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="py-2.5 px-3">Domain</th>
                <th class="py-2.5 px-2.5">23 Oct ➔ 29 Dec (Δ)</th>
                <th class="py-2.5 px-2.5">Sprint Role</th>
                <th class="py-2.5 px-3">Live Practice Accuracy (vs 75% Pass)</th>
                <th class="py-2.5 px-3 text-right">1-Click Quiz / Filter</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/80 bg-white">
              ${OFFICIAL_CATEGORIES.map(c => {
                const st = catStatsMap[c.id] || getOfficialCategoryStats(c.id);
                const deltaBadgeCls = c.examDelta > 0
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  : (c.examDelta < 0 ? 'bg-rose-100 text-rose-900 border-rose-300' : (c.prevExamPct < 75 ? 'bg-amber-100 text-amber-950 border-amber-300' : 'bg-slate-100 text-slate-700 border-slate-200'));
                const deltaLabel = c.examDelta > 0 ? `+${c.examDelta}%` : (c.examDelta < 0 ? `${c.examDelta}%` : '0%');
                const roleLabel = c.sprintWeight >= 18
                  ? `<span class="px-2 py-0.5 rounded bg-rose-600 text-white font-black text-[10px]">${c.sprintWeight}% Weak Sprint</span>`
                  : (c.sprintWeight > 0
                    ? `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 font-extrabold text-[10px]">${c.sprintWeight}% Light Maint.</span>`
                    : `<span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[10px]">Passed Maint.</span>`);
                const livePct = st.accPct;
                const barW = livePct !== null ? Math.max(4, livePct) : 0;
                return `
                  <tr class="${c.prevExamPct < 75 ? 'bg-rose-50/25' : ''}">
                    <td class="py-2.5 px-3 font-black text-slate-900">${c.title} <span class="text-[11px] font-normal text-slate-400">(${st.total} Qs)</span></td>
                    <td class="py-2.5 px-2.5 whitespace-nowrap">
                      <span class="text-slate-500">${c.octExamPct}%</span>
                      <span class="text-slate-400 mx-0.5">➔</span>
                      <strong class="${c.prevExamPct < 75 ? 'text-rose-700' : 'text-emerald-700'}">${c.prevExamPct}%</strong>
                      <span class="ml-1 px-1.5 py-0.5 rounded border text-[10px] font-extrabold ${deltaBadgeCls}">${deltaLabel}</span>
                    </td>
                    <td class="py-2.5 px-2.5 whitespace-nowrap">${roleLabel}</td>
                    <td class="py-2.5 px-3 min-w-[180px]">
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <strong class="${st.band.colorText}">${livePct !== null ? `${livePct}%` : 'Not yet quizzed'}</strong>
                        <span class="text-[11px] text-slate-500">${st.attempted}/${st.total} (${st.correct}✓ · ${st.incorrect}✕)</span>
                      </div>
                      <div class="relative w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div class="${st.band.barColor} h-full rounded-full" style="width: ${barW}%"></div>
                        <div class="absolute top-0 bottom-0 w-0.5 bg-slate-900/60" style="left: 75%" title="75% Official PCIP Pass Mark"></div>
                      </div>
                    </td>
                    <td class="py-2.5 px-3 text-right whitespace-nowrap space-x-1">
                      <button type="button" onclick="window.startCategoryQuickSession('${c.id}', ${Math.min(15, st.total)})" class="px-2.5 py-1 rounded-lg font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">▶ Quiz</button>
                      <button type="button" onclick="window.filterPracticeToLowestDomains('official:${c.id}', 'all')" class="px-2 py-1 rounded-lg font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">🔍 Filter</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${ORIGINAL_WEAK_FOCUS_CARDS.map(w => {
            const st = catStatsMap[w.id] || getOfficialCategoryStats(w.id);
            const curPct = st.accPct;
            const deltaVsDec = curPct !== null ? (curPct - w.decScore) : null;
            const deltaChip = deltaVsDec !== null
              ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ${deltaVsDec >= 0 ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}">${deltaVsDec >= 0 ? `+${deltaVsDec}%` : `${deltaVsDec}%`} vs 29 Dec</span>`
              : `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">23 Oct ${w.octScore}% ➔ 29 Dec ${w.decScore}% (${w.deltaStr})</span>`;
            const targetMet = curPct !== null && st.attempted >= 5 && curPct >= 80;

            return `
              <div class="p-4 rounded-2xl border ${targetMet ? 'border-emerald-300 bg-emerald-50/30' : 'border-rose-200 bg-rose-50/30'} flex flex-col justify-between gap-3">
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                    <span class="px-2 py-0.5 rounded-md font-black text-[11px] bg-rose-600 text-white">${w.rankLabel}</span>
                    ${deltaChip}
                  </div>
                  <div class="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 class="text-base font-black text-slate-900">${w.id}</h4>
                    <div class="text-xs font-bold">
                      <span class="text-slate-500">Oct: ${w.octScore}%</span>
                      <span class="text-slate-400 mx-0.5">➔</span>
                      <span class="text-rose-700">Dec: <strong>${w.decScore}%</strong></span>
                      <span class="text-slate-400 mx-0.5">➔</span>
                      <span class="${st.band.colorText}">Live: <strong>${curPct !== null ? `${curPct}%` : '—'}</strong></span>
                      <span class="text-slate-400 text-[11px]">(${st.attempted}/${st.total})</span>
                    </div>
                  </div>
                  <p class="text-xs text-slate-700 leading-relaxed"><strong>High-yield scenarios:</strong> ${w.mustFixTopics}</p>
                </div>

                <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200/70 text-xs">
                  <button type="button" onclick="window.startCategoryQuickSession('${w.id}', ${w.drillCount})" class="px-3 py-1.5 rounded-xl font-extrabold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer">
                    ▶ Drill ${w.drillCount} Qs
                  </button>
                  <button type="button" onclick="window.filterPracticeToLowestDomains('official:${w.id}', 'all')" class="px-2.5 py-1.5 rounded-xl font-bold bg-white hover:bg-indigo-50 text-indigo-800 border border-indigo-200 cursor-pointer">
                    🔍 All ${st.total} Qs
                  </button>
                  <button type="button" onclick="window.startCategorySpecialSession('${w.id}', 'incorrect')" class="px-2.5 py-1.5 rounded-xl font-bold bg-white hover:bg-rose-50 text-rose-800 border border-rose-200 cursor-pointer" title="${st.realIncorrect} still wrong + ${st.fixedAfterWrong} wrong once & fixed after">
                    🕒 Missed (${st.totalPastWrong})
                  </button>
                  <button type="button" onclick="window.playOriginalWeakCategoryAudio('${w.id}')" class="px-2.5 py-1.5 rounded-xl font-bold bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 cursor-pointer">
                    🎧 Audio
                  </button>
                  <button type="button" onclick="window.openCheatSheetSection('${w.cheatSec}')" class="px-2.5 py-1.5 rounded-xl font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 cursor-pointer">
                    📖 Notes
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Compact Maintenance Strip for the 3 Passed 29 Dec Categories (Requirements 77% · Standard Overview 80% · Reporting 100%) -->
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-black text-[11px] uppercase">🟢 Passed on 29 Dec (Light Maintenance Rotation)</span>
            ${passedCats.map(sc => {
              const st = catStatsMap[sc.id] || getOfficialCategoryStats(sc.id);
              return `<button type="button" onclick="window.startCategoryQuickSession('${sc.id}', 10)" class="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 text-slate-800 font-bold cursor-pointer">${sc.id}: Oct ${sc.oct}% ➔ Dec ${sc.dec}% (${sc.tag}) · Live ${st.accPct !== null ? `${st.accPct}%` : '—'}</button>`;
            }).join('')}
          </div>
          <button type="button" onclick="window.startOriginalStrongMaintenanceSession(15)" class="px-3.5 py-1.5 rounded-xl font-extrabold bg-emerald-700 hover:bg-emerald-800 text-white whitespace-nowrap cursor-pointer self-start md:self-auto">
            🟢 15-Q Passed-Domains Check
          </button>
        </div>
      </div>

      <!-- 2. STEP-BY-STEP STUDY SCHEDULE TO EXAM DAY (TUE 29 DEC 2026) -->
      <div class="bg-white rounded-3xl border-2 border-indigo-200 shadow-xs p-5 sm:p-7 space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 text-[11px] font-black uppercase">🗓️ Resit Study Schedule · Sun 27 Dec ➔ Tue 29 Dec 2026</span>
              <span id="schedule-progress-badge" class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">${doneSteps}/${allStepIds.length} Blocks Done (${schedPct}%)</span>
            </div>
            <h3 class="text-lg sm:text-xl font-black text-slate-900">Step-by-Step Revision Schedule to Follow</h3>
            <p class="text-xs text-slate-600">Tick off each block as you finish it — every block launches its exact cram, weak-area drill, or mock exam in one click.</p>
          </div>
          <div class="flex items-center gap-3 self-start md:self-center">
            <div class="w-32 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
              <div class="bg-emerald-500 h-full rounded-full transition-all" style="width: ${schedPct}%"></div>
            </div>
            ${doneSteps > 0 ? `<button type="button" onclick="window.resetStudyScheduleChecks()" class="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer">Reset ticks</button>` : ''}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          ${COUNTDOWN_STUDY_SCHEDULE.map(phase => {
            const isTodayPhase = phase.matchDaysRem(daysRem);
            const phaseDone = phase.steps.every(s => !!scheduleChecks[s.id]);
            return `
              <div class="rounded-2xl border-2 ${isTodayPhase ? 'border-indigo-500 bg-indigo-50/30' : (phaseDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 bg-slate-50/60')} p-4 space-y-3 flex flex-col justify-between">
                <div class="space-y-3">
                  <div class="space-y-1 border-b border-slate-200/80 pb-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <span class="px-2.5 py-0.5 rounded-md font-black text-[11px] ${isTodayPhase ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white'}">${phase.dayBadge}</span>
                      ${isTodayPhase ? `<span class="px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 font-black text-[10px] uppercase">⚡ Today's Focus</span>` : (phaseDone ? `<span class="text-emerald-700 font-black text-xs">✓ Completed</span>` : '')}
                    </div>
                    <h4 class="text-xs sm:text-sm font-black text-slate-900 leading-snug pt-0.5">${phase.title}</h4>
                  </div>

                  <div class="space-y-2">
                    ${phase.steps.map(step => {
                      const checked = !!scheduleChecks[step.id];
                      return `
                        <div class="p-3 rounded-xl border ${checked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200'} space-y-2 text-xs">
                          <div class="flex items-start gap-2.5">
                            <button type="button" onclick="window.toggleStudyScheduleItem('${step.id}')" aria-label="Mark ${step.label} complete" class="mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 font-black cursor-pointer ${checked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 hover:border-indigo-500 text-transparent'}">
                              ✓
                            </button>
                            <div class="space-y-0.5 flex-1 min-w-0">
                              <div class="flex flex-wrap items-center gap-1.5">
                                <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono font-bold text-[10px]">${step.duration}</span>
                                <span class="font-extrabold text-slate-900 ${checked ? 'line-through opacity-70' : ''}">${step.label}</span>
                              </div>
                              <p class="text-[11px] text-slate-600 leading-relaxed">${step.note}</p>
                            </div>
                          </div>
                          <div class="flex justify-end">
                            <button type="button" onclick="${step.ctaFn}" class="px-2.5 py-1 rounded-lg font-extrabold text-[11px] ${checked ? 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50' : 'bg-indigo-600 hover:bg-indigo-700 text-white'} cursor-pointer">
                              ${step.ctaLabel}
                            </button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  window.setDashboardCategoryView = function(viewMode) {
    dashboardCategoryView = viewMode === 'simplified5' ? 'simplified5' : 'official7';
    localStorage.setItem('pcip_dash_cat_view', dashboardCategoryView);
    renderDashboard();
  };

  function renderDashboard() {
    if (!allQuestions.length) allQuestions = getQuestions();
    const bankCountEl = document.getElementById('dash-total-bank-count');
    if (bankCountEl) bankCountEl.textContent = `${allQuestions.length} Questions`;

    const daysRem = getDaysRemainingUntilExam();
    const countdownPill = document.getElementById('dash-countdown-pill');
    let daysText = '';
    if (daysRem > 1) daysText = `${daysRem} days remaining`;
    else if (daysRem === 1) daysText = '1 day remaining (Tomorrow)';
    else if (daysRem === 0) daysText = 'Exam Day — Today';
    else daysText = `Exam date: 29 Dec 2026`;
    if (countdownPill) countdownPill.textContent = `${daysText} · Tue 29 Dec 2026`;

    // Activity metrics: Today & Last 7 Days
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const sevenDaysAgo = Date.now() - (7 * 24 * 3600 * 1000);

    const todayEvents = activityLog.filter(e => e.ts >= startOfToday);
    const weekEvents = activityLog.filter(e => e.ts >= sevenDaysAgo);

    const todayCount = todayEvents.length;
    const todayAccText = todayCount > 0
      ? `${Math.round((todayEvents.filter(e => e.correct).length / todayCount) * 100)}% (${todayEvents.filter(e => e.correct).length}/${todayCount})`
      : 'Not yet assessed.';

    const weekAccText = weekEvents.length > 0
      ? `${Math.round((weekEvents.filter(e => e.correct).length / weekEvents.length) * 100)}% (${weekEvents.filter(e => e.correct).length}/${weekEvents.length})`
      : (completedQids.size > 0
        ? `${Math.round(((completedQids.size - incorrectQids.size) / completedQids.size) * 100)}% (${completedQids.size - incorrectQids.size}/${completedQids.size})`
        : 'Not yet assessed.');

    const catStatsMap = {};
    OFFICIAL_CATEGORIES.forEach(c => { catStatsMap[c.id] = getOfficialCategoryStats(c.id); });

    const assessedList = OFFICIAL_CATEGORIES.filter(c => catStatsMap[c.id].attempted >= 3 && catStatsMap[c.id].accPct !== null);
    const strongestCatText = assessedList.length > 0
      ? (() => {
          const top = [...assessedList].sort((a, b) => catStatsMap[b.id].accPct - catStatsMap[a.id].accPct)[0];
          return `${top.title} (${catStatsMap[top.id].accPct}%)`;
        })()
      : 'Not yet assessed.';
    const weakestCatText = assessedList.length > 0
      ? (() => {
          const low = [...assessedList].sort((a, b) => catStatsMap[a.id].accPct - catStatsMap[b.id].accPct)[0];
          return `${low.title} (${catStatsMap[low.id].accPct}%)`;
        })()
      : 'Not yet assessed.';

    const totalRevisionNeeded = allQuestions.filter(q => isQuestionRequiringRevision(q)).length;
    const latestMock = mockHistory.length > 0 ? mockHistory[mockHistory.length - 1] : null;
    const latestMockText = latestMock
      ? `${latestMock.pct}% (${latestMock.correct}/${latestMock.total})`
      : 'Not yet assessed.';

    const rec = computeActionableRecommendation(catStatsMap);
    const dailyPlan = computeDailyRecommendedPlan();

    renderWeakAreasAndScheduleHub(daysRem, catStatsMap);

    const readinessContainer = document.getElementById('dashboard-readiness-container');
    if (readinessContainer) {
      readinessContainer.innerHTML = `
        <div class="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-7 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
            <div>
              <h3 class="text-base sm:text-lg font-black text-slate-900">Exam Readiness Dashboard</h3>
              <p class="text-xs text-slate-500">Based strictly on your actual practice history · Personal target: 85% overall, ≥80% per category</p>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-800 border border-slate-200">
              Personal Target: ${PERSONAL_READINESS_TARGET}%
            </span>
          </div>

          <!-- 8 Readiness Stat Tiles -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Days Until Exam</span>
              <strong class="text-base sm:text-lg font-black text-slate-900 mt-0.5 block">${daysRem >= 0 ? `${daysRem} day${daysRem === 1 ? '' : 's'}` : '29 Dec 2026'}</strong>
              <span class="text-[11px] text-slate-400">Tue 29 Dec 2026</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Completed Today</span>
              <strong class="text-base sm:text-lg font-black text-slate-900 mt-0.5 block">${todayCount}</strong>
              <span class="text-[11px] text-slate-400">Accuracy today: ${todayAccText}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Last 7 Days Accuracy</span>
              <strong class="text-sm sm:text-base font-black text-slate-900 mt-0.5 block">${weekAccText}</strong>
              <span class="text-[11px] text-slate-400">Total bank attempted: ${completedQids.size}/${allQuestions.length}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Latest Mock Exam</span>
              <strong class="text-sm sm:text-base font-black text-slate-900 mt-0.5 block">${latestMockText}</strong>
              <span class="text-[11px] text-slate-400">Personal target: ≥${PERSONAL_READINESS_TARGET}%</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Strongest Category</span>
              <strong class="text-xs sm:text-sm font-black text-emerald-800 mt-0.5 block">${strongestCatText}</strong>
              <span class="text-[11px] text-slate-400">Min 3 questions attempted</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Weakest Category</span>
              <strong class="text-xs sm:text-sm font-black text-rose-800 mt-0.5 block">${weakestCatText}</strong>
              <span class="text-[11px] text-slate-400">Min 3 questions attempted</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Requiring Revision</span>
              <strong class="text-base sm:text-lg font-black text-amber-800 mt-0.5 block">${totalRevisionNeeded}</strong>
              <span class="text-[11px] text-slate-400">${incorrectQids.size} wrong · ${Math.max(0, totalRevisionNeeded - incorrectQids.size)} unsure/due</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 font-semibold block">Quality Review Flags</span>
              <strong class="text-base sm:text-lg font-black text-slate-800 mt-0.5 block">${allQuestions.filter(q => q.reviewFlag).length}</strong>
              <button type="button" onclick="window.openFlaggedQuestionsReview()" class="text-[11px] text-indigo-600 hover:underline font-semibold cursor-pointer">Inspect v4.0.1 notes →</button>
            </div>
          </div>

          <!-- Recommended Activity Callout -->
          <div class="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 block">Recommended Next Activity</span>
              <p class="text-sm font-black text-slate-900">${rec.headline}</p>
              <p class="text-xs text-slate-700">${rec.detail}</p>
            </div>
            <button type="button" onclick="${rec.ctaFn}" class="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap cursor-pointer self-start md:self-center">
              ${rec.ctaLabel} →
            </button>
          </div>

          <!-- Today's Recommended Practice Plan Covering All 7 Categories (Addition 6) -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span class="text-xs font-black text-slate-900 block">Today's Recommended Practice Plan (${dailyPlan.total} Questions Across All 7 Categories)</span>
                <span class="text-[11px] text-slate-500">Balances weak-area remediation with maintenance of your stronger 80%–100% categories (includes wrong, new &amp; scenario items).</span>
              </div>
              <button type="button" onclick="window.startDailyRecommendedSession()" class="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-slate-900 hover:bg-slate-800 text-white whitespace-nowrap cursor-pointer self-start sm:self-center">
                ▶ Start Full ${dailyPlan.total}-Q Daily Plan
              </button>
            </div>
            <div class="flex flex-wrap gap-2">
              ${dailyPlan.items.map(item => `
                <button type="button" onclick="window.startCategoryQuickSession('${item.id}', ${item.count})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-indigo-50 text-slate-800 border border-slate-200 hover:border-indigo-300 cursor-pointer flex items-center gap-1.5" title="Practise ${item.count} ${item.title} questions">
                  <span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 font-extrabold text-[11px]">${item.count}</span>
                  <span>${item.title}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // Toggle button active styles
    const btn7 = document.getElementById('dash-view-7cat-btn');
    const btn5 = document.getElementById('dash-view-5grp-btn');
    if (btn7 && btn5) {
      if (dashboardCategoryView === 'official7') {
        btn7.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs cursor-pointer';
        btn5.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer';
      } else {
        btn5.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs cursor-pointer';
        btn7.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer';
      }
    }

    const catsContainer = document.getElementById('dashboard-categories-container');
    if (!catsContainer) return;

    if (dashboardCategoryView === 'simplified5') {
      catsContainer.innerHTML = SIMPLIFIED_GROUPS.map(grp => {
        const st = getSimplifiedGroupStats(grp.id);
        const barWidth = st.accPct !== null ? Math.max(4, st.accPct) : 0;
        return `
          <div class="p-5 rounded-2xl border border-slate-200 bg-white space-y-3.5 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-50 text-indigo-800 border border-indigo-200">Simplified View</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.band.colorBg}">${st.band.readinessNote}</span>
              </div>
              <div>
                <h4 class="text-base font-black text-slate-900">${grp.title}</h4>
                <p class="text-[11px] font-semibold text-indigo-700 mt-0.5">${grp.includesText}</p>
                <p class="text-xs text-slate-600 mt-1">${grp.summary}</p>
              </div>
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-700">Current Practice: <strong class="${st.band.colorText}">${st.accPct !== null ? `${st.accPct}%` : 'Not yet assessed.'}</strong></span>
                  <span class="text-slate-500">${st.attempted} / ${st.total} attempted (${st.correct} ✓ · ${st.incorrect} ✕)</span>
                </div>
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div class="${st.band.barColor} h-full rounded-full" style="width: ${barWidth}%"></div>
                </div>
                <div class="flex flex-wrap items-center justify-between text-[11px] text-slate-500">
                  <span>Requiring revision: <strong class="text-slate-800">${st.revisionCount}</strong></span>
                  <span>Confidence: <strong class="text-slate-800">${st.confidenceLabel}</strong></span>
                </div>
              </div>
            </div>

            <div class="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
              <button type="button" onclick="window.startGroupQuickSession('${grp.id}', 10)" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
                Quick Practice (10)
              </button>
              <button type="button" onclick="window.startLearnAndPractise('group:${grp.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">
                Learn &amp; Practise
              </button>
              ${st.incorrect > 0 ? `
                <button type="button" onclick="window.startGroupWrongSession('${grp.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 cursor-pointer">
                  Wrong Only (${st.incorrect})
                </button>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
      return;
    }

    // Default: 7 Official Exam Categories View
    catsContainer.innerHTML = OFFICIAL_CATEGORIES.map(c => {
      const st = catStatsMap[c.id];
      const barWidth = st.accPct !== null ? Math.max(4, st.accPct) : 0;
      const impStr = st.improvement !== null
        ? (st.improvement >= 0 ? `+${st.improvement}% vs 29 Dec` : `${st.improvement}% vs 29 Dec`)
        : 'Need ≥3 Qs for comparison';
      const examDeltaStr = c.examDelta > 0 ? `+${c.examDelta}%` : (c.examDelta < 0 ? `${c.examDelta}%` : '0%');

      return `
        <div class="p-5 rounded-2xl border ${st.declinedFromStrong || c.prevExamPct < 75 ? 'border-rose-200 bg-white' : 'border-slate-200 bg-white'} space-y-3.5 flex flex-col justify-between">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${c.priorityBadge}">
                  ${c.priority}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Oct ${c.octExamPct}% ➔ Dec ${c.prevExamPct}% (${examDeltaStr})
                </span>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.band.colorBg}">
                ${st.band.readinessNote}
              </span>
            </div>

            <div>
              <h4 class="text-base font-black text-slate-900">${c.title}</h4>
              <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${c.summary}</p>
            </div>

            <!-- Progress Indicator & Metrics -->
            <div class="space-y-1.5 pt-1">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="font-bold text-slate-700">
                  Practice Score: <strong class="text-sm ${st.band.colorText}">${st.accPct !== null ? `${st.accPct}%` : 'Not yet assessed.'}</strong>
                  <span class="text-[11px] text-slate-500 font-normal ml-1">(${impStr})</span>
                </span>
                <span class="text-xs text-slate-600 font-semibold">${st.attempted} / ${st.total} attempted</span>
              </div>

              <div class="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div class="${st.band.barColor} h-full rounded-full transition-all" style="width: ${barWidth}%"></div>
                <div class="absolute top-0 bottom-0 w-0.5 bg-slate-900/50" style="left: 85%" title="85% Personal Target"></div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] text-slate-600">
                <div class="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  Correct: <strong class="text-emerald-700">${st.correct}</strong>
                </div>
                <div class="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  Past Wrong: <strong class="text-rose-700">${st.totalPastWrong}</strong> <span class="text-[10px] text-slate-400">(${st.realIncorrect}✕ · ${st.fixedAfterWrong}🔄)</span>
                </div>
                <div class="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  Need Revision: <strong class="text-amber-800">${st.revisionCount}</strong>
                </div>
                <div class="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  Confidence: <strong class="text-slate-800">${st.confidenceLabel}</strong>
                </div>
              </div>

              <div class="text-[11px] text-slate-500 flex items-center justify-between pt-0.5">
                <span>Trend: <strong class="text-slate-700">${st.trendLabel}</strong></span>
                <span>Target: ≥${PERSONAL_CATEGORY_TARGET}%</span>
              </div>
            </div>
          </div>

          <!-- 5 Category-Specific Action Buttons (Addition 3) -->
          <div class="pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
            <button type="button" onclick="window.startCategoryQuickSession('${c.id}', 10)" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
              Quick Practice
            </button>
            <button type="button" onclick="window.startLearnAndPractise('${c.id}')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 cursor-pointer">
              Learn &amp; Practise
            </button>
            <button type="button" onclick="window.startCategorySpecialSession('${c.id}', 'difficult')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 cursor-pointer">
              Difficult
            </button>
            <button type="button" onclick="window.startCategorySpecialSession('${c.id}', 'incorrect')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 cursor-pointer">
              Past Wrong — Active + Fixed (${st.totalPastWrong})
            </button>
            <button type="button" onclick="window.startTimedCategoryTest('${c.id}')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white cursor-pointer">
              Timed Test
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // ---------------------------------------------------------------------
  // 6. PRACTICE MODES ENGINE (QUICK, WEAK AREA, BALANCED, LEARN, BROWSE)
  // ---------------------------------------------------------------------
  const categoryFilterSelect = document.getElementById('category-filter');

  function matchesFilterSelection(q, filterVal) {
    if (!filterVal || filterVal === 'all') return true;
    if (filterVal === 'preset:lowest4') {
      return LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q));
    }
    if (filterVal === 'preset:critical3') {
      return CRITICAL_THREE_DOMAIN_SET.has(getQuestionExamCategory(q));
    }
    if (filterVal === 'preset:live_below75') {
      const ec = getQuestionExamCategory(q);
      const st = getOfficialCategoryStats(ec);
      if (st.attempted >= 2 && st.accPct !== null) return st.accPct < 75;
      return LOWEST_FOUR_DOMAIN_SET.has(ec);
    }
    if (filterVal.startsWith('official:')) {
      return getQuestionExamCategory(q) === normaliseExamCategoryName(filterVal.slice('official:'.length));
    }
    if (filterVal.startsWith('group:')) {
      return getQuestionStudyGroups(q).includes(filterVal.slice('group:'.length));
    }
    const normFilter = normaliseExamCategoryName(filterVal);
    if (OFFICIAL_CATEGORY_MAP[normFilter]) {
      return getQuestionExamCategory(q) === OFFICIAL_CATEGORY_MAP[normFilter].id;
    }
    return (q.category === filterVal) || (getCanonicalDomain(q.category) === filterVal);
  }

  function populateCategories() {
    if (!categoryFilterSelect) return;
    if (!allQuestions.length) allQuestions = getQuestions();
    const currentVal = practiceFilter || categoryFilterSelect.value || 'all';
    categoryFilterSelect.innerHTML = '';

    const unansAll = allQuestions.filter(q => !completedQids.has(q.id)).length;
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = `All 7 Exam Categories (${allQuestions.length} Verified Qs · ${unansAll} unanswered)`;
    categoryFilterSelect.appendChild(allOpt);

    // Optgroup 0: Weak-Domain Priority Presets (<75% on 29 Dec & Live Accuracy)
    const ogPresets = document.createElement('optgroup');
    ogPresets.label = '🔥 Weak-Domain Quiz Filters (29 Dec Retake < 75% Pass Mark)';
    const low4Pool = allQuestions.filter(q => LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q)));
    const low4Left = low4Pool.filter(q => !completedQids.has(q.id)).length;
    const low4Stats = computePoolDetailedStats(low4Pool, null, null);
    const optLow4 = document.createElement('option');
    optLow4.value = 'preset:lowest4';
    optLow4.textContent = `🔥 4 Lowest Domains (<75%: SAQ + Overview + Essentials + Welcome) — ${low4Stats.accPct !== null ? `Live ${low4Stats.accPct}%` : 'Target ≥75%'} (${low4Left}/${low4Pool.length} left)`;
    ogPresets.appendChild(optLow4);

    const crit3Pool = allQuestions.filter(q => CRITICAL_THREE_DOMAIN_SET.has(getQuestionExamCategory(q)));
    const crit3Left = crit3Pool.filter(q => !completedQids.has(q.id)).length;
    const optCrit3 = document.createElement('option');
    optCrit3.value = 'preset:critical3';
    optCrit3.textContent = `🚨 3 Lowest Retake Sections (Welcome 33% + Overview 50% + SAQ 57%) — (${crit3Left}/${crit3Pool.length} left)`;
    ogPresets.appendChild(optCrit3);

    const liveLowPool = allQuestions.filter(q => matchesFilterSelection(q, 'preset:live_below75'));
    const liveLowLeft = liveLowPool.filter(q => !completedQids.has(q.id)).length;
    const optLiveLow = document.createElement('option');
    optLiveLow.value = 'preset:live_below75';
    optLiveLow.textContent = `📉 Live Practice Domains Currently Below 75% Pass Mark (${liveLowLeft}/${liveLowPool.length} left)`;
    ogPresets.appendChild(optLiveLow);
    categoryFilterSelect.appendChild(ogPresets);

    // Optgroup 1: 7 Official PCIP Exam Categories
    const ogOfficial = document.createElement('optgroup');
    ogOfficial.label = '1. Seven Official PCIP Examination Categories (23 Oct ➔ 29 Dec)';
    OFFICIAL_CATEGORIES.forEach(c => {
      const st = getOfficialCategoryStats(c.id);
      const accStr = st.accPct !== null ? `Live: ${st.accPct}% vs 75% pass` : 'Not yet quizzed';
      const opt = document.createElement('option');
      opt.value = `official:${c.id}`;
      opt.textContent = `[${c.priority} · Oct ${c.octExamPct}%➔Dec ${c.prevExamPct}%] ${c.title} — ${accStr} (${st.unanswered}/${st.total} left)`;
      ogOfficial.appendChild(opt);
    });
    categoryFilterSelect.appendChild(ogOfficial);

    // Optgroup 2: 5 Simplified Learning View Groups
    const ogGroups = document.createElement('optgroup');
    ogGroups.label = '2. Simplified Five-Category Learning View';
    SIMPLIFIED_GROUPS.forEach(g => {
      const st = getSimplifiedGroupStats(g.id);
      const accStr = st.accPct !== null ? `Practice: ${st.accPct}%` : 'Not yet assessed';
      const opt = document.createElement('option');
      opt.value = `group:${g.id}`;
      opt.textContent = `${g.title} — ${accStr} (${st.unanswered}/${st.total} left)`;
      ogGroups.appendChild(opt);
    });
    categoryFilterSelect.appendChild(ogGroups);

    // Optgroup 3: Granular Sub-Topics & Requirement Pairs (Preserved)
    const ogGranular = document.createElement('optgroup');
    ogGranular.label = '3. Granular Requirement Pairs & Sub-Topics';
    const rawCats = Array.from(new Set(allQuestions.map(q => q.category))).sort((a, b) => {
      const ma = a.match(/^Req\s+(\d+)/i);
      const mb = b.match(/^Req\s+(\d+)/i);
      const ka = ma ? String(parseInt(ma[1], 10)).padStart(3, '0') + a : '500' + a;
      const kb = mb ? String(parseInt(mb[1], 10)).padStart(3, '0') + b : '500' + b;
      return ka.localeCompare(kb);
    });
    rawCats.forEach(cat => {
      const pool = allQuestions.filter(q => q.category === cat);
      const left = pool.filter(q => !completedQids.has(q.id)).length;
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = `${cat} (${left}/${pool.length} left)`;
      ogGranular.appendChild(opt);
    });
    categoryFilterSelect.appendChild(ogGranular);

    if (currentVal && Array.from(categoryFilterSelect.options).some(o => o.value === currentVal)) {
      categoryFilterSelect.value = currentVal;
    } else {
      categoryFilterSelect.value = 'all';
    }
  }

  function startStructuredSession(mode, title, subtitle, questions) {
    if (!questions || !questions.length) {
      alert('No matching questions found for this selection. Try choosing All Categories or clearing filters.');
      return;
    }
    const optionPerms = {};
    questions.forEach(q => {
      const n = (q.options || []).length || 4;
      optionPerms[q.id] = randomiseOptionOrder ? shuffleArrayCopy(getIdentityPerm(n)) : getIdentityPerm(n);
    });

    practiceSession = {
      active: true,
      mode,
      title,
      subtitle,
      questions: [...questions],
      answers: {},
      submitted: {},
      results: {},
      optionPerms,
      showSummary: false
    };
    activePracticeMode = (mode === 'sprint' || mode === 'quick' || mode === 'weak' || mode === 'balanced' || mode === 'learn') ? mode : 'quick';
    justSubmittedQid = null;
    practiceIndex = 0;

    if (currentTab !== 'practice') {
      switchTab('practice');
    } else {
      renderPracticeModeControls();
      updatePracticeList();
      renderPracticeQuestion();
    }
  }

  // Mode A: Quick Practice (5, 10, 15, 20 questions)
  window.startQuickSession = function(count, targetVal) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const n = Number(count) || quickConfig.count || 10;
    const target = targetVal || quickConfig.target || 'all';
    quickConfig.count = n;
    quickConfig.target = target;

    const pool = allQuestions.filter(q => matchesFilterSelection(q, target));
    const used = new Set();
    const picked = shuffleArrayCopy(selectPrioritisedQuestionsFromPool(pool, Math.min(n, pool.length), used, 'balanced'));
    const label = target === 'all'
      ? 'All 7 Categories'
      : target.replace(/^official:|^group:/, '');
    startStructuredSession('quick', `Quick Practice — ${label} (${picked.length} Questions)`, 'Immediate British English feedback and per-option explanations after every question.', picked);
  };

  window.startCategoryQuickSession = function(catId, count = 10) {
    quickConfig.target = `official:${catId}`;
    quickConfig.count = count;
    window.startQuickSession(count, `official:${catId}`);
  };

  window.startGroupQuickSession = function(groupId, count = 10) {
    quickConfig.target = `group:${groupId}`;
    quickConfig.count = count;
    window.startQuickSession(count, `group:${groupId}`);
  };

  window.startCategoryTargetedMode = function(catId, kind) { window.startCategorySpecialSession(catId, kind); };
  window.startCategorySpecialSession = function(catId, kind) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === catId);
    const blankSet = new Set(getUnansweredMockBlankQids());
    let filtered = [];
    let title = '';
    if (kind === 'incorrect') {
      filtered = catPool.filter(q => (incorrectQids.has(q.id) || everIncorrectQids.has(q.id)) && !blankSet.has(q.id));
      if (!filtered.length) filtered = catPool.filter(q => incorrectQids.has(q.id) || everIncorrectQids.has(q.id));
      title = `${catId} — Past Wrong Questions (Active + Fixed After)`;
      if (!filtered.length) {
        alert(`You have no previously incorrect questions recorded in ${catId} yet! Starting a 10-question Quick Practice session in ${catId} instead.`);
        window.startCategoryQuickSession(catId, 10);
        return;
      }
    } else if (kind === 'difficult') {
      filtered = catPool.filter(q => {
        const m = revisionMeta[q.id];
        return (m && (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure')) || q.difficulty === 'Exam-Level';
      });
      title = `${catId} — Difficult & Uncertain Questions`;
      if (!filtered.length) {
        filtered = [...catPool].slice(0, 10);
      }
    }
    const picked = shuffleArrayCopy(filtered).slice(0, 20);
    startStructuredSession('quick', `${title} (${picked.length} Qs)`, 'Targeted category revision with immediate structured explanations.', picked);
  };

  window.startGroupWrongSession = function(groupId) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const pool = allQuestions.filter(q => getQuestionStudyGroups(q).includes(groupId) && (incorrectQids.has(q.id) || everIncorrectQids.has(q.id)));
    if (!pool.length) {
      window.startGroupQuickSession(groupId, 10);
      return;
    }
    startStructuredSession('weak', `${groupId} — Wrong Answers Drill (${pool.length} Qs)`, 'Targeted review of previously incorrect items.', shuffleArrayCopy(pool));
  };

  // Mode B: Adaptive Weak Area Practice (Section 4 Mode B & Addition 4)
  window.startAdaptiveWeakAreaSession = function(count = 20) {
    if (!allQuestions.length) allQuestions = getQuestions();
    weakConfig.count = Number(count) || 20;
    const targetCount = weakConfig.count;
    const quotas = allocateBalancedCategoryQuotas(targetCount, true, true);
    const used = new Set();
    let picked = [];

    // First pull overdue wrong & uncertain items weighted towards weak/declining categories
    OFFICIAL_CATEGORIES.forEach(c => {
      const qCount = quotas[c.id] || 0;
      if (qCount > 0) {
        const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === c.id);
        picked.push(...selectPrioritisedQuestionsFromPool(catPool, qCount, used, 'weak'));
      }
    });

    if (picked.length < targetCount) {
      picked.push(...selectPrioritisedQuestionsFromPool(allQuestions, targetCount - picked.length, used, 'weak'));
    }

    picked = shuffleArrayCopy(picked.slice(0, targetCount));
    startStructuredSession(
      'weak',
      `Weak Area & Smart Adaptive Practice (${picked.length} Questions)`,
      'Prioritises: (1) previously incorrect, (2) unsure/guessed/difficult, (3) low-accuracy or declining categories, and (4) least-recently attempted items.',
      picked
    );
  };

  // Balanced Practice Across All 7 Categories (Addition 1: 10, 20, 30, 50, 75 Qs)
  window.startBalancedSession = function(count = 20, useAdaptive = false) {
    if (!allQuestions.length) allQuestions = getQuestions();
    balancedConfig.count = Number(count) || 20;
    balancedConfig.useAdaptive = !!useAdaptive;
    const targetCount = balancedConfig.count;

    const quotas = allocateBalancedCategoryQuotas(targetCount, balancedConfig.useAdaptive, true);
    const used = new Set();
    const picked = [];

    OFFICIAL_CATEGORIES.forEach(c => {
      const qCount = quotas[c.id] || 0;
      if (qCount > 0) {
        const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === c.id);
        picked.push(...selectPrioritisedQuestionsFromPool(catPool, qCount, used, 'balanced'));
      }
    });

    if (picked.length < targetCount) {
      picked.push(...selectPrioritisedQuestionsFromPool(allQuestions, targetCount - picked.length, used, 'balanced'));
    }

    const breakdownStr = OFFICIAL_CATEGORIES
      .filter(c => (quotas[c.id] || 0) > 0)
      .map(c => `${c.title}: ${quotas[c.id]}`)
      .join(' · ');

    startStructuredSession(
      'balanced',
      `Balanced 7-Category Practice (${picked.length} Questions${useAdaptive ? ' · Smart Adaptive' : ''})`,
      `Distribution: ${breakdownStr}`,
      shuffleArrayCopy(picked.slice(0, targetCount))
    );
  };

  // Daily Recommended 45-Question Practice Session (Addition 6)
  window.startDailyRecommendedSession = function() {
    if (!allQuestions.length) allQuestions = getQuestions();
    const plan = computeDailyRecommendedPlan();
    const used = new Set();
    const picked = [];
    plan.items.forEach(item => {
      const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === item.id);
      picked.push(...selectPrioritisedQuestionsFromPool(catPool, item.count, used, 'weak'));
    });
    const breakdownStr = plan.items.map(i => `${i.title}: ${i.count}`).join(' · ');
    startStructuredSession(
      'balanced',
      `Today's Recommended Practice Plan (${picked.length} Questions)`,
      `Complete coverage across weak & strong areas: ${breakdownStr}`,
      shuffleArrayCopy(picked)
    );
  };

  // Wrong Answers Practice Session (Mode E interactive session)
  window.startWrongAnswersPracticeSession = function() {
    if (!allQuestions.length) allQuestions = getQuestions();
    let pool = allQuestions.filter(q => incorrectQids.has(q.id));
    if (!pool.length) {
      pool = allQuestions.filter(q => everIncorrectQids.has(q.id));
    }
    if (!pool.length) {
      alert('You have no previously incorrect questions yet! Start a Quick or Balanced Practice session first.');
      return;
    }
    const picked = shuffleArrayCopy(pool);
    startStructuredSession(
      'weak',
      `Wrong Answers Practice (${picked.length} Questions)`,
      'Retry questions you previously answered incorrectly with full British English explanations.',
      picked
    );
  };

  // Mode D: Learn and Practise
  window.startLearnAndPractise = function(targetKey) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const cleanTarget = targetKey || learnConfig.target || 'PCI DSS Overview';
    learnConfig.target = cleanTarget;
    learnConfig.hideGuide = false;
    activePracticeMode = 'learn';
    practiceSession = null;

    if (cleanTarget.startsWith('group:')) {
      practiceFilter = cleanTarget;
    } else if (OFFICIAL_CATEGORY_MAP[cleanTarget]) {
      practiceFilter = `official:${cleanTarget}`;
    } else {
      practiceFilter = cleanTarget;
    }

    const pool = allQuestions.filter(q => matchesFilterSelection(q, practiceFilter));
    const hasUnans = pool.some(q => !completedQids.has(q.id));
    practiceStatusFilter = hasUnans ? 'unanswered' : 'all';
    const statSel = document.getElementById('practice-status-filter');
    if (statSel) statSel.value = practiceStatusFilter;

    populateCategories();
    if (categoryFilterSelect) categoryFilterSelect.value = practiceFilter;

    practiceIndex = 0;
    if (currentTab !== 'practice') {
      switchTab('practice');
    } else {
      renderPracticeModeControls();
      updatePracticeList();
      renderPracticeQuestion();
    }
  };

  window.openPracticeMode = function(modeName) {
    activePracticeMode = modeName || 'quick';
    if (modeName === 'browse') {
      practiceSession = null;
    } else if (modeName === 'learn') {
      window.startLearnAndPractise(learnConfig.target);
      return;
    }
    if (currentTab !== 'practice') {
      switchTab('practice');
    } else {
      renderPracticeModeControls();
      updatePracticeList();
      renderPracticeQuestion();
    }
  };

  window.exitPracticeSession = function() {
    practiceSession = null;
    justSubmittedQid = null;
    practiceIndex = 0;
    renderPracticeModeControls();
    updatePracticeList();
    renderPracticeQuestion();
  };

  window.toggleSessionSummary = function() {
    if (!practiceSession || !practiceSession.active) return;
    practiceSession.showSummary = !practiceSession.showSummary;
    renderActiveFocusSessionBanner();
    renderPracticeQuestion();
  };

  function renderPracticeModeControls() {
    const pills = document.querySelectorAll('.pmode-tab');
    pills.forEach(btn => {
      const m = btn.getAttribute('data-pmode');
      if (m === activePracticeMode) {
        btn.className = 'pmode-tab px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white cursor-pointer';
      } else {
        btn.className = 'pmode-tab px-3.5 py-2 rounded-xl text-xs font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer';
      }
    });

    const panel = document.getElementById('practice-mode-controls-panel');
    const browseBar = document.getElementById('practice-browse-filter-bar');
    const learnBriefing = document.getElementById('learn-topic-briefing-container');
    if (!panel) return;

    if (browseBar) {
      if (activePracticeMode === 'browse' || activePracticeMode === 'learn') {
        browseBar.classList.remove('hidden');
      } else {
        browseBar.classList.add('hidden');
      }
    }

    // Topic Study Briefing in Learn & Practise Mode
    if (learnBriefing) {
      if (activePracticeMode === 'learn') {
        const guideKey = learnConfig.target.replace(/^official:|^group:/, '');
        const guide = TOPIC_STUDY_GUIDES[guideKey] || TOPIC_STUDY_GUIDES['PCI DSS Overview'];
        learnBriefing.classList.remove('hidden');
        learnBriefing.innerHTML = `
          <div class="bg-white rounded-3xl border border-indigo-200 shadow-xs p-5 sm:p-7 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-800 uppercase">Mode D · Topic Study Guide</span>
                <h3 class="text-lg font-black text-slate-900 mt-1">${guide.title}</h3>
              </div>
              <button type="button" onclick="window.toggleLearnGuideBody()" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">
                ${learnConfig.hideGuide ? 'Show Topic Guide ▼' : 'Hide Guide ▲'}
              </button>
            </div>
            ${!learnConfig.hideGuide ? `
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${guide.intro}</p>
              <ul class="space-y-2 text-xs sm:text-sm text-slate-800">
                ${guide.bullets.map(b => `<li class="flex items-start gap-2"><span class="text-indigo-600 font-black mt-0.5">•</span><span class="leading-relaxed">${b}</span></li>`).join('')}
              </ul>
              <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-950">
                <strong class="font-extrabold text-rose-800">⚠️ Key Exam Trap to Watch:</strong> ${guide.trap}
              </div>
            ` : ''}
          </div>
        `;
      } else {
        learnBriefing.classList.add('hidden');
        learnBriefing.innerHTML = '';
      }
    }

    const catOptionsHtml = [
      `<option value="all" ${quickConfig.target === 'all' ? 'selected' : ''}>All 7 Exam Categories (${allQuestions.length} Qs)</option>`,
      `<option value="preset:lowest4" ${quickConfig.target === 'preset:lowest4' ? 'selected' : ''}>🔥 4 Lowest Retake Domains (&lt;75%: SAQ + Overview + Essentials + Welcome · 108 Qs)</option>`,
      `<option value="preset:critical3" ${quickConfig.target === 'preset:critical3' ? 'selected' : ''}>🚨 3 Lowest Retake Sections (Welcome 33% + Overview 50% + SAQ 57% · 82 Qs)</option>`,
      `<option value="preset:live_below75" ${quickConfig.target === 'preset:live_below75' ? 'selected' : ''}>📉 Live Practice Domains Below 75% Pass Mark</option>`,
      `<optgroup label="7 Official Exam Categories (23 Oct ➔ 29 Dec)">` +
        OFFICIAL_CATEGORIES.map(c => `<option value="official:${c.id}" ${quickConfig.target === `official:${c.id}` ? 'selected' : ''}>[${c.priority}] ${c.title} (Oct ${c.octExamPct}% ➔ Dec ${c.prevExamPct}%)</option>`).join('') +
      `</optgroup>`,
      `<optgroup label="5 Simplified Learning Groups">` +
        SIMPLIFIED_GROUPS.map(g => `<option value="group:${g.id}" ${quickConfig.target === `group:${g.id}` ? 'selected' : ''}>${g.title}</option>`).join('') +
      `</optgroup>`
    ].join('');

    if (activePracticeMode === 'sprint') {
      panel.innerHTML = `
        <div class="p-4 rounded-2xl bg-rose-50/80 border-2 border-rose-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="space-y-1 max-w-2xl">
              <span class="text-xs font-black text-rose-950 block">🔥 Weak Area Sprint — Tailored to 29 Dec vs 23 Oct Retake</span>
              <p class="text-xs text-rose-900/90">Weights <strong>SAQ Reporting (28%)</strong>, <strong>PCI DSS Overview (26%)</strong>, <strong>PCI Essentials (20%)</strong>, and <strong>PCIP Welcome (18%)</strong> — plus optional <strong>8% Requirements</strong> light maintenance rotation.</p>
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-bold text-rose-950 bg-white px-3 py-1.5 rounded-xl border border-rose-300 cursor-pointer">
              <input type="checkbox" id="sprint-reqs-maint-toggle" ${sprintConfig.includeReqsMaint ? 'checked' : ''} class="rounded text-rose-600">
              <span>+8% Requirements Light Maintenance</span>
            </label>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-slate-700">Launch Sprint:</span>
              ${[15, 25, 40].map(n => `
                <button type="button" onclick="window.startWeakAreaSprint(${n}, document.getElementById('sprint-reqs-maint-toggle')?.checked)" class="px-4 py-2 rounded-xl text-xs font-extrabold ${sprintConfig.count === n ? 'bg-rose-600 text-white' : 'bg-white hover:bg-rose-100 text-rose-900 border border-rose-300'} cursor-pointer">
                  🔥 ${n}-Q Sprint${n === 25 ? ' (Recommended)' : ''}
                </button>
              `).join('')}
            </div>
            <button type="button" onclick="window.filterPracticeToLowestDomains('preset:lowest4', 'all')" class="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer">
              🎯 Browse Only 4 Lowest Domains (108 Qs)
            </button>
          </div>
        </div>
      `;
      const spTog = document.getElementById('sprint-reqs-maint-toggle');
      if (spTog) {
        spTog.addEventListener('change', e => {
          sprintConfig.includeReqsMaint = e.target.checked;
        });
      }
    } else if (activePracticeMode === 'quick') {
      panel.innerHTML = `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-2">
            <span class="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">1. Choose Number of Questions (Mode A: Quick Practice)</span>
            <div class="flex flex-wrap gap-1.5">
              ${[5, 10, 15, 20].map(n => `
                <button type="button" onclick="window.setQuickCount(${n})" class="px-3.5 py-2 rounded-xl text-xs font-extrabold ${quickConfig.count === n ? 'bg-indigo-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'} cursor-pointer">
                  ${n} Questions
                </button>
              `).join('')}
            </div>
          </div>

          <div class="flex-1 min-w-[220px]">
            <label class="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">2. Choose Exam Category or Group</label>
            <select id="quick-mode-cat-select" class="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800">
              ${catOptionsHtml}
            </select>
          </div>

          <button type="button" onclick="window.launchQuickFromPanel()" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
            ▶ Start ${quickConfig.count}-Question Practice
          </button>
        </div>
      `;
      const sel = document.getElementById('quick-mode-cat-select');
      if (sel) sel.addEventListener('change', e => { quickConfig.target = e.target.value; });
    } else if (activePracticeMode === 'weak') {
      panel.innerHTML = `
        <div class="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1 max-w-2xl">
            <span class="text-xs font-black text-rose-950 block">Mode B · Smart Weak Area &amp; Spaced-Repetition Practice</span>
            <p class="text-xs text-rose-900/90">Automatically prioritises: (1) previously incorrect questions, (2) unsure/guessed/difficult items, (3) low-accuracy or declining categories, and (4) questions not attempted recently.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${[10, 20, 30].map(n => `
              <button type="button" onclick="window.startAdaptiveWeakAreaSession(${n})" class="px-3.5 py-2 rounded-xl text-xs font-extrabold ${weakConfig.count === n ? 'bg-rose-600 text-white' : 'bg-white hover:bg-rose-100 text-rose-900 border border-rose-300'} cursor-pointer">
                ▶ Practise ${n} Weak Qs
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activePracticeMode === 'balanced') {
      const weights = computeAdaptiveCategoryWeights(balancedConfig.useAdaptive);
      const weightPills = OFFICIAL_CATEGORIES.map(c => `${c.title}: ${Math.round(weights[c.id])}%`).join(' · ');
      panel.innerHTML = `
        <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-xs font-black text-emerald-950 block">Balanced 7-Category Practice (Complete Exam Coverage)</span>
              <p class="text-[11px] text-emerald-900/90 mt-0.5">${weightPills}</p>
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-bold text-emerald-950 bg-white px-3 py-1.5 rounded-xl border border-emerald-300 cursor-pointer">
              <input type="checkbox" id="balanced-adaptive-toggle" ${balancedConfig.useAdaptive ? 'checked' : ''} class="rounded text-emerald-600">
              <span>Smart Adaptive Weighting</span>
            </label>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold text-slate-600 mr-1">Session Length:</span>
            ${[10, 20, 30, 50, 75].map(n => `
              <button type="button" onclick="window.startBalancedSession(${n}, document.getElementById('balanced-adaptive-toggle')?.checked)" class="px-3.5 py-2 rounded-xl text-xs font-extrabold ${balancedConfig.count === n ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300'} cursor-pointer">
                ${n} Questions
              </button>
            `).join('')}
          </div>
        </div>
      `;
      const adTog = document.getElementById('balanced-adaptive-toggle');
      if (adTog) {
        adTog.addEventListener('change', e => {
          balancedConfig.useAdaptive = e.target.checked;
          renderPracticeModeControls();
        });
      }
    } else if (activePracticeMode === 'learn') {
      const learnTopics = [
        ...OFFICIAL_CATEGORIES.map(c => ({ key: c.id, label: `${c.title} (Official Exam Category)` })),
        ...SIMPLIFIED_GROUPS.map(g => ({ key: `group:${g.id}`, label: g.title }))
      ];
      panel.innerHTML = `
        <div class="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-0.5">
            <span class="text-xs font-black text-indigo-950 block">Mode D · Learn and Practise</span>
            <p class="text-xs text-indigo-900/80">Read the plain-English topic guide below, then answer related questions with full per-option reasoning.</p>
          </div>
          <select id="learn-topic-select" class="bg-white border border-indigo-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-slate-800">
            ${learnTopics.map(t => `<option value="${t.key}" ${learnConfig.target === t.key ? 'selected' : ''}>${t.label}</option>`).join('')}
          </select>
        </div>
      `;
      const lSel = document.getElementById('learn-topic-select');
      if (lSel) {
        lSel.addEventListener('change', e => window.startLearnAndPractise(e.target.value));
      }
    } else {
      panel.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200">
          <span><strong>Browse &amp; Search All ${allQuestions.length} Verified Questions:</strong> Filter to your 4 lowest-scoring domains (&lt;75%), scenarios, or any keyword below.</span>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="window.filterPracticeToLowestDomains('preset:lowest4', 'all')" class="px-2.5 py-1 rounded-lg font-bold bg-rose-50 text-rose-800 border border-rose-200 cursor-pointer">🔥 4 Lowest Domains (108 Qs)</button>
            <button type="button" onclick="window.filterPracticeToLowestDomains('preset:live_below75', 'all')" class="px-2.5 py-1 rounded-lg font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 cursor-pointer">📉 Live &lt;75% Domains</button>
            <button type="button" onclick="activateEqualizerMode()" class="px-2.5 py-1 rounded-lg font-bold bg-amber-50 text-amber-900 border border-amber-200 cursor-pointer">⚖️ Equalise Categories</button>
          </div>
        </div>
      `;
    }
  }

  window.setQuickCount = function(n) {
    quickConfig.count = n;
    renderPracticeModeControls();
  };

  window.launchQuickFromPanel = function() {
    const sel = document.getElementById('quick-mode-cat-select');
    if (sel) quickConfig.target = sel.value;
    window.startQuickSession(quickConfig.count, quickConfig.target);
  };

  window.toggleLearnGuideBody = function() {
    learnConfig.hideGuide = !learnConfig.hideGuide;
    renderPracticeModeControls();
  };

  function renderActiveFocusSessionBanner() {
    const bannerEl = document.getElementById('active-focus-session-banner');
    if (!bannerEl) return;

    if (practiceSession && practiceSession.active) {
      const totalQ = practiceSession.questions.length;
      const subIds = Object.keys(practiceSession.submitted).filter(k => practiceSession.submitted[k]);
      const ansCount = subIds.length;
      const corrCount = subIds.filter(k => practiceSession.results[k]).length;
      const acc = ansCount > 0 ? Math.round((corrCount / ansCount) * 100) : null;
      const band = getPerformanceBand(acc, ansCount);

      bannerEl.classList.remove('hidden');
      bannerEl.innerHTML = `
        <div class="rounded-2xl p-4 bg-slate-900 text-white border border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 uppercase">
                Active Practice Session
              </span>
              <span class="text-xs sm:text-sm font-black text-white">${practiceSession.title}</span>
            </div>
            <p class="text-xs text-slate-300">${practiceSession.subtitle}</p>
            <div class="flex flex-wrap items-center gap-4 text-xs pt-0.5">
              <span>Progress: <strong>${ansCount} / ${totalQ}</strong> answered</span>
              <span>Session Accuracy: <strong class="${acc === null ? 'text-slate-300' : (acc >= 85 ? 'text-emerald-300' : (acc >= 70 ? 'text-amber-300' : 'text-rose-300'))}">${acc !== null ? `${acc}% (${corrCount}/${ansCount}) — ${band.label}` : 'Not yet assessed'}</strong></span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${ansCount > 0 ? `
              <button type="button" onclick="window.toggleSessionSummary()" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer">
                ${practiceSession.showSummary ? '← Back to Questions' : '📊 Session Summary'}
              </button>
            ` : ''}
            <button type="button" onclick="window.exitPracticeSession()" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15 cursor-pointer">
              ✕ End Session
            </button>
          </div>
        </div>
      `;
      return;
    }

    bannerEl.classList.add('hidden');
    bannerEl.innerHTML = '';
  }

  function updatePracticeStats() {
    if (!allQuestions.length) allQuestions = getQuestions();
    const answeredCount = completedQids.size;
    const totalCount = allQuestions.length || 540;
    const pct = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;

    const ansEl = document.getElementById('practice-answered-count');
    const totEl = document.getElementById('practice-total-available');
    const pctEl = document.getElementById('practice-progress-pct');
    if (ansEl) ansEl.textContent = answeredCount;
    if (totEl) totEl.textContent = totalCount;
    if (pctEl) pctEl.textContent = `${pct}%`;

    let wrongCount = 0;
    completedQids.forEach(qid => { if (incorrectQids.has(qid)) wrongCount++; });
    const correctCount = Math.max(0, answeredCount - wrongCount);
    const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;

    const accPctEl = document.getElementById('practice-accuracy-pct');
    const accCountsEl = document.getElementById('practice-accuracy-counts');
    const accBadge = document.getElementById('practice-accuracy-badge');

    if (accPctEl && accCountsEl && accBadge) {
      if (answeredCount === 0) {
        accPctEl.textContent = '--%';
        accCountsEl.textContent = '(Not yet assessed)';
        accBadge.className = 'font-bold text-slate-700 bg-slate-50 hover:bg-indigo-50 px-2.5 py-1 rounded-lg border border-slate-200 inline-flex items-center gap-1.5 cursor-pointer';
      } else {
        accPctEl.textContent = `${accuracyPct}%`;
        accCountsEl.textContent = `(${correctCount}/${answeredCount} correct)`;
        const tone = accuracyPct >= 85
          ? 'text-emerald-800 bg-emerald-50 border-emerald-300'
          : (accuracyPct >= 70 ? 'text-amber-900 bg-amber-50 border-amber-300' : 'text-rose-800 bg-rose-50 border-rose-300');
        accBadge.className = `font-bold ${tone} px-2.5 py-1 rounded-lg border inline-flex items-center gap-1.5 cursor-pointer`;
      }
    }

    populateCategories();
    renderActiveFocusSessionBanner();
    if (currentTab === 'dashboard') renderDashboard();
  }

  function updatePracticeList() {
    if (!allQuestions.length) allQuestions = getQuestions();

    if (practiceSession && practiceSession.active) {
      practiceFilteredList = [...practiceSession.questions];
      if (practiceIndex >= practiceFilteredList.length) {
        practiceIndex = Math.max(0, practiceFilteredList.length - 1);
      }
      const totalEl = document.getElementById('practice-total-count');
      if (totalEl) totalEl.textContent = practiceFilteredList.length;
      updatePracticeStats();
      return;
    }

    const now = Date.now();
    practiceFilteredList = allQuestions.filter(q => {
      const matchCat = matchesFilterSelection(q, practiceFilter);
      const qSearchBlob = (q.question + ' ' + (q.explanation || '') + ' ' + (q.whyCorrect || '') + ' ' + (q.pciReference || '')).toLowerCase();
      const matchSearch = !practiceSearch || qSearchBlob.includes(practiceSearch.toLowerCase());

      let matchStatus = true;
      const isCompleted = completedQids.has(q.id);
      const m = revisionMeta[q.id];

      if (practiceStatusFilter === 'unanswered') {
        matchStatus = !isCompleted;
      } else if (practiceStatusFilter === 'answered') {
        matchStatus = isCompleted;
      } else if (practiceStatusFilter === 'incorrect') {
        matchStatus = incorrectQids.has(q.id);
      } else if (practiceStatusFilter === 'difficult') {
        matchStatus = !!(m && (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure'));
      } else if (practiceStatusFilter === 'due_sr') {
        matchStatus = isQuestionRequiringRevision(q) || !!(m && m.nextReviewAt && m.nextReviewAt <= now);
      } else if (practiceStatusFilter === 'scenarios') {
        matchStatus = !!q.isScenario;
      } else if (practiceStatusFilter === 'flagged_review') {
        matchStatus = !!q.reviewFlag;
      } else if (practiceStatusFilter === 'lowest4_domains' || practiceStatusFilter === 'new_expansion' || practiceStatusFilter === 'retake_new') {
        matchStatus = LOWEST_FOUR_DOMAIN_SET.has(getQuestionExamCategory(q));
      } else if (practiceStatusFilter === 'has_note') {
        matchStatus = !!questionNotes[q.id];
      } else if (practiceStatusFilter === 'equalize') {
        matchStatus = true;
      }
      return matchCat && matchSearch && matchStatus;
    });

    if (practiceStatusFilter === 'equalize') {
      const catCounts = {};
      OFFICIAL_CATEGORIES.forEach(c => {
        const st = getOfficialCategoryStats(c.id);
        catCounts[c.id] = st.total > 0 ? (st.attempted / st.total) : 0;
      });
      practiceFilteredList.sort((a, b) => {
        const aComp = completedQids.has(a.id) ? 1 : 0;
        const bComp = completedQids.has(b.id) ? 1 : 0;
        if (aComp !== bComp) return aComp - bComp;
        const ca = catCounts[getQuestionExamCategory(a)] || 0;
        const cb = catCounts[getQuestionExamCategory(b)] || 0;
        if (ca !== cb) return ca - cb;
        return a.id - b.id;
      });
    } else if (practiceShuffle) {
      practiceFilteredList = shuffleArrayCopy(practiceFilteredList);
    }

    if (practiceIndex >= practiceFilteredList.length) {
      practiceIndex = Math.max(0, practiceFilteredList.length - 1);
    }
    const totalEl = document.getElementById('practice-total-count');
    if (totalEl) totalEl.textContent = practiceFilteredList.length;
    updatePracticeStats();
  }

  function renderSessionSummaryCard(container) {
    const qs = practiceSession.questions;
    const subIds = Object.keys(practiceSession.submitted).filter(k => practiceSession.submitted[k]);
    const ansCount = subIds.length;
    const corrCount = subIds.filter(k => practiceSession.results[k]).length;
    const pct = ansCount > 0 ? Math.round((corrCount / ansCount) * 100) : null;
    const band = getPerformanceBand(pct, ansCount);

    const byCat = OFFICIAL_CATEGORIES.map(c => {
      const cQs = qs.filter(q => getQuestionExamCategory(q) === c.id);
      const cAns = cQs.filter(q => practiceSession.submitted[q.id]);
      const cCorr = cAns.filter(q => practiceSession.results[q.id]);
      const cPct = cAns.length > 0 ? Math.round((cCorr.length / cAns.length) * 100) : null;
      return { def: c, total: cQs.length, answered: cAns.length, correct: cCorr.length, pct: cPct, band: getPerformanceBand(cPct, cAns.length) };
    }).filter(x => x.total > 0);

    container.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xs border border-slate-200 p-6 sm:p-8 space-y-6">
        <div class="text-center space-y-2 max-w-xl mx-auto">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${band.colorBg}">
            ${band.label}
          </span>
          <h3 class="text-2xl font-black text-slate-900">${practiceSession.title} — Summary</h3>
          <p class="text-sm text-slate-600">
            Session Accuracy: <strong class="text-slate-900">${pct !== null ? `${pct}% (${corrCount}/${ansCount} correct)` : '0 answered'}</strong> · Personal Readiness Target: <strong>${PERSONAL_READINESS_TARGET}%</strong> (practice indicator only).
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${byCat.map(bc => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-black text-slate-900">${bc.def.title}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${bc.band.colorBg}">${bc.pct !== null ? `${bc.pct}%` : '--%'}</span>
              </div>
              <p class="text-xs text-slate-600">${bc.correct} / ${bc.answered} correct (${bc.total} in session)</p>
            </div>
          `).join('')}
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button type="button" onclick="window.toggleSessionSummary()" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">
            ← Review Session Questions
          </button>
          <button type="button" onclick="window.startAdaptiveWeakAreaSession(20)" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">
            🎯 Practise Weak Areas (20 Qs)
          </button>
          <button type="button" onclick="window.startBalancedSession(20, false)" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
            ⚖️ New Balanced Session (20 Qs)
          </button>
          <button type="button" onclick="window.switchAppTab('dashboard')" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer">
            🏠 Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }

  function renderPracticeQuestion() {
    const container = document.getElementById('practice-card-container');
    if (!container) return;
    const inSession = !!(practiceSession && practiceSession.active);

    if (inSession && practiceSession.showSummary) {
      renderSessionSummaryCard(container);
      return;
    }

    if (!practiceFilteredList.length) {
      const isUnansweredFilter = (practiceStatusFilter === 'unanswered');
      container.innerHTML = `
        <div class="p-8 sm:p-10 text-center bg-white rounded-3xl shadow-xs border border-slate-200 max-w-xl mx-auto space-y-4">
          <h3 class="text-xl font-black text-slate-900">
            ${isUnansweredFilter ? 'All Unanswered Questions Completed in This Filter!' : 'No Matching Questions Found'}
          </h3>
          <p class="text-slate-600 text-sm">
            ${isUnansweredFilter
              ? 'Switch Question Filter to "All Questions" to revise answered items, or launch a Balanced 7-Category or Weak Area session.'
              : 'Try clearing your search keyword or selecting "All 7 Exam Categories".'}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button id="show-all-practice-btn" type="button" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer">
              Show All Questions in Category
            </button>
            <button type="button" onclick="window.startBalancedSession(20, false)" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
              ⚖️ Balanced 20-Q Session
            </button>
          </div>
        </div>
      `;
      const showAllBtn = document.getElementById('show-all-practice-btn');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
          practiceStatusFilter = 'all';
          const statSelect = document.getElementById('practice-status-filter');
          if (statSelect) statSelect.value = 'all';
          practiceIndex = 0;
          updatePracticeList();
          renderPracticeQuestion();
        });
      }
      return;
    }

    const q = practiceFilteredList[practiceIndex];
    if (!q) return;

    if (!inSession && practiceStatusFilter === 'unanswered' && completedQids.has(q.id) && justSubmittedQid !== q.id) {
      updatePracticeList();
      if (practiceFilteredList.length > 0) {
        if (practiceIndex >= practiceFilteredList.length) practiceIndex = 0;
        renderPracticeQuestion();
      } else {
        renderPracticeQuestion();
      }
      return;
    }

    const perm = getPracticeOptionPerm(q);
    const isSubmitted = inSession ? !!practiceSession.submitted[q.id] : !!userSubmitted[q.id];
    const selectedOrig = inSession ? (practiceSession.answers[q.id] || []) : (userAnswers[q.id] || []);
    const isBookmarked = bookmarks.has(q.id);
    const revEntry = revisionMeta[q.id] || {};
    const examCat = getQuestionExamCategory(q);
    const catDef = OFFICIAL_CATEGORY_MAP[examCat] || OFFICIAL_CATEGORIES[0];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    const idxEl = document.getElementById('practice-current-index');
    if (idxEl) idxEl.textContent = practiceIndex + 1;

    const struckSet = practiceStrikes[q.id] || new Set();
    const optionsHtml = perm.map((origIdx, dispIdx) => {
      const optText = q.options[origIdx];
      const letter = letters[dispIdx];
      const isChecked = selectedOrig.includes(origIdx);
      const isStruck = !isSubmitted && struckSet.has(origIdx);
      let btnClass = 'border-slate-200 hover:border-indigo-400 bg-white text-slate-800';
      let badgeHtml = `<span class="w-7 h-7 rounded-full border border-slate-300 text-slate-700 flex items-center justify-center mr-3 font-bold text-xs shrink-0">${letter}</span>`;

      if (isSubmitted) {
        const isCorrectOpt = q.correct.includes(origIdx);
        if (isCorrectOpt) {
          btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-2 ring-emerald-400';
          badgeHtml = `<span class="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center mr-3 font-bold text-xs shrink-0">${letter}</span>`;
        } else if (isChecked && !isCorrectOpt) {
          btnClass = 'border-rose-400 bg-rose-50 text-rose-950 ring-2 ring-rose-400';
          badgeHtml = `<span class="w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center mr-3 font-bold text-xs shrink-0">${letter}</span>`;
        } else {
          btnClass = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
        }
      } else if (isChecked) {
        btnClass = 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-500 font-medium';
        badgeHtml = `<span class="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center mr-3 font-bold text-xs shrink-0">${letter}</span>`;
      }

      return `
        <div class="relative flex items-stretch gap-1.5 ${isStruck ? 'opt-struck' : ''}">
          <button type="button" data-orig-idx="${origIdx}" class="practice-opt-btn flex-1 text-left p-4 rounded-2xl border flex items-start transition-colors ${btnClass} ${isSubmitted ? 'cursor-default' : 'cursor-pointer'}" title="Click (or press ${letter}) to select · Right-click to strike out">
            ${badgeHtml}
            <div class="opt-label-text flex-1 text-sm sm:text-base leading-relaxed"><strong class="mr-1">${letter}.</strong> ${optText}</div>
          </button>
          ${!isSubmitted ? `
            <button type="button" data-strike-orig="${origIdx}" class="practice-strike-btn px-2.5 rounded-xl border text-xs font-bold shrink-0 cursor-pointer ${isStruck ? 'bg-slate-200 border-slate-300 text-slate-700' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-400 hover:text-slate-700'}" title="Eliminate / strike through option ${letter}">
              ✂
            </button>
          ` : ''}
        </div>
      `;
    }).join('');

    // Smart Revision Confidence Controls (Section 6: Confident / Unsure / Guessed)
    const confidenceBarHtml = isSubmitted ? `
      <div class="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="font-bold text-slate-700">
          How confident were you? <span class="font-normal text-slate-500">(Adjusts spaced-repetition review timing)</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="window.setQuestionConfidence(${q.id}, 'confident')" class="px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${revEntry.confidence === 'confident' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white hover:bg-emerald-50 text-slate-700 border-slate-200'}">
            ✓ Confident
          </button>
          <button type="button" onclick="window.setQuestionConfidence(${q.id}, 'unsure')" class="px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${revEntry.confidence === 'unsure' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-white hover:bg-amber-50 text-slate-700 border-slate-200'}">
            ? Unsure (Review Again)
          </button>
          <button type="button" onclick="window.setQuestionConfidence(${q.id}, 'guessed')" class="px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${revEntry.confidence === 'guessed' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white hover:bg-rose-50 text-slate-700 border-slate-200'}">
            🎲 Guessed (Bring Back Soon)
          </button>
        </div>
      </div>
    ` : '';

    const explanationBlockHtml = isSubmitted
      ? renderStructuredExplanationHtml(q, perm, selectedOrig)
      : '';

    const isLastInSession = inSession && (practiceIndex >= practiceFilteredList.length - 1);
    const nextBtnLabel = (isLastInSession && isSubmitted) ? 'Finish Session & Summary →' : 'Next →';
    const secTags = (q.secondaryTags || []).filter(t => t !== examCat).slice(0, 2);

    container.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xs border border-slate-200 p-5 sm:p-8">
        <!-- Question Metadata Header -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold border ${catDef.priorityBadge}">
              ${examCat} (Prev: ${catDef.prevExamPct}%)
            </span>
            ${secTags.map(t => `<span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">${t}</span>`).join('')}
            ${q.isScenario ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">Scenario</span>` : ''}
            ${q.difficulty ? `<span class="px-2 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">${q.difficulty}</span>` : ''}
            ${q.isOriginalPractice ? `<span class="px-2 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200" title="Newly authored PCI DSS v4.0.1 original practice question">Original Practice</span>` : ''}
            ${q.reviewFlag ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300" title="Contains a PCI DSS v4.0.1 manual-review note shown after submission">🚩 v4.0.1 Note</span>` : ''}
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="window.editQuestionNote(${q.id})" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${questionNotes[q.id] ? 'bg-amber-50 border-amber-300 text-amber-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}" title="Add or edit a personal memory note on this question">
              ✏️ ${questionNotes[q.id] ? 'Note' : '+ Note'}
            </button>
            <button type="button" onclick="window.toggleQuestionDifficult(${q.id})" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${revEntry.difficult ? 'bg-rose-100 border-rose-300 text-rose-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}" title="Shortcut: F">
              ${revEntry.difficult ? '⚑ Difficult' : '⚐ Mark Difficult'}
            </button>
            <button id="bookmark-btn" type="button" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${isBookmarked ? 'bg-amber-50 border-amber-300 text-amber-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}" title="Shortcut: S">
              ${isBookmarked ? '★ Saved' : '☆ Save'}
            </button>
          </div>
        </div>

        <!-- Question Stem -->
        <div class="my-6 space-y-1.5">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 block">QUESTION ${practiceIndex + 1} OF ${practiceFilteredList.length} (#${q.id}):</span>
          <h2 class="text-base sm:text-xl font-bold text-slate-900 leading-snug">
            ${q.question}
          </h2>
        </div>

        <!-- Options A-D -->
        <div class="space-y-3">
          ${optionsHtml}
        </div>

        ${confidenceBarHtml}
        ${explanationBlockHtml}

        <!-- Footer Controls -->
        <div class="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button id="practice-prev-btn" type="button" ${(practiceIndex === 0 && !practiceShuffle && !inSession) ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 cursor-pointer">
              ← Previous
            </button>
            <button id="practice-next-btn" type="button" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border ${isLastInSession && isSubmitted ? 'border-indigo-600 bg-indigo-600 hover:bg-indigo-700 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'} cursor-pointer">
              ${nextBtnLabel}
            </button>
            <span class="hidden md:inline-block text-[11px] text-slate-400 ml-1">⌨️ Keys: <strong>A–D</strong> select · <strong>Enter</strong> check/next · <strong>←/→</strong> move · <strong>Right-click/✂</strong> strike out</span>
          </div>

          <div class="flex items-center gap-2">
            ${isSubmitted ? `
              <button id="practice-retry-btn" type="button" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer">
                ↺ Retry Question
              </button>
            ` : `
              <button id="practice-submit-btn" type="button" class="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer">
                Check Answer
              </button>
            `}
          </div>
        </div>
      </div>
    `;

    // Option clicks
    container.querySelectorAll('.practice-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isSubmitted) return;
        const origIdx = parseInt(btn.getAttribute('data-orig-idx'), 10);
        const curBase = inSession ? (practiceSession.answers[q.id] || []) : (userAnswers[q.id] || []);
        let nextSel = [...curBase];
        if (q.type === 'multiple') {
          nextSel = nextSel.includes(origIdx) ? nextSel.filter(x => x !== origIdx) : [...nextSel, origIdx];
        } else {
          nextSel = [origIdx];
        }
        if (inSession) {
          practiceSession.answers[q.id] = nextSel;
        } else {
          userAnswers[q.id] = nextSel;
          localStorage.setItem('pcip_practice_answers', JSON.stringify(userAnswers));
        }
        renderPracticeQuestion();
      });
      btn.addEventListener('contextmenu', e => {
        if (isSubmitted) return;
        e.preventDefault();
        const origIdx = parseInt(btn.getAttribute('data-orig-idx'), 10);
        if (!practiceStrikes[q.id]) practiceStrikes[q.id] = new Set();
        if (practiceStrikes[q.id].has(origIdx)) practiceStrikes[q.id].delete(origIdx);
        else practiceStrikes[q.id].add(origIdx);
        renderPracticeQuestion();
      });
    });

    container.querySelectorAll('.practice-strike-btn').forEach(sbtn => {
      sbtn.addEventListener('click', () => {
        if (isSubmitted) return;
        const origIdx = parseInt(sbtn.getAttribute('data-strike-orig'), 10);
        if (!practiceStrikes[q.id]) practiceStrikes[q.id] = new Set();
        if (practiceStrikes[q.id].has(origIdx)) practiceStrikes[q.id].delete(origIdx);
        else practiceStrikes[q.id].add(origIdx);
        renderPracticeQuestion();
      });
    });

    // Submit Answer
    const submitBtn = document.getElementById('practice-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const sel = inSession ? (practiceSession.answers[q.id] || []) : (userAnswers[q.id] || []);
        if (!sel.length) {
          alert('Please select an option before checking your answer.');
          return;
        }
        justSubmittedQid = q.id;
        const correctSet = new Set(q.correct);
        const selSet = new Set(sel);
        const isPerfect = (correctSet.size === selSet.size) && [...correctSet].every(x => selSet.has(x));

        if (inSession) {
          practiceSession.submitted[q.id] = true;
          practiceSession.results[q.id] = isPerfect;
        }

        recordQuestionAttempt(q, sel, isPerfect, inSession ? practiceSession.mode : activePracticeMode);
        updatePracticeStats();
        renderPracticeQuestion();
      });
    }

    // Retry Question
    const retryBtn = document.getElementById('practice-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        justSubmittedQid = null;
        if (inSession) {
          delete practiceSession.submitted[q.id];
          delete practiceSession.answers[q.id];
          delete practiceSession.results[q.id];
          if (randomiseOptionOrder) {
            practiceSession.optionPerms[q.id] = shuffleArrayCopy(getIdentityPerm((q.options || []).length || 4));
          }
        } else {
          delete userSubmitted[q.id];
          delete userAnswers[q.id];
          completedQids.delete(q.id);
          if (randomiseOptionOrder) {
            browseOptionPerms[q.id] = shuffleArrayCopy(getIdentityPerm((q.options || []).length || 4));
          }
          saveAllState();
        }
        updatePracticeStats();
        renderPracticeQuestion();
      });
    }

    // Previous / Next
    const prevBtn = document.getElementById('practice-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        justSubmittedQid = null;
        if (!inSession && practiceStatusFilter === 'unanswered') updatePracticeList();
        if (practiceIndex > 0) practiceIndex--;
        else if (practiceFilteredList.length > 0) practiceIndex = practiceFilteredList.length - 1;
        renderPracticeQuestion();
      });
    }

    const nextBtn = document.getElementById('practice-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (inSession) {
          justSubmittedQid = null;
          if (practiceIndex >= practiceFilteredList.length - 1 && isSubmitted) {
            practiceSession.showSummary = true;
            renderActiveFocusSessionBanner();
            renderPracticeQuestion();
            return;
          }
          practiceIndex = (practiceIndex < practiceFilteredList.length - 1) ? practiceIndex + 1 : 0;
          renderPracticeQuestion();
          return;
        }

        const wasJustAnswered = completedQids.has(q.id);
        justSubmittedQid = null;
        if (practiceStatusFilter === 'unanswered') updatePracticeList();
        if (practiceShuffle && practiceFilteredList.length > 1) {
          practiceIndex = Math.floor(Math.random() * practiceFilteredList.length);
        } else if (!wasJustAnswered) {
          practiceIndex = (practiceIndex < practiceFilteredList.length - 1) ? practiceIndex + 1 : 0;
        } else if (practiceIndex >= practiceFilteredList.length) {
          practiceIndex = 0;
        }
        renderPracticeQuestion();
      });
    }

    const bkmkBtn = document.getElementById('bookmark-btn');
    if (bkmkBtn) {
      bkmkBtn.addEventListener('click', () => {
        if (bookmarks.has(q.id)) bookmarks.delete(q.id);
        else bookmarks.add(q.id);
        saveAllState();
        renderPracticeQuestion();
      });
    }
  }

  function jumpToRandomQuestion() {
    justSubmittedQid = null;
    if (!practiceFilteredList.length) return;
    if (practiceFilteredList.length > 1) {
      let next = practiceIndex;
      let tries = 0;
      while (next === practiceIndex && tries < 10) {
        next = Math.floor(Math.random() * practiceFilteredList.length);
        tries++;
      }
      practiceIndex = next;
    }
    renderPracticeQuestion();
  }

  function resetAllProgress() {
    const msg = `Are you sure you want to reset your practice history (${completedQids.size} attempted questions)?\n\nTip: You can download a JSON backup first via the Backup button in the top bar.`;
    if (!confirm(msg)) return;
    completedQids.clear();
    userAnswers = {};
    userSubmitted = {};
    incorrectQids.clear();
    everIncorrectQids.clear();
    revisionMeta = {};
    activityLog = [];
    mockHistory = [];
    practiceSession = null;
    saveAllState();
    practiceIndex = 0;
    updatePracticeList();
    renderPracticeQuestion();
    renderDashboard();
  }

  // Filter / Control Event Listeners
  if (categoryFilterSelect) {
    categoryFilterSelect.addEventListener('change', e => {
      practiceSession = null;
      justSubmittedQid = null;
      practiceFilter = e.target.value;
      practiceIndex = 0;
      updatePracticeList();
      renderPracticeQuestion();
    });
  }

  const practiceStatusSelect = document.getElementById('practice-status-filter');
  if (practiceStatusSelect) {
    practiceStatusSelect.addEventListener('change', e => {
      practiceSession = null;
      justSubmittedQid = null;
      practiceStatusFilter = e.target.value;
      practiceIndex = 0;
      updatePracticeList();
      renderPracticeQuestion();
    });
  }

  const searchInput = document.getElementById('search-questions');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      practiceSession = null;
      justSubmittedQid = null;
      practiceSearch = e.target.value;
      practiceIndex = 0;
      updatePracticeList();
      renderPracticeQuestion();
    });
  }

  const shuffleToggle = document.getElementById('practice-shuffle-toggle');
  if (shuffleToggle) {
    shuffleToggle.checked = practiceShuffle;
    shuffleToggle.addEventListener('change', e => {
      practiceShuffle = e.target.checked;
      localStorage.setItem('pcip_practice_shuffle', practiceShuffle ? 'true' : 'false');
      updatePracticeList();
      renderPracticeQuestion();
    });
  }

  const randOptToggle = document.getElementById('practice-randomise-options-toggle');
  if (randOptToggle) {
    randOptToggle.checked = randomiseOptionOrder;
    randOptToggle.addEventListener('change', e => {
      randomiseOptionOrder = e.target.checked;
      localStorage.setItem('pcip_randomise_options', randomiseOptionOrder ? 'true' : 'false');
      browseOptionPerms = {};
      if (practiceSession && practiceSession.active) {
        practiceSession.questions.forEach(q => {
          const n = (q.options || []).length || 4;
          practiceSession.optionPerms[q.id] = randomiseOptionOrder ? shuffleArrayCopy(getIdentityPerm(n)) : getIdentityPerm(n);
        });
      }
      renderPracticeQuestion();
    });
  }

  const resetPracticeBtn = document.getElementById('reset-practice-btn');
  if (resetPracticeBtn) resetPracticeBtn.addEventListener('click', resetAllProgress);
  const topRandomBtn = document.getElementById('top-practice-random-btn');
  if (topRandomBtn) topRandomBtn.addEventListener('click', jumpToRandomQuestion);

  // ---------------------------------------------------------------------
  // 7. CONFIGURABLE MOCK EXAM & TIMED CATEGORY TEST (MODE C & ADDITION 2)
  // ---------------------------------------------------------------------
  const savedExamCfg = JSON.parse(localStorage.getItem('pcip_exam_config') || '{}');
  let examConfig = {
    questionCount: savedExamCfg.questionCount || 75,
    durationMins: savedExamCfg.durationMins || 90,
    passThreshold: savedExamCfg.passThreshold || DEFAULT_PRACTICE_PASS_THRESHOLD,
    distributionMode: savedExamCfg.distributionMode || 'balanced7', // 'balanced7' | 'broad7' | 'adaptive7' | 'single_cat'
    singleCategory: savedExamCfg.singleCategory || 'PCI DSS Overview',
    randomiseOptions: savedExamCfg.randomiseOptions !== false
  };

  let examActive = false;
  const viewExam = document.getElementById('view-exam');
  let examFinished = false;
  let examQuestions = [];
  let examOptionPerms = {};
  let examAnswers = {}; // qid -> array of original option indices
  let examMarked = new Set();
  let examCurrentIndex = 0;
  let examTotalDurationSec = 90 * 60;
  let examTimeRemaining = 90 * 60;
  let examTimerInterval = null;
    const ACTIVE_EXAM_SAVE_KEY = 'pcip_active_exam_state';

    function persistActiveExamProgress() {
      if (!examActive || examFinished || !examQuestions.length) {
        localStorage.removeItem(ACTIVE_EXAM_SAVE_KEY);
        return;
      }
      try {
        localStorage.setItem(ACTIVE_EXAM_SAVE_KEY, JSON.stringify({
          savedAt: Date.now(),
          examConfig,
          qids: examQuestions.map(q => q.id),
          examOptionPerms,
          examAnswers,
          examMarked: Array.from(examMarked),
          examCurrentIndex,
          examTotalDurationSec,
          examTimeRemaining
        }));
      } catch (_) {}
    }

    window.resumeSavedMockExam = function() {
      try {
        const raw = JSON.parse(localStorage.getItem(ACTIVE_EXAM_SAVE_KEY) || 'null');
        if (!raw || !Array.isArray(raw.qids) || !raw.qids.length) return;
        if (!allQuestions.length) allQuestions = getQuestions();
        const byId = new Map(allQuestions.map(q => [q.id, q]));
        const restoredQs = raw.qids.map(id => byId.get(Number(id))).filter(Boolean);
        if (!restoredQs.length) return;
        examConfig = { ...examConfig, ...(raw.examConfig || {}) };
        examQuestions = restoredQs;
        examOptionPerms = raw.examOptionPerms || {};
        examAnswers = raw.examAnswers || {};
        examMarked = new Set((raw.examMarked || []).map(Number));
        examCurrentIndex = Math.min(restoredQs.length - 1, Math.max(0, Number(raw.examCurrentIndex) || 0));
        examTotalDurationSec = Number(raw.examTotalDurationSec) || (90 * 60);
        examTimeRemaining = Math.max(10, Number(raw.examTimeRemaining) || examTotalDurationSec);
        examActive = true;
        examFinished = false;

        if (examTimerInterval) clearInterval(examTimerInterval);
        examTimerInterval = setInterval(() => {
          examTimeRemaining--;
          updateExamTimerDisplay();
          if (examTimeRemaining % 5 === 0) persistActiveExamProgress();
          if (examTimeRemaining <= 0) {
            clearInterval(examTimerInterval);
            alert('Time has expired. Submitting your examination now.');
            finishExam();
          }
        }, 1000);
        renderExamInterface();
      } catch (_) {}
    };

    window.discardSavedMockExam = function() {
      localStorage.removeItem(ACTIVE_EXAM_SAVE_KEY);
      renderExamStartScreen();
    };

  function buildFullExamQuestionSet(cfg) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const count = Math.min(allQuestions.length, Math.max(5, Number(cfg.questionCount) || 75));
    const used = new Set();
    let pool = [];

    if (cfg.distributionMode === 'single_cat') {
      const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === cfg.singleCategory);
      const cap = Math.min(count, catPool.length);
      pool = selectPrioritisedQuestionsFromPool(catPool, cap, used, 'fresh_exam');
      return shuffleArrayCopy(pool);
    }

    // Full Mock Exam: ALWAYS cover all 7 official examination categories (never excluding 80%/100% categories!)
    let quotas = {};
    if (cfg.distributionMode === 'broad7') {
      // Broad coverage across all 7 categories, safely capped to each category's available pool in the 160-Q bank
      const broadWeights = {
        'Requirements': 28,
        'SAQ Reporting': 20,
        'PCI DSS Overview': 19,
        'PCI Essentials': 14,
        'PCIP Welcome': 11,
        'Reporting Fundamentals': 4,
        'PCI Standard Overview': 4
      };
      const availMap = {};
      let assigned = 0;
      OFFICIAL_CATEGORIES.forEach(c => {
        const avail = allQuestions.filter(q => getQuestionExamCategory(q) === c.id).length;
        availMap[c.id] = avail;
        const qn = Math.min(avail, Math.max(1, Math.round((count * (broadWeights[c.id] || 8)) / 100)));
        quotas[c.id] = qn;
        assigned += qn;
      });
      while (assigned > count) {
        const donor = OFFICIAL_CATEGORIES.map(c => c.id).sort((a, b) => quotas[b] - quotas[a])[0];
        if (quotas[donor] <= 1) break;
        quotas[donor]--;
        assigned--;
      }
      let guard = 0;
      while (assigned < count && guard < 100) {
        guard++;
        for (const c of OFFICIAL_CATEGORIES) {
          if (assigned >= count) break;
          if (quotas[c.id] < availMap[c.id]) {
            quotas[c.id]++;
            assigned++;
          }
        }
      }
    } else {
      const useAd = (cfg.distributionMode === 'adaptive7');
      quotas = allocateBalancedCategoryQuotas(count, useAd, true);
      // Guarantee every one of the 7 categories has >= 1 item whenever count >= 7
      if (count >= 7) {
        OFFICIAL_CATEGORIES.forEach(c => {
          if (!quotas[c.id] || quotas[c.id] < 1) {
            const donor = OFFICIAL_CATEGORIES.find(d => quotas[d.id] > 2);
            if (donor) {
              quotas[donor.id]--;
              quotas[c.id] = 1;
            }
          }
        });
      }
    }

    OFFICIAL_CATEGORIES.forEach(c => {
      const qCount = quotas[c.id] || 0;
      if (qCount <= 0) return;
      const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === c.id);
      if (c.id === 'Requirements' && qCount >= 6) {
        // Stratify across all 6 Requirement pairs (1&2, 3&4, 5&6, 7&8, 9&10, 11&12)
        const reqDomains = [
          'Req 1 & 2: Network & Hardening',
          'Req 3 & 4: Data Protection & Crypto',
          'Req 5 & 6: Malware & Secure Systems',
          'Req 7 & 8: Access Control & MFA',
          'Req 9 & 10: Physical & Logging',
          'Req 11 & 12: Testing, Monitoring & Policy'
        ];
        const perPair = Math.floor(qCount / reqDomains.length);
        let takenReq = 0;
        reqDomains.forEach(rd => {
          const sub = catPool.filter(q => getCanonicalDomain(q.category) === rd);
          const pick = selectPrioritisedQuestionsFromPool(sub, perPair, used, 'fresh_exam');
          pool.push(...pick);
          takenReq += pick.length;
        });
        if (takenReq < qCount) {
          pool.push(...selectPrioritisedQuestionsFromPool(catPool, qCount - takenReq, used, 'fresh_exam'));
        }
      } else {
        pool.push(...selectPrioritisedQuestionsFromPool(catPool, qCount, used, 'fresh_exam'));
      }
    });

    if (pool.length < count) {
      pool.push(...selectPrioritisedQuestionsFromPool(allQuestions, count - pool.length, used, 'fresh_exam'));
    }

    return shuffleArrayCopy(pool.slice(0, count));
  }

  function startConfiguredExam(customOverrides = null) {
    if (customOverrides) {
      examConfig = { ...examConfig, ...customOverrides };
    }
    localStorage.setItem('pcip_exam_config', JSON.stringify(examConfig));

    examQuestions = buildFullExamQuestionSet(examConfig);
    if (!examQuestions.length) {
      alert('Unable to load examination questions.');
      return;
    }

    examOptionPerms = {};
    examQuestions.forEach(q => {
      const n = (q.options || []).length || 4;
      examOptionPerms[q.id] = examConfig.randomiseOptions ? shuffleArrayCopy(getIdentityPerm(n)) : getIdentityPerm(n);
    });

    examAnswers = {};
    examMarked = new Set();
    examCurrentIndex = 0;
    examTotalDurationSec = Math.max(5, Number(examConfig.durationMins) || 90) * 60;
    examTimeRemaining = examTotalDurationSec;
    examActive = true;
    examFinished = false;
    examReviewFilter = 'incorrect';
    examStrikes = {};
    persistActiveExamProgress();

    if (examTimerInterval) clearInterval(examTimerInterval);
    examTimerInterval = setInterval(() => {
      examTimeRemaining--;
      updateExamTimerDisplay();
      if (examTimeRemaining % 5 === 0) persistActiveExamProgress();
      if (examTimeRemaining <= 0) {
        clearInterval(examTimerInterval);
        alert('Time has expired. Submitting your examination now.');
        finishExam();
      }
    }, 1000);

    renderExamInterface();
  }

  window.startExam = function(count = 75) {
    startConfiguredExam({ questionCount: count, durationMins: count === 75 ? 90 : Math.max(20, Math.round(count * 1.2)), distributionMode: 'balanced7' });
  };

  window.startTimedCategoryTest = function(catId) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const catAvail = allQuestions.filter(q => getQuestionExamCategory(q) === catId).length;
    const count = Math.min(20, catAvail);
    const mins = Math.max(15, Math.round(count * 1.2));
    switchTab('exam');
    startConfiguredExam({
      distributionMode: 'single_cat',
      singleCategory: catId,
      questionCount: count,
      durationMins: mins
    });
  };

  function updateExamTimerDisplay() {
    const el = document.getElementById('exam-timer');
    const headerTimer = document.getElementById('exam-timer-header');
    const mins = Math.floor(Math.max(0, examTimeRemaining) / 60);
    const secs = Math.max(0, examTimeRemaining) % 60;
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (el) el.textContent = timeStr;
    if (headerTimer) headerTimer.textContent = timeStr;
  }

  function finishExam() {
    if (examTimerInterval) clearInterval(examTimerInterval);
    examActive = false;
    examFinished = true;
    localStorage.removeItem(ACTIVE_EXAM_SAVE_KEY);

    let correctCount = 0;
    const catBreakdown = {};
    OFFICIAL_CATEGORIES.forEach(c => { catBreakdown[c.id] = { total: 0, correct: 0, incorrect: 0 }; });

    examQuestions.forEach(q => {
      const sel = examAnswers[q.id] || [];
      const correctSet = new Set(q.correct);
      const selSet = new Set(sel);
      const isPerfect = (sel.length > 0) && (correctSet.size === selSet.size) && [...correctSet].every(x => selSet.has(x));
      const ec = getQuestionExamCategory(q);
      if (!catBreakdown[ec]) catBreakdown[ec] = { total: 0, correct: 0, incorrect: 0 };
      catBreakdown[ec].total++;

      if (isPerfect) {
        correctCount++;
        catBreakdown[ec].correct++;
      } else {
        catBreakdown[ec].incorrect++;
      }

      // Only record into lifetime practice / Wrong Answers history if the candidate actually selected an option (never flood Wrong Answers with blank items from an early-exited mock!)
      if (sel.length > 0) {
        recordQuestionAttempt(q, sel, isPerfect, 'mock_exam');
      }
    });

    const total = examQuestions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const durationSec = Math.max(1, examTotalDurationSec - Math.max(0, examTimeRemaining));

    mockHistory.push({
      ts: Date.now(),
      dateIso: new Date().toISOString(),
      mode: examConfig.distributionMode,
      singleCategory: examConfig.distributionMode === 'single_cat' ? examConfig.singleCategory : null,
      total,
      correct: correctCount,
      incorrect: total - correctCount,
      pct,
      durationSec,
      passThreshold: examConfig.passThreshold,
      categoryBreakdown: catBreakdown
    });
    saveAllState();
    updatePracticeStats();
    renderExamResults();
  }

  function finishExamWithPrompt() {
    const answeredCount = Object.keys(examAnswers).filter(k => examAnswers[k] && examAnswers[k].length > 0).length;
    const unanswered = examQuestions.length - answeredCount;
    const msg = unanswered > 0
      ? `You have ${unanswered} unanswered question(s). Submit examination and view your results now?`
      : 'Submit your examination and view your full category breakdown?';
    if (!confirm(msg)) return;
    finishExam();
  }

  function renderExamView() {
    if (examFinished) renderExamResults();
    else if (examActive) renderExamInterface();
    else renderExamStartScreen();
  }

  function renderExamStartScreen() {
    if (!viewExam) return;
    const freshCount = allQuestions.filter(q => !completedQids.has(q.id)).length;
    const lastMock = mockHistory.length > 0 ? mockHistory[mockHistory.length - 1] : null;
    let savedExamBannerHtml = '';
    try {
      const savedEx = JSON.parse(localStorage.getItem(ACTIVE_EXAM_SAVE_KEY) || 'null');
      if (savedEx && Array.isArray(savedEx.qids) && savedEx.qids.length > 0) {
        const ansCnt = Object.keys(savedEx.examAnswers || {}).filter(k => (savedEx.examAnswers[k] || []).length > 0).length;
        const remMins = Math.ceil((Number(savedEx.examTimeRemaining) || 0) / 60);
        savedExamBannerHtml = `
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <strong class="text-amber-950 font-black block text-sm">⏸ Unfinished Mock Examination Saved Automatically</strong>
              <span class="text-amber-900">Progress: ${ansCnt} / ${savedEx.qids.length} answered (currently on Q${(Number(savedEx.examCurrentIndex) || 0) + 1}) · ~${remMins} min remaining.</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="window.resumeSavedMockExam()" class="px-4 py-2 rounded-xl font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">▶ Resume Saved Exam</button>
              <button type="button" onclick="window.discardSavedMockExam()" class="px-3 py-2 rounded-xl font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 cursor-pointer">✕ Discard</button>
            </div>
          </div>
        `;
      }
    } catch (_) {}

    viewExam.innerHTML = `
      <div class="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6">
        ${savedExamBannerHtml}
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div class="space-y-1">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase bg-indigo-100 text-indigo-800">Mode C · Timed Examination Simulation</span>
            <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Full Mock Examination</h2>
            <p class="text-xs sm:text-sm text-slate-600">Tests all seven PCIP examination categories with randomised questions and randomised answer positions (A–D). No answers are shown until submission.</p>
          </div>
          ${lastMock ? `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs shrink-0">
              <span class="text-slate-500 block">Latest Mock Result</span>
              <strong class="text-base font-black ${lastMock.pct >= PERSONAL_READINESS_TARGET ? 'text-emerald-700' : (lastMock.pct >= 75 ? 'text-amber-700' : 'text-rose-700')}">${lastMock.pct}% (${lastMock.correct}/${lastMock.total})</strong>
            </div>
          ` : ''}
        </div>

        <!-- Configurable Examination Settings -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div class="space-y-1.5">
            <label for="cfg-exam-dist" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Category Coverage Strategy</label>
            <select id="cfg-exam-dist" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800">
              <option value="balanced7" ${examConfig.distributionMode === 'balanced7' ? 'selected' : ''}>All 7 Categories — Personal Strategy (20/20/20/15/10/10/5%)</option>
              <option value="broad7" ${examConfig.distributionMode === 'broad7' ? 'selected' : ''}>All 7 Categories — Broad Requirements-Weighted Mix</option>
              <option value="adaptive7" ${examConfig.distributionMode === 'adaptive7' ? 'selected' : ''}>All 7 Categories — Smart Adaptive Readiness Mix</option>
              <option value="single_cat" ${examConfig.distributionMode === 'single_cat' ? 'selected' : ''}>Single Category Timed Test</option>
            </select>
          </div>

          <div id="cfg-single-cat-wrap" class="space-y-1.5 ${examConfig.distributionMode === 'single_cat' ? '' : 'hidden'}">
            <label for="cfg-exam-cat" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Selected Category</label>
            <select id="cfg-exam-cat" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800">
              ${OFFICIAL_CATEGORIES.map(c => `<option value="${c.id}" ${examConfig.singleCategory === c.id ? 'selected' : ''}>${c.title}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-1.5">
            <label for="cfg-exam-count" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Number of Questions</label>
            <select id="cfg-exam-count" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800">
              ${[75, 50, 30, 20, 15].map(n => `<option value="${n}" ${Number(examConfig.questionCount) === n ? 'selected' : ''}>${n} Questions${n === 75 ? ' (Default Full Mock)' : ''}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-1.5">
            <label for="cfg-exam-mins" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Time Limit (Minutes)</label>
            <select id="cfg-exam-mins" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800">
              ${[90, 75, 60, 45, 30, 20].map(m => `<option value="${m}" ${Number(examConfig.durationMins) === m ? 'selected' : ''}>${m} Minutes${m === 90 ? ' (Default 75Q Timing)' : ''}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-1.5">
            <label for="cfg-exam-pass" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Practice Pass Threshold (%)</label>
            <select id="cfg-exam-pass" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800">
              ${[70, 75, 80, 85].map(p => `<option value="${p}" ${Number(examConfig.passThreshold) === p ? 'selected' : ''}>${p}%${p === 75 ? ' (Default Practice Pass Threshold)' : (p === 85 ? ' (Personal Readiness Target)' : '')}</option>`).join('')}
            </select>
          </div>

          <div class="flex items-center pt-5">
            <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input type="checkbox" id="cfg-exam-rand-opts" ${examConfig.randomiseOptions ? 'checked' : ''} class="rounded text-indigo-600 w-4 h-4">
              <span>Randomise Question Order &amp; Answer Positions (A–D)</span>
            </label>
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <p><strong>Coverage &amp; Disclaimers:</strong> Every full mock exam draws across all seven categories (including your 80%–100% maintenance subjects, PCI DSS v4.0.1 updates, and scenario items), prioritising your ${freshCount} unattempted questions first to avoid repetition.</p>
          <p>Category distributions, the ${examConfig.passThreshold}% practice pass threshold, and your ${PERSONAL_READINESS_TARGET}% personal readiness target are revision benchmarks — not official PCI SSC exam weighting or score predictions.</p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button type="button" onclick="window.switchAppTab('dashboard')" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">
            ← Back to Dashboard
          </button>
          <button id="launch-configured-exam-btn" type="button" class="px-7 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm cursor-pointer">
            ▶ Start Timed Examination
          </button>
        </div>
      </div>
    `;

    const distSel = document.getElementById('cfg-exam-dist');
    const singleWrap = document.getElementById('cfg-single-cat-wrap');
    if (distSel && singleWrap) {
      distSel.addEventListener('change', e => {
        if (e.target.value === 'single_cat') singleWrap.classList.remove('hidden');
        else singleWrap.classList.add('hidden');
      });
    }

    const launchBtn = document.getElementById('launch-configured-exam-btn');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => {
        startConfiguredExam({
          distributionMode: document.getElementById('cfg-exam-dist').value,
          singleCategory: document.getElementById('cfg-exam-cat').value,
          questionCount: parseInt(document.getElementById('cfg-exam-count').value, 10) || 75,
          durationMins: parseInt(document.getElementById('cfg-exam-mins').value, 10) || 90,
          passThreshold: parseInt(document.getElementById('cfg-exam-pass').value, 10) || 75,
          randomiseOptions: document.getElementById('cfg-exam-rand-opts').checked
        });
      });
    }
  }

  function renderExamInterface() {
    if (!examQuestions.length) {
      renderExamStartScreen();
      return;
    }
    const q = examQuestions[examCurrentIndex] || examQuestions[0];
    const perm = examOptionPerms[q.id] || getIdentityPerm((q.options || []).length || 4);
    const selectedOrig = examAnswers[q.id] || [];
    const isMarked = examMarked.has(q.id);
    const isLast = (examCurrentIndex === examQuestions.length - 1);
    const answeredCount = Object.keys(examAnswers).filter(k => examAnswers[k] && examAnswers[k].length > 0).length;
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    const gridHtml = examQuestions.map((eq, i) => {
      const isAns = examAnswers[eq.id] && examAnswers[eq.id].length > 0;
      const isCur = (i === examCurrentIndex);
      const isM = examMarked.has(eq.id);
      let cls = 'bg-white text-slate-700 border-slate-200 hover:border-slate-400';
      if (isCur) cls = 'bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-300 font-bold';
      else if (isM) cls = 'bg-amber-100 text-amber-900 border-amber-400 font-bold';
      else if (isAns) cls = 'bg-slate-800 text-white border-slate-800 font-semibold';
      return `
        <button type="button" data-exam-idx="${i}" class="exam-grid-btn w-8 h-8 rounded-lg border text-xs flex items-center justify-center relative cursor-pointer ${cls}">
          ${i + 1}
          ${isM ? '<span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white"></span>' : ''}
        </button>
      `;
    }).join('');

    const exStruck = examStrikes[q.id] || new Set();
    const optionsHtml = perm.map((origIdx, dispIdx) => {
      const isChecked = selectedOrig.includes(origIdx);
      const isStruck = exStruck.has(origIdx);
      const letter = letters[dispIdx];
      return `
        <div class="relative flex items-stretch gap-1.5 ${isStruck ? 'opt-struck' : ''}">
          <button type="button" data-exam-orig="${origIdx}" class="exam-opt-btn flex-1 text-left p-4 rounded-2xl border flex items-start transition-colors cursor-pointer ${isChecked ? 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-500 font-medium' : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'}" title="Click (or press ${letter}) to select · Right-click to strike out">
            <span class="w-7 h-7 rounded-full border flex items-center justify-center mr-3 font-bold text-xs shrink-0 ${isChecked ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 text-slate-700'}">
              ${letter}
            </span>
            <span class="opt-label-text flex-1 text-sm sm:text-base leading-relaxed"><strong class="mr-1">${letter}.</strong> ${q.options[origIdx]}</span>
          </button>
          <button type="button" data-exam-strike="${origIdx}" class="exam-strike-btn px-2.5 rounded-xl border text-xs font-bold shrink-0 cursor-pointer ${isStruck ? 'bg-slate-200 border-slate-300 text-slate-700' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-400 hover:text-slate-700'}" title="Eliminate / strike through option ${letter}">
            ✂
          </button>
        </div>
      `;
    }).join('');

    viewExam.innerHTML = `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl shadow-xs border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Time Remaining:</span>
            <span id="exam-timer-header" class="font-mono text-lg font-black text-indigo-700">--:--</span>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-600">Answered: <strong>${answeredCount} / ${examQuestions.length}</strong> · Flagged: <strong>${examMarked.size}</strong></span>
            <button id="exam-top-submit-btn" type="button" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold rounded-xl cursor-pointer">
              Submit Examination
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-4 gap-5">
          <div class="lg:col-span-3">
            <div class="bg-white rounded-3xl shadow-xs border border-slate-200 p-6 sm:p-8">
              <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <span class="font-mono text-sm font-bold text-slate-700">Question ${examCurrentIndex + 1} of ${examQuestions.length}</span>
                <button id="exam-mark-btn" type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${isMarked ? 'bg-amber-100 border-amber-400 text-amber-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}">
                  ${isMarked ? '🚩 Flagged for Review' : '⚐ Flag for Review'}
                </button>
              </div>

              <div class="my-6">
                <h2 class="text-base sm:text-xl font-bold text-slate-900 leading-snug">${q.question}</h2>
              </div>

              <div class="space-y-3">${optionsHtml}</div>

              <div class="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2">
                  <button id="exam-prev-btn" type="button" ${examCurrentIndex === 0 ? 'disabled' : ''} class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 cursor-pointer">
                    ← Previous
                  </button>
                  <button id="exam-next-btn" type="button" ${isLast ? 'disabled' : ''} class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 cursor-pointer">
                    Next →
                  </button>
                </div>
                <button id="exam-card-submit-btn" type="button" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold ${isLast ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'} cursor-pointer">
                  Submit Examination
                </button>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-3xl shadow-xs border border-slate-200 p-5 space-y-4 self-start">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <span class="text-xs font-bold uppercase text-slate-400">Timer</span>
              <span id="exam-timer" class="font-mono text-xl font-black text-indigo-700">--:--</span>
            </div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Question Navigator</p>
            <div class="grid grid-cols-5 gap-1.5 max-h-72 overflow-y-auto p-1 custom-scrollbar">${gridHtml}</div>
            <button id="exam-finish-btn" type="button" class="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs sm:text-sm cursor-pointer">
              Submit Examination
            </button>
          </div>
        </div>
      </div>
    `;

    updateExamTimerDisplay();

    viewExam.querySelectorAll('.exam-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const origIdx = parseInt(btn.getAttribute('data-exam-orig'), 10);
        let cur = examAnswers[q.id] ? [...examAnswers[q.id]] : [];
        if (q.type === 'multiple') {
          cur = cur.includes(origIdx) ? cur.filter(x => x !== origIdx) : [...cur, origIdx];
        } else {
          cur = [origIdx];
        }
        examAnswers[q.id] = cur;
        persistActiveExamProgress();
        renderExamInterface();
      });
      btn.addEventListener('contextmenu', e => {
        e.preventDefault();
        const origIdx = parseInt(btn.getAttribute('data-exam-orig'), 10);
        if (!examStrikes[q.id]) examStrikes[q.id] = new Set();
        if (examStrikes[q.id].has(origIdx)) examStrikes[q.id].delete(origIdx);
        else examStrikes[q.id].add(origIdx);
        renderExamInterface();
      });
    });

    viewExam.querySelectorAll('.exam-strike-btn').forEach(sbtn => {
      sbtn.addEventListener('click', () => {
        const origIdx = parseInt(sbtn.getAttribute('data-exam-strike'), 10);
        if (!examStrikes[q.id]) examStrikes[q.id] = new Set();
        if (examStrikes[q.id].has(origIdx)) examStrikes[q.id].delete(origIdx);
        else examStrikes[q.id].add(origIdx);
        renderExamInterface();
      });
    });

    viewExam.querySelectorAll('.exam-grid-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        examCurrentIndex = parseInt(btn.getAttribute('data-exam-idx'), 10);
        persistActiveExamProgress();
        renderExamInterface();
      });
    });

    document.getElementById('exam-mark-btn').addEventListener('click', () => {
      if (examMarked.has(q.id)) examMarked.delete(q.id);
      else examMarked.add(q.id);
      persistActiveExamProgress();
      renderExamInterface();
    });
    document.getElementById('exam-prev-btn').addEventListener('click', () => {
      if (examCurrentIndex > 0) { examCurrentIndex--; persistActiveExamProgress(); renderExamInterface(); }
    });
    document.getElementById('exam-next-btn').addEventListener('click', () => {
      if (examCurrentIndex < examQuestions.length - 1) { examCurrentIndex++; persistActiveExamProgress(); renderExamInterface(); }
    });
    document.getElementById('exam-top-submit-btn').addEventListener('click', finishExamWithPrompt);
    document.getElementById('exam-card-submit-btn').addEventListener('click', finishExamWithPrompt);
    document.getElementById('exam-finish-btn').addEventListener('click', finishExamWithPrompt);
  }

  function renderExamResults() {
    const latest = mockHistory[mockHistory.length - 1];
    const total = examQuestions.length;
    let correctCount = 0;
    const catMap = {};
    OFFICIAL_CATEGORIES.forEach(c => { catMap[c.id] = { total: 0, correct: 0, incorrect: 0 }; });

    const evaluatedItems = examQuestions.map((q, idx) => {
      const sel = examAnswers[q.id] || [];
      const correctSet = new Set(q.correct);
      const selSet = new Set(sel);
      const isPerfect = (sel.length > 0) && (correctSet.size === selSet.size) && [...correctSet].every(x => selSet.has(x));
      if (isPerfect) correctCount++;
      const ec = getQuestionExamCategory(q);
      catMap[ec].total++;
      if (isPerfect) catMap[ec].correct++;
      else catMap[ec].incorrect++;
      return { q, idx, sel, isPerfect };
    });

    const incorrectCount = total - correctCount;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passThreshold = examConfig.passThreshold || 75;
    const metPracticePass = pct >= passThreshold;
    const metPersonalTarget = pct >= PERSONAL_READINESS_TARGET;

    const spentSec = latest ? latest.durationSec : Math.max(0, examTotalDurationSec - examTimeRemaining);
    const spentMins = Math.floor(spentSec / 60);
    const spentRemSec = spentSec % 60;

    const activeCats = OFFICIAL_CATEGORIES.filter(c => catMap[c.id].total > 0);
    const recommendedCats = activeCats
      .filter(c => Math.round((catMap[c.id].correct / catMap[c.id].total) * 100) < PERSONAL_CATEGORY_TARGET)
      .sort((a, b) => (catMap[a.id].correct / catMap[a.id].total) - (catMap[b.id].correct / catMap[b.id].total));

    const displayedReviewItems = examReviewFilter === 'incorrect'
      ? evaluatedItems.filter(item => !item.isPerfect)
      : evaluatedItems;

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    viewExam.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-6">
        <!-- Overall Score Summary -->
        <div class="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-10 text-center space-y-5">
          <div class="inline-flex items-center justify-center w-24 h-24 rounded-full ${metPersonalTarget ? 'bg-emerald-100 text-emerald-700' : (metPracticePass ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-700')} text-3xl font-black">
            ${pct}%
          </div>
          <div class="space-y-1.5">
            <h2 class="text-2xl sm:text-3xl font-black text-slate-900">
              ${metPersonalTarget
                ? `Personal Readiness Target Achieved (≥${PERSONAL_READINESS_TARGET}%)`
                : (metPracticePass ? `Met ${passThreshold}% Practice Pass Threshold — Working Towards ${PERSONAL_READINESS_TARGET}% Target` : `Below ${passThreshold}% Practice Pass Threshold`)}
            </h2>
            <p class="text-xs text-slate-500">Practice examination score only — not an official PCI SSC examination prediction.</p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 block">Correct</span>
              <strong class="text-lg font-black text-emerald-700">${correctCount}</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 block">Incorrect / Unanswered</span>
              <strong class="text-lg font-black text-rose-700">${incorrectCount}</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 block">Time Taken</span>
              <strong class="text-lg font-black text-slate-900">${spentMins}m ${spentRemSec}s</strong>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 block">Benchmarks</span>
              <strong class="text-sm font-black text-slate-900">${passThreshold}% Pass · ${PERSONAL_READINESS_TARGET}% Target</strong>
            </div>
          </div>

          <div class="flex flex-wrap justify-center gap-3 pt-2">
            <button id="retake-exam-btn" type="button" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer">
              Configure New Mock Exam
            </button>
            <button id="study-missed-btn" type="button" class="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer">
              Open Wrong Answers Queue
            </button>
            <button type="button" onclick="window.switchAppTab('dashboard')" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs sm:text-sm cursor-pointer">
              Back to Dashboard
            </button>
          </div>
        </div>

        <!-- Category Breakdown Across All Tested Categories -->
        <div class="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-4">
          <h3 class="text-lg font-black text-slate-900">Category Breakdown</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${activeCats.map(c => {
              const st = catMap[c.id];
              const cPct = Math.round((st.correct / st.total) * 100);
              const band = getPerformanceBand(cPct, st.total);
              return `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-extrabold text-slate-900">${c.title}</span>
                    <span class="font-bold ${band.colorText}">${st.correct}/${st.total} (${cPct}%)</span>
                  </div>
                  <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div class="${band.barColor} h-full rounded-full" style="width: ${Math.max(4, cPct)}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Recommended Revision Areas -->
          <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs space-y-2">
            <strong class="font-extrabold text-indigo-950 block uppercase tracking-wider">Recommended Revision Areas from This Exam:</strong>
            ${recommendedCats.length > 0 ? `
              <p class="text-slate-700">Focus next on categories below your ${PERSONAL_CATEGORY_TARGET}% personal category target:</p>
              <div class="flex flex-wrap gap-2 pt-1">
                ${recommendedCats.map(c => {
                  const st = catMap[c.id];
                  const cPct = Math.round((st.correct / st.total) * 100);
                  return `<button type="button" onclick="window.startCategoryQuickSession('${c.id}', 15)" class="px-3 py-1.5 rounded-xl font-bold bg-white hover:bg-indigo-100 text-indigo-900 border border-indigo-300 cursor-pointer">${c.title} (${cPct}%) — Practise 15 Qs →</button>`;
                }).join('')}
              </div>
            ` : `<p class="text-emerald-800 font-semibold">Every tested category scored at least ${PERSONAL_CATEGORY_TARGET}% in this mock session. Keep maintaining all seven categories with Balanced Practice.</p>`}
          </div>
        </div>

        <!-- Question Review (Incorrect Only or All Questions) -->
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-lg font-black text-slate-900">Detailed Answer Review</h3>
            <div class="inline-flex rounded-xl bg-white p-1 border border-slate-200 text-xs font-bold">
              <button id="exam-rev-inc-btn" type="button" class="px-3 py-1.5 rounded-lg cursor-pointer ${examReviewFilter === 'incorrect' ? 'bg-rose-600 text-white' : 'text-slate-600'}">
                Incorrect Answers (${incorrectCount})
              </button>
              <button id="exam-rev-all-btn" type="button" class="px-3 py-1.5 rounded-lg cursor-pointer ${examReviewFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-600'}">
                All Questions (${total})
              </button>
            </div>
          </div>

          ${displayedReviewItems.length === 0 ? `
            <div class="p-8 bg-white rounded-3xl border border-slate-200 text-center text-sm font-bold text-emerald-700">
              Zero incorrect answers in this examination! Switch to "All Questions" to review your full paper.
            </div>
          ` : displayedReviewItems.map(({ q, idx, sel, isPerfect }) => {
            const perm = examOptionPerms[q.id] || getIdentityPerm((q.options || []).length || 4);
            const optsHtml = perm.map((origIdx, dispIdx) => {
              const wasChosen = sel.includes(origIdx);
              const isCorr = q.correct.includes(origIdx);
              let cls = 'border-slate-200 bg-white text-slate-700';
              let tag = '';
              if (isCorr) {
                cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                tag = '<span class="text-xs font-bold text-emerald-700 shrink-0">✓ Correct</span>';
              } else if (wasChosen) {
                cls = 'border-rose-400 bg-rose-50 text-rose-950';
                tag = '<span class="text-xs font-bold text-rose-700 shrink-0">✕ Your Answer</span>';
              }
              return `
                <div class="p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 ${cls}">
                  <span><strong>${letters[dispIdx]}.</strong> ${q.options[origIdx]}</span>
                  ${tag}
                </div>
              `;
            }).join('');

            return `
              <div class="bg-white p-6 rounded-3xl border ${isPerfect ? 'border-slate-200' : 'border-rose-200'} space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${isPerfect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                    Exam Q${idx + 1} (#${q.id}): ${isPerfect ? 'Correct' : (sel.length ? 'Incorrect' : 'Unanswered')}
                  </span>
                  <span class="text-xs font-bold text-slate-500">${getQuestionExamCategory(q)}</span>
                </div>
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">${q.question}</h4>
                <div class="space-y-1.5">${optsHtml}</div>
                ${renderStructuredExplanationHtml(q, perm, sel, { hideHeaderVerdict: true })}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('retake-exam-btn').addEventListener('click', () => {
      examActive = false;
      examFinished = false;
      renderExamStartScreen();
    });
    document.getElementById('study-missed-btn').addEventListener('click', () => switchTab('review'));
    document.getElementById('exam-rev-inc-btn').addEventListener('click', () => { examReviewFilter = 'incorrect'; renderExamResults(); });
    document.getElementById('exam-rev-all-btn').addEventListener('click', () => { examReviewFilter = 'all'; renderExamResults(); });
  }

  // ---------------------------------------------------------------------
  // 8. WRONG ANSWERS ONLY & SMART REVISION VIEW (MODE E & SECTION 8)
  // ---------------------------------------------------------------------
  let reviewFilter = 'incorrect'; // 'incorrect' | 'all' | 'uncertain' | 'remediated' | 'bookmarks' | 'flagged'
  let reviewCategoryFilter = 'all';

  window.openFlaggedQuestionsReview = function() {
    reviewFilter = 'flagged';
    reviewCategoryFilter = 'all';
    switchTab('review');
  };

  function renderReviewView() {
    if (!allQuestions.length) allQuestions = getQuestions();
    const revCatSel = document.getElementById('review-category-select');
    if (revCatSel && revCatSel.options.length <= 1) {
      OFFICIAL_CATEGORIES.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.title;
        revCatSel.appendChild(opt);
      });
      revCatSel.addEventListener('change', e => {
        reviewCategoryFilter = e.target.value;
        renderReviewView();
      });
    }
    if (revCatSel) revCatSel.value = reviewCategoryFilter;

    const incorrectList = allQuestions.filter(q => incorrectQids.has(q.id));
    const allWeakList = allQuestions.filter(q => everIncorrectQids.has(q.id));
    const uncertainList = allQuestions.filter(q => {
      const m = revisionMeta[q.id];
      return !!(m && !m.understood && (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure'));
    });
    const remediatedList = allQuestions.filter(q => {
      const m = revisionMeta[q.id];
      return (everIncorrectQids.has(q.id) && !incorrectQids.has(q.id)) || !!(m && m.understood);
    });
    const bookmarkedList = allQuestions.filter(q => bookmarks.has(q.id));
    const flaggedList = allQuestions.filter(q => q.reviewFlag);

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('incorrect-count', incorrectList.length);
    setTxt('uncertain-count', uncertainList.length);
    setTxt('remediated-count', remediatedList.length);
    setTxt('total-weak-count', allWeakList.length);
    setTxt('bookmarked-count', bookmarkedList.length);

    setTxt('tab-incorrect-count', incorrectList.length);
    setTxt('tab-all-weak-count', allWeakList.length);
    setTxt('tab-uncertain-count', uncertainList.length);
    setTxt('tab-remediated-count', remediatedList.length);
    setTxt('tab-bookmarks-count', bookmarkedList.length);
    setTxt('tab-flagged-count', flaggedList.length);

    const filterBtns = {
      incorrect: document.getElementById('filter-incorrect-btn'),
      all: document.getElementById('filter-all-weak-btn'),
      uncertain: document.getElementById('filter-uncertain-btn'),
      remediated: document.getElementById('filter-remediated-btn'),
      bookmarks: document.getElementById('filter-bookmarks-btn'),
      flagged: document.getElementById('filter-flagged-btn')
    };

    Object.entries(filterBtns).forEach(([key, btn]) => {
      if (!btn) return;
      btn.className = (key === reviewFilter)
        ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer'
        : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer';
      btn.onclick = () => { reviewFilter = key; renderReviewView(); };
    });

    let displayQuestions = [];
    if (reviewFilter === 'incorrect') displayQuestions = incorrectList;
    else if (reviewFilter === 'all') displayQuestions = allWeakList;
    else if (reviewFilter === 'uncertain') displayQuestions = uncertainList;
    else if (reviewFilter === 'remediated') displayQuestions = remediatedList;
    else if (reviewFilter === 'bookmarks') displayQuestions = bookmarkedList;
    else if (reviewFilter === 'flagged') displayQuestions = flaggedList;

    if (reviewCategoryFilter !== 'all') {
      displayQuestions = displayQuestions.filter(q => getQuestionExamCategory(q) === reviewCategoryFilter);
    }

    const listContainer = document.getElementById('review-items-container');
    if (!listContainer) return;

    if (!displayQuestions.length) {
      listContainer.innerHTML = `
        <div class="p-10 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
          <p class="text-slate-900 font-black text-base">No questions in this filter</p>
          <p class="text-slate-500 text-xs max-w-md mx-auto">Questions you answer incorrectly or mark as unsure, guessed, difficult, or bookmarked appear here automatically.</p>
        </div>
      `;
      return;
    }

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    listContainer.innerHTML = displayQuestions.map(q => {
      const m = revisionMeta[q.id] || {};
      const prevWrongOrig = m.previousWrongAnswer || (incorrectQids.has(q.id) ? userAnswers[q.id] : null);
      const prevWrongText = (Array.isArray(prevWrongOrig) && prevWrongOrig.length > 0)
        ? prevWrongOrig.map(idx => `${letters[idx]}. ${q.options[idx]}`).join(' | ')
        : null;

      const isActiveWrong = incorrectQids.has(q.id);
      const isUnderstood = !!m.understood;
      const perm = getIdentityPerm((q.options || []).length || 4);

      const optsHtml = q.options.map((opt, idx) => {
        const isC = q.correct.includes(idx);
        const wasPrevWrong = Array.isArray(prevWrongOrig) && prevWrongOrig.includes(idx) && !isC;
        let cls = 'border-slate-200 bg-white text-slate-700';
        if (isC) cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
        else if (wasPrevWrong) cls = 'border-rose-300 bg-rose-50 text-rose-950';
        return `
          <div class="p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 ${cls}">
            <span><strong>${letters[idx]}.</strong> ${opt}</span>
            ${isC ? '<span class="text-xs font-bold text-emerald-700 shrink-0">✓ Correct</span>' : (wasPrevWrong ? '<span class="text-xs font-bold text-rose-700 shrink-0">✕ Previous Answer</span>' : '')}
          </div>
        `;
      }).join('');

      return `
        <div class="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-slate-100 text-slate-800">#${q.id} · ${getQuestionExamCategory(q)}</span>
              ${isActiveWrong ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">✕ Active Wrong</span>' : ''}
              ${isUnderstood ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">✓ Understood (Scheduled Retest)</span>' : ''}
              ${m.confidence ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Confidence: ${m.confidence}</span>` : ''}
              ${m.difficult ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">⚑ Difficult</span>' : ''}
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="window.drillSingleQuestion(${q.id})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
                🔁 Retry Question
              </button>
              <button type="button" onclick="window.markQuestionUnderstood(${q.id})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-pointer">
                ✓ Mark Understood
              </button>
              <button type="button" onclick="window.scheduleQuestionRetestNow(${q.id})" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">
                ⏰ Retest Soon
              </button>
            </div>
          </div>

          ${prevWrongText ? `
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950">
              <strong class="font-extrabold text-rose-800">Your Previous Incorrect Answer:</strong> ${prevWrongText}
            </div>
          ` : ''}

          <h4 class="font-bold text-slate-900 text-sm sm:text-base leading-snug">${q.question}</h4>
          <div class="space-y-1.5">${optsHtml}</div>
          ${renderStructuredExplanationHtml(q, perm, prevWrongOrig || [], { hideHeaderVerdict: true })}
        </div>
      `;
    }).join('');
  }

  const clearBmBtn = document.getElementById('clear-bookmarks-btn');
  if (clearBmBtn) {
    clearBmBtn.addEventListener('click', () => {
      if (!bookmarks.size) return;
      if (confirm(`Clear all ${bookmarks.size} bookmarked questions?`)) {
        bookmarks.clear();
        saveAllState();
        renderReviewView();
      }
    });
  }

  // ---------------------------------------------------------------------
  // 9. COMPLETE PROGRESS & PERSONAL READINESS MODAL (NO PASS PROBABILITY!)
  // ---------------------------------------------------------------------
  function renderScoreAnalytics() {
    const body = document.getElementById('progress-modal-body');
    if (!body) return;
    if (!allQuestions.length) allQuestions = getQuestions();

    const totalAttempted = completedQids.size;
    const totalWrong = Array.from(completedQids).filter(id => incorrectQids.has(id)).length;
    const totalCorrect = Math.max(0, totalAttempted - totalWrong);
    const overallAcc = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : null;
    const latestMock = mockHistory.length > 0 ? mockHistory[mockHistory.length - 1] : null;

    const catRows = OFFICIAL_CATEGORIES.map(c => ({ def: c, st: getOfficialCategoryStats(c.id) }));
    const allCatsAt80 = catRows.every(r => r.st.attempted >= 5 && r.st.accPct !== null && r.st.accPct >= PERSONAL_CATEGORY_TARGET);
    const mockAt85 = !!(latestMock && latestMock.pct >= PERSONAL_READINESS_TARGET);

    body.innerHTML = `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
        <div class="font-extrabold text-slate-900 text-sm">Personal Readiness Checklist (Targets for Tuesday 29 December 2026)</div>
        <ul class="space-y-1.5">
          <li>${mockAt85 ? '✅' : '⬜'} <strong>At least 85% overall in fresh mock examinations:</strong> ${latestMock ? `Latest mock ${latestMock.pct}% (${latestMock.correct}/${latestMock.total})` : 'Not yet assessed.'}</li>
          <li>${allCatsAt80 ? '✅' : '⬜'} <strong>At least 80% in every individual category (min 5 Qs attempted):</strong> ${catRows.filter(r => r.st.attempted >= 5 && r.st.accPct >= 80).length} of 7 categories currently at target</li>
          <li>${incorrectQids.size === 0 && totalAttempted > 0 ? '✅' : '⬜'} <strong>No persistent weaknesses in previously incorrect topics:</strong> ${incorrectQids.size} active wrong question(s)</li>
        </ul>
        <p class="text-[11px] text-slate-500 pt-1">Note: These are personal revision targets to guide your study — they are not official PCI SSC passing grades and do not guarantee or predict an official exam result.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <span class="text-slate-500 block">Overall Practice Accuracy</span>
          <strong class="text-xl font-black text-slate-900">${overallAcc !== null ? `${overallAcc}%` : 'Not yet assessed.'}</strong>
          <span class="block text-slate-500 mt-0.5">${totalCorrect} / ${totalAttempted} correct</span>
        </div>
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <span class="text-slate-500 block">Bank Coverage</span>
          <strong class="text-xl font-black text-slate-900">${totalAttempted} / ${allQuestions.length}</strong>
          <span class="block text-slate-500 mt-0.5">${Math.round((totalAttempted / (allQuestions.length || 1)) * 100)}% attempted</span>
        </div>
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
          <span class="text-slate-500 block">Mock Exams Completed</span>
          <strong class="text-xl font-black text-slate-900">${mockHistory.length}</strong>
          <span class="block text-slate-500 mt-0.5">${latestMock ? `Latest: ${latestMock.pct}%` : 'None completed yet'}</span>
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="space-y-0.5">
          <div class="font-black text-rose-950 text-sm">1-Click Lowest-Domain Quiz Filters (Target: ≥75% Pass · ≥85% Personal Readiness)</div>
          <p class="text-rose-900/90">Jump straight into your 4 &lt;75% 29 Dec domains (SAQ 57%, Overview 50%, Essentials 60%, PCIP Welcome 33%) or launch a weighted Weak Area Sprint.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="closeScoreAnalyticsModal(); window.startWeakAreaSprint(25, true);" class="px-3.5 py-2 rounded-xl font-extrabold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">
            🔥 25-Q Weak Area Sprint
          </button>
          <button type="button" onclick="window.filterPracticeToLowestDomains('preset:lowest4', 'all')" class="px-3.5 py-2 rounded-xl font-extrabold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer">
            🎯 Filter Quiz: 4 Lowest Domains
          </button>
          <button type="button" onclick="window.filterPracticeToLowestDomains('preset:live_below75', 'all')" class="px-3 py-2 rounded-xl font-bold bg-white hover:bg-rose-100 text-rose-900 border border-rose-300 cursor-pointer">
            📉 Filter Live &lt;75%
          </button>
        </div>
      </div>

      <div class="space-y-2.5">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Domain Breakdown — 23 Oct vs 29 Dec Retake vs Live Practice Accuracy</h4>
        <div class="space-y-2">
          ${catRows.map(({ def, st }) => {
            const dStr = def.examDelta > 0 ? `+${def.examDelta}%` : (def.examDelta < 0 ? `${def.examDelta}%` : '0%');
            const barW = st.accPct !== null ? Math.max(4, st.accPct) : 0;
            return `
              <div class="p-3.5 rounded-xl ${def.prevExamPct < 75 ? 'bg-rose-50/40 border-rose-200' : 'bg-slate-50 border-slate-200'} border space-y-2 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong class="font-extrabold text-slate-900">${def.title}</strong>
                    <span class="text-slate-600 ml-1.5 font-semibold">(23 Oct: ${def.octExamPct}% ➔ 29 Dec: <strong class="${def.prevExamPct < 75 ? 'text-rose-700' : 'text-emerald-700'}">${def.prevExamPct}%</strong> [${dStr}] · Bank: ${st.total} Qs)</span>
                    <div class="text-[11px] text-slate-500 mt-0.5">Attempted: ${st.attempted}/${st.total} · Correct: ${st.correct} · Incorrect: ${st.incorrect} · Need Revision: ${st.revisionCount}</div>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2.5 py-1 rounded-full font-bold border ${st.band.colorBg}">
                      ${st.accPct !== null ? `Live: ${st.accPct}% — ${st.band.readinessNote}` : 'Not yet quizzed'}
                    </span>
                    <button type="button" onclick="closeScoreAnalyticsModal(); window.startCategoryQuickSession('${def.id}', ${Math.min(12, st.total)});" class="px-2.5 py-1 rounded-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
                      Quiz →
                    </button>
                    <button type="button" onclick="window.filterPracticeToLowestDomains('official:${def.id}', 'all')" class="px-2.5 py-1 rounded-lg font-bold bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 cursor-pointer">
                      Filter
                    </button>
                  </div>
                </div>
                <div class="relative w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                  <div class="${st.band.barColor} h-full rounded-full" style="width: ${barW}%"></div>
                  <div class="absolute top-0 bottom-0 w-0.5 bg-slate-900/70" style="left: 75%" title="75% Official PCIP Pass Mark"></div>
                  <div class="absolute top-0 bottom-0 w-0.5 bg-emerald-800/70" style="left: 85%" title="85% Personal Readiness Target"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
  window.renderScoreAnalytics = renderScoreAnalytics;

  // Legacy quick helpers preserved for compatibility
  window.activateEqualizerMode = function() {
    practiceSession = null;
    activePracticeMode = 'browse';
    practiceFilter = 'all';
    practiceStatusFilter = 'equalize';
    const statSel = document.getElementById('practice-status-filter');
    if (statSel) statSel.value = 'equalize';
    switchTab('practice');
  };

  window.activateRetakeNewMode = function() {
    window.filterPracticeToLowestDomains('preset:lowest4', 'all');
  };

  window.activateRetakeMode = function() {
    window.startWeakAreaSprint(25, true);
  };

  // ---------------------------------------------------------------------
  // 10. TRUE RAPID FLASHCARDS ENGINE (80 ATOMIC CUE -> ANSWER CARDS + OPTION-FREE MISTAKE RECALL)
  // ---------------------------------------------------------------------
  let flashcardIndex = 0;
  let flashcardFlipped = false;
  let flashcardGotItKeys = new Set();

  const CORE_FLASHCARDS = [
    {
        "cat": "⏱️ Numbers · Req 8.3.6",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Minimum Password Length",
        "sub": "PCI DSS v4.0.1 User Authentication",
        "answer": "12 characters",
        "note": "8 characters only if legacy hardware physically cannot support 12 (never old v3.2.1's 7!)."
    },
    {
        "cat": "⏱️ Numbers · Req 8.3.4",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Failed Login Account Lockout",
        "sub": "Max Attempts & Minimum Lockout Duration",
        "answer": "≤ 10 failed attempts ➔ ≥ 30 minutes lockout",
        "note": "Or until an administrator resets it (updated from v3.2.1's old 6 attempts!)."
    },
    {
        "cat": "⏱️ Numbers · Req 8.2.8",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Idle Session Screen Lock",
        "sub": "Inactivity Re-Authentication Timeout",
        "answer": "15 minutes maximum",
        "note": "Requires user re-authentication to unlock the terminal or session."
    },
    {
        "cat": "⏱️ Numbers · Req 8.2.6",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Inactive User Accounts",
        "sub": "Maximum Time Before Disabling or Removing",
        "answer": "Within 90 days of inactivity",
        "note": "Terminated staff accounts must be revoked immediately (Req 8.2.5)."
    },
    {
        "cat": "⏱️ Numbers · Req 8.3.7",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Password History (Reuse Block)",
        "sub": "Minimum Previous Passwords Remembered",
        "answer": "Cannot reuse last 4 passwords",
        "note": "Applies whenever a password or passphrase is changed."
    },
    {
        "cat": "⚠️ Trap + Number · Req 8.3.9",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "90-Day Password Rotation — When MFA Is Active",
        "sub": "PCI DSS v4.0.1 Catch-Out Trap",
        "answer": "NOT required when MFA is enforced!",
        "note": "90-day password expiry (or dynamic posture check) applies ONLY to password-only accounts without MFA."
    },
    {
        "cat": "⏱️ Numbers · Req 6.3.3",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Critical & High Security Patches",
        "sub": "Maximum Installation Timeframe",
        "answer": "Within 1 month (30 days) of release",
        "note": "Lower-severity patches follow timeframes defined in your Req 12.3.1 Targeted Risk Analysis."
    },
    {
        "cat": "⏱️ Numbers · Req 10.4.1.1",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "CDE & Security Server Log Reviews",
        "sub": "Frequency & Mandatory v4.0.1 Method",
        "answer": "Automated — Every Day (Daily)",
        "note": "Manual eyeball reading fails v4.0.1! Non-CDE in-scope logs are reviewed per TRA (10.4.2.1)."
    },
    {
        "cat": "⏱️ Numbers · Reqs 11.5.2 & 11.6.1",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "File-Integrity (FIM) & Payment-Page Tamper Checks",
        "sub": "Default Testing Frequency",
        "answer": "At least Weekly (every 7 days)",
        "note": "Or at an alternative frequency justified in a Req 12.3.1 Targeted Risk Analysis."
    },
    {
        "cat": "⏱️ Numbers · Req 10.5.1",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Audit Log Retention Window",
        "sub": "Total History vs. Immediate Availability",
        "answer": "12 months total · 3 months immediately available",
        "note": "So forensic investigators can query the last 90 days immediately."
    },
    {
        "cat": "⏱️ Numbers · Reqs 9.2.1.1 & 9.3.4",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "CCTV Footage & Physical Visitor Logs",
        "sub": "Minimum Physical Security Retention",
        "answer": "At least 3 months (90 days)",
        "note": "Unless restricted by local privacy law. Visitors must be badged and escorted at all times."
    },
    {
        "cat": "⏱️ Numbers · Req 11.2.1",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Rogue Wireless Access Point Checks",
        "sub": "Even Under a Strict 'No-Wi-Fi' Policy!",
        "answer": "At least every 3 months (Quarterly)",
        "note": "A written policy banning Wi-Fi NEVER excuses skipping quarterly physical/automated wireless checks!"
    },
    {
        "cat": "⏱️ Numbers · Req 3.2.1",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Stored Cardholder Data Disposal Check",
        "sub": "Purging Data Past Retention Schedule",
        "answer": "At least every 3 months (Quarterly)",
        "note": "Delete or render irrecoverable any stored CHD exceeding documented business retention."
    },
    {
        "cat": "⏱️ Numbers · Req 11.3.1.2",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Internal Vulnerability Scans",
        "sub": "Frequency & Mandatory v4.0.1 Credential Rule",
        "answer": "Every 3 months (+ changes) · AUTHENTICATED",
        "note": "Run by qualified independent internal/external staff; high/critical findings resolved & rescanned."
    },
    {
        "cat": "⏱️ Numbers · Req 11.3.2",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "External ASV Vulnerability Scans",
        "sub": "Frequency, Assessor & Passing Score",
        "answer": "Every 3 months · PCI SSC ASV · Zero CVSS ≥ 4.0",
        "note": "Must not be blocked or whitelisted/filtered at your firewall!"
    },
    {
        "cat": "⏱️ Numbers · Reqs 1.2.7 & 7.2.4",
        "tag": "numbers",
        "examCategory": "Requirements",
        "front": "Firewall Ruleset & User Access Reviews",
        "sub": "Mandatory Semi-Annual Reviews",
        "answer": "At least every 6 months",
        "note": "Covers all NSC/cloud security group rules (1.2.7) and all human user privileges (7.2.4)."
    },
    {
        "cat": "⚠️ Trap + Number · 11.4.5/6 & 12.5.2",
        "tag": "traps",
        "examCategory": "PCI DSS Overview",
        "front": "Scope Confirmation & Segmentation Pen-Test",
        "sub": "Merchant vs. Service Provider Frequency Flip",
        "answer": "Merchants: 12 months · Service Providers: 6 months",
        "note": "Appendix A3 (DESV) designated entities also test segmentation every 6 months!"
    },
    {
        "cat": "⏱️ Numbers · PCIP & QSA Workpapers",
        "tag": "numbers",
        "examCategory": "PCI Welcome",
        "front": "3-Year Retention & Credential Cycle",
        "sub": "PCIP Qualification & QSA Evidence",
        "answer": "PCIP: 3 yrs / 30 CPEs (≥10/yr) · QSA Workpapers: ≥3 yrs",
        "note": "Keep personal CPE proof for at least 12 months; pay annual PCIP maintenance fee."
    },
    {
        "cat": "🔐 Data · CHD (4 Elements)",
        "tag": "saq_data",
        "examCategory": "PCI DSS Overview",
        "front": "4 Elements of Cardholder Data (CHD)",
        "sub": "Storable Post-Auth If Needed & Protected",
        "answer": "PAN · Cardholder Name · Expiry Date · Service Code",
        "note": "PAN is the defining element. AVS billing postcodes are NOT account data!"
    },
    {
        "cat": "🔐 Data · SAD (3 Elements)",
        "tag": "saq_data",
        "examCategory": "PCI DSS Overview",
        "front": "3 Elements of Sensitive Authentication Data (SAD)",
        "sub": "Req 3.3.1 Post-Authorisation Ban",
        "answer": "Full Track Data · CVV1/iCVV/CVV2/CID · PIN / PIN Block",
        "note": "NEVER store after authorisation — not even AES-encrypted, and never via Customised Approach!"
    },
    {
        "cat": "⚠️ Trap · Before vs. After Auth",
        "tag": "traps",
        "examCategory": "PCI DSS Overview",
        "front": "SAD — 'Prior to' vs. 'After' Authorisation",
        "sub": "One-Word Timing Flipper (Reqs 3.3.1–3.3.3)",
        "answer": "Prior to: Encrypt strongly · After: NEVER store!",
        "note": "Even delayed shipping must delete CVV2 on Day 1! Sole post-auth exception = Issuing Banks (3.3.3)."
    },
    {
        "cat": "⚠️ Trap · 3-Digit Card Codes",
        "tag": "traps",
        "examCategory": "PCI DSS Overview",
        "front": "3-Digit Service Code vs. 3-Digit CVV2",
        "sub": "CHD vs. SAD Mix-Up",
        "answer": "Service Code = CHD (may store) · CVV2 = SAD (delete!)",
        "note": "Service Code sets chip/magstripe acceptance rules; CVV1 (stripe), iCVV (chip) & CVV2 (printed) are SAD."
    },
    {
        "cat": "🔐 Data · Req 3.4.1",
        "tag": "saq_data",
        "examCategory": "PCI DSS Overview",
        "front": "PAN Display Masking Limit",
        "sub": "Screens, Terminals & Paper Receipts Only",
        "answer": "At most BIN (first 6–8 digits) + last 4 digits",
        "note": "Show only minimum digits needed. Masking NEVER protects stored PAN on disk!"
    },
    {
        "cat": "🔐 Data · Req 3.4.2",
        "tag": "saq_data",
        "examCategory": "Requirements",
        "front": "Remote Desktop / VDI Viewing PAN",
        "sub": "Copy & Relocation Restriction",
        "answer": "Block clipboard copy/paste & local drive saving",
        "note": "Technical controls must stop remote users copying displayed PANs unless explicitly authorised."
    },
    {
        "cat": "🔐 Data · Req 3.5.1",
        "tag": "saq_data",
        "examCategory": "PCI DSS Overview",
        "front": "4 Ways to Render Stored PAN Unreadable",
        "sub": "Disk, Database, Logs & Backups",
        "answer": "Strong Crypto · Keyed Hash · Truncation · Index Token",
        "note": "Encrypted PAN STILL stays in PCI scope whenever your organisation holds the decryption keys!"
    },
    {
        "cat": "⚠️ Trap · Req 3.5.1.1",
        "tag": "traps",
        "examCategory": "PCI DSS Overview",
        "front": "One-Way Hash of Stored PAN",
        "sub": "Why Plain or Salted SHA-256 Fails v4.0.1",
        "answer": "Must be a KEYED Cryptographic Hash (HMAC + secret key)",
        "note": "Secret hash keys must be protected under formal key management; unkeyed hashes can be brute-forced."
    },
    {
        "cat": "⚠️ Trap · Req 3.5.1.2",
        "tag": "traps",
        "examCategory": "PCI DSS Overview",
        "front": "BitLocker / Standalone Full-Disk Encryption",
        "sub": "Where Does Disk-Level Encryption Count?",
        "answer": "Removable electronic media ONLY (USB / backup tapes)",
        "note": "FAILS on live servers or fixed laptop disks because any logged-in OS/user sees files unlocked!"
    },
    {
        "cat": "🔐 Data · Req 3.7.6",
        "tag": "saq_data",
        "examCategory": "Requirements",
        "front": "Split Knowledge vs. Dual Control",
        "sub": "Manual Cleartext Cryptographic Key Ceremonies",
        "answer": "Split = each knows a part · Dual = 2+ people act together",
        "note": "BOTH are mandatory for manual cleartext key management, plus signed key-custodian acknowledgments."
    },
    {
        "cat": "🔐 Data · PAN & Luhn Digit",
        "tag": "saq_data",
        "examCategory": "PCI Essentials",
        "front": "PAN Structure & Final Luhn Check Digit",
        "sub": "13–19 Digit Card Number Anatomy",
        "answer": "6–8 digit BIN/IIN + Account ID + 1 Luhn typo digit",
        "note": "The Luhn Mod-10 check digit only catches data-entry typos — it provides ZERO security!"
    },
    {
        "cat": "⚠️ Trap · EMV Chip Cards",
        "tag": "traps",
        "examCategory": "PCI Essentials",
        "front": "EMV Chip Dynamic Cryptogram",
        "sub": "Does Accepting Chip/Tap Descope Your POS?",
        "answer": "NO — stops card cloning, does NOT encrypt PAN!",
        "note": "EMV & Apple Pay terminals still transmit PAN/equivalents and remain fully in PCI DSS scope."
    },
    {
        "cat": "🔐 Data · Req 4.2.1 & 4.2.2",
        "tag": "saq_data",
        "examCategory": "Requirements",
        "front": "PAN Over Public Networks & Email/SMS/Chat",
        "sub": "Data in Transit Rules",
        "answer": "TLS 1.2 / 1.3 + Cert Inventory · Never cleartext email/SMS",
        "note": "Open/public networks include Internet, Wi-Fi (WPA2/WPA3), and mobile cellular networks."
    },
    {
        "cat": "💳 SAQ · Online Outsourced",
        "tag": "saq_data",
        "examCategory": "SAQ Reporting",
        "front": "SAQ A",
        "sub": "Card-Not-Present (Online & Outsourced MOTO)",
        "answer": "100% URL Redirect or TPSP-Hosted i-frame",
        "note": "Zero electronic CHD storage; in v4.0.1 (r1), confirm your page is protected against script attacks."
    },
    {
        "cat": "⚠️ Trap · SAQ A-EP",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "SAQ A-EP",
        "sub": "Channel Limit & Web Trigger",
        "answer": "E-Commerce ONLY · Merchant serves HTML / Direct Post JS",
        "note": "Browser posts straight to gateway. NEVER covers MOTO phone orders! Includes WAF, ASV & pen-test."
    },
    {
        "cat": "⚠️ Trap · RAM vs. Disk",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "PAN Touches Merchant Server RAM / API",
        "sub": "Even With Zero Disk Storage!",
        "answer": "Drops straight to SAQ D for Merchants",
        "note": "Receiving `{pan}` briefly in server memory before forwarding to Stripe/Adyen kills SAQ A and A-EP!"
    },
    {
        "cat": "⚠️ Trap · SAQ B & VoIP",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "SAQ B — Broadband VoIP Adapter?",
        "sub": "Standalone Dial-Up Terminal Rule",
        "answer": "VoIP KILLS SAQ B! (Analogue landline / imprinter only)",
        "note": "VoIP converts calls into IP packets over an internet network, disqualifying SAQ B."
    },
    {
        "cat": "💳 SAQ · Standalone IP/4G",
        "tag": "saq_data",
        "examCategory": "SAQ Reporting",
        "front": "SAQ B-IP",
        "sub": "Standalone Ethernet / Wi-Fi / 4G Cellular Terminal",
        "answer": "PTS-approved IP terminal · ZERO link to any till/office PC",
        "note": "Wiring or polling the terminal from a back-office PC immediately disqualifies SAQ B-IP!"
    },
    {
        "cat": "💳 SAQ · Isolated POS App",
        "tag": "saq_data",
        "examCategory": "SAQ Reporting",
        "front": "SAQ C",
        "sub": "POS Software + Card Reader on Till/PC",
        "answer": "Isolated network segment + zero electronic CHD storage",
        "note": "Sharing an unsegmented flat LAN with back-office or guest PCs kills SAQ C ➔ SAQ D!"
    },
    {
        "cat": "⚠️ Trap · SAQ C-VT",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "SAQ C-VT — Plugging in a USB Card Reader?",
        "sub": "Web-Browser Virtual Terminal Rule",
        "answer": "USB swipe reader KILLS SAQ C-VT! (Keyboard entry only)",
        "note": "Manual single-transaction typing into a TPSP web portal on an isolated PC only."
    },
    {
        "cat": "⚠️ Trap · SAQ P2PE",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "SAQ P2PE — Vendor 'End-to-End Encryption'?",
        "sub": "Non-Listed E2EE vs. Listed P2PE",
        "answer": "Must be PCI SSC–LISTED P2PE + follow vendor PIM!",
        "note": "Proprietary non-listed E2EE NEVER qualifies for SAQ P2PE (even if it uses strong AES-256)."
    },
    {
        "cat": "⚠️ Trap · Paper & Tokens",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "Locked Paper Receipts or Processor Tokens",
        "sub": "Do They Disqualify Short SAQs (A / B / C)?",
        "answer": "NO — Short SAQs stay valid!",
        "note": "Tokens aren't CHD, and paper receipts (protected per Req 9.4) aren't electronic storage. Encrypted DB/MP3s = SAQ D!"
    },
    {
        "cat": "⚠️ Trap · Mixed Flat LAN",
        "tag": "traps",
        "examCategory": "SAQ Reporting",
        "front": "SAQ A Website + Unsegmented Office POS LAN",
        "sub": "Single Merchant Mixing Channels (e.g. Hotel)",
        "answer": "SAQ D for Merchants",
        "note": "Unsegmented front-desk POS fails SAQ C isolation, pulling the combined entity into SAQ D."
    },
    {
        "cat": "💳 SAQ · Service Providers",
        "tag": "saq_data",
        "examCategory": "SAQ Reporting",
        "front": "Which SAQ Can a Service Provider Use?",
        "sub": "Hosting, Payment Gateways, Managed Firewalls, PayFacs",
        "answer": "SAQ D for Service Providers ONLY!",
        "note": "Service providers are NEVER eligible for SAQs A, A-EP, B, B-IP, C, C-VT, or P2PE."
    },
    {
        "cat": "💳 SAQ · ASV Scan SAQs",
        "tag": "saq_data",
        "examCategory": "SAQ Reporting",
        "front": "Which 4 SAQs Require Quarterly ASV Scans?",
        "sub": "External Vulnerability Scanning (Req 11.3.2)",
        "answer": "SAQ A-EP · SAQ B-IP · SAQ C · SAQ D",
        "note": "SAQ A-EP also requires annual penetration testing (Req 11.4), WAF (6.4.2) & script controls (6.4.3)!"
    },
    {
        "cat": "🛡️ Controls · Req 1.3.1 & 1.3.2",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "CDE Firewall Traffic Direction & Default Rule",
        "sub": "Network Security Controls (NSCs)",
        "answer": "Restrict BOTH Inbound AND Outbound (Deny-All Default)",
        "note": "Allowing outbound `Any ➔ Any` from CDE servers fails Req 1.3.2! Roaming laptops need host firewalls (1.5.1)."
    },
    {
        "cat": "🛡️ Controls · Req 2.2.2 & 2.2.7",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Vendor Defaults & Non-Console Admin Access",
        "sub": "System Hardening Rules",
        "answer": "Change ALL defaults/SNMP · Encrypt admin (SSH/TLS, no Telnet)",
        "note": "Remove or disable all unnecessary services, protocols, daemons, and scripts (Req 2.2.4)."
    },
    {
        "cat": "🛡️ Controls · Req 5.2.3.1",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Mainframes / Systems 'Not Commonly Affected' by Malware",
        "sub": "How to Justify No Antivirus Installed",
        "answer": "Periodic Req 12.3.1 Targeted Risk Analysis (TRA)",
        "note": "Must monitor evolving malware threats periodically to confirm they remain unaffected."
    },
    {
        "cat": "⚠️ Trap · Req 5.4.1 vs. 12.6.3.1",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "'Detect & Protect Against Phishing' (Req 5.4.1)",
        "sub": "Technical Control vs. Staff Training Flip",
        "answer": "Automated technical email controls (SPF / DKIM / DMARC)",
        "note": "Staff phishing awareness training (Req 12.6.3.1) does NOT satisfy Req 5.4.1!"
    },
    {
        "cat": "⚠️ Trap · Req 6.4.2",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "Public-Facing Web Application Protection (v4.0.1)",
        "sub": "Can Manual Code Review Replace a WAF?",
        "answer": "NO — Continually active Automated WAF is MANDATORY!",
        "note": "Periodic code review or vulnerability scanning alone is no longer allowed in v4.0.1."
    },
    {
        "cat": "⚠️ Trap · Reqs 6.4.3 & 11.6.1",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "JavaScript Running in Shopper's Browser (E-Skimming)",
        "sub": "Does a Server WAF Stop Browser Script Tampering?",
        "answer": "NO — Script Inventory & Integrity (6.4.3) + Weekly Tamper (11.6.1)",
        "note": "Authorise every script, justify why it's needed, enforce SRI/CSP, and monitor HTTP headers weekly."
    },
    {
        "cat": "🛡️ Controls · Reqs 6.2.3 & 6.5.5",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Custom Code Review & Live PANs in Test Environments",
        "sub": "Secure Software Development (Req 6)",
        "answer": "Reviewed by non-author · ZERO live PANs in Dev/Test!",
        "note": "Separate Dev/Test strictly from Production, and train developers in secure coding annually (6.2.2)."
    },
    {
        "cat": "🛡️ Controls · Req 8.4.2",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Who Needs MFA to Log Into the CDE in v4.0.1?",
        "sub": "Internal Staff vs. Remote Staff",
        "answer": "ALL human workforce logins into the CDE (+ all remote access)",
        "note": "Excludes automated app IDs, single-card POI cashier terminals, and phishing-resistant FIDO2-only tokens."
    },
    {
        "cat": "🛡️ Controls · Reqs 8.2.7 & 8.6",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Third-Party Vendor IDs & Service/App Accounts",
        "sub": "Account Governance Rules",
        "answer": "Vendor IDs: OFF until needed · Service IDs: NO interactive human login",
        "note": "Monitor vendor sessions while active; ban hard-coded cleartext passwords in scripts (Req 8.6.2)."
    },
    {
        "cat": "🛡️ Controls · Req 8.2.2",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Legacy Shared Admin Account (Cannot Support Unique IDs)",
        "sub": "Mandatory Compensating Attribution",
        "answer": "Uniquely attribute every action to an individual person",
        "note": "e.g. via a personal jump-box/PAM check-out log recording who used the shared account and when."
    },
    {
        "cat": "🛡️ Controls · Reqs 10.6 & 10.7",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Clock Sync & Critical Security Control Failure Alerts",
        "sub": "Does Failure Alerting Apply to Merchants in v4.0.1?",
        "answer": "NTP Time Sync (10.6) · Failure Alerts apply to SPs (10.7.1) AND Merchants (10.7.2)!",
        "note": "Promptly detect, alert, and respond if firewalls, AV, FIM, audit logging, or access controls fail."
    },
    {
        "cat": "🛡️ Controls · Vuln Scan vs. Pen-Test",
        "tag": "controls",
        "examCategory": "Requirements",
        "front": "Vulnerability Scanning vs. Penetration Testing",
        "sub": "Req 11.3 vs. Req 11.4",
        "answer": "Scan = Quarterly automated listing · Pen-Test = Annual active exploitation",
        "note": "Pen-tests cover BOTH network and application layers internally & externally (+ after significant changes)."
    },
    {
        "cat": "⚠️ Trap · Reqs 12.8 vs. 12.9",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "Requirement 12.8 vs. Requirement 12.9",
        "sub": "Customer vs. Service Provider Mirror Pair",
        "answer": "12.8 = Customer managing TPSPs · 12.9 = TPSP written acknowledgment",
        "note": "Hiring a compliant TPSP NEVER transfers ultimate PCI responsibility away from the merchant!"
    },
    {
        "cat": "⚠️ Trap · Req 12.10.7",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "Unexpected Stray PAN Found Outside the CDE",
        "sub": "Just Quietly Delete the File?",
        "answer": "NO — Initiate Incident Response (Req 12.10.7)!",
        "note": "Check if SAD was exposed, securely delete/migrate, trace how it leaked, and fix the control gap."
    },
    {
        "cat": "⚠️ Trap · Breach Forensics",
        "tag": "traps",
        "examCategory": "Requirements",
        "front": "Suspected Live Server Breach — First Containment Step",
        "sub": "Reboot or Power Off Immediately?",
        "answer": "Isolate from network WITHOUT rebooting / powering off!",
        "note": "Rebooting wipes volatile RAM forensic evidence needed by a PCI Forensic Investigator (PFI)."
    },
    {
        "cat": "⚠️ Trap · Who Does What",
        "tag": "traps",
        "examCategory": "PCI Welcome",
        "front": "PCI SSC vs. Payment Brands & Acquirers",
        "sub": "Who Fines Merchants & Sets Compliance Levels?",
        "answer": "Brands & Acquirers enforce/fine · PCI SSC NEVER fines!",
        "note": "PCI SSC writes standards, qualifies assessors & hosts lists. Acquirers enforce merchant SAQ/AOC."
    },
    {
        "cat": "⚠️ Trap · Authorisation",
        "tag": "traps",
        "examCategory": "PCI Essentials",
        "front": "Who Approves or Declines a Card Authorisation?",
        "sub": "Authorisation ➔ Clearing ➔ Settlement",
        "answer": "The Cardholder's Issuing Bank (Issuer) ONLY!",
        "note": "Then Clearing exchanges batch records/interchange, and Settlement moves the actual funds."
    },
    {
        "cat": "🏛️ Ecosystem · Brand Programmes",
        "tag": "roles_roc",
        "examCategory": "PCI Essentials",
        "front": "4 Payment Brand Compliance Programme Names",
        "sub": "Visa · Mastercard · American Express · Discover",
        "answer": "Visa CISP · Mastercard SDP · Amex DSOP · Discover DISC",
        "note": "5 Founding Brands = Visa, MC, Amex, Discover, JCB (+ Strategic Member UnionPay)."
    },
    {
        "cat": "🏛️ Ecosystem · Scheme Models & Tiers",
        "tag": "roles_roc",
        "examCategory": "PCI Essentials",
        "front": "Open-Loop vs. Closed-Loop & Level 1 Thresholds",
        "sub": "Network Models & Typical ROC Triggers",
        "answer": "Visa/MC = 4-Party Open · Amex/Disc = 3-Party Closed · L1 >6M Merch / >300k SP",
        "note": "Any breached small merchant can be escalated to Level 1 ROC! PayFacs are Service Providers."
    },
    {
        "cat": "🏛️ Roles · PCIP vs. ISA",
        "tag": "roles_roc",
        "examCategory": "PCI Welcome",
        "front": "PCIP vs. ISA — Changing Employers",
        "sub": "Credential Portability & Audit Sign-Off",
        "answer": "PCIP = Personal & portable (no external ROCs) · ISA = Ends on leaving employer",
        "note": "Portable PCIP ≠ taking former employer's confidential CDE network diagrams (Code of Ethics!)."
    },
    {
        "cat": "🏛️ Roles · PCI Qualifications",
        "tag": "roles_roc",
        "examCategory": "PCI Welcome",
        "front": "QSA · AQSA · ASV · QIR · PFI · QPA",
        "sub": "Match Each PCI SSC Qualification",
        "answer": "QSA=ROC · AQSA=Associate · ASV=Ext Scan · QIR=POS · PFI=Forensics · QPA=PIN",
        "note": "Ethics sanctions: Written Warning, Suspension, or Revocation. Never audit controls you designed!"
    },
    {
        "cat": "🏛️ Roles · Guidance Status",
        "tag": "roles_roc",
        "examCategory": "PCI Welcome",
        "front": "PCI Information Supplements & SIG Papers",
        "sub": "Do They Override or Replace PCI DSS?",
        "answer": "NEVER — Supplemental guidance only!",
        "note": "PCI DSS requirements always take precedence over Information Supplements."
    },
    {
        "cat": "🔭 Scoping · 3 Buckets",
        "tag": "roles_roc",
        "examCategory": "PCI DSS Overview",
        "front": "3 System Buckets Always In PCI DSS Scope",
        "sub": "Plus VLAN & Scope Ownership Rule",
        "answer": "1. CDE (incl. VoIP/flat LAN) · 2. Connected-To · 3. Security-Impacting (AD/DNS/NTP/SIEM)",
        "note": "VLAN tags alone ≠ segmentation! And the entity itself (never just the QSA) confirms scope."
    },
    {
        "cat": "🔭 Scoping · Appendices A1–A3",
        "tag": "roles_roc",
        "examCategory": "PCI DSS Overview",
        "front": "PCI DSS Appendices A1 · A2 · A3",
        "sub": "Match Each Supplemental Appendix",
        "answer": "A1 = Multi-Tenant SPs · A2 = POS SSL/early TLS · A3 = DESV (6m seg test!)",
        "note": "Appendix A2 bans SSL/early TLS everywhere except legacy POS POI terminals immune to exploits."
    },
    {
        "cat": "🧰 Standards · PTS & Expiry",
        "tag": "roles_roc",
        "examCategory": "PCI Standard Overview",
        "front": "PCI PTS (POI / SRED / HSM) — When Listing Expires",
        "sub": "Do Deployed Merchant Terminals Fail Overnight?",
        "answer": "NO — Stops buying NEW units; deployed terminals stay usable",
        "note": "PTS certifies tamper-resistant hardware terminals (SRED encrypts at swipe) and HSM vaults."
    },
    {
        "cat": "🧰 Standards · PCI SSF",
        "tag": "roles_roc",
        "examCategory": "PCI Standard Overview",
        "front": "PCI Software Security Framework (SSF)",
        "sub": "2 Standards Replacing PA-DSS + Bespoke Code Exception",
        "answer": "Secure Software + Secure SLC · (Bespoke 1-merchant code = PCI DSS Req 6!)",
        "note": "SSF applies only to commercial payment software sold/licensed to multiple merchants."
    },
    {
        "cat": "🧰 Standards · MPoC",
        "tag": "roles_roc",
        "examCategory": "PCI Standard Overview",
        "front": "PCI MPoC (Mobile Payments on COTS)",
        "sub": "What Replaced SPoC & CPoC?",
        "answer": "Contactless tap + PIN entry on commercial smartphones/tablets",
        "note": "Covers modular mobile payment acceptance software & attestation services."
    },
    {
        "cat": "🧰 Standards · 3DS Core",
        "tag": "roles_roc",
        "examCategory": "PCI Standard Overview",
        "front": "PCI 3DS Core Standard — 3 Assessed Server Roles",
        "sub": "Your Missed Question #657!",
        "answer": "1. 3DS Server (3DSS) · 2. Directory Server (DS) · 3. Access Control Server (ACS)",
        "note": "Does NOT assess ordinary merchant e-commerce brochure websites!"
    },
    {
        "cat": "🧰 Standards · PCI PIN & KIF",
        "tag": "roles_roc",
        "examCategory": "PCI Standard Overview",
        "front": "Key Injection Facility (KIF) — PCI PIN Standard",
        "sub": "Assessed by a Qualified PIN Assessor (QPA)",
        "answer": "Secure, audited room loading cryptographic keys into PIN pads",
        "note": "P2PE uses DUKPT (Derived Unique Key Per Transaction) inside PTS hardware."
    },
    {
        "cat": "⚠️ Trap · Fake Vendor Claims",
        "tag": "traps",
        "examCategory": "PCI Standard Overview",
        "front": "'PCI SSC–Certified Firewall / OS / Antivirus'",
        "sub": "How to Evaluate Vendor Marketing",
        "answer": "FALSE — PCI SSC NEVER certifies general firewalls, OSs, or AV!",
        "note": "PCI SSC only lists payment-specific hardware/software/solutions (PTS, P2PE, SSF, MPoC, 3DS, TSP)."
    },
    {
        "cat": "⚠️ Trap · ROC Verdicts",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "'In Place with Remediation' vs. 'Not in Place'",
        "sub": "v4.0.1 ROC Verdict Trap",
        "answer": "BOTH control + BAU root cause 100% fixed BEFORE ROC closes!",
        "note": "A promise or action plan to fix it next month is ALWAYS 'Not in Place'!"
    },
    {
        "cat": "⚠️ Trap · N/A vs. Not Tested",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "'Not Applicable' vs. 'Not Tested'",
        "sub": "Effect on Signing a Full Compliant AOC",
        "answer": "N/A (justified) = Compliant AOC OK · Not Tested = Partial ONLY (blocks Compliant AOC!)",
        "note": "Not Applicable always requires a clear written justification of why the tech/data is absent."
    },
    {
        "cat": "📋 Reporting · AOC & Workpapers",
        "tag": "roles_roc",
        "examCategory": "Reporting Fundamentals",
        "front": "Attestation of Compliance (AOC) — Signer & 3 Outcomes",
        "sub": "Accompanies BOTH ROCs and SAQs",
        "answer": "Executive Officer signs · Compliant / Non-Compliant / Legal Exception",
        "note": "Zero percentage grades on an AOC! Part 4 holds the Action Plan for Not in Place items."
    },
    {
        "cat": "⚠️ Trap · Sampling Failure",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "10 Uniform Servers Sampled — 1 Server Fails",
        "sub": "Representative Sampling Rule",
        "answer": "Investigate BAU breakdown & remediate the ENTIRE population!",
        "note": "Assessor (never client) picks a fresh sample > 1 annually across uniform BAU populations only."
    },
    {
        "cat": "⚠️ Trap · TPSP Validation",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "2 Valid Ways a TPSP Proves PCI Compliance",
        "sub": "Does SOC 2 or ISO 27001 Count?",
        "answer": "1. Own annual SP AOC (check Part 2!) OR 2. Tested inside customer's audit",
        "note": "SOC 2 Type II and ISO 27001 certificates NEVER substitute for PCI DSS!"
    },
    {
        "cat": "⚠️ Trap · Compensating vs. Cost",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "Compensating Control (Appendices B & C)",
        "sub": "Constraint Rule & SAQ Eligibility",
        "answer": "Needs technical/business constraint (NEVER financial cost!) · Allowed on SAQs",
        "note": "Must meet original intent/rigour, go above & beyond other PCI rules, and be re-verified annually."
    },
    {
        "cat": "⚠️ Trap · Customised Approach",
        "tag": "traps",
        "examCategory": "Reporting Fundamentals",
        "front": "Customised Approach (Appendices D & E) + Two TRAs",
        "sub": "Constraint, Test Author & SAQ Ban",
        "answer": "NO constraint · QSA writes tests + 12.3.2 TRA · ROC ONLY (banned on all SAQs & 3.3.1!)",
        "note": "12.3.1 TRA = flexible Defined Approach frequencies; 12.3.2 TRA = Customised Approach (ROC only)."
    }
];

  let activeFlashcardDeck = 'core';
  let activeFlashcards = [...CORE_FLASHCARDS];

  function cleanCueFromQuestionStem(stem) {
    let s = String(stem || '').trim();
    s = s.replace(/^(?:According to|Under|In)\s+PCI\s+DSS(?:\s+v4\.0(?:\.1)?)?\s*,?\s*/i, '');
    s = s.replace(/^(?:Requirement\s+[0-9A-Za-z.]+|Appendix\s+[A-Z0-9]+)\s*,?\s*/i, '');
    s = s.replace(/\s+/g, ' ').trim();
    if (s.length > 155) {
      const qMark = s.lastIndexOf('?');
      const sentences = s.split(/(?<=[.?!])\s+/);
      if (sentences.length > 1 && sentences[sentences.length - 1].length >= 28) {
        s = sentences[sentences.length - 1];
      } else if (qMark > 60) {
        s = s.slice(0, qMark + 1);
      }
    }
    return s;
  }

  function distilQuestionToConceptCard(q, statusTag) {
    const correctIdx = (q.correct && q.correct.length) ? q.correct[0] : 0;
    const rawAns = (q.options && q.options[correctIdx]) ? String(q.options[correctIdx]) : '';
    const cleanAns = rawAns.replace(/^[A-F]\.\s*/, '').trim();
    const hook = String(q.memoryTip || q.tip || '').trim();
    const refLabel = String(q.pciReference || q.v4_ref || getQuestionExamCategory(q)).trim();

    const m = revisionMeta[q.id] || {};
    const prevWrongArr = Array.isArray(m.previousWrongAnswer) && m.previousWrongAnswer.length
      ? m.previousWrongAnswer
      : (incorrectQids.has(q.id) && Array.isArray(userAnswers[q.id]) && userAnswers[q.id].length ? userAnswers[q.id] : null);
    const trapAvoided = (prevWrongArr && q.options && q.options[prevWrongArr[0]] && prevWrongArr[0] !== correctIdx)
      ? `Trap to avoid: "${String(q.options[prevWrongArr[0]]).replace(/^[A-F]\.\s*/, '')}"`
      : '';

    return {
      key: `q-${q.id}`,
      qid: q.id,
      cat: `${statusTag} · ${getQuestionExamCategory(q)}`,
      examCategory: getQuestionExamCategory(q),
      front: cleanCueFromQuestionStem(q.question),
      sub: refLabel,
      answer: cleanAns,
      note: [hook, trapAvoided].filter(Boolean).join(' · ')
    };
  }

  function getDeckCards(deckType) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const blankSet = new Set(getUnansweredMockBlankQids());
    const failedOctSet = new Set(['PCI DSS Overview', 'SAQ Reporting', 'PCI Essentials', 'PCIP Welcome', 'PCI Welcome']);

    let base = [];
    if (deckType === 'traps_only') {
      base = CORE_FLASHCARDS.filter(c => c.tag === 'traps');
    } else if (deckType === 'numbers_only') {
      base = CORE_FLASHCARDS.filter(c => c.tag === 'numbers' || (c.front && /90-Day|Scope Confirmation/.test(c.front)));
    } else if (deckType === 'saq_data_only') {
      base = CORE_FLASHCARDS.filter(c => c.tag === 'saq_data' || /SAQ|SAD|BitLocker|Hash|RAM|VoIP|Paper/.test(c.front));
    } else if (deckType === 'failed_oct_4') {
      base = CORE_FLASHCARDS.filter(c => !c.examCategory || failedOctSet.has(c.examCategory));
    } else if (deckType === 'missed') {
      let missed = allQuestions.filter(q => (incorrectQids.has(q.id) || everIncorrectQids.has(q.id)) && !blankSet.has(q.id));
      if (!missed.length) missed = allQuestions.filter(q => incorrectQids.has(q.id) || everIncorrectQids.has(q.id));
      if (!missed.length) {
        base = [{
          key: 'empty-missed',
          cat: 'Past Mistakes Recall',
          front: 'Zero Past Mistakes Pending',
          sub: 'All clear!',
          answer: 'Switch to ⚡ All 80 Rapid Cards or ⚠️ Catch-Out Traps',
          note: 'Any concept you miss in Practice or Mock Exams automatically generates an option-free recall card here.'
        }];
      } else {
        missed.sort((a, b) => (incorrectQids.has(b.id) ? 1 : 0) - (incorrectQids.has(a.id) ? 1 : 0));
        base = missed.map(q => distilQuestionToConceptCard(q, incorrectQids.has(q.id) ? '✕ Still Wrong' : '🔄 Wrong Once, Fixed After'));
      }
    } else if (deckType === 'fixed_after_wrong') {
      const fixed = allQuestions.filter(q => !incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !blankSet.has(q.id));
      if (!fixed.length) {
        base = [{
          key: 'empty-fixed',
          cat: 'Wrong Once, Fixed After',
          front: 'No Fixed-After-Wrong Cards Yet',
          sub: 'Retention Deck',
          answer: 'Retry a missed question to populate this retention deck',
          note: 'Distils past mistakes into fast active-recall cards without multiple-choice giveaways.'
        }];
      } else {
        base = fixed.map(q => distilQuestionToConceptCard(q, '🔄 Wrong Once, Fixed After'));
      }
    } else if (deckType === 'guessed_unsure') {
      const guessed = allQuestions.filter(q => isQuestionUncertain(q));
      if (!guessed.length) {
        base = [{
          key: 'empty-guessed',
          cat: 'Guessed & Unsure Concepts',
          front: 'No Guessed or Unsure Items Flagged',
          sub: 'Confidence Deck',
          answer: 'Mark answers Guessed or Unsure during practice to add concept cards here',
          note: 'Use ⚡ All 80 Rapid Cards or ⚠️ Catch-Out Traps for instant exam-morning recall.'
        }];
      } else {
        base = guessed.map(q => {
          const m = revisionMeta[q.id] || {};
          const tag = m.confidence === 'guessed' ? '🎲 Guessed' : (m.difficult ? '🚩 Difficult' : '? Unsure');
          return distilQuestionToConceptCard(q, tag);
        });
      }
    } else if (deckType === 'priority_focus') {
      const seenQ = new Set();
      const mistakeCards = [];
      allQuestions.forEach(q => {
        if (blankSet.has(q.id)) return;
        if (incorrectQids.has(q.id)) {
          seenQ.add(q.id);
          mistakeCards.push(distilQuestionToConceptCard(q, '✕ Still Wrong'));
        }
      });
      allQuestions.forEach(q => {
        if (blankSet.has(q.id) || seenQ.has(q.id)) return;
        if (everIncorrectQids.has(q.id)) {
          seenQ.add(q.id);
          mistakeCards.push(distilQuestionToConceptCard(q, '🔄 Wrong Once, Fixed After'));
        }
      });
      allQuestions.forEach(q => {
        if (blankSet.has(q.id) || seenQ.has(q.id)) return;
        if (isQuestionUncertain(q)) {
          seenQ.add(q.id);
          mistakeCards.push(distilQuestionToConceptCard(q, '? Guessed / Unsure'));
        }
      });
      base = [...CORE_FLASHCARDS, ...mistakeCards];
    } else {
      base = [...CORE_FLASHCARDS];
    }

    const withKeys = base.map((c, idx) => Object.assign({ key: c.key || `${deckType}-${idx}-${c.front}` }, c));
    const remaining = withKeys.filter(c => !flashcardGotItKeys.has(c.key));
    return remaining.length ? remaining : withKeys;
  }

  window.markCurrentFlashcardGotIt = function() {
    if (!activeFlashcards.length) return;
    const card = activeFlashcards[flashcardIndex];
    if (card && card.key) flashcardGotItKeys.add(card.key);
    activeFlashcards = getDeckCards(activeFlashcardDeck);
    if (flashcardIndex >= activeFlashcards.length) flashcardIndex = 0;
    flashcardFlipped = false;
    renderFlashcard();
  };

  window.resetFlashcardPile = function() {
    flashcardGotItKeys.clear();
    activeFlashcards = getDeckCards(activeFlashcardDeck);
    flashcardIndex = 0;
    flashcardFlipped = false;
    renderFlashcard();
  };

  window.switchFlashcardDeck = function(deckType) {
    activeFlashcardDeck = deckType || 'core';
    const sel = document.getElementById('flashcard-deck-select');
    if (sel) sel.value = activeFlashcardDeck;
    activeFlashcards = getDeckCards(activeFlashcardDeck);
    flashcardIndex = 0;
    flashcardFlipped = false;
    renderFlashcard();
  };

  window.speakCurrentFlashcard = function() {
    if (!activeFlashcards.length) return;
    const card = activeFlashcards[flashcardIndex] || activeFlashcards[0];
    const rawText = flashcardFlipped
      ? `${card.answer || card.back || ''}. ${card.note || ''}`
      : `${card.front || ''}. ${card.sub || ''}`;
    const txt = normaliseTextForNaturalSpeech(rawText);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        const v = resolveBrowserSpeechVoice(null);
        if (v) { u.voice = v; u.lang = v.lang || 'en-GB'; }
        else u.lang = 'en-GB';
        u.rate = 1.0;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  };

  function renderFlashcard() {
    if (!activeFlashcards.length) activeFlashcards = getDeckCards(activeFlashcardDeck);
    if (flashcardIndex >= activeFlashcards.length) flashcardIndex = 0;
    const card = activeFlashcards[flashcardIndex];
    const curEl = document.getElementById('flashcard-current');
    const totEl = document.getElementById('flashcard-total');
    const badgeEl = document.getElementById('flashcard-deck-badge');
    if (curEl) curEl.textContent = flashcardIndex + 1;
    if (totEl) totEl.textContent = activeFlashcards.length;
    if (badgeEl) {
      const hiddenCount = flashcardGotItKeys.size;
      badgeEl.textContent = hiddenCount > 0
        ? `${activeFlashcards.length} Left (${hiddenCount} Got It ✓)`
        : `${activeFlashcards.length} Card${activeFlashcards.length === 1 ? '' : 's'}`;
    }

    const cardInner = document.getElementById('flashcard-inner');
    if (!cardInner) return;
    const isFixedAfter = (card.cat || '').includes('Wrong Once, Fixed After');
    const isStillWrong = (card.cat || '').includes('Still Wrong');
    const isTrap = (card.cat || '').includes('Trap');
    const pillCls = isStillWrong
      ? 'bg-rose-100 text-rose-900 border border-rose-300'
      : (isFixedAfter
        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
        : (isTrap ? 'bg-amber-100 text-amber-950 border border-amber-300' : 'bg-slate-100 text-slate-700'));

    const headlineAnswer = card.answer || card.back || '';
    const detailNote = card.note || '';
    const frontTitleSize = (card.front || '').length > 70 ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl';

    cardInner.innerHTML = `
      <div class="w-full min-h-[20rem] rounded-3xl border-2 ${flashcardFlipped ? 'bg-emerald-50/40 border-emerald-400' : 'border-slate-200 bg-white hover:border-indigo-300'} shadow-sm p-6 sm:p-9 flex flex-col justify-between cursor-pointer transition-colors">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg ${pillCls}">${card.cat || 'PCIP v4.0.1 Flashcard'}</span>
          <span class="text-xs font-bold ${flashcardFlipped ? 'text-emerald-700' : 'text-indigo-600'}">${flashcardFlipped ? 'ANSWER SIDE · Tap or Space to flip back ↩' : 'PROMPT SIDE · Tap or Space to flip ↪'}</span>
        </div>

        ${!flashcardFlipped ? `
          <div class="my-auto py-8 text-center max-w-xl mx-auto space-y-2.5">
            ${card.sub ? `<div class="text-xs font-extrabold uppercase tracking-widest text-indigo-600">${card.sub}</div>` : ''}
            <div class="${frontTitleSize} font-black text-slate-900 tracking-tight leading-snug">${card.front}</div>
            <div class="pt-2 text-xs text-slate-400 font-semibold">Say the rule or number in your head, then tap to flip</div>
          </div>
        ` : `
          <div class="my-auto py-6 text-center max-w-2xl mx-auto space-y-3.5">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-400">${card.front}</div>
            <div class="text-xl sm:text-2xl font-black text-emerald-950 bg-emerald-100/80 border border-emerald-300 rounded-2xl px-5 py-3.5 leading-snug shadow-2xs">${headlineAnswer}</div>
            ${detailNote ? `<div class="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed max-w-xl mx-auto">${detailNote}</div>` : ''}
          </div>
        `}

        <div class="text-xs text-slate-400 border-t border-slate-100 pt-3.5 flex flex-wrap items-center justify-between gap-2">
          <span>Card ${flashcardIndex + 1} of ${activeFlashcards.length}</span>
          <div class="flex flex-wrap items-center gap-2">
            ${flashcardGotItKeys.size > 0 ? `<button type="button" onclick="event.stopPropagation(); window.resetFlashcardPile();" class="px-2.5 py-1 rounded-lg font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">↺ Restore All (${flashcardGotItKeys.size})</button>` : ''}
            <button type="button" onclick="event.stopPropagation(); window.markCurrentFlashcardGotIt();" class="px-3 py-1 rounded-lg font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer" title="Remove this card from your active pile for now">✓ Got It (Remove from Pile)</button>
          </div>
        </div>
      </div>
    `;
    cardInner.onclick = () => { flashcardFlipped = !flashcardFlipped; renderFlashcard(); };
    const prevBtn = document.getElementById('flashcard-prev-btn');
    const nextBtn = document.getElementById('flashcard-next-btn');
    if (prevBtn) prevBtn.disabled = (flashcardIndex === 0);
    if (nextBtn) nextBtn.disabled = (flashcardIndex === activeFlashcards.length - 1);
  }

  const deckSelect = document.getElementById('flashcard-deck-select');
  if (deckSelect) {
    deckSelect.addEventListener('change', e => {
      window.switchFlashcardDeck(e.target.value);
    });
  }
  const fcShuffle = document.getElementById('flashcard-shuffle-btn');
  if (fcShuffle) {
    fcShuffle.addEventListener('click', () => {
      activeFlashcards = shuffleArrayCopy(activeFlashcards);
      flashcardIndex = 0;
      flashcardFlipped = false;
      renderFlashcard();
    });
  }
  const fcPrev = document.getElementById('flashcard-prev-btn');
  if (fcPrev) fcPrev.addEventListener('click', () => { if (flashcardIndex > 0) { flashcardIndex--; flashcardFlipped = false; renderFlashcard(); } });
  const fcNext = document.getElementById('flashcard-next-btn');
  if (fcNext) fcNext.addEventListener('click', () => { if (flashcardIndex < activeFlashcards.length - 1) { flashcardIndex++; flashcardFlipped = false; renderFlashcard(); } });

  // ---------------------------------------------------------------------
  // 11. CHEAT SHEET AUDIO NARRATION & LIVE ADAPTIVE WEAK-AREA NEURAL TUTOR
  // ---------------------------------------------------------------------
  let weakCheatViewMode = 'adaptive'; // 'adaptive' | 'all24'

  // Maps any of the 700 questions to its exact modular Neural HD Weak-Area Micro-Topic (1 of 24)
  function getQuestionWeakTopicId(q) {
    if (!q) return 'ov-scoping-cde';
    const ec = getQuestionExamCategory(q);
    const blob = `${q.category || ''} ${q.v4_ref || ''} ${q.question || ''}`;

    if (ec === 'PCI DSS Overview') {
      if (/\b(Customi[sz]ed|Compensating|Appendix [BCDE]|12\.3\.[12]|Targeted Risk|Defined Approach)\b/i.test(blob)) return 'ov-approaches-tra';
      if (/\b(SAD|Sensitive Authentication|CVV|CVC|PIN|Full Track|3\.3\.[123]|Service Code)\b/i.test(blob)) return 'ov-chd-vs-sad';
      if (/\b(3\.4\.[12]|3\.5\.1|mask|truncat|keyed hash|disk-level|BitLocker|removable media|index token|pad)\b/i.test(blob)) return 'ov-pan-protection';
      if (/\b(segment|VLAN|11\.4\.[56]|tokeni[sz]|P2PE|scope reduction|flat network)\b/i.test(blob)) return 'ov-segmentation-reduction';
      return 'ov-scoping-cde';
    }
    if (ec === 'SAQ Reporting') {
      if (/\b(C-VT|Virtual Terminal|SAQ P2PE|PIM|listed P2PE|End-to-End)\b/i.test(blob)) return 'saq-cvt-p2pe';
      if (/\b(SAQ B-IP|SAQ B\b|SAQ C\b|imprint|dial-out|analogue|VoIP|standalone|EPOS|POS software)\b/i.test(blob)) return 'saq-terminals-pos';
      if (/\b(SAQ A-EP|SAQ A\b|iframe|redirect|Direct Post|Pay by Link|script)\b/i.test(blob)) return 'saq-ecommerce';
      if (/\b(In Place|Not in Place|Not Applicable|ASV|11\.3\.2|Part 4|acquirer|Compensating|Customi[sz]ed)\b/i.test(blob)) return 'saq-completion-asv';
      return 'saq-disqualifiers-d';
    }
    if (ec === 'Requirements') {
      const cat = q.category || '';
      if (cat.includes('Req 1 & 2') || /\bRequirement [12]\./i.test(blob)) return 'req-1-2-network-hardening';
      if (cat.includes('Req 3 & 4') || /\bRequirement [34]\./i.test(blob)) {
        if (/\b(SAD|3\.3\.)\b/i.test(blob)) return 'ov-chd-vs-sad';
        if (/\b(3\.4\.|3\.5\.1)\b/i.test(blob)) return 'ov-pan-protection';
        return 'req-3-4-crypto-transit';
      }
      if (cat.includes('Req 5 & 6') || /\bRequirement [56]\./i.test(blob)) return 'req-5-6-malware-apps';
      if (cat.includes('Req 7 & 8') || /\bRequirement [78]\./i.test(blob)) return 'req-7-8-access-mfa';
      if (cat.includes('Req 9') || /\bRequirement 9\./i.test(blob) || /\b(CCTV|visitor|POI|skimming|shred|courier|9\.[2345])\b/i.test(blob)) return 'req-9-physical-poi';
      if (cat.includes('Req 10') || /\bRequirement 10\./i.test(blob) || /\b(10\.[234567]|NTP|audit log)\b/i.test(blob)) return 'req-10-logging-ntp';
      if (/\b(11\.[23456]|ASV|vulnerability scan|penetration test|FIM|wireless|tamper-detection)\b/i.test(blob)) return 'req-11-scans-pentest-fim';
      return 'req-12-policy-tpsp-ir';
    }
    if (ec === 'PCIP Welcome' || ec === 'PCI Welcome') {
      if (/\b(PCIP|CPE|Code of Professional|ethics|conflict of interest|Warning|Suspension|Revocation|portable|grace|retake|365)\b/i.test(blob)) return 'wel-pcip-ethics';
      return 'wel-council-assessors';
    }
    if (ec === 'PCI Essentials') {
      if (/\b(EMV|cryptogram|CVV1|iCVV|CVV2|BIN|Luhn|3-D Secure|3DS|AVS|DPAN|Apple Pay)\b/i.test(blob)) return 'ess-emv-card-tech';
      return 'ess-lifecycle-brands';
    }
    if (ec === 'PCI Standard Overview') {
      return 'std-companion-standards';
    }
    return 'rep-roc-aoc-sampling';
  }

  const FALLBACK_WEAK_TOPIC_META = {
    'ov-scoping-cde': { examCategory: 'PCI DSS Overview', title: 'CDE, Connected-To & Security-Impacting Scoping', clauses: 'Section 4 · Reqs 12.5.1–12.5.2.1', summary: 'Scope covers CDE systems (including VoIP card audio & flat networks), Connected-To systems, and Security-Impacting systems (AD, DNS, NTP, SIEM, firewalls).', trap: 'Entity owns annual (12.5.2) / 6-monthly (12.5.2.1) scope confirmation — never outsource it solely to the QSA!' },
    'saq-ecommerce': { examCategory: 'SAQ Reporting', title: 'E-Commerce SAQs: SAQ A vs SAQ A-EP vs SAQ D', clauses: 'SAQ A (r1) · SAQ A-EP · SAQ D', summary: 'TPSP redirect/iframe = SAQ A; merchant-served HTML/Direct Post straight to TPSP = SAQ A-EP; any PAN touching merchant server even in RAM = SAQ D.', trap: 'SAQ A-EP applies to e-commerce ONLY (never MOTO)!' }
  };

  function computeDynamicWeakTopics(includeAll24 = false) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const manifest = getNeuralManifest();
    const wtMap = (manifest && manifest.weakTopics) ? manifest.weakTopics : FALLBACK_WEAK_TOPIC_META;
    const topicIds = (manifest && Array.isArray(manifest.weakTopicOrder) && manifest.weakTopicOrder.length)
      ? manifest.weakTopicOrder
      : Object.keys(wtMap);

    // Bucket questions by weak topic
    const buckets = {};
    topicIds.forEach(tid => {
      buckets[tid] = {
        id: tid,
        meta: wtMap[tid] || { id: tid, examCategory: 'PCI DSS Overview', title: tid, clauses: 'PCI DSS v4.0.1', summary: '', trap: '' },
        allQs: [],
        wrongQs: [],
        fixedWrongQs: [],
        uncertainQs: [],
        attempted: 0,
        correct: 0
      };
    });

    allQuestions.forEach(q => {
      const tid = getQuestionWeakTopicId(q);
      const b = buckets[tid];
      if (!b) return;
      b.allQs.push(q);
      const ans = userAnswers[q.id];
      const m = revisionMeta[q.id];
      const isMockBlank = completedQids.has(q.id) && Array.isArray(ans) && ans.length === 0
        && (!m || ((m.correctCount || 0) === 0 && (!Array.isArray(m.lastAnswer) || m.lastAnswer.length === 0) && !m.confidence && !m.difficult));
      const isComp = completedQids.has(q.id) && !isMockBlank;
      const isWr = incorrectQids.has(q.id) && !isMockBlank;
      const isFixedWr = !incorrectQids.has(q.id) && everIncorrectQids.has(q.id) && !isMockBlank;
      const isUnc = !!(m && (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure'));
      if (isComp) {
        b.attempted++;
        if (!isWr) b.correct++;
      }
      if (isWr) b.wrongQs.push(q);
      else if (isFixedWr) b.fixedWrongQs.push(q);
      else if (isUnc) b.uncertainQs.push(q);
    });

    const prevBaselineBoost = {
      'PCIP Welcome': 38,        // 33% on 29 Dec (-33% drop — Critical)
      'PCI Welcome': 38,         // Manifest alias for PCIP Welcome
      'PCI DSS Overview': 36,    // 50% on 29 Dec (Stuck — Critical)
      'SAQ Reporting': 34,       // 57% on 29 Dec (Stuck — Critical)
      'PCI Essentials': 28,      // 60% on 29 Dec (-20% drop — Critical)
      'Requirements': 10,        // 77% on 29 Dec (+17% passed — Light Maint.)
      'PCI Standard Overview': 0,// 80%
      'Reporting Fundamentals': 0// 100%
    };

    const evaluated = topicIds.map(tid => {
      const b = buckets[tid];
      const accPct = b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : null;
      const isMastered = (b.attempted >= 3 && accPct !== null && accPct >= 85 && b.wrongQs.length === 0 && b.fixedWrongQs.length === 0 && b.uncertainQs.length === 0);

      let score = 0;
      const reasons = [];

      if (b.wrongQs.length > 0) {
        score += b.wrongQs.length * 100;
        reasons.push(`${b.wrongQs.length} Active Wrong`);
      }
      if (b.fixedWrongQs.length > 0) {
        score += b.fixedWrongQs.length * 65;
        reasons.push(`${b.fixedWrongQs.length} Fixed-After-Wrong (Re-Verify)`);
      }
      if (b.uncertainQs.length > 0) {
        score += b.uncertainQs.length * 55;
        reasons.push(`${b.uncertainQs.length} Guessed/Unsure`);
      }
      if (b.attempted >= 2 && accPct !== null && accPct < 80) {
        score += (85 - accPct);
        reasons.push(`Topic Accuracy: ${accPct}%`);
      }

      const catDef = OFFICIAL_CATEGORY_MAP[b.meta.examCategory];
      const catStats = catDef ? getOfficialCategoryStats(catDef.id) : null;
      const catMastered = catStats && catStats.attempted >= 5 && catStats.accPct !== null && catStats.accPct >= 85;
      const baseBoost = prevBaselineBoost[b.meta.examCategory] || 0;
      if (!isMastered && !catMastered && baseBoost > 0) {
        score += baseBoost;
        if (!reasons.length && catDef) {
          reasons.push(`23 Oct Exam Baseline: ${catDef.prevExamPct}%`);
        }
      }

      return {
        ...b,
        accPct,
        isMastered,
        urgencyScore: score,
        reasonBadge: reasons.length ? reasons.join(' · ') : (isMastered ? `Mastered (${accPct}%)` : 'Maintenance Reference')
      };
    });

    if (includeAll24) {
      return evaluated;
    }

    const activeWeak = evaluated
      .filter(item => item.urgencyScore > 0 && !item.isMastered)
      .sort((a, b) => b.urgencyScore - a.urgencyScore);

    // Always surface your top priority focus modules (up to 10 live weak micro-topics, or top 4 maintenance topics if all 24 are mastered!)
    if (activeWeak.length > 0) {
      return activeWeak.slice(0, 10);
    }
    return evaluated.slice(0, 6);
  }

  window.setWeakCheatViewMode = function(mode) {
    weakCheatViewMode = (mode === 'all24') ? 'all24' : 'adaptive';
    const b1 = document.getElementById('weak-view-adaptive-btn');
    const b2 = document.getElementById('weak-view-all24-btn');
    if (b1 && b2) {
      if (weakCheatViewMode === 'adaptive') {
        b1.className = 'px-3 py-1.5 rounded-lg font-bold bg-white text-slate-900 cursor-pointer';
        b2.className = 'px-3 py-1.5 rounded-lg font-bold text-slate-200 hover:text-white cursor-pointer';
      } else {
        b2.className = 'px-3 py-1.5 rounded-lg font-bold bg-white text-slate-900 cursor-pointer';
        b1.className = 'px-3 py-1.5 rounded-lg font-bold text-slate-200 hover:text-white cursor-pointer';
      }
    }
    window.renderCheatsheetWeakAreas();
  };

  window.playWeakTopicAudio = function(topicId) {
    if (ttsSectionSelect) ttsSectionSelect.value = 'dynamic-weak';
    ttsIsPaused = false;
    startAudioNarration(`weak:${topicId}`);
  };

  window.practiseWeakMicroTopic = function(topicId) {
    const matching = allQuestions.filter(q => getQuestionWeakTopicId(q) === topicId);
    if (!matching.length) return;
    const used = new Set();
    const picked = selectPrioritisedQuestionsFromPool(matching, Math.min(10, matching.length), used, 'weak');
    const manifest = getNeuralManifest();
    const title = (manifest && manifest.weakTopics && manifest.weakTopics[topicId] && manifest.weakTopics[topicId].title) || topicId;
    startStructuredSession('weak', `Targeted Weak-Topic Drill: ${title}`, `${picked.length} prioritised questions mapped to this weak micro-topic`, picked);
  };

  window.renderCheatsheetWeakAreas = function() {
    const container = document.getElementById('cheatsheet-weak-areas-container');
    const badge = document.getElementById('cheatsheet-weak-count-badge');
    const drillBtn = document.getElementById('cheatsheet-jump-practice-btn');
    const clearBtn = document.getElementById('cheatsheet-clear-weak-btn');
    const playWeakBtn = document.getElementById('cheatsheet-play-weak-audio-btn');
    if (!container) return;

    const liveQueue = computeDynamicWeakTopics(false);
    const displayTopics = (weakCheatViewMode === 'all24') ? computeDynamicWeakTopics(true) : liveQueue;
    const weakQs = allQuestions.filter(q => incorrectQids.has(q.id) || everIncorrectQids.has(q.id));

    if (badge) {
      badge.textContent = `${liveQueue.length} Priority Weak Modules · ${incorrectQids.size} Active Wrong`;
    }
    if (playWeakBtn) {
      playWeakBtn.onclick = () => {
        if (ttsSectionSelect) ttsSectionSelect.value = 'dynamic-weak';
        ttsIsPaused = false;
        startAudioNarration('dynamic-weak');
      };
    }
    if (drillBtn) drillBtn.onclick = () => window.openRemediationDrill('all');
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (!weakQs.length) return;
        if (confirm('Mark all active wrong-history questions as understood (scheduled for 72h spaced-repetition retest)?')) {
          weakQs.forEach(q => window.markQuestionUnderstood(q.id));
          window.renderCheatsheetWeakAreas();
        }
      };
    }

    container.innerHTML = displayTopics.map((item, idx) => {
      const flaggedItems = [...item.wrongQs, ...(item.fixedWrongQs || []), ...item.uncertainQs].slice(0, 5);
      const hasLiveErrors = item.wrongQs.length > 0 || (item.fixedWrongQs && item.fixedWrongQs.length > 0) || item.uncertainQs.length > 0;
      const badgeTone = item.wrongQs.length > 0
        ? 'bg-rose-100 text-rose-900 border-rose-300'
        : (item.uncertainQs.length > 0 ? 'bg-amber-100 text-amber-900 border-amber-300' : (item.isMastered ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-indigo-50 text-indigo-900 border-indigo-200'));

      return `
        <div data-audio-seg="weak-card-${item.id}" class="p-5 bg-white rounded-3xl border border-slate-200 shadow-2xs space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full font-extrabold text-[11px] bg-slate-900 text-white">#${idx + 1} · ${item.meta.examCategory}</span>
                <span class="px-2.5 py-0.5 rounded-full font-bold text-[11px] border ${badgeTone}">${item.reasonBadge}</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[11px]">${item.meta.clauses || ''}</span>
              </div>
              <h4 class="text-sm sm:text-base font-black text-slate-900">${item.meta.title}</h4>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="window.playWeakTopicAudio('${item.id}')" class="px-3 py-1.5 rounded-xl font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer">
                🔊 Listen (Neural HD)
              </button>
              <button type="button" onclick="window.practiseWeakMicroTopic('${item.id}')" class="px-3 py-1.5 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer">
                🎯 Practise (${item.allQs.length} Qs)
              </button>
            </div>
          </div>

          <p class="text-slate-700 leading-relaxed">${item.meta.summary || ''}</p>
          ${item.meta.trap ? `
            <div class="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 leading-relaxed">
              <strong class="text-rose-800">⚠️ Key Exam Trap:</strong> ${item.meta.trap}
            </div>
          ` : ''}

          ${hasLiveErrors ? `
            <div class="pt-2 border-t border-slate-100 space-y-2">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 block">Your Active Missed / Uncertain Questions in This Micro-Topic:</span>
              ${flaggedItems.map(q => {
                const letters = ['A', 'B', 'C', 'D'];
                const corr = q.correct.map(i => `${letters[i]}. ${q.options[i]}`).join(' | ');
                return `
                  <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-extrabold text-slate-800">Q#${q.id} ${incorrectQids.has(q.id) ? '· ✕ Still Wrong' : (everIncorrectQids.has(q.id) ? '· 🔄 Wrong Once, Fixed After (Re-Verify!)' : '· ? Guessed/Unsure')}</span>
                      <button type="button" onclick="window.drillSingleQuestion(${q.id})" class="px-2.5 py-1 rounded-lg font-bold bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 cursor-pointer">🔁 Retry</button>
                    </div>
                    <p class="font-bold text-slate-900">${q.question}</p>
                    <p class="text-emerald-800 font-semibold"><strong>Correct:</strong> ${corr}</p>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  };

  // Studio British Neural HD Audio Engine + Web Speech Fallback
  let ttsChunks = []; // [{ text: string, el: HTMLElement|null, pauseAfterMs: number }]
  let ttsChunkIndex = 0;
  let ttsIsSpeaking = false;
  let ttsIsPaused = false;
  let ttsSessionToken = 0;
  let ttsActiveUtterance = null;
  let ttsGapTimer = null;
  let ttsWatchdogTimer = null;
  let ttsHighlightedEl = null;
  let ttsAvailableVoices = [];
  let ttsFailedVoiceUris = new Set();

  // Studio Neural HTML5 <audio> state
  let neuralAudio = null;
  let neuralPlaylist = []; // array of sectionIds
  let neuralPlaylistIdx = 0;
  let neuralActiveVoiceKey = 'hollie';
  let neuralActiveCueIdx = 0;
  let activeAudioEngine = 'neural'; // 'neural' | 'browser'

  const ttsSectionSelect = document.getElementById('tts-section-select');
  const ttsVoiceSelect = document.getElementById('tts-voice-select');
  const ttsSpeedSelect = document.getElementById('tts-speed-select');
  const ttsPrevSectionBtn = document.getElementById('tts-prev-section-btn');
  const ttsPrevBtn = document.getElementById('tts-prev-btn');
  const ttsPlayBtn = document.getElementById('tts-play-btn');
  const ttsPauseBtn = document.getElementById('tts-pause-btn');
  const ttsNextBtn = document.getElementById('tts-next-btn');
  const ttsNextSectionBtn = document.getElementById('tts-next-section-btn');
  const ttsStopBtn = document.getElementById('tts-stop-btn');
  const ttsStatusText = document.getElementById('tts-status-text');
  const ttsProgressContainer = document.getElementById('tts-progress-container');
  const ttsProgressBar = document.getElementById('tts-progress-bar');
  const ttsStickyBar = document.getElementById('tts-sticky-bar');
  const ttsFilterSectionsBtn = document.getElementById('tts-filter-sections-btn');
  const ttsSectionFilterPanel = document.getElementById('tts-section-filter-panel');
  const ttsSectionFilterPills = document.getElementById('tts-section-filter-pills');
  const ttsIncludedCountEl = document.getElementById('tts-included-count');

  const AUDIO_PREF_KEY = 'pcip_audio_narrator_v52';
  const SKIPPED_SECTIONS_KEY = 'pcip_tts_skipped_sections';

  const CHEAT_SECTION_META = [
    { id: 'cheat-catch-out-traps', shortLabel: '⚠️ Catch-Outs', weakDefault: true },
    { id: 'cheat-calm-focus', shortLabel: '🌙 Calm Tutor', weakDefault: true },
    { id: 'cheat-exam-cram', shortLabel: '🔥 Exam Cram', weakDefault: true },
    { id: 'cheat-quick-telltales', shortLabel: '⚡ Quick Clues', weakDefault: true },
    { id: 'cheat-12-requirements', shortLabel: 'A. 12 Reqs', weakDefault: true },
    { id: 'cheat-table-frequencies', shortLabel: 'B. Frequencies', weakDefault: true },
    { id: 'cheat-saq-decision', shortLabel: 'C. SAQs', weakDefault: true },
    { id: 'cheat-chd-vs-sad', shortLabel: 'D. CHD & SAD', weakDefault: true },
    { id: 'cheat-ecosystem-roles', shortLabel: 'E. Ecosystem', weakDefault: false },
    { id: 'cheat-top-traps', shortLabel: 'F. Exam Traps', weakDefault: true },
    { id: 'cheat-scoping-segmentation', shortLabel: 'G. Scoping', weakDefault: true },
    { id: 'cheat-reporting-roc-aoc', shortLabel: 'H. ROC & AOC', weakDefault: false },
    { id: 'cheat-payment-lifecycle-brands', shortLabel: 'I. Flow & CPEs', weakDefault: false },
    { id: 'cheat-v401-changes', shortLabel: 'J. v4.0.1 New', weakDefault: true }
  ];

  let ttsSkippedSections = new Set();
  try {
    const rawSkipped = JSON.parse(localStorage.getItem(SKIPPED_SECTIONS_KEY) || '[]');
    if (Array.isArray(rawSkipped)) rawSkipped.forEach(s => ttsSkippedSections.add(String(s)));
  } catch (_) {}

  function saveSkippedSections() {
    try {
      localStorage.setItem(SKIPPED_SECTIONS_KEY, JSON.stringify(Array.from(ttsSkippedSections)));
    } catch (_) {}
  }

  // Keep the Studio Neural Audio Tutor bar pinned cleanly right below the top header on scroll at every screen width!
  function syncStickyAudioBarOffset() {
    const hdr = document.getElementById('app-top-header');
    if (!hdr || typeof hdr.getBoundingClientRect !== 'function') return;
    const hdrH = Math.ceil(hdr.getBoundingClientRect().height || 0);
    const barH = (ttsStickyBar && typeof ttsStickyBar.getBoundingClientRect === 'function')
      ? Math.ceil(ttsStickyBar.getBoundingClientRect().height || 86)
      : 86;
    if (hdrH > 20 && document.documentElement && document.documentElement.style && typeof document.documentElement.style.setProperty === 'function') {
      document.documentElement.style.setProperty('--tts-sticky-top', `${hdrH + 8}px`);
      document.documentElement.style.setProperty('--cheat-scroll-margin', `${hdrH + barH + 20}px`);
    }
  }
  syncStickyAudioBarOffset();
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', syncStickyAudioBarOffset);
  }
  if (typeof ResizeObserver !== 'undefined') {
    const hdrEl = document.getElementById('app-top-header');
    if (hdrEl) {
      try { new ResizeObserver(() => syncStickyAudioBarOffset()).observe(hdrEl); } catch (_) {}
    }
  }

  function getIncludedCheatSectionOrder() {
    const manifest = getNeuralManifest();
    const baseOrder = (manifest && Array.isArray(manifest.sectionOrder) && manifest.sectionOrder.length)
      ? manifest.sectionOrder
      : CHEAT_SECTION_META.map(s => s.id);
    const included = baseOrder.filter(sid => !ttsSkippedSections.has(sid));
    return included.length > 0 ? included : [...baseOrder];
  }

  function renderTtsSectionFilterPills() {
    const total = CHEAT_SECTION_META.length;
    const includedCount = CHEAT_SECTION_META.filter(s => !ttsSkippedSections.has(s.id)).length;
    if (ttsIncludedCountEl) {
      ttsIncludedCountEl.textContent = `${includedCount}/${total}`;
    }
    if (ttsSectionFilterPills) {
      ttsSectionFilterPills.innerHTML = CHEAT_SECTION_META.map(sec => {
        const isSkipped = ttsSkippedSections.has(sec.id);
        const cls = isSkipped
          ? 'bg-slate-100 text-slate-400 border-slate-200 line-through hover:bg-slate-200'
          : 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100';
        return `
          <button type="button" onclick="window.toggleTtsSkipSection('${sec.id}')" class="px-2.5 py-1 rounded-lg border font-bold text-[11px] transition cursor-pointer ${cls}" title="${isSkipped ? 'Skipped in Listen All — click to include' : 'Included in Listen All — click to skip'}">
            ${isSkipped ? '⏭' : '✓'} ${sec.shortLabel}
          </button>
        `;
      }).join('');
    }
    // Also update inline per-section "In Listen All / Skipped" toggle buttons on each Cheat Sheet card header
    document.querySelectorAll('.section-skip-toggle-btn').forEach(btn => {
      const sid = btn.getAttribute('data-sec');
      const isSkipped = ttsSkippedSections.has(sid);
      btn.textContent = isSkipped ? '⏭ Skipped in All' : '✓ In Listen All';
      btn.className = isSkipped
        ? 'section-skip-toggle-btn text-[11px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg cursor-pointer'
        : 'section-skip-toggle-btn text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg cursor-pointer';
    });
    syncStickyAudioBarOffset();
  }

  window.toggleTtsSkipSection = function(sectionId) {
    if (!sectionId) return;
    if (ttsSkippedSections.has(sectionId)) {
      ttsSkippedSections.delete(sectionId);
    } else {
      // Always keep at least 1 section active in Listen All
      const remaining = CHEAT_SECTION_META.filter(s => !ttsSkippedSections.has(s.id) && s.id !== sectionId);
      if (!remaining.length) {
        alert('Keep at least one Cheat Sheet section enabled for Listen All.');
        return;
      }
      ttsSkippedSections.add(sectionId);
    }
    saveSkippedSections();
    renderTtsSectionFilterPills();

    // If currently playing "Entire Cheat Sheet" (all), dynamically update the active playlist — and immediately skip forward if user just skipped the section currently speaking!
    if ((ttsIsSpeaking || ttsIsPaused) && activeAudioEngine === 'neural' && ttsSectionSelect && ttsSectionSelect.value === 'all') {
      const curSid = neuralPlaylist[neuralPlaylistIdx];
      const newOrder = getIncludedCheatSectionOrder();
      if (ttsSkippedSections.has(curSid)) {
        // Find next included section after curSid in full order
        const fullOrder = CHEAT_SECTION_META.map(s => s.id);
        const oldPos = fullOrder.indexOf(curSid);
        let nextSid = newOrder[0];
        for (let i = oldPos + 1; i < fullOrder.length; i++) {
          if (!ttsSkippedSections.has(fullOrder[i])) {
            nextSid = fullOrder[i];
            break;
          }
        }
        neuralPlaylist = newOrder;
        neuralPlaylistIdx = Math.max(0, newOrder.indexOf(nextSid));
        neuralActiveCueIdx = 0;
        ttsSessionToken++;
        const wasPaused = ttsIsPaused;
        ttsIsPaused = false;
        playCurrentNeuralSection(ttsSessionToken, 0, null);
        if (wasPaused) pauseAudioNarration();
      } else {
        neuralPlaylist = newOrder;
        neuralPlaylistIdx = Math.max(0, newOrder.indexOf(curSid));
      }
    }
  };

  window.setTtsSectionPreset = function(preset) {
    ttsSkippedSections.clear();
    if (preset === 'weak-focus') {
      CHEAT_SECTION_META.forEach(s => {
        if (!s.weakDefault) ttsSkippedSections.add(s.id);
      });
    }
    saveSkippedSections();
    renderTtsSectionFilterPills();
    if ((ttsIsSpeaking || ttsIsPaused) && ttsSectionSelect && ttsSectionSelect.value === 'all') {
      ttsIsPaused = false;
      startAudioNarration('all');
    }
  };

  if (ttsFilterSectionsBtn && ttsSectionFilterPanel) {
    ttsFilterSectionsBtn.addEventListener('click', () => {
      ttsSectionFilterPanel.classList.toggle('hidden');
      renderTtsSectionFilterPills();
    });
  }
  const NOVELTY_OR_ROBOTIC_VOICE_RE = /\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Junior|Organ|Princess|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Compact|Eloquence|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|espeak)\b/i;

  function getNeuralManifest() {
    return (typeof window !== 'undefined' && window.PCIP_CHEAT_AUDIO_MANIFEST) ? window.PCIP_CHEAT_AUDIO_MANIFEST : null;
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function findElementBySegId(segId) {
    if (!segId || !document.querySelectorAll) return null;
    if (typeof document.querySelector === 'function') {
      return document.querySelector(`[data-audio-seg="${segId}"]`);
    }
    const all = document.querySelectorAll('[data-audio-seg]') || [];
    for (let i = 0; i < all.length; i++) {
      if (all[i].getAttribute && all[i].getAttribute('data-audio-seg') === segId) return all[i];
    }
    return null;
  }

  function scoreSpeechVoice(v) {
    if (!v || !v.lang) return -999;
    if (!/^en([-_]|$)/i.test(v.lang)) return -500;
    if (NOVELTY_OR_ROBOTIC_VOICE_RE.test(v.name || '') || NOVELTY_OR_ROBOTIC_VOICE_RE.test(v.voiceURI || '')) {
      return -400;
    }
    if (ttsFailedVoiceUris.has(v.voiceURI)) return -300;

    let score = 0;
    const name = `${v.name || ''} ${v.voiceURI || ''}`;
    const lang = v.lang || '';

    if (/^en[-_]GB/i.test(lang) || /\b(UK|United Kingdom|British)\b/i.test(name)) {
      score += 55;
    } else if (/^en[-_](IE|AU|NZ|ZA)/i.test(lang)) {
      score += 28;
    } else if (/^en[-_]US/i.test(lang)) {
      score += 15;
    }

    if (/\b(Natural|Neural|Premium)\b/i.test(name)) {
      score += 65;
    } else if (/\b(Enhanced|Siri|Online)\b/i.test(name) || /Google UK English/i.test(name)) {
      score += 50;
    }

    if (/\b(Sonia|Ryan|Libby|Maisie|Serena|Daniel|Kate|Oliver|Stephanie|Jamie|Martha|Arthur|Hollie)\b/i.test(name)) {
      score += 24;
    }

    if (v.localService) score += 10;
    return score;
  }

  function populateNarratorSelector() {
    if (!ttsVoiceSelect) return;
    const manifest = getNeuralManifest();
    const savedPref = localStorage.getItem(AUDIO_PREF_KEY) || 'neural:hollie';
    ttsVoiceSelect.innerHTML = '';

    // 1. Primary Studio British Neural HD Voices (real human-grade neural MP3 audio)
    if (manifest && manifest.voices) {
      Object.keys(manifest.voices).forEach(vid => {
        const opt = document.createElement('option');
        opt.value = `neural:${vid}`;
        opt.textContent = manifest.voices[vid].label || `🎙️ Studio UK (${vid})`;
        ttsVoiceSelect.appendChild(opt);
      });
    } else {
      const hOpt = document.createElement('option');
      hOpt.value = 'neural:hollie';
      hOpt.textContent = '🎙️ Hollie — Studio British Female (Neural HD)';
      ttsVoiceSelect.appendChild(hOpt);

      const oOpt = document.createElement('option');
      oOpt.value = 'neural:oliver';
      oOpt.textContent = '🎙️ Oliver — Studio British Male (Neural HD)';
      ttsVoiceSelect.appendChild(oOpt);
    }

    // 2. Optional Browser Speech Synthesis voices (fallback / dynamic notes)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.speechSynthesis.getVoices === 'function') {
      const rawVoices = window.speechSynthesis.getVoices() || [];
      const ranked = rawVoices
        .map(v => ({ voice: v, score: scoreSpeechVoice(v) }))
        .filter(item => item.score > -200)
        .sort((a, b) => b.score - a.score);
      ttsAvailableVoices = ranked.map(r => r.voice);

      ttsAvailableVoices.slice(0, 8).forEach(v => {
        const opt = document.createElement('option');
        opt.value = `browser:${v.voiceURI}`;
        opt.textContent = `🖥️ Browser TTS: ${v.name} [${v.lang}]`;
        ttsVoiceSelect.appendChild(opt);
      });
    }

    const validValues = Array.from(ttsVoiceSelect.options).map(o => o.value);
    ttsVoiceSelect.value = validValues.includes(savedPref) ? savedPref : (validValues[0] || 'neural:hollie');
  }

  function getSelectedNarratorDescriptor() {
    const val = (ttsVoiceSelect && ttsVoiceSelect.value) || localStorage.getItem(AUDIO_PREF_KEY) || 'neural:hollie';
    if (val.startsWith('neural:')) {
      return { engine: 'neural', voiceKey: val.slice('neural:'.length) || 'hollie' };
    }
    const uri = val.startsWith('browser:') ? val.slice('browser:'.length) : val;
    return { engine: 'browser', voiceUri: uri };
  }

  function resolveBrowserSpeechVoice(preferredUri) {
    if (!ttsAvailableVoices.length) populateNarratorSelector();
    if (!ttsAvailableVoices.length) return null;
    if (preferredUri && preferredUri !== 'auto') {
      const match = ttsAvailableVoices.find(v => v.voiceURI === preferredUri && !ttsFailedVoiceUris.has(v.voiceURI));
      if (match) return match;
    }
    return ttsAvailableVoices.find(v => !ttsFailedVoiceUris.has(v.voiceURI)) || ttsAvailableVoices[0] || null;
  }

  populateNarratorSelector();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', populateNarratorSelector);
    } else {
      window.speechSynthesis.onvoiceschanged = populateNarratorSelector;
    }
  }

  function updateReadyStatusLabel() {
    if (!ttsStatusText || ttsIsSpeaking || ttsIsPaused) return;
    const desc = getSelectedNarratorDescriptor();
    const manifest = getNeuralManifest();
    if (desc.engine === 'neural' && manifest && manifest.voices && manifest.voices[desc.voiceKey]) {
      ttsStatusText.textContent = `Ready · ${manifest.voices[desc.voiceKey].label.replace(/^🎙️\s*/, '')}`;
    } else {
      const bv = resolveBrowserSpeechVoice(desc.voiceUri);
      ttsStatusText.textContent = bv ? `Ready · Browser TTS (${bv.name})` : 'Ready · Studio UK Neural HD';
    }
  }
  updateReadyStatusLabel();

  // Convert technical symbols, abbreviations, bullets, and emojis into smooth spoken British English (for fallback TTS)
  function normaliseTextForNaturalSpeech(raw) {
    if (!raw) return '';
    let s = String(raw);
    s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');
    s = s.replace(/[•▪◦▸▶⏸⏹⏮⏭✓✕✔✘⬜★☆→←↔]/g, ' ');
    s = s.replace(/^\s*([A-Z]|\d{1,2})\.\s+/gm, '$1: ');
    s = s.replace(/\be\.g\.\s*,?\s*/gi, 'for example, ');
    s = s.replace(/\bi\.e\.\s*,?\s*/gi, 'that is, ');
    s = s.replace(/\betc\.(?=\s+[a-z])/gi, 'et cetera,');
    s = s.replace(/\bvs\.?\b/gi, 'versus');
    s = s.replace(/\bReqs\.?\s+(?=\d)/gi, 'Requirements ');
    s = s.replace(/\bReq\.?\s+(?=\d)/gi, 'Requirement ');
    s = s.replace(/\bv(\d+\.\d+(?:\.\d+)?)\b/g, 'version $1');
    s = s.replace(/\bmins?\b/gi, 'minutes');
    s = s.replace(/\b12m\/3m\b/gi, '12 months total with 3 months immediately available');
    s = s.replace(/\b6m\/12m\b/gi, '6 months or 12 months');
    s = s.replace(/\b15m\b/g, '15 minutes');
    s = s.replace(/\b90d\b/g, '90 days');
    s = s.replace(/\b3m\b/g, '3 months');
    s = s.replace(/\b12m\b/g, '12 months');
    s = s.replace(/CVSS\s*(?:≥|>=)\s*(\d+(?:\.\d+)?)/gi, 'CVSS of $1 or higher');
    s = s.replace(/CVSS\s*<\s*(\d+(?:\.\d+)?)/gi, 'CVSS below $1');
    s = s.replace(/(?:≥|>=)\s*(\d+)/g, 'at least $1');
    s = s.replace(/(?:≤|<=)\s*(\d+)/g, 'at most $1');
    s = s.replace(/<\s*(\d+)/g, 'under $1');
    s = s.replace(/\bAppendix\s+([A-E])\/([A-E])\b/gi, 'Appendices $1 and $2');
    s = s.replace(/\bCHD\/SAD\b/g, 'CHD or S-A-D');
    s = s.replace(/\bSSL\/early TLS\b/gi, 'SSL or early TLS');
    s = s.replace(/\bAES-128\/256\b/gi, 'AES 128 or 256');
    s = s.replace(/\bTLS\s*1\.2\/1\.3\b/gi, 'TLS 1.2 or 1.3');
    s = s.replace(/\bno-Wi-Fi\b/gi, 'no wireless');
    s = s.replace(/\b(ARE|ONLY|ONE|NO|IS|ALL|ANY|NOT|BOTH|MUST|NEVER|KEYED|BEFORE|DAILY|DOES|STILL|ZERO|ISSUER|AUTHENTICATED|AUTOMATED|MANDATORY)\b/g, m => m.toLowerCase());
    s = s.replace(/\bPTS\b/g, 'P-T-S');
    s = s.replace(/\bSAD\b/g, 'S-A-D');
    s = s.replace(/\bM-P-o-C\b|\bM-PoC\b|\bMPoC\b/g, 'M-P-O-C');
    s = s.replace(/\bPINs\b/g, 'pins');
    s = s.replace(/\bPIN\b/g, 'pin');
    s = s.replace(/\biframes\b/gi, 'i-frames');
    s = s.replace(/\biframe\b/gi, 'i-frame');
    s = s.replace(/\bDMARC\b/g, 'dee-mark');
    s = s.replace(/\bDKIM\b/g, 'dee-kim');
    s = s.replace(/\bVLANs\b/g, 'V-lans');
    s = s.replace(/\bVLAN\b/g, 'V-lan');
    s = s.replace(/\bVoIP\b/g, 'voice over I-P');
    s = s.replace(/\blevy\b/gi, 'impose');
    s = s.replace(/\ba\s+(?:R-O-C|ROC)\b/g, 'an R-O-C');
    s = s.replace(/\ba\s+(?:S-A-Q|SAQ)\b/g, 'an SAQ');
    s = s.replace(/\bROCs\b/g, 'R-O-Cs');
    s = s.replace(/\bROC\b/g, 'R-O-C');
    s = s.replace(/([A-Za-z]{3,})\/([A-Za-z]{3,})\/([A-Za-z]{3,})/g, '$1, $2, and $3');
    s = s.replace(/([A-Za-z]{3,})\/([A-Za-z]{3,})/g, '$1 or $2');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function splitIntoBreathPhrases(cleanText, baseEl, endPauseMs = 240) {
    if (!cleanText || cleanText.length < 2) return [];
    const rawSentences = cleanText
      .split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/)
      .map(part => part.trim())
      .filter(Boolean);

    const out = [];
    const MAX_LEN = 175;

    rawSentences.forEach((sent, sIdx) => {
      const isLastInBlock = (sIdx === rawSentences.length - 1);
      if (sent.length <= MAX_LEN) {
        out.push({ text: sent, el: baseEl, pauseAfterMs: isLastInBlock ? endPauseMs : 120 });
        return;
      }
      const clauses = sent.split(/(?<=[;])\s+|(?<=[^A-Z0-9\s]{2,}:)\s+|\s+—\s+|(?<=,)\s+(?=(?:and|or|but|whereas|while|so|which|where|unless|including|provided)\b)/i);
      let buffer = '';
      const pushOrSplitLongClause = (txt, pauseMs) => {
        let rem = txt.trim();
        while (rem.length > 210) {
          let cut = rem.lastIndexOf(', ', 185);
          if (cut < 60) cut = rem.lastIndexOf(' ', 185);
          if (cut < 40) break;
          out.push({ text: rem.slice(0, cut + 1).trim(), el: baseEl, pauseAfterMs: 90 });
          rem = rem.slice(cut + 1).trim();
        }
        if (rem) out.push({ text: rem, el: baseEl, pauseAfterMs: pauseMs });
      };

      clauses.forEach(cl => {
        const piece = cl.trim();
        if (!piece) return;
        if (!buffer) {
          buffer = piece;
        } else if ((buffer.length + 1 + piece.length) <= MAX_LEN || buffer.length < 28) {
          buffer += ' ' + piece;
        } else {
          pushOrSplitLongClause(buffer, 95);
          buffer = piece;
        }
      });

      if (buffer) pushOrSplitLongClause(buffer, isLastInBlock ? endPauseMs : 120);
    });
    return out;
  }

  function buildSpeechQueueFromDom(targetId) {
    const sections = [];
    if (!targetId || targetId === 'all') {
      const allSec = document.querySelectorAll('#view-cheatsheet .cheat-section');
      if (allSec && allSec.length) {
        allSec.forEach(sec => {
          if (!sec.id || !ttsSkippedSections.has(sec.id)) sections.push(sec);
        });
      }
      if (!sections.length) {
        const fallbackRoot = document.getElementById('view-cheatsheet');
        if (fallbackRoot) sections.push(fallbackRoot);
      }
    } else {
      const single = document.getElementById(targetId);
      if (single) sections.push(single);
    }

    const queue = [];
    sections.forEach(sec => {
      const blocks = sec.querySelectorAll
        ? sec.querySelectorAll('h3, h4, p, li, tbody tr, div.border-rose-200')
        : [];
      if (!blocks || !blocks.length) {
        const fallbackTxt = normaliseTextForNaturalSpeech(sec.innerText || sec.textContent || '');
        queue.push(...splitIntoBreathPhrases(fallbackTxt, sec, 260));
        return;
      }

      const seenEls = new Set();
      blocks.forEach(el => {
        if (seenEls.has(el)) return;
        if (el.tagName === 'P' && el.closest && (el.closest('td') || el.closest('li'))) return;
        seenEls.add(el);

        let rawBlock = '';
        let pauseMs = 220;
        if (el.tagName === 'TR') {
          const cells = el.querySelectorAll ? Array.from(el.querySelectorAll('td, th')) : [];
          if (cells.length >= 3) {
            rawBlock = `${(cells[0].innerText || '').trim()}: ${(cells[1].innerText || '').trim()}. ${(cells[2].innerText || '').trim()}`;
          } else if (cells.length === 2) {
            rawBlock = `${(cells[0].innerText || '').trim()}: ${(cells[1].innerText || '').trim()}`;
          } else {
            rawBlock = (el.innerText || el.textContent || '').trim();
          }
          pauseMs = 300;
        } else if (el.tagName === 'H3' || el.tagName === 'H4') {
          rawBlock = (el.innerText || el.textContent || '').trim();
          if (rawBlock && !/[.!?]$/.test(rawBlock)) rawBlock += '.';
          pauseMs = 340;
        } else {
          rawBlock = (el.innerText || el.textContent || '').trim();
          pauseMs = 230;
        }

        const clean = normaliseTextForNaturalSpeech(rawBlock);
        if (clean.length > 2) queue.push(...splitIntoBreathPhrases(clean, el, pauseMs));
      });
    });
    return queue;
  }

  function clearTtsTimersAndHighlight() {
    if (ttsGapTimer) { clearTimeout(ttsGapTimer); ttsGapTimer = null; }
    if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
    if (ttsHighlightedEl && ttsHighlightedEl.classList) {
      ttsHighlightedEl.classList.remove('tts-active-reading');
    }
    ttsHighlightedEl = null;
  }

  function highlightSpokenElement(el) {
    if (ttsHighlightedEl === el) return;
    if (ttsHighlightedEl && ttsHighlightedEl.classList) {
      ttsHighlightedEl.classList.remove('tts-active-reading');
    }
    ttsHighlightedEl = el || null;
    if (ttsHighlightedEl && ttsHighlightedEl.classList) {
      ttsHighlightedEl.classList.add('tts-active-reading');
      if (typeof ttsHighlightedEl.getBoundingClientRect === 'function') {
        const rect = ttsHighlightedEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const hdr = document.getElementById('app-top-header');
        const hdrH = (hdr && typeof hdr.getBoundingClientRect === 'function') ? hdr.getBoundingClientRect().height : 80;
        const barH = (ttsStickyBar && typeof ttsStickyBar.getBoundingClientRect === 'function') ? ttsStickyBar.getBoundingClientRect().height : 88;
        const minTop = Math.max(160, Math.ceil(hdrH + barH + 18));
        if (rect.top < minTop || rect.bottom > vh - 50) {
          ttsHighlightedEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }

  function applyAudioPlaybackSpeed(audioEl) {
    if (!audioEl) return;
    const rate = parseFloat((ttsSpeedSelect && ttsSpeedSelect.value) || '1.0') || 1.0;
    audioEl.playbackRate = rate;
    if ('preservesPitch' in audioEl) audioEl.preservesPitch = true;
    if ('webkitPreservesPitch' in audioEl) audioEl.webkitPreservesPitch = true;
    if ('mozPreservesPitch' in audioEl) audioEl.mozPreservesPitch = true;
  }

  function getActiveSectionTrackInfo() {
    const manifest = getNeuralManifest();
    const sid = neuralPlaylist[neuralPlaylistIdx];
    if (!manifest || !sid) return null;

    if (sid.startsWith('weak:')) {
      const tid = sid.slice('weak:'.length);
      const wt = manifest.weakTopics && manifest.weakTopics[tid];
      const vTrack = wt && wt.voices && (wt.voices[neuralActiveVoiceKey] || wt.voices.hollie);
      if (!vTrack) return null;
      return {
        sectionId: sid,
        title: `⚡ Weak Area (${neuralPlaylistIdx + 1}/${neuralPlaylist.length}): ${wt.title}`,
        track: {
          src: vTrack.src,
          duration: vTrack.duration,
          cues: [{ segId: `weak-card-${tid}`, label: `⚡ Weak Topic ${neuralPlaylistIdx + 1}/${neuralPlaylist.length}: ${wt.title}`, start: 0, end: vTrack.duration }]
        }
      };
    }

    if (!manifest.sections || !manifest.sections[sid]) return null;
    const secEntry = manifest.sections[sid];
    const track = secEntry.voices && (secEntry.voices[neuralActiveVoiceKey] || secEntry.voices.hollie);
    if (!track) return null;
    return { sectionId: sid, title: secEntry.title, track };
  }

  function syncNeuralCueAndUi() {
    const info = getActiveSectionTrackInfo();
    if (!info || !neuralAudio) return;
    const t = Number(neuralAudio.currentTime) || 0;
    const dur = Number(neuralAudio.duration) || info.track.duration || 1;
    const pct = Math.min(100, Math.max(0, Math.round((t / dur) * 100)));
    if (ttsProgressBar) ttsProgressBar.style.width = `${pct}%`;

    const cues = info.track.cues || [];
    let matchedIdx = 0;
    for (let i = 0; i < cues.length; i++) {
      if (t >= cues[i].start - 0.05) matchedIdx = i;
      else break;
    }
    neuralActiveCueIdx = matchedIdx;
    const cue = cues[matchedIdx];
    if (cue) {
      ensureCheatSectionVisibleById(info.sectionId);
      const el = findElementBySegId(cue.segId) || document.getElementById(info.sectionId);
      if (el) highlightSpokenElement(el);
    }

    if (ttsStatusText && ttsIsSpeaking && !ttsIsPaused) {
      const vShort = neuralActiveVoiceKey === 'oliver' ? 'Oliver UK Neural' : 'Hollie UK Neural';
      const segLabel = cue ? cue.label : info.title;
      ttsStatusText.textContent = `${segLabel} (${formatMmSs(t)} / ${formatMmSs(dur)}) · ${vShort}`;
    }
  }

  function stopNeuralAudioElement() {
    if (neuralAudio) {
      try {
        neuralAudio.onended = null;
        neuralAudio.ontimeupdate = null;
        neuralAudio.onerror = null;
        neuralAudio.pause();
      } catch (_) {}
      neuralAudio = null;
    }
  }

  function stopAudioNarration() {
    ttsSessionToken++;
    stopNeuralAudioElement();
    clearTtsTimersAndHighlight();
    ttsActiveUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    ttsIsSpeaking = false;
    ttsIsPaused = false;
    if (ttsPlayBtn) {
      ttsPlayBtn.textContent = '▶ Play';
      ttsPlayBtn.classList.remove('hidden');
    }
    if (ttsPauseBtn) ttsPauseBtn.classList.add('hidden');
    if (ttsProgressContainer) ttsProgressContainer.classList.add('hidden');
    updateReadyStatusLabel();
  }

  function pauseAudioNarration() {
    if (!ttsIsSpeaking || ttsIsPaused) return;
    ttsIsPaused = true;

    if (activeAudioEngine === 'neural' && neuralAudio) {
      try { neuralAudio.pause(); } catch (_) {}
      const info = getActiveSectionTrackInfo();
      const cues = (info && info.track.cues) || [];
      const cueLabel = (cues[neuralActiveCueIdx] && cues[neuralActiveCueIdx].label) || 'Section paused';
      if (ttsStatusText) {
        ttsStatusText.textContent = `Paused · ${cueLabel} — click Resume to continue`;
      }
    } else {
      ttsSessionToken++;
      if (ttsGapTimer) { clearTimeout(ttsGapTimer); ttsGapTimer = null; }
      if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
      ttsActiveUtterance = null;
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      if (ttsStatusText) {
        ttsStatusText.textContent = `Paused (${ttsChunkIndex + 1} of ${ttsChunks.length}) — click Resume to continue`;
      }
    }

    if (ttsPauseBtn) ttsPauseBtn.classList.add('hidden');
    if (ttsPlayBtn) {
      ttsPlayBtn.textContent = '▶ Resume';
      ttsPlayBtn.classList.remove('hidden');
    }
  }

  function playCurrentNeuralSection(token, startAtSec = 0, targetSegId = null) {
    if (token !== ttsSessionToken) return;
    if (neuralPlaylistIdx >= neuralPlaylist.length) {
      stopAudioNarration();
      if (ttsStatusText) ttsStatusText.textContent = 'Finished Cheat Sheet narration';
      return;
    }

    const info = getActiveSectionTrackInfo();
    if (!info || typeof Audio === 'undefined') {
      // Fallback cleanly to Web Speech if Audio constructor or manifest section is unavailable
      startBrowserSpeechFallback(neuralPlaylist[neuralPlaylistIdx] || 'all');
      return;
    }

    stopNeuralAudioElement();
    const audio = new Audio(info.track.src);
    neuralAudio = audio;
    audio.preload = 'auto';
    applyAudioPlaybackSpeed(audio);

    let seekTarget = startAtSec;
    if (targetSegId && info.track.cues) {
      const foundCue = info.track.cues.find(c => c.segId === targetSegId);
      if (foundCue) seekTarget = foundCue.start;
    }

    const applyInitialSeek = () => {
      if (seekTarget > 0) {
        try { audio.currentTime = seekTarget; } catch (_) {}
      }
      applyAudioPlaybackSpeed(audio);
      syncNeuralCueAndUi();
    };

    if (typeof audio.addEventListener === 'function') {
      audio.addEventListener('loadedmetadata', applyInitialSeek, { once: true });
    }
    if (seekTarget > 0) {
      try { audio.currentTime = seekTarget; } catch (_) {}
    }

    audio.ontimeupdate = () => {
      if (token !== ttsSessionToken) return;
      syncNeuralCueAndUi();
    };

    audio.onended = () => {
      if (token !== ttsSessionToken) return;
      neuralPlaylistIdx++;
      neuralActiveCueIdx = 0;
      if (neuralPlaylistIdx < neuralPlaylist.length) {
        playCurrentNeuralSection(token, 0, null);
      } else {
        stopAudioNarration();
        if (ttsStatusText) ttsStatusText.textContent = 'Finished Cheat Sheet narration';
      }
    };

    audio.onerror = () => {
      if (token !== ttsSessionToken) return;
      // Seamless resilience: if an MP3 cannot be loaded offline, fall back to browser speech synthesis
      stopNeuralAudioElement();
      startBrowserSpeechFallback(info.sectionId);
    };

    syncNeuralCueAndUi();
    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (token !== ttsSessionToken) return;
          stopNeuralAudioElement();
          startBrowserSpeechFallback(info.sectionId);
        });
      }
    } catch (_) {
      stopNeuralAudioElement();
      startBrowserSpeechFallback(info.sectionId);
    }
  }

  function speakCurrentBrowserChunk(token, preferredUri) {
    if (token !== ttsSessionToken || !ttsIsSpeaking || ttsIsPaused) return;
    if (ttsChunkIndex >= ttsChunks.length) {
      stopAudioNarration();
      if (ttsStatusText) ttsStatusText.textContent = 'Finished reading section';
      return;
    }

    const chunk = ttsChunks[ttsChunkIndex];
    const voice = resolveBrowserSpeechVoice(preferredUri);
    const rate = parseFloat((ttsSpeedSelect && ttsSpeedSelect.value) || '1.0') || 1.0;

    highlightSpokenElement(chunk.el);
    if (ttsProgressBar && ttsChunks.length > 0) {
      ttsProgressBar.style.width = `${Math.round(((ttsChunkIndex + 1) / ttsChunks.length) * 100)}%`;
    }
    if (ttsStatusText) {
      const vLabel = voice ? voice.name.replace(/\s*\(.*?\)\s*/g, ' ').trim() : 'UK English';
      ttsStatusText.textContent = `Speaking (${ttsChunkIndex + 1}/${ttsChunks.length}) · ${vLabel}`;
    }

    const u = new SpeechSynthesisUtterance(chunk.text);
    ttsActiveUtterance = u;
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang || 'en-GB';
    } else {
      u.lang = 'en-GB';
    }
    u.rate = rate;
    u.pitch = 1.0;
    u.volume = 1.0;

    const advanceToNext = (delayMs) => {
      if (token !== ttsSessionToken || !ttsIsSpeaking || ttsIsPaused) return;
      if (ttsWatchdogTimer) { clearTimeout(ttsWatchdogTimer); ttsWatchdogTimer = null; }
      ttsChunkIndex++;
      ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, preferredUri), Math.max(50, delayMs || 120));
    };

    u.onend = () => {
      if (token !== ttsSessionToken) return;
      advanceToNext(chunk.pauseAfterMs || 150);
    };

    u.onerror = (evt) => {
      if (token !== ttsSessionToken) return;
      const errCode = (evt && evt.error) || '';
      if (errCode === 'canceled' || errCode === 'interrupted') return;
      if (voice && !voice.localService && !ttsFailedVoiceUris.has(voice.voiceURI)) {
        ttsFailedVoiceUris.add(voice.voiceURI);
        populateNarratorSelector();
        try { window.speechSynthesis.cancel(); } catch (_) {}
        ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, null), 90);
        return;
      }
      advanceToNext(120);
    };

    const maxExpectedMs = Math.max(10000, Math.round((chunk.text.length * 125) / Math.max(0.7, rate)) + 4000);
    if (ttsWatchdogTimer) clearTimeout(ttsWatchdogTimer);
    ttsWatchdogTimer = setTimeout(() => {
      if (token !== ttsSessionToken || !ttsIsSpeaking || ttsIsPaused) return;
      try { window.speechSynthesis.cancel(); } catch (_) {}
      if (voice && !voice.localService && !ttsFailedVoiceUris.has(voice.voiceURI)) {
        ttsFailedVoiceUris.add(voice.voiceURI);
        populateNarratorSelector();
        ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, null), 80);
      } else {
        advanceToNext(80);
      }
    }, maxExpectedMs);

    try {
      window.speechSynthesis.speak(u);
    } catch (_) {
      stopAudioNarration();
    }
  }

  function startBrowserSpeechFallback(targetSection) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Audio playback is not supported in this browser.');
      return;
    }
    activeAudioEngine = 'browser';
    ttsSessionToken++;
    const token = ttsSessionToken;
    clearTtsTimersAndHighlight();
    ttsActiveUtterance = null;
    try { window.speechSynthesis.cancel(); } catch (_) {}

    const desc = getSelectedNarratorDescriptor();
    ttsChunks = buildSpeechQueueFromDom(targetSection || 'all');
    if (!ttsChunks.length) return;

    ttsChunkIndex = 0;
    ttsIsSpeaking = true;
    ttsIsPaused = false;
    if (ttsPlayBtn) {
      ttsPlayBtn.textContent = '▶ Play';
      ttsPlayBtn.classList.add('hidden');
    }
    if (ttsPauseBtn) ttsPauseBtn.classList.remove('hidden');
    if (ttsProgressContainer) ttsProgressContainer.classList.remove('hidden');

    ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, desc.voiceUri), 70);
  }

  function startAudioNarration(sectionOverride, jumpToSegId = null) {
    const desc = getSelectedNarratorDescriptor();
    const manifest = getNeuralManifest();

    // Resume seamlessly when paused and no explicit section override was passed
    if (ttsIsPaused && !sectionOverride && !jumpToSegId) {
      if (activeAudioEngine === 'neural' && neuralAudio) {
        ttsIsPaused = false;
        ttsIsSpeaking = true;
        if (ttsPlayBtn) ttsPlayBtn.classList.add('hidden');
        if (ttsPauseBtn) ttsPauseBtn.classList.remove('hidden');
        if (ttsProgressContainer) ttsProgressContainer.classList.remove('hidden');
        applyAudioPlaybackSpeed(neuralAudio);
        syncNeuralCueAndUi();
        try { neuralAudio.play(); } catch (_) {}
        return;
      }
      if (activeAudioEngine === 'browser' && ttsChunks.length > 0) {
        ttsSessionToken++;
        const resumeToken = ttsSessionToken;
        ttsIsPaused = false;
        ttsIsSpeaking = true;
        if (ttsPlayBtn) ttsPlayBtn.classList.add('hidden');
        if (ttsPauseBtn) ttsPauseBtn.classList.remove('hidden');
        if (ttsProgressContainer) ttsProgressContainer.classList.remove('hidden');
        try { window.speechSynthesis.cancel(); } catch (_) {}
        ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(resumeToken, desc.voiceUri), 70);
        return;
      }
    }

    ttsSessionToken++;
    const token = ttsSessionToken;
    stopNeuralAudioElement();
    clearTtsTimersAndHighlight();
    ttsActiveUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }

    const target = sectionOverride || (ttsSectionSelect && ttsSectionSelect.value) || 'all';
    const isDynamicWeak = (target === 'dynamic-weak');
    const isSingleWeak = target.startsWith('weak:');
    const canUseNeural = desc.engine === 'neural'
      && manifest
      && typeof Audio !== 'undefined'
      && (target === 'all'
        || (isDynamicWeak && manifest.weakTopics)
        || (isSingleWeak && manifest.weakTopics && manifest.weakTopics[target.slice('weak:'.length)])
        || (manifest.sections && manifest.sections[target]));

    if (canUseNeural) {
      activeAudioEngine = 'neural';
      neuralActiveVoiceKey = desc.voiceKey || 'hollie';
      if (isDynamicWeak) {
        window.renderCheatsheetWeakAreas();
        const liveTopics = computeDynamicWeakTopics(false);
        neuralPlaylist = liveTopics.map(t => `weak:${t.id}`);
      } else if (isSingleWeak) {
        // Play from clicked weak card onwards through remaining active weak cards!
        const clickedTid = target.slice('weak:'.length);
        const currentDisplayed = computeDynamicWeakTopics(weakCheatViewMode === 'all24');
        const startPos = currentDisplayed.findIndex(t => t.id === clickedTid);
        neuralPlaylist = startPos >= 0
          ? currentDisplayed.slice(startPos).map(t => `weak:${t.id}`)
          : [target];
      } else if (target === 'all') {
        neuralPlaylist = getIncludedCheatSectionOrder();
      } else {
        neuralPlaylist = [target];
      }
      neuralPlaylistIdx = 0;
      neuralActiveCueIdx = 0;
      ttsIsSpeaking = true;
      ttsIsPaused = false;

      if (ttsPlayBtn) {
        ttsPlayBtn.textContent = '▶ Play';
        ttsPlayBtn.classList.add('hidden');
      }
      if (ttsPauseBtn) ttsPauseBtn.classList.remove('hidden');
      if (ttsProgressContainer) ttsProgressContainer.classList.remove('hidden');

      playCurrentNeuralSection(token, 0, jumpToSegId);
      return;
    }

    startBrowserSpeechFallback(isDynamicWeak || isSingleWeak ? 'cheatsheet-weak-areas-section' : target);
  }

  function skipTtsChunk(delta) {
    if (activeAudioEngine === 'neural' && (ttsIsSpeaking || ttsIsPaused)) {
      const info = getActiveSectionTrackInfo();
      if (!info || !info.track.cues || !info.track.cues.length) return;
      const cues = info.track.cues;
      const nextIdx = neuralActiveCueIdx + delta;

      if (nextIdx >= 0 && nextIdx < cues.length) {
        neuralActiveCueIdx = nextIdx;
        if (neuralAudio) {
          try { neuralAudio.currentTime = cues[nextIdx].start + 0.02; } catch (_) {}
          syncNeuralCueAndUi();
          if (ttsIsPaused && ttsStatusText) {
            ttsStatusText.textContent = `Paused · ${cues[nextIdx].label} — click Resume to continue`;
          }
        }
      } else if (nextIdx >= cues.length && neuralPlaylistIdx + 1 < neuralPlaylist.length) {
        neuralPlaylistIdx++;
        neuralActiveCueIdx = 0;
        ttsSessionToken++;
        const wasPaused = ttsIsPaused;
        ttsIsPaused = false;
        playCurrentNeuralSection(ttsSessionToken, 0, null);
        if (wasPaused) pauseAudioNarration();
      } else if (nextIdx < 0 && neuralPlaylistIdx > 0) {
        neuralPlaylistIdx--;
        neuralActiveCueIdx = 0;
        ttsSessionToken++;
        const wasPaused = ttsIsPaused;
        ttsIsPaused = false;
        playCurrentNeuralSection(ttsSessionToken, 0, null);
        if (wasPaused) pauseAudioNarration();
      }
      return;
    }

    if (!ttsChunks.length) return;
    ttsChunkIndex = Math.max(0, Math.min(ttsChunks.length - 1, ttsChunkIndex + delta));
    const desc = getSelectedNarratorDescriptor();
    if (ttsIsSpeaking && !ttsIsPaused) {
      ttsSessionToken++;
      const token = ttsSessionToken;
      if (ttsGapTimer) clearTimeout(ttsGapTimer);
      if (ttsWatchdogTimer) clearTimeout(ttsWatchdogTimer);
      try { window.speechSynthesis.cancel(); } catch (_) {}
      ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, desc.voiceUri), 65);
    } else if (ttsIsPaused) {
      highlightSpokenElement(ttsChunks[ttsChunkIndex].el);
      if (ttsProgressBar) {
        ttsProgressBar.style.width = `${Math.round(((ttsChunkIndex + 1) / ttsChunks.length) * 100)}%`;
      }
      if (ttsStatusText) {
        ttsStatusText.textContent = `Paused (${ttsChunkIndex + 1} of ${ttsChunks.length}) — click Resume to continue`;
      }
    }
  }

  // Skip entire Cheat Sheet sections (or dynamic weak-topic modules) forward/backward in 1 click!
  function skipTtsSection(delta) {
    const step = delta >= 0 ? 1 : -1;
    if (activeAudioEngine === 'neural' && (ttsIsSpeaking || ttsIsPaused)) {
      if (neuralPlaylist.length > 1) {
        if (step < 0 && neuralAudio && (Number(neuralAudio.currentTime) || 0) > 4 && neuralPlaylistIdx === 0) {
          try { neuralAudio.currentTime = 0; } catch (_) {}
          syncNeuralCueAndUi();
          return;
        }
        const nextPlaylistIdx = neuralPlaylistIdx + step;
        if (nextPlaylistIdx >= 0 && nextPlaylistIdx < neuralPlaylist.length) {
          neuralPlaylistIdx = nextPlaylistIdx;
          neuralActiveCueIdx = 0;
          ttsSessionToken++;
          const wasPaused = ttsIsPaused;
          ttsIsPaused = false;
          playCurrentNeuralSection(ttsSessionToken, 0, null);
          if (wasPaused) pauseAudioNarration();
        } else if (nextPlaylistIdx >= neuralPlaylist.length) {
          stopAudioNarration();
          if (ttsStatusText) ttsStatusText.textContent = 'Finished Cheat Sheet narration';
        }
        return;
      }

      // Single section currently loaded -> advance/rewind across included Cheat Sheet sections seamlessly!
      const curSid = neuralPlaylist[0];
      const order = getIncludedCheatSectionOrder();
      const pos = order.indexOf(curSid);
      if (pos !== -1) {
        const nextPos = pos + step;
        if (nextPos >= 0 && nextPos < order.length) {
          const targetSid = order[nextPos];
          if (ttsSectionSelect) ttsSectionSelect.value = targetSid;
          ttsIsPaused = false;
          startAudioNarration(targetSid);
        }
      }
      return;
    }

    // If not yet playing, step the dropdown to the next/previous included section and start playing!
    const order = getIncludedCheatSectionOrder();
    const curVal = (ttsSectionSelect && ttsSectionSelect.value) || 'all';
    if (curVal === 'all') {
      startAudioNarration('all');
      if (step > 0) skipTtsSection(1);
    } else {
      const idx = order.indexOf(curVal);
      const nextIdx = idx === -1 ? 0 : Math.max(0, Math.min(order.length - 1, idx + step));
      if (ttsSectionSelect) ttsSectionSelect.value = order[nextIdx];
      startAudioNarration(order[nextIdx]);
    }
  }
  window.skipTtsSection = skipTtsSection;

  window.playCatchOutTrapSegment = function(segId) {
    if (typeof window.setCheatSheetDisplayMode === 'function') window.setCheatSheetDisplayMode('calm');
    if (ttsSectionSelect) ttsSectionSelect.value = 'cheat-catch-out-traps';
    ttsIsPaused = false;
    startAudioNarration('cheat-catch-out-traps', segId || null);
  };

  window.openCatchOutTrapsWithVoice = function(autoPlay = false) {
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    if (typeof window.setCheatSheetDisplayMode === 'function') window.setCheatSheetDisplayMode('calm');
    const sec = document.getElementById('cheat-catch-out-traps');
    if (sec && typeof sec.scrollIntoView === 'function') {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (autoPlay) {
      if (ttsSectionSelect) ttsSectionSelect.value = 'cheat-catch-out-traps';
      ttsIsPaused = false;
      startAudioNarration('cheat-catch-out-traps');
    }
  };

  window.playCalmFocusSegment = function(segId) {
    if (ttsSectionSelect) ttsSectionSelect.value = 'cheat-calm-focus';
    ttsIsPaused = false;
    startAudioNarration('cheat-calm-focus', segId || null);
  };

  window.playExamCramSegment = function(segId) {
    ensureCheatSectionVisibleById('cheat-exam-cram');
    if (ttsSectionSelect) ttsSectionSelect.value = 'cheat-exam-cram';
    ttsIsPaused = false;
    startAudioNarration('cheat-exam-cram', segId || null);
  };

  window.openExamCramWithVoice = function(autoPlay = false) {
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    if (typeof window.setCheatSheetDisplayMode === 'function') window.setCheatSheetDisplayMode('calm');
    const sec = document.getElementById('cheat-calm-focus');
    if (sec && typeof sec.scrollIntoView === 'function') {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (autoPlay) {
      if (ttsSectionSelect) ttsSectionSelect.value = 'cheat-calm-focus';
      ttsIsPaused = false;
      startAudioNarration('cheat-calm-focus');
    }
  };

  if (ttsPlayBtn) ttsPlayBtn.addEventListener('click', () => startAudioNarration());
  if (ttsPauseBtn) ttsPauseBtn.addEventListener('click', () => pauseAudioNarration());
  if (ttsStopBtn) ttsStopBtn.addEventListener('click', stopAudioNarration);
  if (ttsPrevBtn) ttsPrevBtn.addEventListener('click', () => skipTtsChunk(-1));
  if (ttsNextBtn) ttsNextBtn.addEventListener('click', () => skipTtsChunk(1));
  if (ttsPrevSectionBtn) ttsPrevSectionBtn.addEventListener('click', () => skipTtsSection(-1));
  if (ttsNextSectionBtn) ttsNextSectionBtn.addEventListener('click', () => skipTtsSection(1));

  // Click anywhere on the progress bar to scrub/seek
  if (ttsProgressContainer) {
    ttsProgressContainer.addEventListener('click', e => {
      if (activeAudioEngine === 'neural' && neuralAudio && typeof ttsProgressContainer.getBoundingClientRect === 'function') {
        const rect = ttsProgressContainer.getBoundingClientRect();
        if (rect.width > 0) {
          const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          const info = getActiveSectionTrackInfo();
          const dur = Number(neuralAudio.duration) || (info && info.track.duration) || 0;
          if (dur > 0) {
            try { neuralAudio.currentTime = ratio * dur; } catch (_) {}
            syncNeuralCueAndUi();
          }
        }
      }
    });
  }

  if (ttsVoiceSelect) {
    ttsVoiceSelect.addEventListener('change', e => {
      const val = e.target.value || 'neural:hollie';
      localStorage.setItem(AUDIO_PREF_KEY, val);
      if (ttsIsSpeaking && !ttsIsPaused) {
        // Seamlessly switch narrator at the exact current card WITHOUT losing the remaining multi-section playlist!
        const desc = getSelectedNarratorDescriptor();
        const info = getActiveSectionTrackInfo();
        const activeCue = info && info.track.cues && info.track.cues[neuralActiveCueIdx];
        if (activeAudioEngine === 'neural' && desc.engine === 'neural' && neuralPlaylist.length > 0) {
          neuralActiveVoiceKey = desc.voiceKey || 'hollie';
          ttsSessionToken++;
          playCurrentNeuralSection(ttsSessionToken, 0, activeCue ? activeCue.segId : null);
        } else {
          const curSection = (activeAudioEngine === 'neural' && info) ? info.sectionId : ((ttsSectionSelect && ttsSectionSelect.value) || 'all');
          ttsIsPaused = false;
          startAudioNarration(curSection, activeCue ? activeCue.segId : null);
        }
      } else if (!ttsIsSpeaking) {
        updateReadyStatusLabel();
      }
    });
  }

  if (ttsSpeedSelect) {
    ttsSpeedSelect.addEventListener('change', () => {
      if (activeAudioEngine === 'neural' && neuralAudio) {
        applyAudioPlaybackSpeed(neuralAudio);
      } else if (activeAudioEngine === 'browser' && ttsIsSpeaking && !ttsIsPaused) {
        const desc = getSelectedNarratorDescriptor();
        ttsSessionToken++;
        const token = ttsSessionToken;
        if (ttsGapTimer) clearTimeout(ttsGapTimer);
        if (ttsWatchdogTimer) clearTimeout(ttsWatchdogTimer);
        try { window.speechSynthesis.cancel(); } catch (_) {}
        ttsGapTimer = setTimeout(() => speakCurrentBrowserChunk(token, desc.voiceUri), 75);
      }
    });
  }

  if (ttsSectionSelect) {
    ttsSectionSelect.addEventListener('change', () => {
      if (ttsIsSpeaking || ttsIsPaused) {
        ttsIsPaused = false;
        startAudioNarration(ttsSectionSelect.value);
      }
    });
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('beforeunload', stopAudioNarration);
  }

  // Auto-inject inline "✓ In Listen All / ⏭ Skipped" toggle pills right beside every Cheat Sheet section's "🔊 Listen" button!
  document.querySelectorAll('.section-audio-btn').forEach(btn => {
    const tid = btn.getAttribute('data-target');
    if (tid && btn.parentNode && typeof btn.parentNode.insertBefore === 'function') {
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.setAttribute('data-sec', tid);
      skipBtn.className = 'section-skip-toggle-btn text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg cursor-pointer';
      skipBtn.title = 'Include or skip this section when playing Entire Cheat Sheet';
      skipBtn.addEventListener('click', ev => {
        ev.preventDefault();
        window.toggleTtsSkipSection(tid);
      });
      btn.parentNode.insertBefore(skipBtn, btn);
    }
    btn.addEventListener('click', e => {
      e.preventDefault();
      if (ttsSectionSelect) ttsSectionSelect.value = tid;
      ttsIsPaused = false;
      startAudioNarration(tid);
    });
  });
  renderTtsSectionFilterPills();

  // ---------------------------------------------------------------------
  // 12. ISOLATED SANDBOX REMEDIATION DRILL & BACKUP/SYNC (PRESERVED)
  // ---------------------------------------------------------------------
  let drillPoolType = 'all';
  let drillQuestions = [];
  let drillIndex = 0;
  let drillAnswers = {};
  let drillSubmitted = {};
  let drillResults = {};

  window.closeRemediationDrill = function() {
    const modal = document.getElementById('remediation-drill-modal');
    if (modal) { modal.classList.add('hidden'); modal.style.display = 'none'; }
  };

  window.openRemediationDrill = function(poolType) {
    window.switchDrillPool(poolType || 'all');
    const modal = document.getElementById('remediation-drill-modal');
    if (modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
  };

  window.switchDrillPool = function(poolType) {
    drillPoolType = poolType || 'all';
    drillIndex = 0;
    drillAnswers = {};
    drillSubmitted = {};
    drillResults = {};

    const missedList = allQuestions.filter(q => incorrectQids.has(q.id));
    const remList = allQuestions.filter(q => (everIncorrectQids.has(q.id) && !incorrectQids.has(q.id)) || (revisionMeta[q.id] && revisionMeta[q.id].understood));
    const allList = allQuestions.filter(q => everIncorrectQids.has(q.id) || incorrectQids.has(q.id));

    const setC = (id, n) => { const el = document.getElementById(id); if (el) el.textContent = n; };
    setC('drill-count-all', allList.length);
    setC('drill-count-remediated', remList.length);
    setC('drill-count-missed', missedList.length);

    ['all', 'remediated', 'missed'].forEach(t => {
      const btn = document.getElementById(`drill-pool-${t}`);
      if (btn) {
        btn.className = (t === drillPoolType)
          ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer'
          : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 cursor-pointer';
      }
    });

    drillQuestions = drillPoolType === 'remediated' ? [...remList] : (drillPoolType === 'missed' ? [...missedList] : [...allList]);
    window.renderDrillQuestion();
  };

  window.shuffleDrillQuestions = function() {
    drillQuestions = shuffleArrayCopy(drillQuestions);
    drillIndex = 0;
    window.renderDrillQuestion();
  };

  window.drillSingleQuestion = function(qid) {
    const q = allQuestions.find(x => x.id === Number(qid));
    if (!q) return;
    drillQuestions = [q];
    drillIndex = 0;
    drillAnswers = {};
    drillSubmitted = {};
    drillResults = {};
    const modal = document.getElementById('remediation-drill-modal');
    if (modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
    window.renderDrillQuestion();
  };

  window.toggleDrillOption = function(origIdx) {
    const q = drillQuestions[drillIndex];
    if (!q || drillSubmitted[q.id]) return;
    drillAnswers[q.id] = [origIdx];
    window.renderDrillQuestion();
  };

  window.submitDrillAnswer = function() {
    const q = drillQuestions[drillIndex];
    if (!q) return;
    const sel = drillAnswers[q.id] || [];
    if (!sel.length) { alert('Please select an option first.'); return; }
    const isCorr = q.correct.includes(sel[0]);
    drillSubmitted[q.id] = true;
    drillResults[q.id] = isCorr;
    window.renderDrillQuestion();
  };

  window.drillNext = function() {
    drillIndex++;
    window.renderDrillQuestion();
  };

  window.renderDrillQuestion = function() {
    const container = document.getElementById('drill-content-area');
    if (!container) return;
    if (!drillQuestions.length) {
      container.innerHTML = `<div class="p-8 text-center text-sm text-slate-600">No questions in this sandbox queue.</div>`;
      return;
    }
    if (drillIndex >= drillQuestions.length) {
      const ans = Object.keys(drillSubmitted).length;
      const corr = Object.keys(drillResults).filter(k => drillResults[k]).length;
      container.innerHTML = `
        <div class="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
          <h4 class="text-xl font-black text-slate-900">Sandbox Drill Complete: ${ans ? Math.round((corr / ans) * 100) : 0}% (${corr}/${ans})</h4>
          <p class="text-xs text-slate-500">Your main completion stats were not altered by this sandbox check.</p>
          <button type="button" onclick="window.closeRemediationDrill()" class="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer">Close</button>
        </div>
      `;
      return;
    }

    const q = drillQuestions[drillIndex];
    const isSub = !!drillSubmitted[q.id];
    const sel = drillAnswers[q.id] || [];
    const letters = ['A', 'B', 'C', 'D'];
    const perm = getIdentityPerm((q.options || []).length || 4);

    container.innerHTML = `
      <div class="space-y-4">
        <div class="text-xs font-bold text-slate-500 flex justify-between">
          <span>Sandbox Item ${drillIndex + 1} of ${drillQuestions.length} (#${q.id} · ${getQuestionExamCategory(q)})</span>
        </div>
        <h4 class="text-base font-bold text-slate-900">${q.question}</h4>
        <div class="space-y-2">
          ${q.options.map((opt, idx) => {
            const chosen = sel.includes(idx);
            const isC = q.correct.includes(idx);
            let cls = chosen ? 'border-indigo-600 bg-indigo-50 font-semibold' : 'border-slate-200 bg-white';
            if (isSub) {
              if (isC) cls = 'border-emerald-500 bg-emerald-50 font-bold';
              else if (chosen) cls = 'border-rose-400 bg-rose-50';
            }
            return `<button type="button" onclick="window.toggleDrillOption(${idx})" class="w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer ${cls}"><strong>${letters[idx]}.</strong> ${opt}</button>`;
          }).join('')}
        </div>
        ${isSub ? renderStructuredExplanationHtml(q, perm, sel) : ''}
        <div class="flex justify-end gap-2 pt-2">
          ${!isSub
            ? `<button type="button" onclick="window.submitDrillAnswer()" class="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer">Check Answer</button>`
            : `<button type="button" onclick="window.drillNext()" class="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer">${drillIndex < drillQuestions.length - 1 ? 'Next →' : 'Finish Drill'}</button>`}
        </div>
      </div>
    `;
  };

  // Backup & Restore JSON
  const syncModal = document.getElementById('sync-modal');
  const backupSyncBtn = document.getElementById('backup-sync-btn');
  const closeSyncModalBtn = document.getElementById('close-sync-modal-btn');
  const exportBackupBtn = document.getElementById('export-backup-btn');
  const copyBackupBtn = document.getElementById('copy-backup-btn');
  const importFileInput = document.getElementById('import-file-input');
  const importPasteBtn = document.getElementById('import-paste-btn');
  const syncStatPill = document.getElementById('sync-stat-pill');

  function buildBackupPayload() {
    return {
      appName: 'MY PCIP EXAM PREPARATION',
      standard: 'PCI DSS v4.0.1',
      bankVersion: 'v8_160',
      exportedAt: new Date().toISOString(),
      completedQids: Array.from(completedQids),
      userAnswers,
      userSubmitted,
      incorrectQids: Array.from(incorrectQids),
      everIncorrectQids: Array.from(everIncorrectQids),
      bookmarks: Array.from(bookmarks),
      revisionMeta,
      activityLog,
      mockHistory,
      questionNotes,
      scheduleChecks
    };
  }

  function processImportedData(data) {
    if (!data || !Array.isArray(data.completedQids)) {
      alert('Invalid backup file.');
      return;
    }
    const isLegacy700Backup = data.bankVersion !== 'v8_160' && (
      data.completedQids.some(id => Number(id) > allQuestions.length)
      || (Array.isArray(data.everIncorrectQids) && data.everIncorrectQids.some(id => Number(id) > allQuestions.length))
    );
    const mapImportedQid = rawId => {
      const n = Number(rawId);
      if (isLegacy700Backup) {
        const mapped = legacyToNewQidMap.get(n);
        return (mapped && validQidSet.has(mapped)) ? mapped : null;
      }
      return validQidSet.has(n) ? n : null;
    };

    data.completedQids.forEach(id => {
      const nid = mapImportedQid(id);
      if (nid) completedQids.add(nid);
    });
    if (data.userAnswers && typeof data.userAnswers === 'object') {
      Object.keys(data.userAnswers).forEach(k => {
        const nid = mapImportedQid(k);
        if (nid) userAnswers[nid] = data.userAnswers[k];
      });
    }
    if (data.userSubmitted && typeof data.userSubmitted === 'object') {
      Object.keys(data.userSubmitted).forEach(k => {
        const nid = mapImportedQid(k);
        if (nid) userSubmitted[nid] = data.userSubmitted[k];
      });
    }
    completedQids.forEach(qid => { userSubmitted[qid] = true; });
    if (Array.isArray(data.incorrectQids)) {
      data.incorrectQids.forEach(id => {
        const nid = mapImportedQid(id);
        if (nid) { incorrectQids.add(nid); everIncorrectQids.add(nid); }
      });
    }
    if (Array.isArray(data.everIncorrectQids)) {
      data.everIncorrectQids.forEach(id => {
        const nid = mapImportedQid(id);
        if (nid) everIncorrectQids.add(nid);
      });
    }
    if (Array.isArray(data.bookmarks)) {
      data.bookmarks.forEach(id => {
        const nid = mapImportedQid(id);
        if (nid) bookmarks.add(nid);
      });
    }
    if (data.revisionMeta && typeof data.revisionMeta === 'object') {
      Object.keys(data.revisionMeta).forEach(k => {
        const nid = mapImportedQid(k);
        if (nid) revisionMeta[nid] = data.revisionMeta[k];
      });
    }
    if (data.questionNotes && typeof data.questionNotes === 'object') {
      Object.keys(data.questionNotes).forEach(k => {
        const nid = mapImportedQid(k);
        if (nid) questionNotes[nid] = data.questionNotes[k];
      });
    }
    if (data.scheduleChecks && typeof data.scheduleChecks === 'object') {
      Object.assign(scheduleChecks, data.scheduleChecks);
      saveScheduleChecks();
    }
    if (Array.isArray(data.activityLog)) activityLog = [...activityLog, ...data.activityLog].slice(-3000);
    if (Array.isArray(data.mockHistory)) mockHistory = [...mockHistory, ...data.mockHistory].slice(-50);

    saveAllState();
    updatePracticeList();
    renderDashboard();
    renderPracticeQuestion();
    if (syncModal) syncModal.classList.add('hidden');
    alert(`Restored ${completedQids.size} attempted questions successfully.`);
  }

  if (backupSyncBtn) {
    backupSyncBtn.addEventListener('click', () => {
      if (syncStatPill) syncStatPill.textContent = `${completedQids.size} answered · ${mockHistory.length} mocks`;
      if (syncModal) syncModal.classList.remove('hidden');
    });
  }
  if (closeSyncModalBtn) closeSyncModalBtn.addEventListener('click', () => syncModal && syncModal.classList.add('hidden'));
  if (exportBackupBtn) {
    exportBackupBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(buildBackupPayload(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pcip_revision_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
  if (copyBackupBtn) {
    copyBackupBtn.addEventListener('click', () => {
      const s = JSON.stringify(buildBackupPayload());
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(() => alert('Backup JSON copied to clipboard.'));
    });
  }
  if (importFileInput) {
    importFileInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = evt => {
        try { processImportedData(JSON.parse(evt.target.result)); }
        catch (_) { alert('Could not parse JSON backup file.'); }
      };
      reader.readAsText(file);
      importFileInput.value = '';
    });
  }
  if (importPasteBtn) {
    importPasteBtn.addEventListener('click', () => {
      const raw = prompt('Paste your backup JSON:');
      if (!raw) return;
      try { processImportedData(JSON.parse(raw)); }
      catch (_) { alert('Invalid JSON.'); }
    });
  }

  // ---------------------------------------------------------------------
  // 13. QUESTION TELL-TALES & QUESTION-TO-ANSWER WORD MATCHER (55 CLUES)
  // ---------------------------------------------------------------------

  const telltalesData = [
    {
        "id": 1,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-5-6-malware-apps",
        "cheatSectionId": "cheat-12-requirements",
        "req": "Req 5.4.1 vs 12.6.3.1",
        "title": "'Detect and Protect' Phishing vs 'Awareness Training'",
        "clueKeywords": [
            "detect and protect",
            "automated mechanism",
            "phishing attacks"
        ],
        "instantHint": "See 'detect and protect against phishing' → Automated technical anti-phishing (SPF/DKIM/DMARC/email filter), NOT staff training!",
        "clueExplanation": "The action verbs 'detect and protect' in Req 5.4.1 point strictly to automated technical email/domain controls. Stems testing human staff education use words like 'security awareness', 'educate', or 'recognise phishing' (Req 12.6.3.1).",
        "trapDistractor": "Annual staff security awareness training teaching personnel to recognise phishing emails (Req 12.6.3.1).",
        "trapReasoning": "Phishing awareness training is a real PCI DSS v4.0.1 rule, so candidates recognise it immediately—but human training cannot automatically detect and block spoofed inbound traffic.",
        "correctAnswer": "Automated technical mechanisms such as domain anti-spoofing (SPF, DKIM, DMARC), link/attachment scanning, and email filtering (Req 5.4.1).",
        "citation": "PCI DSS v4.0.1 Req 5.4.1: Processes and automated mechanisms are in place to detect and protect personnel against phishing attacks.",
        "stemExample": "Under PCI DSS Requirement 5.4.1, what must an entity implement to detect and protect personnel against phishing attacks?",
        "drillChoices": [
            "Annual phishing awareness training for all staff",
            "Automated technical mechanisms (e.g. SPF, DKIM, DMARC and email filtering)",
            "Quarterly external ASV vulnerability scans",
            "Manual daily review of employee inboxes"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "5.4.1",
        "qHighlights": [
            "Requirement 5.4.1",
            "detect and protect",
            "phishing attacks"
        ],
        "aHighlights": [
            "Automated technical mechanisms",
            "SPF, DKIM, DMARC",
            "email filtering"
        ],
        "cHighlights": [
            "Automated technical mechanisms",
            "SPF, DKIM, DMARC",
            "email filtering"
        ],
        "tHighlights": [
            "security awareness training"
        ],
        "simpleRule": "'Detect and protect' (Req 5.4.1) means automated email/domain technology — whereas 'awareness training' belongs to Req 12.6.3.1."
    },
    {
        "id": 2,
        "category": "scoping",
        "categoryName": "Entity Roles & Scoping",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-scoping-cde",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 12.5.2 vs 12.5.2.1",
        "title": "Scope Confirmation Keyword: 'Service Provider' vs 'Merchant'",
        "clueKeywords": [
            "Service Provider",
            "confirm PCI DSS scope",
            "how frequently"
        ],
        "instantHint": "See 'Service Provider' + 'scope confirmation' → Every 6 months (vs 'Merchant' → Every 12 months, always performed by the entity itself!).",
        "clueExplanation": "Circle the entity noun first! Merchants confirm scope every 12 months (Req 12.5.2), whereas Service Providers must confirm scope at least every 6 months and upon significant changes (Req 12.5.2.1). Also watch for 'delegated to the QSA'—the assessed entity itself must perform scope confirmation.",
        "trapDistractor": "At least once every 12 months (annually) or delegated solely to the external QSA during the audit.",
        "trapReasoning": "Candidates memorise 'annual scope review' from Merchant rules and overlook either 'Service Provider' in the stem or the rule that the entity cannot outsource its own scoping duty to the QSA.",
        "correctAnswer": "The Service Provider itself must formally document and confirm PCI DSS scope at least once every six months and after significant changes (Req 12.5.2.1).",
        "citation": "PCI DSS v4.0.1 Req 12.5.2.1: Additional requirement for service providers only — PCI DSS scope is documented and confirmed by the entity at least once every six months and upon significant changes.",
        "stemExample": "Under PCI DSS Requirement 12.5.2.1, how frequently must a Third-Party Service Provider formally document and confirm its PCI DSS scope?",
        "drillChoices": [
            "At least once every 12 months by the external QSA",
            "At least once every six months and upon significant changes",
            "At least once every three months alongside ASV scans",
            "Only when acquiring a new company"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "12.5.2",
        "qHighlights": [
            "how frequently",
            "Third-Party Service Provider",
            "confirm its PCI DSS scope"
        ],
        "aHighlights": [
            "every six months",
            "significant changes"
        ],
        "cHighlights": [
            "Service Provider itself",
            "every six months",
            "significant changes"
        ],
        "tHighlights": [
            "every 12 months",
            "external QSA"
        ],
        "simpleRule": "Service Providers confirm scope every 6 months (Merchants do it every 12 months), and the organisation itself must do it."
    },
    {
        "id": 3,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-chd-vs-sad",
        "cheatSectionId": "cheat-chd-vs-sad",
        "req": "Req 3.3.1 & 3.3.3",
        "title": "'Post-Authorisation' + 'CVV2 / Track / PIN' = NEVER Store",
        "clueKeywords": [
            "post-authorisation",
            "after authorisation",
            "CVV2 / CVC2 / CID",
            "full track",
            "PIN block"
        ],
        "instantHint": "See 'after authorisation' + 'SAD (CVV2/Track/PIN)' → NEVER store, even if AES-256 encrypted (unless stem says 'Issuer' under Req 3.3.3!).",
        "clueExplanation": "Whenever 'after authorisation' (including recurring billing or delayed-shipment settlement!) appears with CVV2, full track data, or PIN blocks, storage is strictly forbidden regardless of encryption or HSMs—unless the entity is explicitly an Issuer with a documented issuing need (Req 3.3.3).",
        "trapDistractor": "Permitted if encrypted with AES-256 using HSM-protected split-knowledge keys, or via the Customised Approach.",
        "trapReasoning": "Exam writers dress up the distractor with military-grade cryptography or the Customised Approach—both of which are explicitly prohibited for post-authorisation SAD under Req 3.3.1.",
        "correctAnswer": "Sensitive Authentication Data (SAD) must NEVER be retained after authorisation—even if encrypted—and Req 3.3.1 cannot use the Customised Approach.",
        "citation": "PCI DSS v4.0.1 Req 3.3.1 & 3.3.3: SAD is not retained after authorisation, even if encrypted (sole narrow exception: Issuers for legitimate issuing purposes).",
        "stemExample": "An e-commerce merchant takes pre-orders where authorisation occurs on Day 1 and shipping occurs on Day 10. How may CVV2 be stored after authorisation on Day 1?",
        "drillChoices": [
            "Encrypted with AES-256 until settlement completes on Day 10",
            "Documented under the Customised Approach with a TRA",
            "It must not be retained at all once Day-1 authorisation completes",
            "Truncated to the last two digits in the order table"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "3.3.1",
        "qHighlights": [
            "CVV2",
            "stored after authorisation"
        ],
        "aHighlights": [
            "not be retained at all",
            "authorisation completes"
        ],
        "cHighlights": [
            "NEVER be retained after authorisation",
            "even if encrypted"
        ],
        "tHighlights": [
            "encrypted with AES-256",
            "Customised Approach"
        ],
        "simpleRule": "CVV2 is Sensitive Authentication Data (SAD) — once Day-1 authorisation finishes, it must never be stored, even encrypted."
    },
    {
        "id": 4,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-chd-vs-sad",
        "cheatSectionId": "cheat-chd-vs-sad",
        "req": "Req 3.3.2",
        "title": "'Prior to Authorisation Completion' + 'SAD' = Strong Encryption",
        "clueKeywords": [
            "prior to completion of authorisation",
            "before authorisation",
            "queued SAD",
            "3.3.2"
        ],
        "instantHint": "See 'prior to authorisation completion' + 'electronic SAD' → Allowed ONLY if strongly encrypted (Req 3.3.2), then securely deleted immediately after!",
        "clueExplanation": "Contrast 'prior to' vs 'after' authorisation! In PCI DSS v4.0.1 Req 3.3.2, if an entity temporarily stores SAD electronically while awaiting authorisation (e.g. batch/offline queue), that pre-authorisation SAD must be encrypted using strong cryptography.",
        "trapDistractor": "SAD may be held in plaintext RAM/disk queues until batch authorisation runs at midnight.",
        "trapReasoning": "In older versions candidates focused only on post-authorisation deletion; v4.0.1 explicitly mandates strong encryption for electronic pre-authorisation SAD.",
        "correctAnswer": "Electronic SAD stored prior to completion of authorisation must be encrypted using strong cryptography (Req 3.3.2) and purged immediately once authorised.",
        "citation": "PCI DSS v4.0.1 Req 3.3.2: SAD that is stored electronically prior to completion of authorisation is encrypted using strong cryptography.",
        "stemExample": "A merchant queues offline transactions electronically prior to completion of authorisation. Which control does PCI DSS v4.0.1 Requirement 3.3.2 mandate for any SAD in that queue?",
        "drillChoices": [
            "Masking to the first digit and last digit",
            "Encrypting the SAD using strong cryptography prior to authorisation completion",
            "Unkeyed SHA-256 hashing of the CVV2",
            "No protection is needed until authorisation finishes"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "3.3.2",
        "qHighlights": [
            "prior to completion of authorisation",
            "Requirement 3.3.2",
            "SAD"
        ],
        "aHighlights": [
            "Encrypting the SAD",
            "strong cryptography",
            "prior to authorisation completion"
        ],
        "cHighlights": [
            "prior to completion of authorisation",
            "encrypted using strong cryptography"
        ],
        "tHighlights": [
            "plaintext"
        ],
        "simpleRule": "Before authorisation finishes, queued electronic SAD is allowed only if protected with strong encryption (then deleted straight after)."
    },
    {
        "id": 5,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-pan-protection",
        "cheatSectionId": "cheat-chd-vs-sad",
        "req": "Req 3.4.1 vs 3.5.1",
        "title": "'Displayed / Viewed / Receipt' vs 'Stored at Rest'",
        "clueKeywords": [
            "displayed",
            "screen",
            "paper receipt",
            "stored",
            "render unreadable"
        ],
        "instantHint": "See 'displayed / screen / receipt' → Masking (BIN + last 4, Req 3.4.1). See 'stored' → Encryption, Keyed Hash, Truncation, or Index Token (Req 3.5.1)!",
        "clueExplanation": "Check whether humans are viewing the PAN or disks are storing it. Masking hides digits visually on screens/receipts while full PAN may still exist behind the scenes; it NEVER satisfies stored-PAN unreadability under Req 3.5.1.",
        "trapDistractor": "Masking the PAN on application screens satisfies Requirement 3.5.1 for the underlying SQL database.",
        "trapReasoning": "Candidates mix up visual masking (hiding digits on display) with truncation (permanently deleting middle digits in storage).",
        "correctAnswer": "Masking (minimum digits needed, max BIN 6–8 digits + last 4 under Req 3.4.1) protects displays/receipts only; stored PANs require strong crypto, keyed hash, truncation, or index tokens (Req 3.5.1).",
        "citation": "PCI DSS v4.0.1 Req 3.4.1 & 3.5.1: PAN is masked when displayed; PAN is rendered unreadable anywhere it is stored.",
        "stemExample": "Customer service staff without a documented business need view customer orders on screen. Under Requirement 3.4.1, what is the maximum PAN portion that may be displayed?",
        "drillChoices": [
            "Full PAN if the workstation uses BitLocker",
            "At most the BIN (first 6–8 digits) and the last four digits",
            "Only a keyed cryptographic hash string",
            "First four digits and CVV2"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "3.4.1",
        "qHighlights": [
            "on screen",
            "maximum PAN portion",
            "displayed"
        ],
        "aHighlights": [
            "BIN (first 6–8 digits)",
            "last four digits"
        ],
        "cHighlights": [
            "Masking",
            "BIN 6–8 digits + last 4",
            "displays/receipts only"
        ],
        "tHighlights": [
            "SQL database"
        ],
        "simpleRule": "'Displayed on screen or receipt' points to visual masking (at most BIN + last 4 digits), whereas 'stored' requires encryption, hashing, truncation, or tokens."
    },
    {
        "id": 6,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-11-scans-pentest-fim",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 11.3.2 vs 11.3.1.2",
        "title": "'External Scan' (ASV, CVSS < 4.0) vs 'Internal Scan' (Authenticated)",
        "clueKeywords": [
            "external vulnerability scan",
            "Internet-facing",
            "ASV",
            "internal vulnerability scan",
            "authenticated"
        ],
        "instantHint": "See 'external / public IP scan' → PCI SSC ASV quarterly, no CVSS ≥ 4.0 (11.3.2). See 'internal scan' → Authenticated scan by qualified staff quarterly (11.3.1.2)!",
        "clueExplanation": "Spot the direction keyword! 'External' requires an independent PCI SSC Approved Scanning Vendor (ASV) with zero vulnerabilities CVSS ≥ 4.0. 'Internal' allows qualified internal staff—but in v4.0.1 MUST be an authenticated scan (Req 11.3.1.2).",
        "trapDistractor": "Internal IT staff run quarterly external scans with Nessus, or run unauthenticated internal scans.",
        "trapReasoning": "Internal staff are allowed for internal scans, tempting candidates to use them for external scans too—or to forget v4.0.1's mandatory authenticated internal scan rule.",
        "correctAnswer": "External scans: quarterly by a PCI SSC ASV (CVSS < 4.0 to pass, Req 11.3.2). Internal scans: quarterly authenticated scans by qualified internal/external personnel (Req 11.3.1 & 11.3.1.2).",
        "citation": "PCI DSS v4.0.1 Req 11.3.1.2 & 11.3.2: Internal vulnerability scans are performed via authenticated scanning; external scans are performed by a PCI SSC ASV.",
        "stemExample": "Which two conditions are mandatory in PCI DSS v4.0.1 to differentiate quarterly internal vulnerability scans from quarterly external vulnerability scans?",
        "drillChoices": [
            "Internal scans must use an ASV; external scans are annual",
            "Internal scans must be authenticated (11.3.1.2); external scans must be run by a PCI SSC ASV (11.3.2)",
            "Both internal and external scans must be run by an external QSA",
            "External scans allow CVSS 6.9 vulnerabilities without remediation"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "11.3.2",
        "qHighlights": [
            "internal vulnerability scans",
            "external vulnerability scans"
        ],
        "aHighlights": [
            "Internal scans must be authenticated",
            "external scans must be run by a PCI SSC ASV"
        ],
        "cHighlights": [
            "External scans: quarterly by a PCI SSC ASV",
            "Internal scans: quarterly authenticated scans"
        ],
        "tHighlights": [
            "Internal IT staff run quarterly external scans",
            "unauthenticated"
        ],
        "simpleRule": "Internal quarterly scans must be authenticated (logged-in); external quarterly scans must be run by an independent PCI SSC ASV."
    },
    {
        "id": 7,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-11-scans-pentest-fim",
        "cheatSectionId": "cheat-top-traps",
        "req": "Req 11.4 vs 11.3",
        "title": "'Exploit / Simulate Attacker' (Pen Test) vs 'Identify Missing Patches' (Scan)",
        "clueKeywords": [
            "exploit",
            "simulate real-world attack",
            "network and application layer",
            "penetration test"
        ],
        "instantHint": "See 'actively exploit / chain flaws / simulate attacker' → Penetration Test (annually & after changes, Req 11.4), NOT Vulnerability Scan (quarterly, Req 11.3)!",
        "clueExplanation": "Vulnerability scanning passively checks signatures and missing patches every 3 months. Penetration testing actively attempts to exploit and chain network + application flaws to breach the CDE at least annually (and after significant changes) by a qualified independent internal or external tester.",
        "trapDistractor": "Running automated credentialed vulnerability scans every month replaces annual penetration testing.",
        "trapReasoning": "More frequent scanning sounds thorough, but automated scanners never perform manual multi-step exploitation across network and application layers.",
        "correctAnswer": "Active manual/automated penetration testing covering network and application layers internally and externally at least every 12 months and after significant changes (Req 11.4).",
        "citation": "PCI DSS v4.0.1 Req 11.4.2 & 11.4.3: External and internal penetration testing is performed per methodology at least once every 12 months and after significant changes.",
        "stemExample": "Which PCI DSS activity requires a qualified tester to actively attempt to exploit identified weaknesses across both network and application layers?",
        "drillChoices": [
            "Quarterly ASV scanning (Req 11.3.2)",
            "Weekly File Integrity Monitoring (Req 11.5.2)",
            "Annual internal and external penetration testing (Req 11.4)",
            "Semi-annual firewall ruleset review (Req 1.2.7)"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "11.4",
        "qHighlights": [
            "actively attempt to exploit",
            "network and application layers"
        ],
        "aHighlights": [
            "Annual internal and external penetration testing"
        ],
        "cHighlights": [
            "penetration testing",
            "network and application layers",
            "every 12 months"
        ],
        "tHighlights": [
            "vulnerability scans"
        ],
        "simpleRule": "'Actively exploit weaknesses' always points to annual Penetration Testing (Req 11.4), not quarterly vulnerability scanning."
    },
    {
        "id": 8,
        "category": "scoping",
        "categoryName": "Entity Roles & Scoping",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-segmentation-reduction",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 11.4.5 vs 11.4.6",
        "title": "'Service Provider' + 'Segmentation Testing' = Every 6 Months",
        "clueKeywords": [
            "segmentation controls",
            "penetration testing",
            "Service Provider",
            "isolate CDE"
        ],
        "instantHint": "See 'Service Provider' + 'segmentation testing' → Every 6 months (Req 11.4.6)! See 'Merchant' + 'segmentation testing' → Every 12 months (Req 11.4.5)!",
        "clueExplanation": "Segmentation is optional, NOT mandatory—but whenever segmentation is used to reduce PCI DSS scope, isolation must be verified via penetration testing: annually for Merchants (Req 11.4.5) and every 6 months for Service Providers (Req 11.4.6), plus after any segmentation changes.",
        "trapDistractor": "Every 12 months during the annual ROC assessment, or segmentation is mandatory for all entities.",
        "trapReasoning": "Candidates apply the 12-month Merchant rule to a Service Provider stem, or fall for options claiming PCI DSS mandates network segmentation.",
        "correctAnswer": "Service Providers using segmentation to reduce scope must penetration-test segmentation controls at least once every six months and after any changes (Req 11.4.6).",
        "citation": "PCI DSS v4.0.1 Req 11.4.6: Additional requirement for service providers only — penetration testing is performed on segmentation controls at least once every six months.",
        "stemExample": "A managed hosting Service Provider uses firewall segmentation to isolate its CDE from corporate subnets. How frequently must it penetration-test those segmentation controls?",
        "drillChoices": [
            "At least once every 12 months",
            "At least once every six months and after any segmentation changes",
            "Weekly via automated ping sweeps",
            "Once every three years"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "11.4.6",
        "qHighlights": [
            "Service Provider",
            "How frequently",
            "penetration-test those segmentation controls"
        ],
        "aHighlights": [
            "every six months",
            "after any segmentation changes"
        ],
        "cHighlights": [
            "Service Providers",
            "penetration-test segmentation controls",
            "every six months"
        ],
        "tHighlights": [
            "Every 12 months"
        ],
        "simpleRule": "Service Providers penetration-test network segmentation every 6 months (Merchants test segmentation every 12 months)."
    },
    {
        "id": 9,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-5-6-malware-apps",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 6.3.3",
        "title": "'Critical / High-Security Patches' = Within One Month (30 Days)",
        "clueKeywords": [
            "critical security patches",
            "high-security",
            "vendor release",
            "timeframe"
        ],
        "instantHint": "See 'critical / high security patches' → Within 1 month (30 days) of release (Req 6.3.3); lower-severity patches follow Req 12.3.1 TRA!",
        "clueExplanation": "Look at patch severity in the stem: 'critical' or 'high' patches have a fixed 1-month (30-day) deadline under Req 6.3.3. Medium/low patches do NOT use 30 days—they follow timeframes justified in the entity's Targeted Risk Analysis (Req 12.3.1).",
        "trapDistractor": "Within 14 days for critical patches, or within 90 days during quarterly maintenance.",
        "trapReasoning": "14 days sounds impressively strict and 90 days matches quarterly scans, luring candidates away from PCI DSS's exact one-month rule.",
        "correctAnswer": "Install critical and high-security patches/updates within one month (30 days) of vendor release (Req 6.3.3); address other patches per the entity's TRA.",
        "citation": "PCI DSS v4.0.1 Req 6.3.3: Critical/high-security patches and updates are installed within one month of release.",
        "stemExample": "Under PCI DSS Requirement 6.3.3, what is the maximum timeframe allowed to install a vendor-released critical security patch on a CDE server?",
        "drillChoices": [
            "Within 72 hours of release",
            "Within 14 calendar days of release",
            "Within one month (30 days) of release",
            "Within three months prior to the next ASV scan"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "6.3.3",
        "qHighlights": [
            "maximum timeframe",
            "critical security patch"
        ],
        "aHighlights": [
            "Within one month (30 days) of release"
        ],
        "cHighlights": [
            "critical and high-security patches",
            "within one month (30 days)"
        ],
        "tHighlights": [
            "Within 14 days",
            "within 90 days"
        ],
        "simpleRule": "Critical and high-security patches always have a strict 1-month (30-day) installation deadline from vendor release."
    },
    {
        "id": 10,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-5-6-malware-apps",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 6.4.3 & 11.6.1",
        "title": "'Consumer Browser / Payment-Page Scripts / E-Skimming' vs 'WAF'",
        "clueKeywords": [
            "consumer's browser",
            "payment page scripts",
            "e-skimming",
            "Magecart",
            "HTTP headers"
        ],
        "instantHint": "See 'consumer's browser / payment-page scripts / e-skimming' → Script inventory + justification + integrity (6.4.3) & weekly tamper alert (11.6.1), NOT a WAF!",
        "clueExplanation": "Where does the code execute? If the stem mentions JavaScript loaded in the shopper's browser or e-skimming/formjacking, a server-side WAF cannot see third-party scripts pulled straight into the browser DOM. Think Req 6.4.3 + Req 11.6.1!",
        "trapDistractor": "Deploying a network Web Application Firewall (WAF) in front of the merchant's origin web server.",
        "trapReasoning": "WAFs protect servers from inbound SQLi/XSS HTTP requests (Req 6.4.2), so test-takers pick WAF for any web attack—missing the 'consumer's browser' clue.",
        "correctAnswer": "Authorise, inventory, justify, and assure integrity (e.g. SRI/CSP) of every payment-page script (Req 6.4.3) + run tamper/HTTP-header detection at least weekly or per TRA (Req 11.6.1).",
        "citation": "PCI DSS v4.0.1 Req 6.4.3 & 11.6.1: All payment page scripts loaded and executed in the consumer's browser are managed; unauthorised script/header changes are alerted weekly or per TRA.",
        "stemExample": "Which PCI DSS v4.0.1 controls directly address client-side e-skimming attacks affecting JavaScript loaded and executed in the consumer's browser on an e-commerce checkout page?",
        "drillChoices": [
            "Perimeter stateful firewall rulesets reviewed every six months (Req 1.2.7)",
            "Payment-page script authorisation, inventory & integrity (Req 6.4.3) plus weekly tamper detection (Req 11.6.1)",
            "Full-disk BitLocker encryption on the web server (Req 3.5.1.2)",
            "Quarterly rogue wireless access point scanning (Req 11.2.1)"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "6.4.3",
        "qHighlights": [
            "e-skimming",
            "JavaScript",
            "consumer's browser",
            "checkout page"
        ],
        "aHighlights": [
            "Payment-page script authorisation, inventory & integrity",
            "weekly tamper detection"
        ],
        "cHighlights": [
            "Authorise, inventory, justify, and assure integrity",
            "payment-page script",
            "at least weekly"
        ],
        "tHighlights": [
            "Web Application Firewall (WAF)"
        ],
        "simpleRule": "Scripts running in the shopper's browser bypass server firewalls — they need script inventory/integrity (6.4.3) and weekly tamper alerts (11.6.1)."
    },
    {
        "id": 11,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-5-6-malware-apps",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 6.4.2",
        "title": "'Public-Facing Web Application' = Mandatory Automated WAF (No Code-Review Swap!)",
        "clueKeywords": [
            "public-facing web application",
            "automated technical solution",
            "continually detects and prevents",
            "6.4.2"
        ],
        "instantHint": "See 'protect public-facing web applications' in v4.0.1 → Mandatory continually active automated WAF (6.4.2); annual code review alone is NO LONGER allowed!",
        "clueExplanation": "Watch out for the legacy v3.2.1 rule! Under v3.2.1 Req 6.6 you could choose EITHER a WAF OR a periodic manual application vulnerability assessment. Under v4.0.1 Req 6.4.2, an automated technical solution (WAF) continually detecting and preventing web attacks is mandatory.",
        "trapDistractor": "Performing an annual manual secure code review instead of deploying a Web Application Firewall.",
        "trapReasoning": "Anyone who studied older v3.2.1 notes remembers 'WAF or code review'—which is now a classic v4.0.1 failure trap.",
        "correctAnswer": "Deploy an automated technical solution (such as a WAF) in front of public-facing web applications that continually detects and prevents web-based attacks (Req 6.4.2).",
        "citation": "PCI DSS v4.0.1 Req 6.4.2: For public-facing web applications, an automated technical solution is deployed that continually detects and prevents web-based attacks.",
        "stemExample": "A merchant asks whether an annual manual secure code review satisfies PCI DSS v4.0.1 Requirement 6.4.2 for its public-facing web application without deploying a WAF. What is correct?",
        "drillChoices": [
            "Yes — manual code review remains an equal alternative to a WAF",
            "No — Req 6.4.2 mandates an automated technical solution (e.g. WAF) that continually detects and prevents web attacks",
            "Yes — provided an ASV scan passes every six months",
            "Only Service Providers need a WAF under v4.0.1"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "6.4.2",
        "qHighlights": [
            "manual secure code review",
            "Requirement 6.4.2",
            "public-facing web application",
            "without deploying a WAF"
        ],
        "aHighlights": [
            "No",
            "automated technical solution (e.g. WAF)",
            "continually detects and prevents web attacks"
        ],
        "cHighlights": [
            "automated technical solution (such as a WAF)",
            "continually detects and prevents web-based attacks"
        ],
        "tHighlights": [
            "manual secure code review"
        ],
        "simpleRule": "In PCI DSS v4.0.1, public-facing web apps MUST have a continually active automated WAF — manual code review alone is no longer allowed."
    },
    {
        "id": 12,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-7-8-access-mfa",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 8.4.2 & 8.4.3",
        "title": "'All Access Into the CDE' = Universal MFA (Plus 3 Narrow Exceptions)",
        "clueKeywords": [
            "all access into the CDE",
            "Multi-Factor Authentication",
            "internal LAN",
            "POI cashier",
            "FIDO2"
        ],
        "instantHint": "See 'workforce access into the CDE (even from internal LAN)' → MFA mandatory (8.4.2)! Know the 3 exclusions: app accounts, single-card POI terminals, FIDO2-only!",
        "clueExplanation": "In v4.0.1 Req 8.4.2, MFA is required for ALL workforce access into the CDE—not just remote VPN or non-console admins! Also spot the 3 exact exclusions in Req 8.4.2: (1) automated app/system accounts, (2) user accounts on POI terminals accessing only one card number at a time, and (3) phishing-resistant FIDO2-only accounts.",
        "trapDistractor": "Standard internal users sitting inside the office LAN only need a 12-character password to log into CDE servers.",
        "trapReasoning": "Under v3.2.1 internal non-admin CDE users didn't always need MFA; under v4.0.1 Req 8.4.2 every person accessing the CDE needs MFA.",
        "correctAnswer": "MFA is required for ALL individual access into the CDE (Req 8.4.2) and all remote access from outside the entity's network that could reach the CDE (Req 8.4.3).",
        "citation": "PCI DSS v4.0.1 Req 8.4.2: MFA is implemented for all access into the CDE (with specific applicability exclusions for app accounts, single-card POI terminals, and FIDO2).",
        "stemExample": "An internal finance analyst sitting on the corporate office LAN logs into a CDE reporting database using a non-administrative account. Under Req 8.4.2, is MFA required?",
        "drillChoices": [
            "No — MFA applies only to remote VPN users outside the office",
            "No — MFA applies only to root and domain administrators",
            "Yes — Req 8.4.2 requires MFA for all individual workforce access into the CDE",
            "Only if the password is shorter than 12 characters"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "8.4.2",
        "qHighlights": [
            "corporate office LAN",
            "logs into a CDE",
            "non-administrative account",
            "is MFA required"
        ],
        "aHighlights": [
            "Yes",
            "MFA for all individual workforce access into the CDE"
        ],
        "cHighlights": [
            "MFA is required for ALL individual access into the CDE"
        ],
        "tHighlights": [
            "only need a 12-character password"
        ],
        "simpleRule": "In v4.0.1 (Req 8.4.2), MFA is mandatory for ALL workforce logins into the CDE — even non-admin staff sitting inside the office LAN."
    },
    {
        "id": 13,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-approaches-tra",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "Appendices B & C",
        "title": "'Cost-Prohibitive / Budget Shortfall' = NEVER a Valid Compensating Control",
        "clueKeywords": [
            "cost-prohibitive",
            "budget constraint",
            "too expensive",
            "compensating control"
        ],
        "instantHint": "See 'too expensive / budget constraint' + 'compensating control' → INVALID! Needs legitimate technical/business constraint + 'above and beyond' (Appendix B/C)!",
        "clueExplanation": "Whenever an exam stem cites cost, budget, staffing shortage, or convenience as the reason for a Compensating Control, reject it immediately! Compensating controls require a documented technical or business constraint, must go above and beyond other PCI DSS rules, expire annually, and ARE allowed on SAQs.",
        "trapDistractor": "Accept the compensating control if the CFO signs off that upgrading hardware exceeds the annual IT budget.",
        "trapReasoning": "Real-world risk registers often accept cost justifications, but PCI DSS Appendix B explicitly bars financial cost.",
        "correctAnswer": "Reject financial cost: Compensating Controls require a legitimate technical or business constraint, commensurate risk mitigation above and beyond other PCI rules, and annual re-validation.",
        "citation": "PCI DSS v4.0.1 Appendices B & C: Financial constraints are not valid justifications for compensating controls.",
        "stemExample": "A retailer asks to use a Compensating Control Worksheet because upgrading end-of-life Windows POS tills is cost-prohibitive this financial year. What is the PCI DSS rule?",
        "drillChoices": [
            "Valid if approved by the company's Internal Security Assessor",
            "Invalid — financial cost is never a legitimate constraint for a compensating control",
            "Valid for up to three years if logged in Part 4 of the AOC",
            "Valid only on SAQ D"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "Compensating",
        "qHighlights": [
            "Compensating Control Worksheet",
            "cost-prohibitive"
        ],
        "aHighlights": [
            "Invalid",
            "financial cost is never a legitimate constraint"
        ],
        "cHighlights": [
            "Reject financial cost",
            "legitimate technical or business constraint"
        ],
        "tHighlights": [
            "CFO signs off",
            "IT budget"
        ],
        "simpleRule": "Money or budget cost is NEVER accepted as a reason for a Compensating Control — only genuine technical or business constraints count."
    },
    {
        "id": 14,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "Reporting Fundamentals",
        "weakTopicId": "rep-roc-aoc-sampling",
        "cheatSectionId": "cheat-reporting-roc-aoc",
        "req": "Appendices D & E · Req 12.3.2",
        "title": "'Customised Approach' = No Constraint, Assessor Derives Tests, BANNED on SAQs!",
        "clueKeywords": [
            "Customised Approach",
            "Customized Approach",
            "Controls Matrix",
            "SAQ",
            "who writes testing procedures"
        ],
        "instantHint": "See 'Customised Approach' → Needs NO technical constraint, requires Controls Matrix + Req 12.3.2 TRA, QSA/ISA derives tests, and STRICTLY BANNED on all SAQs!",
        "clueExplanation": "Three huge Customised Approach clues: (1) Unlike Compensating Controls, NO constraint is needed—it's for mature innovative controls; (2) the entity writes the Appendix D Controls Matrix + Req 12.3.2 TRA while the ASSESSOR (QSA/ISA) derives custom testing procedures; (3) it is ROC-ONLY (forbidden on all SAQs and on Req 3.3.1).",
        "trapDistractor": "An SAQ A-EP or SAQ D merchant uses the Customised Approach, or the merchant writes its own audit test scripts.",
        "trapReasoning": "Candidates confuse Compensating Controls (allowed on SAQs, needs constraint) with the Customised Approach (forbidden on SAQs, no constraint).",
        "correctAnswer": "Customised Approach requires a Controls Matrix (Appendix D) + annual Req 12.3.2 TRA, assessor-derived testing procedures, and a ROC (never eligible on any SAQ or on Req 3.3.1).",
        "citation": "PCI DSS v4.0.1 Section 8 & Appendices D/E: Entities completing SAQs are not eligible to use the Customised Approach; assessors derive testing procedures.",
        "stemExample": "A merchant validating via SAQ D wants to use the Customised Approach for Requirement 8 password rules because it uses an innovative behavioural control. Is this permitted?",
        "drillChoices": [
            "Yes — any merchant on SAQ D may use the Customised Approach",
            "No — SAQ entities are ineligible for the Customised Approach; it requires a ROC assessment by a QSA or ISA",
            "Yes — if the merchant files a Compensating Control Worksheet",
            "Only if the merchant writes the assessor's testing procedures"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "Customised",
        "qHighlights": [
            "validating via SAQ D",
            "Customised Approach",
            "Is this permitted"
        ],
        "aHighlights": [
            "No",
            "SAQ entities are ineligible for the Customised Approach",
            "requires a ROC"
        ],
        "cHighlights": [
            "Customised Approach",
            "never eligible on any SAQ"
        ],
        "tHighlights": [
            "SAQ D merchant uses the Customised Approach"
        ],
        "simpleRule": "The Customised Approach is strictly banned on every SAQ — it can only be used in a full QSA or ISA Report on Compliance (ROC)."
    },
    {
        "id": 15,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-approaches-tra",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 12.3.1 vs 12.3.2",
        "title": "'Periodically / Frequency Defined by Entity' = Req 12.3.1 TRA (Reviewed Annually)",
        "clueKeywords": [
            "periodically",
            "frequency defined by the entity",
            "Targeted Risk Analysis",
            "12.3.1 vs 12.3.2"
        ],
        "instantHint": "See 'frequency defined by the entity' (e.g. POI checks, malware scans, non-CDE logs) → Req 12.3.1 TRA reviewed every 12 months (12.3.2 is Customised Approach!)!",
        "clueExplanation": "Don't let the exam swap the two TRAs! Whenever a Defined Approach requirement lets the entity define how often an activity runs (e.g. 5.3.2.1 malware scans, 9.5.1.2.1 POI skimming checks, 10.4.2.1 non-CDE log reviews), that requires a Req 12.3.1 TRA reviewed every 12 months. Req 12.3.2 is exclusively for the Customised Approach.",
        "trapDistractor": "Management picks any convenient frequency informally, or cites Requirement 12.3.2 for Defined Approach frequencies.",
        "trapReasoning": "Both 12.3.1 and 12.3.2 are called 'Targeted Risk Analysis', making 12.3.2 the #1 clause-swap distractor!",
        "correctAnswer": "Document a formal Targeted Risk Analysis under Requirement 12.3.1 justifying the chosen frequency and review it at least once every 12 months.",
        "citation": "PCI DSS v4.0.1 Req 12.3.1: Each PCI DSS requirement that provides flexibility for response frequency is supported by a documented TRA reviewed every 12 months.",
        "stemExample": "Which PCI DSS v4.0.1 clause governs the documented Targeted Risk Analysis used to determine flexible control frequencies under the Defined Approach?",
        "drillChoices": [
            "Requirement 12.3.1 (reviewed at least once every 12 months)",
            "Requirement 12.3.2 (exclusive to the Customised Approach)",
            "Requirement 12.3.3 (annual cryptographic cipher suite review)",
            "Appendix C (Compensating Control Worksheet)"
        ],
        "drillCorrectIdx": 0,
        "searchRel": "12.3.1",
        "qHighlights": [
            "Targeted Risk Analysis",
            "flexible control frequencies",
            "Defined Approach"
        ],
        "aHighlights": [
            "Requirement 12.3.1",
            "every 12 months"
        ],
        "cHighlights": [
            "Targeted Risk Analysis under Requirement 12.3.1",
            "every 12 months"
        ],
        "tHighlights": [
            "Requirement 12.3.2"
        ],
        "simpleRule": "Flexible frequencies in the Defined Approach use a Req 12.3.1 TRA (reviewed every 12 months) — Req 12.3.2 is only for the Customised Approach."
    },
    {
        "id": 16,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-ecommerce",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ A (r1) vs SAQ A-EP",
        "title": "'URL Redirect / Hosted Iframe' (`SAQ A`) vs 'Merchant Delivers Form / Direct Post' (`SAQ A-EP`)",
        "clueKeywords": [
            "URL redirect",
            "third-party hosted iframe",
            "Direct Post",
            "merchant server delivers HTML/JS",
            "script attacks"
        ],
        "instantHint": "See 'redirect / TPSP iframe' → SAQ A (e-comm & MOTO; v4.0.1 checks script protection). See 'merchant server serves HTML form / Direct Post / JS' → SAQ A-EP (e-comm ONLY)!",
        "clueExplanation": "Ask: Whose web server delivers the payment fields or checkout JavaScript? 100% TPSP-hosted redirect or iframe = SAQ A (and under v4.0.1 SAQ A r1, iframe merchants confirm their site isn't susceptible to script attacks). Merchant web server delivers the HTML form or Direct Post JS straight from browser to gateway = SAQ A-EP (never valid for MOTO!).",
        "trapDistractor": "Merchant using Direct Post (HTML form served from merchant's web server posting straight to gateway) picks SAQ A.",
        "trapReasoning": "Because card digits bypass the merchant's server on submission, test-takers assume SAQ A—forgetting that compromised merchant HTML/JS can skim the browser!",
        "correctAnswer": "SAQ A: 100% outsourced redirect/TPSP-iframe (card-not-present e-comm & MOTO). SAQ A-EP: e-commerce ONLY where merchant web server serves the checkout page/Direct Post/JS.",
        "citation": "PCI SSC SAQ A (v4.0.1 r1) & SAQ A-EP Eligibility Criteria.",
        "stemExample": "An online shop hosts its own checkout HTML page using Direct Post so card details post from the shopper's browser directly to a compliant payment gateway. Which SAQ applies?",
        "drillChoices": [
            "SAQ A",
            "SAQ A-EP",
            "SAQ C-VT",
            "SAQ B-IP"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "SAQ A-EP",
        "qHighlights": [
            "online shop hosts its own checkout HTML page",
            "Direct Post",
            "Which SAQ"
        ],
        "aHighlights": [
            "SAQ A-EP"
        ],
        "cHighlights": [
            "SAQ A-EP",
            "merchant web server serves the checkout page/Direct Post/JS"
        ],
        "tHighlights": [
            "picks SAQ A"
        ],
        "simpleRule": "When the merchant's own web server delivers the checkout HTML or Direct Post script, it cannot use SAQ A — it needs SAQ A-EP."
    },
    {
        "id": 17,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-ecommerce",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ D vs SAQ A-EP",
        "title": "'PAN Passes Through Backend API in RAM Only' = Forces `SAQ D`!",
        "clueKeywords": [
            "passes through server RAM",
            "backend API proxy",
            "zero disk storage",
            "forwards JSON PAN"
        ],
        "instantHint": "See 'PAN touches merchant server / API even only in volatile RAM without saving to disk' → Disqualifies SAQ A & SAQ A-EP; forces SAQ D!",
        "clueExplanation": "Both SAQ A and SAQ A-EP strictly require that the merchant does NOT electronically receive or transmit cardholder data on merchant servers. Even a microsecond in merchant server RAM during an API proxy call brings the server into the CDE and forces SAQ D!",
        "trapDistractor": "SAQ A-EP applies because the Node.js API only holds the PAN in volatile RAM and never writes it to disk.",
        "trapReasoning": "Developers equate 'no database storage' with SAQ A-EP, missing that 'process or transmit' on merchant servers disqualifies SAQ A-EP.",
        "correctAnswer": "SAQ D for Merchants is mandatory whenever cardholder data is received, processed, or transmitted by the merchant's own backend servers—even exclusively in RAM.",
        "citation": "PCI SSC SAQ A-EP Eligibility: Merchant does not receive, process, or transmit any cardholder data on merchant systems/premises.",
        "stemExample": "An e-commerce mobile app posts `{pan, exp}` to the merchant's cloud API container, which holds it solely in RAM to forward to the payment gateway and never writes to disk. Which SAQ applies?",
        "drillChoices": [
            "SAQ A",
            "SAQ A-EP",
            "SAQ C",
            "SAQ D for Merchants"
        ],
        "drillCorrectIdx": 3,
        "searchRel": "SAQ A-EP",
        "qHighlights": [
            "merchant's cloud API",
            "holds it solely in RAM",
            "never writes to disk",
            "Which SAQ"
        ],
        "aHighlights": [
            "SAQ D for Merchants"
        ],
        "cHighlights": [
            "SAQ D for Merchants",
            "merchant's own backend servers—even exclusively in RAM"
        ],
        "tHighlights": [
            "SAQ A-EP",
            "volatile RAM"
        ],
        "simpleRule": "If card numbers touch the merchant's own server even briefly in RAM without saving to disk, SAQ A and A-EP are disqualified — pick SAQ D."
    },
    {
        "id": 18,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-cvt-p2pe",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ C-VT",
        "title": "'Web Browser Virtual Terminal' (`SAQ C-VT`) vs 'Attached USB Card Reader' Trap",
        "clueKeywords": [
            "Virtual Terminal",
            "typed one at a time",
            "web browser",
            "USB card reader",
            "swipe wedge"
        ],
        "instantHint": "See 'keyboard entry one at a time in browser Virtual Terminal on isolated PC' → SAQ C-VT! See 'attached USB swipe reader' → DISQUALIFIES SAQ C-VT!",
        "clueExplanation": "SAQ C-VT is strictly for manual keyboard entry of single transactions into a compliant TPSP's browser Virtual Terminal on an isolated computer. Plugging any hardware card reader (e.g. a USB magnetic-stripe wedge) into that PC immediately disqualifies SAQ C-VT!",
        "trapDistractor": "Attaching a USB swipe reader to speed up walk-in payments still qualifies for SAQ C-VT.",
        "trapReasoning": "Staff still see the same web browser Virtual Terminal on screen, so candidates overlook SAQ C-VT's 'no attached hardware card reader' rule.",
        "correctAnswer": "SAQ C-VT requires manual keyboard entry only in a hosted web browser Virtual Terminal on an isolated PC with zero attached card readers (attaching a reader forces SAQ D unless listed P2PE/SAQ C eligible).",
        "citation": "PCI SSC SAQ C-VT Eligibility: Computer does not have hardware attached that is used to capture account data (no card readers).",
        "stemExample": "A receptionist uses an isolated PC to open a processor's web-browser Virtual Terminal, and plugs in a USB magnetic-stripe reader to swipe walk-in cards. Does the business still qualify for SAQ C-VT?",
        "drillChoices": [
            "Yes — because transactions are still submitted via a web browser",
            "No — attaching a hardware card reader immediately disqualifies SAQ C-VT",
            "Yes — if the USB reader uses keyboard-emulation mode",
            "They qualify for SAQ A instead"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "SAQ C-VT",
        "qHighlights": [
            "web-browser Virtual Terminal",
            "plugs in a USB magnetic-stripe reader",
            "qualify for SAQ C-VT"
        ],
        "aHighlights": [
            "No",
            "attaching a hardware card reader immediately disqualifies SAQ C-VT"
        ],
        "cHighlights": [
            "manual keyboard entry only",
            "zero attached card readers"
        ],
        "tHighlights": [
            "USB swipe reader",
            "still qualifies for SAQ C-VT"
        ],
        "simpleRule": "SAQ C-VT allows manual keyboard typing ONLY — plugging any USB swipe or chip reader into that PC immediately disqualifies SAQ C-VT."
    },
    {
        "id": 19,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-disqualifiers-d",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ D for Service Providers",
        "title": "'Service Provider' + 'Which SAQ?' = ALWAYS `SAQ D for Service Providers`",
        "clueKeywords": [
            "Service Provider",
            "TPSP",
            "eligible to self-assess",
            "which SAQ"
        ],
        "instantHint": "See 'Service Provider' + 'SAQ' → ALWAYS SAQ D for Service Providers! Service providers can NEVER use SAQ A, A-EP, B, B-IP, C, C-VT, or P2PE!",
        "clueExplanation": "Even if a stem emphasises that a Service Provider 'never stores cardholder data' or 'only hosts redirects', shorter SAQs (A through P2PE) are exclusively for Merchants. Every SAQ-eligible Service Provider must complete SAQ D for Service Providers.",
        "trapDistractor": "SAQ A because the Service Provider stores zero cardholder data on disk.",
        "trapReasoning": "'No stored card data' screams SAQ A to rushed readers who miss that the subject is a Service Provider rather than a Merchant.",
        "correctAnswer": "SAQ D for Service Providers is the ONLY Self-Assessment Questionnaire ever available to a Service Provider.",
        "citation": "PCI SSC SAQ Instructions & Guidelines: All service providers eligible to complete an SAQ must complete SAQ D for Service Providers.",
        "stemExample": "A Level 2 Third-Party Service Provider hosts redirect payment links, stores zero cardholder data, and is permitted by brands to self-assess. Which SAQ must it complete?",
        "drillChoices": [
            "SAQ A",
            "SAQ A-EP",
            "SAQ D for Merchants",
            "SAQ D for Service Providers"
        ],
        "drillCorrectIdx": 3,
        "searchRel": "SAQ D",
        "qHighlights": [
            "Third-Party Service Provider",
            "stores zero cardholder data",
            "Which SAQ"
        ],
        "aHighlights": [
            "SAQ D for Service Providers"
        ],
        "cHighlights": [
            "SAQ D for Service Providers",
            "ONLY Self-Assessment Questionnaire ever available to a Service Provider"
        ],
        "tHighlights": [
            "SAQ A"
        ],
        "simpleRule": "Service Providers can NEVER use short merchant SAQs (A, B, C, or P2PE) — even with zero stored data, they must use SAQ D for Service Providers."
    },
    {
        "id": 20,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-disqualifiers-d",
        "cheatSectionId": "cheat-saq-decision",
        "req": "Paper vs Electronic CHD on SAQs",
        "title": "'Paper Receipts Only' vs 'Encrypted PAN / .MP3 Recording' on Short SAQs",
        "clueKeywords": [
            "paper receipts",
            "stores electronically",
            "encrypted PAN",
            ".mp3 call recording",
            "PSP tokens"
        ],
        "instantHint": "See 'paper receipts only' OR 'PSP tokens' → Still eligible for short SAQs! See 'electronic CHD (even AES-encrypted PANs or .mp3 audio)' → Forces SAQ D!",
        "clueExplanation": "Distinguish physical paper and tokens from electronic CHD! Retaining paper-only charge slips/order forms (locked & shredded per Req 9.4) or third-party tokens does NOT disqualify SAQ A, B, B-IP, C, C-VT, or P2PE. Retaining ANY electronic CHD (SQL encrypted PANs, `.mp3` call recordings, PDFs) forces SAQ D!",
        "trapDistractor": "Storing paper merchant receipts forces SAQ D, OR storing AES-256 encrypted PANs in SQL still allows SAQ C.",
        "trapReasoning": "Candidates either think ANY storage (even paper) kills short SAQs, or think AES encryption rescues electronic storage from SAQ D—both are backward!",
        "correctAnswer": "Paper-only receipts (protected under Req 9.4) and TPSP tokens preserve short-SAQ eligibility; ANY electronic CHD storage (even encrypted) mandates SAQ D for Merchants.",
        "citation": "PCI SSC SAQ Instructions: Short SAQs prohibit electronic CHD storage; paper media controls (Req 9) are included inside short SAQs.",
        "stemExample": "A boutique uses a standalone IP terminal connected solely to its processor, stores zero electronic CHD, and keeps signed paper terminal receipts in a locked cabinet. Which SAQ applies?",
        "drillChoices": [
            "SAQ D because paper receipts contain CHD",
            "SAQ B-IP (paper-only storage protected per Req 9 does not disqualify short SAQs)",
            "SAQ A-EP",
            "SAQ C-VT"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "paper",
        "qHighlights": [
            "standalone IP terminal",
            "stores zero electronic CHD",
            "paper terminal receipts",
            "Which SAQ"
        ],
        "aHighlights": [
            "SAQ B-IP",
            "paper-only storage protected per Req 9 does not disqualify short SAQs"
        ],
        "cHighlights": [
            "Paper-only receipts",
            "preserve short-SAQ eligibility",
            "electronic CHD storage (even encrypted) mandates SAQ D"
        ],
        "tHighlights": [
            "paper merchant receipts forces SAQ D"
        ],
        "simpleRule": "Paper receipts locked in a cabinet do NOT disqualify short SAQs like SAQ B-IP — only electronic card storage forces SAQ D."
    },
    {
        "id": 21,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-terminals-pos",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ B vs SAQ B-IP vs SAQ C",
        "title": "'Analogue Line' (`SAQ B`) vs 'VoIP Adapter' Trap vs '4G SIM / IP Standalone' (`SAQ B-IP`)",
        "clueKeywords": [
            "analogue telephone line",
            "VoIP adapter",
            "4G/5G cellular SIM",
            "standalone PTS IP terminal",
            "connected to office PC"
        ],
        "instantHint": "See 'analogue landline / imprinter' → SAQ B ('VoIP adapter' kills SAQ B!). See 'standalone Ethernet/Wi-Fi/4G SIM terminal' → SAQ B-IP ('linked to PC' kills B-IP!)!",
        "clueExplanation": "Three classic terminal traps: (1) Plugging a dial-up terminal into a broadband VoIP ATA adapter sends packets over IP and disqualifies SAQ B; (2) a standalone PTS terminal using a 4G/5G cellular SIM or Ethernet straight to the processor qualifies for SAQ B-IP; (3) linking an IP terminal to a back-office PC disqualifies SAQ B-IP (isolated POS software + reader = SAQ C).",
        "trapDistractor": "A food-truck terminal with a 4G cellular SIM uses SAQ B, or a dial-up terminal on a VoIP broadband adapter uses SAQ B.",
        "trapReasoning": "4G wireless sounds like 'phone' so people guess SAQ B, while an RJ-11 phone cord into a VoIP router looks like analogue dial-up.",
        "correctAnswer": "Analogue PSTN/imprinter only = SAQ B; standalone PTS terminal over IP/Ethernet/Wi-Fi/4G SIM = SAQ B-IP; isolated POS software/system with card reader = SAQ C.",
        "citation": "PCI SSC SAQ B, SAQ B-IP & SAQ C Eligibility Criteria.",
        "stemExample": "A market trader accepts cards on a standalone PTS-approved terminal equipped with a 4G cellular SIM transmitting IP packets directly to the acquirer with zero electronic storage. Which SAQ applies?",
        "drillChoices": [
            "SAQ B",
            "SAQ B-IP",
            "SAQ C-VT",
            "SAQ A"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "SAQ B-IP",
        "qHighlights": [
            "standalone PTS-approved terminal",
            "4G cellular SIM",
            "IP packets directly to the acquirer",
            "Which SAQ"
        ],
        "aHighlights": [
            "SAQ B-IP"
        ],
        "cHighlights": [
            "standalone PTS terminal over IP/Ethernet/Wi-Fi/4G SIM = SAQ B-IP"
        ],
        "tHighlights": [
            "4G cellular SIM uses SAQ B"
        ],
        "simpleRule": "A standalone card terminal using a 4G/5G SIM sends IP data packets (not analogue dial-up), so it qualifies for SAQ B-IP rather than SAQ B."
    },
    {
        "id": 22,
        "category": "saq",
        "categoryName": "SAQ Disqualifiers",
        "examCategory": "SAQ Reporting",
        "weakTopicId": "saq-cvt-p2pe",
        "cheatSectionId": "cheat-saq-decision",
        "req": "SAQ P2PE & PIM",
        "title": "'Listed on PCI SSC Website + PIM' (`SAQ P2PE`) vs 'Proprietary E2EE' Trap",
        "clueKeywords": [
            "PCI SSC Validated P2PE list",
            "P2PE Instruction Manual",
            "PIM",
            "End-to-End Encryption",
            "E2EE"
        ],
        "instantHint": "See 'PCI SSC-listed P2PE + follows PIM + zero merchant keys' → SAQ P2PE! See 'vendor proprietary E2EE not listed by PCI SSC' → DISQUALIFIES SAQ P2PE!",
        "clueExplanation": "Strong SRED encryption alone NEVER unlocks SAQ P2PE! Check two keywords: (1) Is the solution officially listed on the PCI SSC Validated P2PE Solutions list (with decryption strictly outside the merchant environment)? (2) Does the merchant follow the P2PE Instruction Manual (PIM)? Non-listed 'E2EE' can reduce risk via QSA scoping, but cannot use SAQ P2PE.",
        "trapDistractor": "Any SRED terminal using proprietary AES-256 End-to-End Encryption (E2EE) decrypted by the gateway automatically qualifies for SAQ P2PE.",
        "trapReasoning": "Vendors market non-listed 'E2EE' as equivalent to P2PE, making 'E2EE = SAQ P2PE' one of the highest-frequency PCIP exam traps.",
        "correctAnswer": "SAQ P2PE requires an officially PCI SSC-listed Validated P2PE Solution, zero merchant access to decryption keys, and full merchant adherence to the vendor's P2PE Instruction Manual (PIM).",
        "citation": "PCI SSC SAQ P2PE Eligibility Criteria & P2PE Standard.",
        "stemExample": "A retailer deploys SRED terminals running a processor's proprietary 'End-to-End Encryption (E2EE)' service that is NOT listed on the PCI SSC Validated P2PE Solutions list. Can it use SAQ P2PE?",
        "drillChoices": [
            "Yes — any AES-256 SRED encryption qualifies for SAQ P2PE",
            "No — SAQ P2PE is restricted strictly to solutions listed on the official PCI SSC Validated P2PE list implemented per the PIM",
            "Yes — if the acquirer waives the PIM",
            "They qualify for SAQ A instead"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "P2PE",
        "qHighlights": [
            "proprietary 'End-to-End Encryption (E2EE)'",
            "NOT listed on the PCI SSC Validated P2PE Solutions list",
            "Can it use SAQ P2PE"
        ],
        "aHighlights": [
            "No",
            "restricted strictly to solutions listed on the official PCI SSC Validated P2PE list",
            "PIM"
        ],
        "cHighlights": [
            "officially PCI SSC-listed Validated P2PE Solution",
            "P2PE Instruction Manual (PIM)"
        ],
        "tHighlights": [
            "proprietary AES-256 End-to-End Encryption",
            "automatically qualifies for SAQ P2PE"
        ],
        "simpleRule": "Vendor 'E2EE' is NOT enough for SAQ P2PE — the solution MUST appear on the official PCI SSC Validated P2PE list and follow the PIM."
    },
    {
        "id": 23,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-10-logging-ntp",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 10.4.1, 10.4.1.1 & 10.4.2",
        "title": "'Automated Daily Log Review' (CDE & Security Systems) vs 'TRA Periodic' (Other Systems)",
        "clueKeywords": [
            "automated mechanisms",
            "at least once daily",
            "security functions",
            "other system components"
        ],
        "instantHint": "See 'CDE / firewalls / IDS / AAA logs' → Automated DAILY review (10.4.1 & 10.4.1.1)! See 'all other in-scope non-CDE systems' → Periodic per Req 12.3.1 TRA (10.4.2)!",
        "clueExplanation": "Two keywords matter in Req 10.4: WHICH system and HOW reviewed. Systems storing/processing/transmitting CHD, security-function systems (NSCs, IDS/IPS, AAA/MFA), and critical systems require DAILY review using AUTOMATED mechanisms (SIEM/log analytics, 10.4.1.1). Other in-scope systems follow the entity's 12.3.1 TRA.",
        "trapDistractor": "Manual human reading of raw syslog text files every morning, or weekly SIEM digests for CDE firewalls.",
        "trapReasoning": "In v3.2.1 manual daily log reading was technically possible; v4.0.1 Req 10.4.1.1 mandates automated mechanisms to perform audit log reviews.",
        "correctAnswer": "Use automated mechanisms (Req 10.4.1.1) to review logs at least once daily for all CDE components, all security-function systems, and critical components (Req 10.4.1).",
        "citation": "PCI DSS v4.0.1 Req 10.4.1 & 10.4.1.1: Audit logs are reviewed at least once daily using automated mechanisms.",
        "stemExample": "Under PCI DSS v4.0.1 Requirements 10.4.1 and 10.4.1.1, how must audit logs for CDE databases and perimeter firewalls be reviewed?",
        "drillChoices": [
            "Manually inspected by an administrator once per week",
            "Reviewed at least once daily using automated mechanisms",
            "Reviewed quarterly prior to internal vulnerability scans",
            "Only reviewed following a confirmed breach"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "10.4.1",
        "qHighlights": [
            "how must audit logs",
            "CDE databases and perimeter firewalls",
            "be reviewed"
        ],
        "aHighlights": [
            "at least once daily",
            "automated mechanisms"
        ],
        "cHighlights": [
            "automated mechanisms",
            "at least once daily",
            "CDE components",
            "security-function systems"
        ],
        "tHighlights": [
            "Manual human reading",
            "weekly"
        ],
        "simpleRule": "CDE systems and security devices (firewalls, IDS, MFA) require automated log reviews every single day — not manual or weekly checks."
    },
    {
        "id": 24,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-11-scans-pentest-fim",
        "cheatSectionId": "cheat-12-requirements",
        "req": "Req 11.5.2 & 10.3.4",
        "title": "'Unauthorised Modification of Critical System/Log Files' = Weekly FIM",
        "clueKeywords": [
            "unauthorised modification",
            "critical files",
            "change-detection mechanism",
            "comparisons"
        ],
        "instantHint": "See 'alert to unauthorised modification of critical system/config/log files' → File Integrity Monitoring (FIM) running at least WEEKLY or per TRA (11.5.2 & 10.3.4)!",
        "clueExplanation": "Antivirus catches known malware binaries (Req 5), whereas 'unauthorised modification of critical system, configuration, or content files' is the signature keyword phrase for File Integrity Monitoring (FIM) / change-detection software under Req 11.5.2 (and audit log file change-detection under Req 10.3.4).",
        "trapDistractor": "Heuristic anti-malware scanning or quarterly authenticated vulnerability scans.",
        "trapReasoning": "Legitimate config edits by an attacker contain zero malware viruses, so anti-malware won't trigger—only cryptographic hash/baseline FIM detects file tampering.",
        "correctAnswer": "Deploy a change-detection mechanism (such as FIM) alerting personnel to unauthorised modification of critical files and performing file comparisons at least once weekly (or per TRA, Req 11.5.2).",
        "citation": "PCI DSS v4.0.1 Req 11.5.2 & 10.3.4: Change-detection mechanism alerts personnel to unauthorised modification of critical files and audit logs.",
        "stemExample": "Which control must be deployed to alert personnel to unauthorised modifications of critical operating system binaries and configuration files at least weekly?",
        "drillChoices": [
            "Stateful network firewall inspection (Req 1.2)",
            "A change-detection mechanism such as File Integrity Monitoring (Req 11.5.2)",
            "Quarterly ASV perimeter scanning (Req 11.3.2)",
            "Screen masking of PAN displays (Req 3.4.1)"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "11.5.2",
        "qHighlights": [
            "alert personnel",
            "unauthorised modifications",
            "critical operating system binaries and configuration files",
            "at least weekly"
        ],
        "aHighlights": [
            "change-detection mechanism",
            "File Integrity Monitoring (Req 11.5.2)"
        ],
        "cHighlights": [
            "change-detection mechanism (such as FIM)",
            "unauthorised modification of critical files",
            "at least once weekly"
        ],
        "tHighlights": [
            "anti-malware scanning"
        ],
        "simpleRule": "'Alert to unauthorised changes in critical system/config files' is the textbook definition of weekly File Integrity Monitoring (FIM)."
    },
    {
        "id": 25,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-12-policy-tpsp-ir",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 12.10.2 & 12.10.7",
        "title": "'Incident Response Tested' (Annually) & 'Unexpected PAN Outside CDE' (`12.10.7`)",
        "clueKeywords": [
            "incident response plan tested",
            "unexpected stored PAN",
            "outside the CDE",
            "12.10.7"
        ],
        "instantHint": "See 'IRP test frequency' → Every 12 months (12.10.2). See 'PAN discovered unexpectedly outside CDE' → Trigger IRP: check for SAD, delete/migrate, trace & fix leak (12.10.7)!",
        "clueExplanation": "Two high-yield Req 12.10 triggers: (1) testing the Incident Response Plan happens at least every 12 months (12.10.2); (2) finding unexpected plaintext PAN in a non-CDE share/Jira ticket triggers Req 12.10.7 incident-response procedures—never quietly deleting the file and ignoring how it leaked!",
        "trapDistractor": "Simply delete the stray spreadsheet on the corporate file share so the folder stays out of scope.",
        "trapReasoning": "Quietly deleting stray PANs feels tidy, but leaves unknown copies, possible SAD exposure, and an active data leak running.",
        "correctAnswer": "Test the IRP annually (Req 12.10.2); when unexpected PAN is found outside the CDE, invoke Req 12.10.7 procedures to check for SAD, securely delete/migrate data, trace origin, and fix the leak.",
        "citation": "PCI DSS v4.0.1 Req 12.10.2 & 12.10.7: Annual IRP testing; incident response procedures initiated upon detection of stored PAN anywhere it is not expected.",
        "stemExample": "During routine maintenance an administrator finds unencrypted customer PANs inside exported CSV files on an out-of-scope corporate marketing share. Under Req 12.10.7, what must happen?",
        "drillChoices": [
            "Quietly delete the CSV files without logging an incident",
            "Initiate Req 12.10.7 incident response procedures: check for SAD, securely delete/migrate data, identify how it arrived, and remediate the leak",
            "Apply screen masking to the marketing share",
            "Wait until the next annual QSA audit to review the folder"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "12.10.7",
        "qHighlights": [
            "finds unencrypted customer PANs",
            "out-of-scope corporate marketing share",
            "Req 12.10.7"
        ],
        "aHighlights": [
            "incident response procedures",
            "check for SAD",
            "securely delete/migrate data",
            "remediate the leak"
        ],
        "cHighlights": [
            "invoke Req 12.10.7 procedures",
            "check for SAD, securely delete/migrate data, trace origin, and fix the leak"
        ],
        "tHighlights": [
            "Simply delete the stray spreadsheet"
        ],
        "simpleRule": "Finding unexpected PAN outside the CDE triggers full Incident Response (12.10.7) to check for SAD, secure/delete the files, and close the leak."
    },
    {
        "id": 26,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Essentials",
        "weakTopicId": "ess-lifecycle-brands",
        "cheatSectionId": "cheat-payment-lifecycle-brands",
        "req": "Authorisation vs Clearing vs Settlement",
        "title": "'Approves or Declines' (Issuer) vs 'Batch Interchange' (Clearing) vs 'Funds Move' (Settlement)",
        "clueKeywords": [
            "approves or declines",
            "authorisation decision",
            "clearing",
            "settlement",
            "four-party vs three-party"
        ],
        "instantHint": "See 'approves/declines transaction' → Issuer ONLY! See 'batch records & interchange calculation' → Clearing! See 'actual transfer of money' → Settlement!",
        "clueExplanation": "Match the exact lifecycle verb: 'Approves or declines funds/credit in real time' = Card Issuer (cardholder's bank, never gateway/acquirer!). 'Exchanges finalised batch data & calculates interchange' = Clearing. 'Moves actual monetary funds into merchant bank account' = Settlement. Also: Visa/Mastercard = 4-party open-loop; direct Amex/Discover = 3-party closed-loop.",
        "trapDistractor": "The Payment Gateway or Acquiring Bank approves the transaction during authorisation.",
        "trapReasoning": "Merchants receive approval codes from their gateway/acquirer, forgetting those entities only route the request to the Card Issuer.",
        "correctAnswer": "Only the Card Issuer approves or declines authorisation; Clearing exchanges finalised batch transaction details; Settlement transfers the actual funds.",
        "citation": "PCI Essentials — Payment Card Transaction Lifecycle (Authorisation, Clearing, and Settlement).",
        "stemExample": "In a four-party payment card transaction, which entity holds the cardholder's account and makes the real-time decision to approve or decline an authorisation request?",
        "drillChoices": [
            "The Acquirer (Merchant Bank)",
            "The Payment Gateway",
            "The Issuer (Issuing Bank)",
            "The PCI Security Standards Council"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "Issuer",
        "qHighlights": [
            "which entity",
            "real-time decision to approve or decline",
            "authorisation request"
        ],
        "aHighlights": [
            "The Issuer (Issuing Bank)"
        ],
        "cHighlights": [
            "Only the Card Issuer approves or declines authorisation"
        ],
        "tHighlights": [
            "Payment Gateway or Acquiring Bank approves"
        ],
        "simpleRule": "Gateways and acquirers only pass messages along — ONLY the cardholder's Issuing Bank can approve or decline an authorisation."
    },
    {
        "id": 27,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Welcome",
        "weakTopicId": "wel-council-assessors",
        "cheatSectionId": "cheat-ecosystem-roles",
        "req": "PCI SSC vs Payment Brands & Acquirers",
        "title": "'Enforces Compliance / Fines / Merchant Levels' = Payment Brands & Acquirers (NEVER PCI SSC!)",
        "clueKeywords": [
            "levies fines",
            "enforces compliance",
            "defines Merchant Levels",
            "mandates ROC vs SAQ",
            "PCI SSC role"
        ],
        "instantHint": "See 'fines / enforces compliance / sets Merchant Levels 1–4' → Payment Brands & Acquirers! See 'develops standards / qualifies QSAs / lists PTS & P2PE' → PCI SSC!",
        "clueExplanation": "One of the biggest PCIP exam traps! The PCI SSC is an independent standards body founded by Visa, Mastercard, Amex, Discover, and JCB—it NEVER fines merchants, NEVER enforces compliance, and NEVER defines Merchant Levels (e.g. >6M Merchant L1 / >300k SP L1). Payment Brands and Acquirers own all enforcement, fines, and validation tiers!",
        "trapDistractor": "The PCI Security Standards Council levies monthly non-compliance fines and assigns Merchant Level 1 status.",
        "trapReasoning": "Because 'PCI' is in PCI SSC's name, candidates assume the Council acts as the global regulator and fine collector.",
        "correctAnswer": "PCI SSC develops standards, trains/qualifies assessors (QSA/ISA/ASV/PCIP/PFI/QIR), and maintains validated lists; Payment Brands and Acquirers enforce compliance, set levels, and levy fines.",
        "citation": "PCI SSC Founding Charter & Governance Overview.",
        "stemExample": "Which entities hold the authority to enforce PCI DSS compliance deadlines, define Merchant Levels, and levy financial penalties following a data breach?",
        "drillChoices": [
            "The PCI Security Standards Council (PCI SSC)",
            "Qualified Security Assessors (QSAs)",
            "Individual Payment Brands and Acquirers",
            "Participating Organisations (POs)"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "enforces",
        "qHighlights": [
            "Which entities",
            "enforce PCI DSS compliance",
            "define Merchant Levels",
            "levy financial penalties"
        ],
        "aHighlights": [
            "Individual Payment Brands and Acquirers"
        ],
        "cHighlights": [
            "Payment Brands and Acquirers enforce compliance, set levels, and levy fines"
        ],
        "tHighlights": [
            "PCI Security Standards Council levies"
        ],
        "simpleRule": "The PCI SSC only writes standards and qualifies assessors — Payment Brands and Acquirers enforce compliance, set levels, and issue fines."
    },
    {
        "id": 28,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "Requirements",
        "weakTopicId": "req-5-6-malware-apps",
        "cheatSectionId": "cheat-12-requirements",
        "req": "Req 6.5.5",
        "title": "'Live PANs' + 'Test / Pre-Production / Staging' = Strictly Prohibited",
        "clueKeywords": [
            "live PANs",
            "production cardholder data",
            "pre-production",
            "test or development"
        ],
        "instantHint": "See 'live PANs in dev/test/UAT' → Strictly PROHIBITED (Req 6.5.5), even if encrypted (unless that environment is formally scoped & protected as full CDE)!",
        "clueExplanation": "Copying real customer card databases into QA/staging/dev for load testing is strictly banned under Req 6.5.5—even with AES-256 encryption or NDA-vetted developers. Use synthetic/fictional Luhn-valid test card numbers instead.",
        "trapDistractor": "Allowed for 48 hours during stress testing if the CISO approves and the database uses AES-256.",
        "trapReasoning": "Temporary executive sign-off sounds reasonable in corporate IT, but violates Req 6.5.5.",
        "correctAnswer": "Live PANs must NOT be used in pre-production, test, or development environments (unless formally included in the CDE under all 12 PCI DSS requirements, Req 6.5.5).",
        "citation": "PCI DSS v4.0.1 Req 6.5.5: Live PANs are not used in pre-production environments.",
        "stemExample": "Developers ask to clone last month's encrypted production orders table containing live PANs into an isolated QA staging environment to debug a rounding bug. What does Req 6.5.5 state?",
        "drillChoices": [
            "Permitted if developers sign confidentiality agreements",
            "Prohibited — live PANs must not be used in pre-production/test environments (use synthetic test data instead)",
            "Permitted if CVV2 is stripped first",
            "Permitted for up to 30 days per year"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "6.5.5",
        "qHighlights": [
            "clone last month's encrypted production orders",
            "live PANs",
            "QA staging environment"
        ],
        "aHighlights": [
            "Prohibited",
            "live PANs must not be used in pre-production/test environments",
            "synthetic test data"
        ],
        "cHighlights": [
            "Live PANs must NOT be used in pre-production, test, or development environments"
        ],
        "tHighlights": [
            "Allowed for 48 hours",
            "CISO approves"
        ],
        "simpleRule": "Real customer PANs (even encrypted) are strictly banned in test, dev, or QA staging — developers must use fictional/synthetic test cards."
    },
    {
        "id": 29,
        "category": "scoping",
        "categoryName": "Entity Roles & Scoping",
        "examCategory": "Requirements",
        "weakTopicId": "req-12-policy-tpsp-ir",
        "cheatSectionId": "cheat-top-traps",
        "req": "Req 12.8 vs Req 12.9",
        "title": "The Mirror Trap: Customer Managing Vendors (`Req 12.8`) vs Vendor Acknowledging to Customers (`Req 12.9`)",
        "clueKeywords": [
            "entity engages TPSP",
            "12.8",
            "Additional requirement for service providers",
            "12.9",
            "responsibility matrix"
        ],
        "instantHint": "See 'entity tracks/contracts its TPSPs' → Req 12.8 (outsourcing ≠ outsourcing liability!). See 'TPSP provides written acknowledgment TO its customers' → Req 12.9!",
        "clueExplanation": "Watch WHO is acting in the stem! Req 12.8 applies to ANY entity using a TPSP (keep inventory 12.8.1, written agreement 12.8.2, pre-engagement due diligence 12.8.3, annual compliance monitoring 12.8.4, responsibility matrix 12.8.5). Req 12.9 is the mirror Service-Provider-Only rule requiring the TPSP to give written security acknowledgment and responsibility info TO its customers!",
        "trapDistractor": "Using a compliant TPSP transfers compliance liability, OR citing Req 12.8 when the stem asks for the Service-Provider-Only rule to inform customers.",
        "trapReasoning": "12.8.2 and 12.9.1 contain nearly identical 'written acknowledgment' wording—the only difference is whether the customer (12.8) or the service provider (12.9) is the subject!",
        "correctAnswer": "Req 12.8 = customer's duty to contract, document responsibility matrices, and monitor TPSPs annually (liability stays with customer). Req 12.9 = Service Provider's duty to acknowledge responsibility to customers.",
        "citation": "PCI DSS v4.0.1 Req 12.8.1–12.8.5 & Req 12.9.1–12.9.2.",
        "stemExample": "Which Service-Provider-Only requirement mandates that a Third-Party Service Provider provide written acknowledgment to its customers that it is responsible for the security of account data it possesses?",
        "drillChoices": [
            "Requirement 12.8.2",
            "Requirement 12.9.1",
            "Requirement 12.5.2",
            "Requirement 12.6.3"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "12.8",
        "qHighlights": [
            "Service-Provider-Only requirement",
            "Third-Party Service Provider provide written acknowledgment to its customers"
        ],
        "aHighlights": [
            "Requirement 12.9.1"
        ],
        "cHighlights": [
            "Req 12.9 = Service Provider's duty to acknowledge responsibility to customers"
        ],
        "tHighlights": [
            "citing Req 12.8"
        ],
        "simpleRule": "Watch who is the subject: Merchant managing its vendors = Req 12.8; Service Provider giving written acknowledgment TO its customers = Req 12.9.1."
    },
    {
        "id": 30,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-7-8-access-mfa",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 8.3.4, 8.3.6 & 8.3.9",
        "title": "'12-Char Passwords', '10 Attempts / 30m Lockout' & 'No 90-Day Rotation When MFA Is Active!'",
        "clueKeywords": [
            "minimum password length",
            "90-day password change",
            "MFA is implemented",
            "failed login attempts"
        ],
        "instantHint": "See 'password length' → 12 chars (or 8 ONLY if hardware can't support 12, 8.3.6). See 'MFA active + 90-day rotation?' → NOT required (8.3.9 applies to password-only access!)!",
        "clueExplanation": "Three huge v4.0.1 Req 8 upgrades over v3.2.1: (1) minimum password length = 12 characters alphanumeric (8 only if legacy system physically cannot support 12, Req 8.3.6—no TRA needed for that hardware limit); (2) lockout = max 10 failed tries for ≥30 minutes (8.3.4, up from 6); (3) 90-day password rotation (8.3.9) is ONLY required for password-only accounts WITHOUT MFA!",
        "trapDistractor": "CDE users already protected by MFA must still rotate their 12-character passwords every 90 days.",
        "trapReasoning": "90-day rotation was universal in v3.2.1; in v4.0.1 Req 8.3.9 applies ONLY where passwords/passphrases are the sole authentication factor without MFA (or use continuous dynamic posture analysis).",
        "correctAnswer": "12-char passwords (8.3.6), ≤10 tries / ≥30m lockout (8.3.4), 15m idle lock (8.2.8), 90d inactive disable (8.2.6), and 90d rotation (8.3.9) ONLY when MFA is NOT present.",
        "citation": "PCI DSS v4.0.1 Req 8.3.4, 8.3.6 & 8.3.9.",
        "stemExample": "All workforce accounts accessing a merchant's CDE use 14-character passwords combined with MFA under Req 8.4.2. Does PCI DSS v4.0.1 Req 8.3.9 still mandate changing those passwords every 90 days?",
        "drillChoices": [
            "Yes — every account in scope must rotate passwords every 90 days",
            "No — Req 8.3.9's 90-day rotation applies only to user access via passwords alone without MFA",
            "Yes — unless passwords are at least 20 characters long",
            "Only administrators must rotate every 30 days"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "8.3.9",
        "qHighlights": [
            "passwords combined with MFA",
            "Req 8.3.9",
            "changing those passwords every 90 days"
        ],
        "aHighlights": [
            "No",
            "90-day rotation applies only to user access via passwords alone without MFA"
        ],
        "cHighlights": [
            "90d rotation (8.3.9) ONLY when MFA is NOT present"
        ],
        "tHighlights": [
            "protected by MFA must still rotate",
            "every 90 days"
        ],
        "simpleRule": "In PCI DSS v4.0.1, when MFA protects an account, forced 90-day password changes are NO LONGER required (8.3.9 applies only to password-only access)."
    },
    {
        "id": 31,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "Requirements",
        "weakTopicId": "req-3-4-crypto-transit",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 3.5.1.2",
        "title": "'Full-Disk Encryption (BitLocker/LUKS)' = Valid ONLY on 'Removable Electronic Media'!",
        "clueKeywords": [
            "disk-level encryption",
            "full-disk encryption",
            "BitLocker / LUKS",
            "non-removable server",
            "removable electronic media"
        ],
        "instantHint": "See 'standalone full-disk encryption (BitLocker/LUKS)' → Satisfies PAN storage ONLY on removable media (3.5.1.2); FAILS alone on server/laptop fixed drives!",
        "clueExplanation": "Because full-disk encryption unlocks transparently as soon as the OS boots or a user logs in, PCI DSS v4.0.1 Req 3.5.1.2 bans relying on standalone disk/partition encryption on fixed server/workstation drives! Disk-level encryption alone counts ONLY on removable electronic media (USB drives, backup tapes); fixed disks need separate file/column/app crypto, keyed hashes, truncation, or tokens.",
        "trapDistractor": "Enabling BitLocker full-disk encryption tied to Windows domain login satisfies Req 3.5.1 for plaintext PAN tables on a production SQL server.",
        "trapReasoning": "In v3.2.1 full-disk encryption was widely used if keys were separate; v4.0.1 Req 3.5.1.2 dramatically tightens this to removable media only!",
        "correctAnswer": "Disk- or partition-level encryption alone renders PAN unreadable ONLY on removable electronic media (Req 3.5.1.2); non-removable media must also render PAN unreadable via another Req 3.5.1 method.",
        "citation": "PCI DSS v4.0.1 Req 3.5.1.2: If disk-level or partition-level encryption is used to render PAN unreadable, it is implemented only on removable electronic media.",
        "stemExample": "Under PCI DSS v4.0.1 Requirement 3.5.1.2, on which storage medium is standalone full-disk encryption permitted as the sole mechanism to render stored PAN unreadable?",
        "drillChoices": [
            "Cloud virtual machine root volumes running Linux",
            "On-premises SQL database server RAID arrays",
            "Removable electronic media only (such as portable backup tapes or USB drives)",
            "Call-centre agent laptop SSDs"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "3.5.1.2",
        "qHighlights": [
            "Requirement 3.5.1.2",
            "which storage medium",
            "standalone full-disk encryption permitted"
        ],
        "aHighlights": [
            "Removable electronic media only",
            "portable backup tapes or USB drives"
        ],
        "cHighlights": [
            "ONLY on removable electronic media (Req 3.5.1.2)"
        ],
        "tHighlights": [
            "BitLocker full-disk encryption",
            "production SQL server"
        ],
        "simpleRule": "Standalone full-disk encryption (like BitLocker) unlocks as soon as a server boots, so v4.0.1 allows it ONLY on removable media (USB/tapes)."
    },
    {
        "id": 32,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "Requirements",
        "weakTopicId": "req-3-4-crypto-transit",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 3.5.1.1",
        "title": "'One-Way Hash of PAN' = Must Be a 'Keyed Cryptographic Hash' (`HMAC` + Key Mgmt)",
        "clueKeywords": [
            "hashed PAN",
            "one-way hash",
            "salted SHA-256",
            "keyed cryptographic hash",
            "3.5.1.1"
        ],
        "instantHint": "See 'hashing stored PAN' in v4.0.1 → Must be a KEYED cryptographic hash (e.g. HMAC-SHA-256 with secret key management, 3.5.1.1); unkeyed/salted SHA-256 FAILS!",
        "clueExplanation": "Because 16-digit PANs have a tiny search space (especially knowing BIN + last 4!), GPUs can brute-force plain or salted SHA-256 hashes in minutes. PCI DSS v4.0.1 Req 3.5.1.1 mandates KEYED cryptographic hashes of the entire PAN with secret key management—and never store hashed and truncated versions of the same PAN together without correlation controls!",
        "trapDistractor": "Standard SHA-256 hashing with a unique random per-record salt stored alongside the hash.",
        "trapReasoning": "Salted SHA-256 is best practice for user passwords, tricking candidates into thinking a public salt protects predictable 16-digit PANs.",
        "correctAnswer": "Stored PAN hashes must be keyed cryptographic hashes of the entire PAN (e.g. HMAC) with protected secret keys managed under Req 3.6/3.7 (Req 3.5.1.1).",
        "citation": "PCI DSS v4.0.1 Req 3.5.1.1: Hashes used to render PAN unreadable are keyed cryptographic hashes of the entire PAN.",
        "stemExample": "An analytics team renders stored PANs unreadable using SHA-256 with a random salt stored in the same database row (no secret cryptographic key). Does this meet PCI DSS v4.0.1 Req 3.5.1.1?",
        "drillChoices": [
            "Yes — salted SHA-256 meets all PCI DSS v4.0.1 hashing requirements",
            "No — Req 3.5.1.1 requires keyed cryptographic hashes (e.g. HMAC) with secret key management processes",
            "Yes — provided only the last 4 digits are also stored",
            "Only if MD5 is disabled"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "3.5.1.1",
        "qHighlights": [
            "SHA-256 with a random salt",
            "no secret cryptographic key",
            "Does this meet PCI DSS v4.0.1 Req 3.5.1.1"
        ],
        "aHighlights": [
            "No",
            "keyed cryptographic hashes (e.g. HMAC)",
            "secret key management"
        ],
        "cHighlights": [
            "keyed cryptographic hashes of the entire PAN (e.g. HMAC)",
            "protected secret keys"
        ],
        "tHighlights": [
            "SHA-256 hashing with a unique random per-record salt"
        ],
        "simpleRule": "Plain or salted SHA-256 can be brute-forced across 16-digit card numbers — v4.0.1 requires a KEYED cryptographic hash (HMAC) with a secret key."
    },
    {
        "id": 33,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-3-4-crypto-transit",
        "cheatSectionId": "cheat-top-traps",
        "req": "Req 4.2.1, 4.2.1.1 & 4.2.2 vs Req 3",
        "title": "'Open, Public Networks' / 'Email, SMS, Chat' = Requirement 4 (Not Req 3!)",
        "clueKeywords": [
            "open, public networks",
            "in transit",
            "end-user messaging",
            "email / SMS / chat",
            "certificate inventory"
        ],
        "instantHint": "See 'transmitted over open, public networks (Internet/Wi-Fi/cellular)' or 'email/SMS/chat' → Requirement 4 (strong TLS + trusted cert inventory 4.2.1.1), NOT Req 3!",
        "clueExplanation": "Check the data state! 'At rest / stored / displayed / retained' = Requirement 3. 'Transmitted over open, public networks (Internet, wireless, mobile/GSM) or sent via end-user messaging (email, SMS, chat)' = Requirement 4! Also remember v4.0.1 Req 4.2.1.1: maintain an inventory of trusted TLS keys and certificates to prevent expired/rogue certs.",
        "trapDistractor": "Requirement 3.5.1 governs encrypting PAN transmitted across the public Internet or sent via email.",
        "trapReasoning": "Both Req 3 and Req 4 mention 'strong cryptography', so candidates who don't check 'stored' vs 'transmitted over open, public networks' pick the wrong requirement number.",
        "correctAnswer": "Requirement 4: use strong cryptography (e.g. TLS 1.2/1.3, never SSL/early TLS) over open, public networks (4.2.1), keep a trusted cert inventory (4.2.1.1), and never send unprotected PAN via email/SMS/chat (4.2.2).",
        "citation": "PCI DSS v4.0.1 Req 4.2.1, 4.2.1.1 & 4.2.2.",
        "stemExample": "Customer support agents occasionally receive full plaintext PANs via customer chat and reply quoting the card number by email. Which PCI DSS Requirement directly governs end-user messaging of PAN?",
        "drillChoices": [
            "Requirement 3.4.1",
            "Requirement 4.2.2",
            "Requirement 7.2.4",
            "Requirement 10.5.1"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "4.2.2",
        "qHighlights": [
            "plaintext PANs via customer chat",
            "by email",
            "end-user messaging of PAN"
        ],
        "aHighlights": [
            "Requirement 4.2.2"
        ],
        "cHighlights": [
            "Requirement 4",
            "never send unprotected PAN via email/SMS/chat (4.2.2)"
        ],
        "tHighlights": [
            "Requirement 3.5.1"
        ],
        "simpleRule": "Sending PAN over networks, email, SMS, or chat is data IN TRANSIT — so it always falls under Requirement 4 (specifically Req 4.2.2), not Req 3."
    },
    {
        "id": 34,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-7-8-access-mfa",
        "cheatSectionId": "cheat-top-traps",
        "req": "Req 7 vs Req 8 ( Plus 8.6 Service Accounts )",
        "title": "'Least Privilege / 6-Month Access Review' (`Req 7`) vs 'Unique ID / Service Accounts' (`Req 8`)",
        "clueKeywords": [
            "need to know",
            "least privilege",
            "review user accounts every six months",
            "unique ID",
            "application and system accounts"
        ],
        "instantHint": "See 'restrict by job need / default deny / 6m privilege review' → Req 7! See 'unique ID / MFA / ban interactive service-account logins & hard-coded script passwords' → Req 8!",
        "clueExplanation": "Req 7 = Authorisation ('WHAT are you allowed to touch?' — least privilege, default deny-all, 6-monthly review of all user & vendor privileges under 7.2.4). Req 8 = Identification & Authentication ('WHO are you & prove it!' — unique IDs, passwords, MFA, plus v4.0.1 Req 8.6 banning routine interactive human logins to service/app accounts and banning hard-coded passwords in scripts).",
        "trapDistractor": "Shared 'dbadmin' account is acceptable if SSH logs record the source IP, or user access reviews run every 12 months.",
        "trapReasoning": "Source IPs behind NAT/VPN don't guarantee individual accountability, and 12 months fails Req 7.2.4's strict 6-month user access review rule.",
        "correctAnswer": "Req 7 restricts privileges to business need with 6-monthly reviews (7.2.4); Req 8 mandates unique IDs, MFA, and strict Req 8.6 controls on application/system accounts (no routine interactive login, no hard-coded script secrets).",
        "citation": "PCI DSS v4.0.1 Req 7.2.4, 8.2.1 & 8.6.1–8.6.3.",
        "stemExample": "Under PCI DSS v4.0.1 Requirement 7.2.4, how frequently must all user accounts and related access privileges (including third-party/vendor accounts) be reviewed by management?",
        "drillChoices": [
            "At least once every 12 months",
            "At least once every six months",
            "Once every three years",
            "Weekly via automated FIM"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "7.2.4",
        "qHighlights": [
            "Requirement 7.2.4",
            "how frequently",
            "all user accounts and related access privileges",
            "be reviewed"
        ],
        "aHighlights": [
            "At least once every six months"
        ],
        "cHighlights": [
            "6-monthly reviews (7.2.4)"
        ],
        "tHighlights": [
            "every 12 months"
        ],
        "simpleRule": "All user and vendor access privileges must be reviewed at least every 6 months under Req 7.2.4 (just like firewall rulesets under Req 1.2.7)."
    },
    {
        "id": 35,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-9-physical-poi",
        "cheatSectionId": "cheat-12-requirements",
        "req": "Req 9.2.1.1, 9.3.4 & 9.5.1.2.1",
        "title": "'Visitor Logs & CCTV' (3 Months / 90 Days) & 'POI Skimming Checks' (Per TRA)",
        "clueKeywords": [
            "visitor log",
            "CCTV / video cameras",
            "three months",
            "POI device tampering / skimming",
            "9.5.1.2.1"
        ],
        "instantHint": "See 'visitor logs' OR 'physical CDE CCTV retention' → At least 3 months / 90 days! See 'POI terminal skimming inspection frequency' → Defined by Req 12.3.1 TRA!",
        "clueExplanation": "Don't confuse digital audit logs (12 months / 3 months immediate in Req 10.5.1) with physical security logs! Physical visitor logs (Req 9.3.4) and CDE entry/exit CCTV footage (Req 9.2.1.1) share the exact same 3-month (90-day) minimum retention. Meanwhile, physical POI terminal skimming inspections (Req 9.5.1.2.1) have no fixed weekly/monthly calendar rule—the entity sets the frequency via its Req 12.3.1 TRA!",
        "trapDistractor": "Retain CCTV footage for 12 months, or PCI DSS mandates daily physical inspection of every POI card reader.",
        "trapReasoning": "12 months borrows from Req 10 digital logs, and 'daily POI inspection' sounds cautious whereas PCI DSS delegates POI inspection frequency to the entity's TRA.",
        "correctAnswer": "Retain visitor logs (9.3.4) and CDE CCTV footage (9.2.1.1) for at least 3 months (unless restricted by law); maintain a POI inventory (9.5.1.1) and inspect POI terminals per Req 12.3.1 TRA (9.5.1.2.1).",
        "citation": "PCI DSS v4.0.1 Req 9.2.1.1, 9.3.4, 9.5.1.1 & 9.5.1.2.1.",
        "stemExample": "Under PCI DSS Requirement 9.3.4 and Requirement 9.2.1.1, what is the minimum retention period for physical CDE visitor logs and entry/exit CCTV recordings (where not restricted by law)?",
        "drillChoices": [
            "At least 30 days",
            "At least three months (90 days)",
            "At least 12 months",
            "At least three years"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "9.3.4",
        "qHighlights": [
            "minimum retention period",
            "visitor logs",
            "CCTV recordings"
        ],
        "aHighlights": [
            "At least three months (90 days)"
        ],
        "cHighlights": [
            "visitor logs (9.3.4) and CDE CCTV footage (9.2.1.1) for at least 3 months"
        ],
        "tHighlights": [
            "12 months"
        ],
        "simpleRule": "Physical security records (visitor logs and CDE CCTV video) must be kept for at least 3 months (90 days) — whereas digital audit logs are 12 months."
    },
    {
        "id": 36,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-10-logging-ntp",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 10.5.1, 10.6 & 10.7.1/10.7.2",
        "title": "'Audit Log Retention' (12m Total / 3m Immediate) & 'Critical Control Failure' (Merchants Too!)",
        "clueKeywords": [
            "audit log history",
            "immediately available",
            "12 months",
            "three months",
            "critical security control failure"
        ],
        "instantHint": "See 'audit trail retention' → ≥12 months total, ≥3 months immediately available (10.5.1)! See 'critical control failure alerting' → BOTH SPs (10.7.1) & Merchants (10.7.2) in v4.0.1!",
        "clueExplanation": "Memorise the 12 / 3 split in Req 10.5.1: retain audit logs for at least 12 months, with at least the most recent 3 months immediately available for analysis (synchronised via NTP in 10.6). Also watch a classic v4.0.1 trap: detecting and alerting on critical security control failures (firewalls, IDS, AV, FIM, audit logging) used to be Service-Provider-Only in v3.2.1—in v4.0.1 Req 10.7.2 extends it to MERCHANTS too!",
        "trapDistractor": "Retain logs 3 months total, OR critical security control failure alerting applies only to Service Providers.",
        "trapReasoning": "In v3.2.1 Req 10.8 was famous as a Service-Provider-Only rule; v4.0.1 added Req 10.7.2 for Merchants!",
        "correctAnswer": "Retain audit logs ≥12 months with ≥3 months immediately available (10.5.1); promptly detect, alert, and respond to critical security control failures for Service Providers (10.7.1) AND Merchants (10.7.2).",
        "citation": "PCI DSS v4.0.1 Req 10.5.1, 10.7.1 & 10.7.2.",
        "stemExample": "Under PCI DSS v4.0.1 Requirement 10.5.1, what are the two mandatory timeframes for retaining system audit log history?",
        "drillChoices": [
            "Retain for 90 days total with 30 days immediately available",
            "Retain for at least 12 months, with at least the most recent three months immediately available for analysis",
            "Retain for three years with 12 months immediately available",
            "Retain for six months total"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "10.5.1",
        "qHighlights": [
            "Requirement 10.5.1",
            "two mandatory timeframes",
            "retaining system audit log history"
        ],
        "aHighlights": [
            "at least 12 months",
            "most recent three months immediately available"
        ],
        "cHighlights": [
            "≥12 months",
            "≥3 months immediately available (10.5.1)"
        ],
        "tHighlights": [
            "3 months total"
        ],
        "simpleRule": "Digital audit logs always use the 12 / 3 rule: retain at least 12 months in total, with the latest 3 months immediately searchable online."
    },
    {
        "id": 37,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "Reporting Fundamentals",
        "weakTopicId": "rep-roc-aoc-sampling",
        "cheatSectionId": "cheat-reporting-roc-aoc",
        "req": "ROC 5 Assessment Findings",
        "title": "'Fixed Before ROC Closed + BAU Fixed' (`In Place with Remediation`) vs `Not Tested` vs `Not Applicable`",
        "clueKeywords": [
            "In Place with Remediation",
            "failed earlier in year",
            "BAU process updated",
            "Not Tested",
            "Partial Assessment"
        ],
        "instantHint": "See 'lapsed earlier + fixed before ROC sign-off + BAU root-cause fixed' → In Place with Remediation! See 'Partial Assessment exclusion' → Not Tested (blocks full Compliant AOC)!",
        "clueExplanation": "Decode all 5 ROC findings by their stem keywords: (1) 'All elements met throughout' = In Place; (2) 'Control failed/lapsed earlier, entity remediated the control AND fixed the BAU process before ROC completed' = In Place with Remediation (new in v4!); (3) 'Technology/data genuinely absent from scope' = Not Applicable (allows full Compliant AOC); (4) 'Excluded in acquirer-agreed Partial Assessment' = Not Tested (prevents full Compliant AOC!); (5) 'Unmet at close' = Not in Place.",
        "trapDistractor": "Mark 'In Place' silently when a missed quarterly scan was fixed late, OR sign a full Compliant AOC containing 'Not Tested' requirements.",
        "trapReasoning": "Candidates confuse 'Not Applicable' (still fully Compliant) with 'Not Tested' (Partial Assessment only—cannot yield a full unrestricted Compliant AOC).",
        "correctAnswer": "'In Place with Remediation' records a control fixed + BAU root-cause addressed prior to ROC close; 'Not Applicable' allows a full Compliant AOC; 'Not Tested' is strictly for Partial Assessments.",
        "citation": "PCI DSS v4.0.1 ROC Template Instructions — Summary of Assessment Findings.",
        "stemExample": "During a ROC assessment, a QSA finds a quarterly scan was missed six months ago, but before the assessment closed the entity ran passing scans AND fixed its BAU scheduling governance. Which ROC finding applies?",
        "drillChoices": [
            "Not in Place",
            "Not Tested",
            "In Place with Remediation",
            "In Place with CCW"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "In Place with Remediation",
        "qHighlights": [
            "missed six months ago",
            "before the assessment closed",
            "ran passing scans AND fixed its BAU",
            "Which ROC finding"
        ],
        "aHighlights": [
            "In Place with Remediation"
        ],
        "cHighlights": [
            "'In Place with Remediation'",
            "control fixed + BAU root-cause addressed prior to ROC close"
        ],
        "tHighlights": [
            "Mark 'In Place' silently"
        ],
        "simpleRule": "When a control lapsed earlier in the year, and BOTH the control and the BAU process were fixed before the ROC closed, pick 'In Place with Remediation'."
    },
    {
        "id": 38,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "Reporting Fundamentals",
        "weakTopicId": "rep-roc-aoc-sampling",
        "cheatSectionId": "cheat-reporting-roc-aoc",
        "req": "ROC Sampling Rules",
        "title": "'One Sampled Item Fails' = Fix the Whole Population (Assessor Picks Sample > 1)",
        "clueKeywords": [
            "representative sample",
            "standardised BAU processes",
            "one sampled server fails",
            "select another sample"
        ],
        "instantHint": "See 'sampling' → Assessor (never client!) picks fresh sample > 1 only where standardised BAU exists; if 1 item fails → investigate BAU & remediate ENTIRE population!",
        "clueExplanation": "Four sampling giveaways: (1) Sampling is optional and permitted ONLY where standardised centralised BAU processes apply uniformly; (2) the ASSESSOR (never the client) selects a new sample > 1 every year; (3) you sample system components, NEVER skip PCI DSS requirements; (4) if even 1 sampled server fails, NEVER just draw a cleaner replacement sample—the entity must fix the BAU breakdown across the ENTIRE population!",
        "trapDistractor": "If 1 out of 20 sampled servers lacks critical patches, draw 5 extra servers and pass if those 5 are patched.",
        "trapReasoning": "Statistical quality sampling in manufacturing allows minor defect thresholds, tempting candidates—but in PCI DSS a failed sample proves the shared BAU process failed!",
        "correctAnswer": "Assessor independently selects samples (>1, refreshed annually) only across standardised BAU populations; any sample failure requires remediating the root cause across the entire population.",
        "citation": "PCI DSS v4.0.1 Section 6 — Sampling in PCI DSS Assessments.",
        "stemExample": "A QSA samples 15 identically managed Linux servers and discovers 1 server is missing a 45-day-old critical security patch. What is the required action?",
        "drillChoices": [
            "Pass the requirement because 93% of the sample passed (above 75%)",
            "Allow the client to pick a replacement server",
            "Investigate the BAU patch-management failure, remediate across the entire server population, and re-verify",
            "Mark the requirement Not Applicable"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "sampling",
        "qHighlights": [
            "samples 15 identically managed Linux servers",
            "1 server is missing",
            "critical security patch"
        ],
        "aHighlights": [
            "Investigate the BAU patch-management failure",
            "remediate across the entire server population"
        ],
        "cHighlights": [
            "any sample failure requires remediating the root cause across the entire population"
        ],
        "tHighlights": [
            "draw 5 extra servers"
        ],
        "simpleRule": "If even 1 sampled server fails, the shared BAU process failed — you must investigate and fix the issue across the ENTIRE server population."
    },
    {
        "id": 39,
        "category": "assessment",
        "categoryName": "Assessment & TRA",
        "examCategory": "Reporting Fundamentals",
        "weakTopicId": "rep-roc-aoc-sampling",
        "cheatSectionId": "cheat-reporting-roc-aoc",
        "req": "TPSP Validation Options & AOC Rules",
        "title": "'SOC 2 / ISO 27001' Never Substitute — TPSPs Have Only 2 PCI DSS Validation Paths!",
        "clueKeywords": [
            "SOC 2 Type II",
            "ISO 27001 certificate",
            "TPSP validation",
            "Option 1 vs Option 2",
            "75% compliant AOC"
        ],
        "instantHint": "See 'SOC 2 / ISO 27001 instead of PCI AOC' → NEVER valid! TPSP has ONLY 2 paths: (1) Own annual PCI DSS AOC, or (2) On-demand testing inside every customer's PCI audit!",
        "clueExplanation": "Reject any distractor claiming ISO 27001, SOC 1/2, or HIPAA substitutes for PCI DSS, or claiming an AOC has a 'percentage pass mark'! An AOC (signed by an executive officer for BOTH ROCs and SAQs, with QSA workpapers kept ≥3 years) has only 3 outcomes: Compliant, Non-Compliant, or Compliant with Legal Exception. And a TPSP has only 2 validation options: own annual PCI AOC, or on-demand review during each customer's audit.",
        "trapDistractor": "Accepting a cloud vendor's clean ISO 27001 certificate and SOC 2 Type II report in place of PCI DSS validation.",
        "trapReasoning": "Enterprise vendor-risk teams routinely collect SOC 2 and ISO 27001 reports, making this a top real-world distractor.",
        "correctAnswer": "TPSPs must either (1) undergo their own annual PCI DSS assessment and provide a Service Provider AOC, or (2) have their relevant controls tested on-demand during each customer's PCI DSS assessment.",
        "citation": "PCI DSS v4.0.1 Section 7 — Third-Party Service Providers & AOC Instructions.",
        "stemExample": "A merchant engages a TPSP to store encrypted cardholder backups. The TPSP holds ISO 27001 and SOC 2 Type II reports, but has not completed its own PCI DSS assessment. How can the merchant achieve PCI DSS compliance?",
        "drillChoices": [
            "Map the ISO 27001 annex controls into Appendix D",
            "The TPSP's relevant environment and controls must be assessed on-demand as part of the merchant's own PCI DSS assessment (or the TPSP must obtain a PCI DSS AOC)",
            "File a financial Compensating Control Worksheet",
            "Mark Requirement 12.8 Not Applicable"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "SOC 2",
        "qHighlights": [
            "TPSP holds ISO 27001 and SOC 2 Type II",
            "not completed its own PCI DSS assessment",
            "achieve PCI DSS compliance"
        ],
        "aHighlights": [
            "assessed on-demand as part of the merchant's own PCI DSS assessment",
            "obtain a PCI DSS AOC"
        ],
        "cHighlights": [
            "own annual PCI DSS assessment and provide a Service Provider AOC",
            "tested on-demand during each customer's PCI DSS assessment"
        ],
        "tHighlights": [
            "ISO 27001 certificate and SOC 2 Type II report in place of PCI DSS"
        ],
        "simpleRule": "ISO 27001 and SOC 2 never replace PCI DSS — without its own PCI AOC, the vendor's controls must be tested inside the customer's PCI audit."
    },
    {
        "id": 40,
        "category": "scoping",
        "categoryName": "Entity Roles & Scoping",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-scoping-cde",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "Section 4 Scoping Buckets & VoIP / VLAN Traps",
        "title": "'Separate VLAN Without Firewall' ≠ Segmentation & 'AD / DNS / NTP / VoIP' Are IN Scope!",
        "clueKeywords": [
            "VLAN",
            "Active Directory / DNS / NTP / SIEM",
            "jump host",
            "VoIP telephone call",
            "out of scope"
        ],
        "instantHint": "See 'VLAN tags alone without firewall ACLs' → Flat network stays IN SCOPE! See 'AD, DNS, NTP, SIEM, firewalls, jump box, VoIP spoken PAN' → ALL IN PCI DSS SCOPE!",
        "clueExplanation": "PCI DSS scope has 3 buckets: (1) CDE systems (storing/processing/transmitting CHD/SAD—including digitised VoIP voice packets carrying spoken card numbers and everything on an unsegmented flat LAN!), (2) Connected-To systems (jump servers, VPN admin endpoints), and (3) Security-Impacting systems (AD/LDAP, DNS, NTP, SIEM, firewalls, patch servers). Separate VLAN numbers without strict Layer-3 firewall/ACL isolation NEVER descope a subnet!",
        "trapDistractor": "Corporate Active Directory, NTP, and DNS servers are out of scope because they never store PANs, or assigning VLAN 20 descopes office PCs on a default-routed switch.",
        "trapReasoning": "Candidates look only for 'stores PAN' and forget Connected-To and Security-Impacting systems!",
        "correctAnswer": "Scope includes CDE + Connected-To + Security-Impacting systems (AD, DNS, NTP, SIEM, NSCs) plus digitised VoIP card streams; segmentation requires strict enforced traffic isolation, not mere VLAN IDs.",
        "citation": "PCI DSS v4.0.1 Section 4 — Scope of PCI DSS Requirements & VoIP Guidance.",
        "stemExample": "A corporate Active Directory server stores zero cardholder data, but authenticates administrators logging into CDE database servers. How is this Active Directory server classified for PCI DSS scoping?",
        "drillChoices": [
            "Out of scope because it stores, processes, and transmits zero PANs",
            "In scope as a Security-Impacting / Connected-To system component",
            "In scope only for Requirement 9 physical controls",
            "Exempt if running on a separate VLAN tag"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "Security-Impacting",
        "qHighlights": [
            "Active Directory server",
            "stores zero cardholder data",
            "authenticates administrators logging into CDE"
        ],
        "aHighlights": [
            "In scope",
            "Security-Impacting / Connected-To system component"
        ],
        "cHighlights": [
            "CDE + Connected-To + Security-Impacting systems (AD, DNS, NTP, SIEM, NSCs)"
        ],
        "tHighlights": [
            "out of scope because they never store PANs"
        ],
        "simpleRule": "Systems like Active Directory, DNS, NTP, SIEM, and firewalls control CDE security — so they are ALWAYS in PCI DSS scope even with zero PANs."
    },
    {
        "id": 41,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Essentials",
        "weakTopicId": "ess-emv-card-tech",
        "cheatSectionId": "cheat-payment-lifecycle-brands",
        "req": "Service Code vs CVV vs EMV vs Luhn vs AVS",
        "title": "'3-Digit Service Code' (CHD!) vs 'CVV2' (SAD!) & 'EMV Dynamic Cryptogram' ≠ PAN Encryption!",
        "clueKeywords": [
            "3-digit Service Code",
            "CVV1 / iCVV / CVV2",
            "EMV chip cryptogram",
            "Luhn Mod-10",
            "AVS postcode"
        ],
        "instantHint": "See '3-digit Service Code' → CHD (storable)! See 'CVV1/iCVV/CVV2' → SAD (never store)! See 'EMV chip' → Dynamic cryptogram stops cloning, does NOT encrypt PAN!",
        "clueExplanation": "Five rapid card-anatomy tell-tales: (1) 3-digit Service Code on track data defines acceptance rules (chip/PIN/international) = CHD (may store if protected); (2) CVV1 (magstripe), iCVV (chip), CVV2/CID (printed on card) = SAD (never store post-auth); (3) EMV generates a dynamic per-transaction cryptogram preventing counterfeit cloning, NOT PAN encryption (PAN stays readable, so PCI DSS still applies!); (4) final PAN digit = Luhn Mod-10 typo check (not security); (5) AVS billing address/postcode = neither CHD nor SAD.",
        "trapDistractor": "3-digit Service Code is SAD that can never be stored, OR accepting 100% EMV chip cards encrypts the PAN and removes PCI DSS scope.",
        "trapReasoning": "Both Service Code and CVV2 are '3-digit codes', and 'EMV chip cryptogram' sounds like end-to-end PAN encryption!",
        "correctAnswer": "Service Code = CHD; CVV1/iCVV/CVV2 = SAD; EMV dynamic cryptogram prevents card cloning without encrypting PAN; Luhn checks data-entry typos; AVS postcode is not account data.",
        "citation": "PCI DSS v4.0.1 Table 2 (Account Data) & PCI Essentials Card Technology.",
        "stemExample": "Which three-digit value encoded in magnetic-stripe track data specifies card acceptance rules (such as chip usage or international validity) and is classified as Cardholder Data (CHD) rather than SAD?",
        "drillChoices": [
            "CVV2 / CVC2",
            "iCVV",
            "The three-digit Service Code",
            "The Luhn check digit"
        ],
        "drillCorrectIdx": 2,
        "searchRel": "Service Code",
        "qHighlights": [
            "three-digit value encoded in magnetic-stripe track data",
            "card acceptance rules",
            "classified as Cardholder Data (CHD)"
        ],
        "aHighlights": [
            "The three-digit Service Code"
        ],
        "cHighlights": [
            "Service Code = CHD",
            "CVV1/iCVV/CVV2 = SAD"
        ],
        "tHighlights": [
            "3-digit Service Code is SAD"
        ],
        "simpleRule": "Don't mix up the two 3-digit codes: the 3-digit Service Code (chip/international rules) is storable CHD, whereas 3-digit CVV2 is never-store SAD."
    },
    {
        "id": 42,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Welcome",
        "weakTopicId": "wel-pcip-ethics",
        "cheatSectionId": "cheat-payment-lifecycle-brands",
        "req": "PCIP vs ISA vs QSA & 30 CPE Rule",
        "title": "'Leaves Employer' (`PCIP` Portable vs `ISA` Terminates) & '30 CPEs / 3 Yrs (Min 10/Yr)'",
        "clueKeywords": [
            "PCIP requalification",
            "CPE hours",
            "changes employer",
            "ISA vs PCIP",
            "sign external ROC"
        ],
        "instantHint": "See 'PCIP term & CPEs' → 3 years, 30 total CPEs (min 10 CPEs/yr, keep proof 12m), portable across jobs, CANNOT sign external ROCs! See 'leaves company' → ISA terminates!",
        "clueExplanation": "Contrast PCIP vs ISA vs QSA: PCIP is an INDIVIDUAL, portable 3-year foundation qualification requiring 30 CPE hours over 3 years (minimum 10 CPEs each year + annual fee, CPE records kept ≥12 months)—a PCIP stays valid when changing employers, but CANNOT sign external ROCs like a QSA. By contrast, an ISA is SPONSORED by a specific employer and terminates the moment the individual leaves that employer! Also: Info Supplements / SIG guidance never supersede PCI DSS.",
        "trapDistractor": "PCIP requires 40 or 120 CPEs, OR a PCIP loses their credential when switching employers, OR a PCIP can sign third-party ROCs.",
        "trapReasoning": "CISSP uses 120 CPEs and QSA uses annual CPEs, so exam distractors swap 40/60/120 CPEs or swap ISA employer-sponsorship onto PCIP.",
        "correctAnswer": "PCIP is individual & portable across employers, valid for 3 years requiring 30 total CPEs (at least 10 CPEs/year), and does not authorise signing external ROCs; ISA is employer-bound.",
        "citation": "PCI SSC PCIP Program Guide & Code of Professional Responsibility.",
        "stemExample": "A certified PCIP resigns from Retailer A to join Consultancy B. How does changing employers affect their PCIP qualification, and what CPE requirement maintains it?",
        "drillChoices": [
            "The PCIP credential terminates immediately upon leaving Retailer A",
            "The PCIP credential remains with the individual (portable) and requires 30 CPE hours over its 3-year term with at least 10 CPEs per year",
            "It converts automatically into a QSA licence allowing external ROC sign-off",
            "It requires 120 CPE hours every year"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "PCIP",
        "qHighlights": [
            "certified PCIP resigns",
            "changing employers",
            "what CPE requirement"
        ],
        "aHighlights": [
            "remains with the individual (portable)",
            "30 CPE hours over its 3-year term",
            "at least 10 CPEs per year"
        ],
        "cHighlights": [
            "individual & portable across employers",
            "3 years requiring 30 total CPEs (at least 10 CPEs/year)"
        ],
        "tHighlights": [
            "40 or 120 CPEs",
            "loses their credential"
        ],
        "simpleRule": "PCIP belongs to YOU (portable across jobs, 3-year term, 30 CPEs total / min 10 per year) — whereas an ISA belongs to the sponsoring employer."
    },
    {
        "id": 43,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Standard Overview",
        "weakTopicId": "std-companion-standards",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "PTS POI (SRED), SSF, MPoC, PIN & 'No PCI-Certified Firewalls'",
        "title": "'PCI-Certified Firewall / Antivirus' (DOES NOT EXIST!) vs `PTS SRED`, `SSF`, `MPoC` & `PCI PIN`",
        "clueKeywords": [
            "PCI-certified firewall",
            "PTS POI / SRED",
            "Software Security Framework / SSF",
            "MPoC / COTS tap-to-phone",
            " bespoke merchant code"
        ],
        "instantHint": "See 'PCI-certified firewall/OS/AV' → FALSE (doesn't exist)! Hardware terminals = PTS (SRED); commercial payment apps = SSF (bespoke merchant code exempt); tap-on-phone = MPoC!",
        "clueExplanation": "Memorise what PCI SSC DOES and DOES NOT list! PCI SSC NEVER certifies general IT firewalls, operating systems, cloud platforms, or anti-malware. Official companion standards: (1) PTS POI (with SRED module) = tamper-resistant POI hardware terminals; (2) SSF (Secure SLC + Secure Software, replacing retired PA-DSS) = commercial payment software handling cleartext CHD (in-house bespoke software written for 1 merchant is exempt from SSF listing, assessed under Req 6 instead!); (3) MPoC = commercial off-the-shelf (COTS) phone/tablet NFC payment acceptance; (4) PCI PIN = symmetric PIN crypto at ATMs/POS (assessed by QPA).",
        "trapDistractor": "Requirement 1 mandates installing a firewall from the official PCI SSC Approved Firewalls List, or bespoke single-merchant apps must be SSF-listed.",
        "trapReasoning": "'PCI-approved firewall' sounds completely official alongside 'PCI-approved PTS terminal' and 'PCI-approved ASV'!",
        "correctAnswer": "No 'PCI-certified firewall/OS/AV' list exists! Companion PCI standards cover PTS POI/SRED (hardware terminals), P2PE, SSF (commercial payment software, excluding single-merchant bespoke code), MPoC (COTS mobile tap), PIN, 3DS SDK/Core, and Card Production.",
        "citation": "PCI SSC Standards Overview (PTS, P2PE, SSF, MPoC, PIN, 3DS).",
        "stemExample": "A firewall vendor advertises its appliance as 'Officially PCI SSC Certified Hardware under Requirement 1'. How should a PCIP evaluate this claim?",
        "drillChoices": [
            "Verify the firewall serial number on the PCI SSC PTS POI list",
            "Recognise the claim is false — the PCI SSC does not certify or list general network firewalls, operating systems, or antivirus products",
            "Accept the firewall automatically without reviewing Req 1 rulesets",
            "Check the firewall on the PCI SSF Validated Payment Software list"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "SSF",
        "qHighlights": [
            "firewall vendor",
            "Officially PCI SSC Certified Hardware",
            "evaluate this claim"
        ],
        "aHighlights": [
            "claim is false",
            "PCI SSC does not certify or list general network firewalls"
        ],
        "cHighlights": [
            "No 'PCI-certified firewall/OS/AV' list exists"
        ],
        "tHighlights": [
            "PCI SSC Approved Firewalls List"
        ],
        "simpleRule": "The PCI SSC never certifies general network firewalls, operating systems, or antivirus products — only payment terminals (PTS) and payment apps (SSF)."
    },
    {
        "id": 44,
        "category": "frequencies",
        "categoryName": "Frequencies & Timeframes",
        "examCategory": "Requirements",
        "weakTopicId": "req-1-2-network-hardening",
        "cheatSectionId": "cheat-table-frequencies",
        "req": "Req 1.2.7, 3.2.1, 11.2.1, 12.3.3 & 12.3.4",
        "title": "Frequency Keyword Trio: 'NSC Rulesets' (6m) vs 'Wireless & CHD Disposal' (3m) vs 'Cipher & EOL' (12m)",
        "clueKeywords": [
            "NSC configuration review",
            "unauthorised wireless access points",
            "quarterly data disposal",
            "cryptographic cipher suites",
            "end-of-life"
        ],
        "instantHint": "See 'NSC/firewall ruleset review' → Every 6 months (1.2.7)! See 'rogue wireless test' OR 'stored CHD disposal check' → Every 3 months! See 'cipher review / hardware-software EOL review' → Every 12 months!",
        "clueExplanation": "Group these high-yield calendar keywords so you never mix 3m, 6m, and 12m: Every 3 months (quarterly) = rogue wireless detection even if Wi-Fi is banned by policy (11.2.1) + deleting stored account data exceeding retention (3.2.1) + internal/ASV scans. Every 6 months = NSC firewall/cloud-SG ruleset review (1.2.7) + user access review (7.2.4) + SP scope/seg tests. Every 12 months = crypto cipher review (12.3.3) + hardware/software EOL review (12.3.4) + policy/IRP/TPSP/pen-test/media inventory.",
        "trapDistractor": "Having a written 'No Wi-Fi Policy' eliminates quarterly rogue wireless testing under Req 11.2.1, or firewall rulesets are reviewed annually.",
        "trapReasoning": "Employees can plug a cheap rogue Wi-Fi router into a wired switch port regardless of policy—so a written policy alone NEVER replaces quarterly wireless detection!",
        "correctAnswer": "3 months: rogue wireless checks (11.2.1, even with a no-Wi-Fi policy!) & stored CHD disposal (3.2.1). 6 months: NSC ruleset reviews (1.2.7) & user access reviews (7.2.4). 12 months: crypto cipher suite (12.3.3) & EOL reviews (12.3.4).",
        "citation": "PCI DSS v4.0.1 Reqs 1.2.7, 3.2.1, 11.2.1, 12.3.3 & 12.3.4.",
        "stemExample": "A retailer has zero wireless networks in its CDE and enforces a strict 'No Wireless Devices' policy. Under Requirement 11.2.1, what wireless testing is still required?",
        "drillChoices": [
            "None — Requirement 11.2.1 is marked Not Applicable when a written no-wireless policy exists",
            "Test/detect unauthorised wireless access points at least once every three months despite the no-wireless policy",
            "Test only once every three years",
            "Run an external ASV scan instead"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "11.2.1",
        "qHighlights": [
            "zero wireless networks",
            "'No Wireless Devices' policy",
            "Requirement 11.2.1",
            "what wireless testing"
        ],
        "aHighlights": [
            "detect unauthorised wireless access points",
            "every three months",
            "despite the no-wireless policy"
        ],
        "cHighlights": [
            "3 months: rogue wireless checks (11.2.1, even with a no-Wi-Fi policy!)"
        ],
        "tHighlights": [
            "eliminates quarterly rogue wireless testing"
        ],
        "simpleRule": "Even when a company bans Wi-Fi completely, someone could plug in a rogue router — so rogue wireless checks are still required every 3 months."
    },
    {
        "id": 45,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Essentials",
        "weakTopicId": "ess-lifecycle-brands",
        "cheatSectionId": "cheat-payment-lifecycle-brands",
        "req": "Brand Programmes, Level 1 Thresholds & PayFacs / Appendices A1–A3",
        "title": "'>6M Merchant L1 / >300k SP L1', Brand Programmes (`CISP/SDP/DSOP/DISC`) & Appendices `A1/A2/A3`",
        "clueKeywords": [
            "6 million transactions",
            "300,000 transactions",
            "CISP / SDP / DSOP / DISC",
            "Appendix A1 / A2 / A3",
            "PayFac"
        ],
        "instantHint": "See '>6M annual brand txns (all channels) or breach' → Merchant L1! See '>300k txns' → Service Provider L1! A1 = Multi-Tenant Hosting, A2 = Legacy SSL/POS only, A3 = DESV!",
        "clueExplanation": "Spot these rapid programme & appendix keywords: Brand compliance names: Visa = CISP, Mastercard = SDP, Amex = DSOP, Discover = DISC (plus Founding Member JCB; UnionPay = Strategic Member). Typical Level 1 ROC thresholds: >6M annual brand transactions aggregated across ALL channels (or post-breach) for Merchants; >300,000 annual brand transactions for Service Providers (PayFacs are Service Providers!). Appendices: A1 = Multi-Tenant Service Providers; A2 = POS POI terminals only (SSL/early TLS never allowed on e-commerce!); A3 = Designated Entities Supplemental Validation (DESV, when mandated by a brand/acquirer).",
        "trapDistractor": "Appendix A2 allows temporary SSL/early TLS on public e-commerce websites with a Risk Mitigation Plan, or Merchant Level 1 threshold is 300,000 transactions.",
        "trapReasoning": "300,000 is the Service Provider L1 threshold (swapped onto Merchants!), and Appendix A2 applies strictly to card-present POS POI terminals verified not susceptible to known exploits—NEVER e-commerce!",
        "correctAnswer": "Merchant L1 typically >6M brand txns/yr (all channels) or breached; Service Provider L1 >300k brand txns/yr; Visa CISP / MC SDP / Amex DSOP / Discover DISC; A1 = Multi-Tenant SP, A2 = POS POI only, A3 = DESV.",
        "citation": "PCI DSS v4.0.1 Appendices A1–A3 & Payment Brand Compliance Programmes.",
        "stemExample": "Across Visa (CISP) and Mastercard (SDP) compliance programmes, what typical annual brand transaction threshold classifies a Third-Party Service Provider as Level 1 requiring an annual ROC?",
        "drillChoices": [
            "Over 20,000 e-commerce transactions per year",
            "Over 300,000 brand transactions per year",
            "Over 6 million transactions per year",
            "Any service provider with more than 10 employees"
        ],
        "drillCorrectIdx": 1,
        "searchRel": "300,000",
        "qHighlights": [
            "Visa (CISP) and Mastercard (SDP)",
            "transaction threshold",
            "Third-Party Service Provider as Level 1"
        ],
        "aHighlights": [
            "Over 300,000 brand transactions per year"
        ],
        "cHighlights": [
            "Service Provider L1 >300k brand txns/yr",
            "Merchant L1 typically >6M"
        ],
        "tHighlights": [
            "Merchant Level 1 threshold is 300,000"
        ],
        "simpleRule": "Watch whether the stem asks for a Service Provider (>300,000 annual brand transactions = Level 1) or a Merchant (>6 million = Level 1)."
    },
    {
        "id": 46,
        "category": "assessment",
        "categoryName": "Assessment, ROC & TRA",
        "examCategory": "Reporting Fundamentals",
        "weakTopicId": "rep-roc-aoc-sampling",
        "cheatSectionId": "cheat-reporting-roc-aoc",
        "req": "ROC Findings: Not Tested vs Not Applicable",
        "title": "'Partial Assessment' (`Not Tested` — No Full Compliant AOC!) vs 'Absent Technology' (`Not Applicable`)",
        "clueKeywords": [
            "Partial Assessment",
            "Not Tested",
            "Not Applicable",
            "full Compliant AOC"
        ],
        "instantHint": "See 'Partial Assessment exclusion' → Not Tested (BLOCKS a full unrestricted Compliant AOC)! See 'genuinely absent from environment' → Not Applicable (full Compliant AOC allowed)!",
        "clueExplanation": "Both findings mean a control wasn't tested as 'In Place', so candidates confuse them! 'Not Applicable' means the technology/data truly does not exist in scope (allows a full Compliant AOC). 'Not Tested' means an in-scope requirement was excluded during an acquirer-directed Partial Assessment—which can NEVER yield an unrestricted full Compliant AOC!",
        "trapDistractor": "A QSA marks excluded requirements 'Not Tested' and still signs an unrestricted full Compliant AOC.",
        "trapReasoning": "Candidates equate 'Not Tested' with 'Not Applicable' and assume zero failures equals a full Compliant AOC.",
        "correctAnswer": "'Not Tested' is permitted strictly during Partial Assessments and prevents issuing an unrestricted full Compliant AOC; 'Not Applicable' verified absent controls still allow a full Compliant AOC.",
        "citation": "PCI DSS v4.0.1 ROC Template Instructions — Summary of Assessment Findings.",
        "stemExample": "An acquirer directs a merchant to undergo a Partial Assessment covering only Requirements 6 and 11 after a web incident. How are the remaining requirements marked in the ROC, and can a full unrestricted Compliant AOC be issued?",
        "drillChoices": [
            "Marked Not Applicable, allowing a full unrestricted Compliant AOC",
            "Marked Not Tested, which cannot result in an unrestricted full Compliant AOC",
            "Marked In Place with Remediation",
            "Marked In Place with CCW"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "Partial Assessment",
            "remaining requirements marked in the ROC",
            "full unrestricted Compliant AOC"
        ],
        "aHighlights": [
            "Marked Not Tested",
            "cannot result in an unrestricted full Compliant AOC"
        ],
        "cHighlights": [
            "'Not Tested' is permitted strictly during Partial Assessments",
            "prevents issuing an unrestricted full Compliant AOC"
        ],
        "tHighlights": [
            "signs an unrestricted full Compliant AOC"
        ],
        "simpleRule": "'Partial Assessment' always maps to 'Not Tested' — and any 'Not Tested' item blocks signing a full unrestricted Compliant AOC.",
        "searchRel": "Not Tested"
    },
    {
        "id": 47,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Standard Overview",
        "weakTopicId": "std-companion-standards",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "PCI PTS POI Listing Expiry Rule",
        "title": "'PTS POI Approval Listing Expires' = Stops New Vendor Sales (Does NOT Instantly Fail Deployed Merchant Terminals!)",
        "clueKeywords": [
            "PTS POI approval expires",
            "already deployed",
            "overnight non-compliance"
        ],
        "instantHint": "See 'deployed merchant terminal's PTS listing expired' → Routine PTS expiry stops NEW vendor sales/deployments, NOT automatic overnight merchant PCI DSS failure (check brand sunset dates)!",
        "clueExplanation": "A classic PCI Standard Overview trap! When a hardware terminal's PCI PTS POI approval date expires on the PCI SSC website, vendors can no longer sell or newly deploy it as PTS-approved—but merchants already running that terminal do NOT automatically fail PCI DSS overnight unless a payment brand announces a formal retirement/sunset date or known unpatched exploit!",
        "trapDistractor": "The merchant immediately becomes non-compliant with PCI DSS the day after the terminal's PTS listing expires and must rip out every terminal within 24 hours.",
        "trapReasoning": "'Expired listing = instant audit failure' sounds logical unless you know how PCI SSC PTS device lifecycle rules work.",
        "correctAnswer": "Routine PTS POI listing expiry prevents new vendor sales/deployments of that model, rather than automatically rendering already-deployed merchant terminals non-compliant overnight (subject to payment-brand sunset dates).",
        "citation": "PCI SSC PTS POI Device Lifecycle & Approval Expiry FAQ.",
        "stemExample": "A retailer's already-deployed countertop PIN pads pass a routine PCI PTS POI approval expiry date on the PCI SSC website, with no brand sunset mandate. What is the immediate compliance impact?",
        "drillChoices": [
            "The retailer automatically fails PCI DSS overnight and must cease card acceptance",
            "Routine PTS expiry restricts new vendor sales/deployments rather than automatically failing already-deployed merchant terminals (check brand sunset dates)",
            "The retailer must file a Customised Approach Controls Matrix",
            "The terminals convert automatically into SAQ A"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "already-deployed countertop PIN pads",
            "routine PCI PTS POI approval expiry date",
            "immediate compliance impact"
        ],
        "aHighlights": [
            "restricts new vendor sales/deployments",
            "rather than automatically failing already-deployed merchant terminals"
        ],
        "cHighlights": [
            "Routine PTS POI listing expiry prevents new vendor sales/deployments",
            "rather than automatically rendering already-deployed merchant terminals non-compliant overnight"
        ],
        "tHighlights": [
            "immediately becomes non-compliant",
            "within 24 hours"
        ],
        "simpleRule": "Routine PTS listing expiry stops vendors selling new units — it does not automatically fail a merchant's already-installed terminals overnight.",
        "searchRel": "PTS"
    },
    {
        "id": 48,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Standard Overview",
        "weakTopicId": "std-companion-standards",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "PCI SSF (Secure Software + Secure SLC) vs Bespoke Merchant Code",
        "title": "'SSF Secure SLC' (Vendor Delta Updates) & 'In-House Bespoke Single-Merchant Code' (Exempt from SSF — Uses `Req 6`!)",
        "clueKeywords": [
            "Secure SLC",
            "SSF",
            "in-house bespoke payment software",
            "PA-DSS"
        ],
        "instantHint": "See 'vendor self-attests minor software updates' → Secure SLC Qualified Vendor! See 'bespoke code built in-house for one merchant only' → Exempt from SSF listing (assessed under PCI DSS Req 6)!",
        "clueExplanation": "PCI SSF replaced retired PA-DSS with two standards: (1) Secure Software Standard (validates commercial off-the-shelf payment apps handling cleartext CHD) and (2) Secure SLC Standard (validates the software vendor's secure development lifecycle, letting Secure SLC vendors self-attest minor delta updates!). Custom in-house software written solely for one merchant is NEVER eligible for SSF listing—it is audited directly under PCI DSS Requirement 6!",
        "trapDistractor": "A retailer's custom in-house checkout microservice built solely for its own stores must be listed on the PCI SSC Validated Payment Software (SSF) list.",
        "trapReasoning": "Candidates remember 'payment software = SSF' and forget SSF applies only to commercial third-party software sold/licensed to multiple customers.",
        "correctAnswer": "Commercial third-party payment software uses PCI SSF (Secure Software + Secure SLC); bespoke software developed in-house for a single merchant is exempt from SSF listing and assessed under PCI DSS Requirement 6.",
        "citation": "PCI Software Security Framework (SSF) Program Guide.",
        "stemExample": "A supermarket's internal developers write bespoke checkout software used exclusively inside that supermarket's own stores and never sold to third parties. How is this software validated?",
        "drillChoices": [
            "It must be submitted for PA-DSS listing",
            "It must be listed under the PCI SSF Secure Software Standard before deployment",
            "It is ineligible for SSF listing and is assessed directly under PCI DSS Requirement 6 during the merchant's assessment",
            "It is validated under the PCI PIN Standard"
        ],
        "drillCorrectIdx": 2,
        "qHighlights": [
            "internal developers write bespoke checkout software",
            "exclusively inside that supermarket's own stores",
            "never sold to third parties"
        ],
        "aHighlights": [
            "ineligible for SSF listing",
            "assessed directly under PCI DSS Requirement 6"
        ],
        "cHighlights": [
            "bespoke software developed in-house for a single merchant is exempt from SSF listing",
            "assessed under PCI DSS Requirement 6"
        ],
        "tHighlights": [
            "must be listed on the PCI SSC Validated Payment Software (SSF) list"
        ],
        "simpleRule": "SSF lists commercial software sold to customers — bespoke code written for one merchant's own use is audited under PCI DSS Requirement 6 instead.",
        "searchRel": "bespoke"
    },
    {
        "id": 49,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Standard Overview",
        "weakTopicId": "std-companion-standards",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "PCI MPoC (Mobile Payments on COTS)",
        "title": "'Contactless Tap + PIN on COTS Smartphone / Tablet' = `PCI MPoC` (Unifying SPoC & CPoC)",
        "clueKeywords": [
            "commercial off-the-shelf",
            "COTS smartphone",
            "NFC contactless and PIN",
            "MPoC"
        ],
        "instantHint": "See 'accept contactless NFC tap and/or PIN directly on a commercial off-the-shelf (COTS) phone/tablet' → PCI MPoC Standard (which unified legacy SPoC & CPoC)!",
        "clueExplanation": "Whenever a stem mentions accepting contactless tap-on-phone payments and/or software PIN entry directly on a commercial off-the-shelf (COTS) Android/iOS phone or tablet without a traditional PTS hardware terminal, the companion standard is PCI Mobile Payments on COTS (MPoC).",
        "trapDistractor": "COTS phones accepting tap-to-phone NFC payments must be certified as tamper-resistant hardware under PCI PTS HSM.",
        "trapReasoning": "Consumer smartphones lack physical PTS tamper-mesh cages, which is the exact reason PCI SSC created MPoC software/attestation controls!",
        "correctAnswer": "PCI Mobile Payments on COTS (MPoC) governs contactless payment acceptance and PIN entry on commercial off-the-shelf (COTS) mobile devices, unifying earlier SPoC and CPoC standards.",
        "citation": "PCI Mobile Payments on COTS (MPoC) Standard Overview.",
        "stemExample": "Which PCI SSC standard governs modular solutions that accept contactless NFC card taps and PIN entry directly on commercial off-the-shelf (COTS) smartphones and tablets?",
        "drillChoices": [
            "PCI PTS HSM Standard",
            "PCI Mobile Payments on COTS (MPoC) Standard",
            "PCI Card Production Standard",
            "Approved Scanning Vendor (ASV) Program"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "contactless NFC card taps and PIN entry",
            "commercial off-the-shelf (COTS) smartphones"
        ],
        "aHighlights": [
            "PCI Mobile Payments on COTS (MPoC) Standard"
        ],
        "cHighlights": [
            "PCI Mobile Payments on COTS (MPoC)",
            "commercial off-the-shelf (COTS) mobile devices"
        ],
        "tHighlights": [
            "certified as tamper-resistant hardware under PCI PTS HSM"
        ],
        "simpleRule": "Tap-on-phone + PIN entry on a regular consumer smartphone/tablet (COTS) always points to the PCI MPoC Standard.",
        "searchRel": "MPoC"
    },
    {
        "id": 50,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "req-3-4-crypto-transit",
        "cheatSectionId": "cheat-chd-vs-sad",
        "req": "Reqs 3.6 & 3.7 Key Management",
        "title": "'Split Knowledge' (Parts Held Separately) vs 'Dual Control' (2+ People Required) & `DEK` Wrapped by `KEK`",
        "clueKeywords": [
            "Split Knowledge",
            "Dual Control",
            "Data Encryption Key",
            "Key-Encrypting Key"
        ],
        "instantHint": "See 'no single person knows the whole key' → Split Knowledge! See '2+ people needed to perform a key action' → Dual Control! And KEK encrypts DEK (stored separately, ≥ equal strength)!",
        "clueExplanation": "Exam writers love swapping Split Knowledge and Dual Control during manual cleartext key ceremonies: Split Knowledge = dividing a key into components so NO SINGLE PERSON knows the full key. Dual Control = requiring TWO OR MORE PEOPLE acting together so no single person can access or use a key alone. Also: a Key-Encrypting Key (KEK) wraps the Data-Encryption Key (DEK), must be at least as strong as the DEK, and stored separately!",
        "trapDistractor": "Split Knowledge means two administrators sit together while one types the entire master key, or storing the KEK in the same database table as the DEK.",
        "trapReasoning": "Both terms involve 'two custodians', making them easy to swap under time pressure.",
        "correctAnswer": "Split Knowledge = key components split so no one person knows the complete key; Dual Control = two or more individuals required to authorise/perform key operations; KEK (≥ DEK strength) encrypts DEK and is stored separately.",
        "citation": "PCI DSS v4.0.1 Reqs 3.6.1, 3.7.1 & PCI DSS Glossary.",
        "stemExample": "During a manual cryptographic key ceremony, three custodians each enter a separate secret key component into an HSM so that no single individual ever knows or views the complete key. Which principle does this describe?",
        "drillChoices": [
            "Truncation",
            "Split Knowledge",
            "Screen Masking",
            "Dynamic EMV Cryptograms"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "separate secret key component",
            "no single individual ever knows or views the complete key"
        ],
        "aHighlights": [
            "Split Knowledge"
        ],
        "cHighlights": [
            "Split Knowledge = key components split so no one person knows the complete key"
        ],
        "tHighlights": [
            "one types the entire master key"
        ],
        "simpleRule": "'No single person knows the whole key' = Split Knowledge; 'Two or more people required to perform the action' = Dual Control.",
        "searchRel": "Split Knowledge"
    },
    {
        "id": 51,
        "category": "data",
        "categoryName": "Data Protection & SAD",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "ov-pan-protection",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 3.4.2",
        "title": "'Remote-Access Technologies (RDP / Citrix / VDI)' = Technical Controls Blocking PAN Copy / Relocation (`3.4.2`)",
        "clueKeywords": [
            "remote-access technologies",
            "copying and/or relocation of PAN",
            "clipboard / local drive",
            "3.4.2"
        ],
        "instantHint": "See 'remote-access / VDI / RDP viewing PAN' in v4.0.1 → Technical controls MUST block copying or saving PAN to local drives/clipboards (Req 3.4.2) — written policy alone FAILS!",
        "clueExplanation": "Under PCI DSS v4.0.1 Req 3.4.2, when personnel use remote-access technologies (RDP, VDI, Citrix, VPN remote desktop), a written acceptable-use policy forbidding copy-paste is NOT enough—technical controls (disabling clipboard redirection and local drive mapping) must actively prevent copying or relocating PAN onto remote endpoints, except for explicitly authorised roles!",
        "trapDistractor": "Having remote call-centre agents sign an annual policy promising not to copy PANs onto home laptops satisfies Req 3.4.2.",
        "trapReasoning": "Administrative policies satisfy some Req 12 rules, tempting candidates away from Req 3.4.2's strict 'technical controls' mandate.",
        "correctAnswer": "Implement technical controls (such as disabling clipboard sharing and local drive redirection) to prevent copying and/or relocation of PAN when using remote-access technologies (Req 3.4.2).",
        "citation": "PCI DSS v4.0.1 Req 3.4.2: When using remote-access technologies, technical controls prevent copy and/or relocation of PAN for all personnel except those with explicit documented authorisation.",
        "stemExample": "Home-based support staff connect into CDE workstations via Virtual Desktop Infrastructure (VDI). Under PCI DSS v4.0.1 Requirement 3.4.2, what is required to stop PANs leaking onto home PCs?",
        "drillChoices": [
            "An annual HR acceptable-use policy forbidding copy and paste",
            "Technical controls (such as disabling VDI clipboard and local drive redirection) preventing copy or relocation of PAN",
            "Rotating VDI passwords every 90 days alongside MFA",
            "Marking the VDI servers out of scope"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "Virtual Desktop Infrastructure (VDI)",
            "Requirement 3.4.2",
            "stop PANs leaking onto home PCs"
        ],
        "aHighlights": [
            "Technical controls",
            "preventing copy or relocation of PAN"
        ],
        "cHighlights": [
            "Implement technical controls",
            "prevent copying and/or relocation of PAN when using remote-access technologies (Req 3.4.2)"
        ],
        "tHighlights": [
            "annual policy promising not to copy PANs"
        ],
        "simpleRule": "Remote desktop / VDI access in v4.0.1 (Req 3.4.2) requires technical blocks on clipboard/drive copying of PAN — a written policy alone fails.",
        "searchRel": "3.4.2"
    },
    {
        "id": 52,
        "category": "scoping",
        "categoryName": "Entity Roles & Scoping",
        "examCategory": "PCI DSS Overview",
        "weakTopicId": "std-companion-standards",
        "cheatSectionId": "cheat-scoping-segmentation",
        "req": "Appendix A2 (SSL / Early TLS Rule)",
        "title": "'SSL / Early TLS' + 'Appendix A2' = Strictly Legacy Card-Present `POS POI Terminals` ONLY (NEVER E-Commerce!)",
        "clueKeywords": [
            "Appendix A2",
            "SSL / early TLS",
            "POS POI terminals",
            "e-commerce web server"
        ],
        "instantHint": "See 'SSL or early TLS' on e-commerce / web servers → STRICTLY FORBIDDEN! Appendix A2 applies ONLY to legacy card-present POS POI terminals verified not susceptible to known exploits!",
        "clueExplanation": "SSL and early TLS (TLS 1.0 / early 1.1) are banned across PCI DSS Req 4.2.1. The sole narrow exception in Appendix A2 applies ONLY to legacy card-present POS POI hardware terminals verified not currently susceptible to known exploits (while service providers maintain a Risk Mitigation and Migration Plan)—NEVER to e-commerce websites or corporate servers!",
        "trapDistractor": "An e-commerce website may continue supporting TLS 1.0 for older browsers if it documents an Appendix A2 Risk Mitigation and Migration Plan.",
        "trapReasoning": "Appendix A2 genuinely mentions 'Risk Mitigation and Migration Plan', luring candidates who miss the 'POS POI terminals only' restriction.",
        "correctAnswer": "SSL/early TLS is strictly prohibited on e-commerce and general servers; Appendix A2 applies exclusively to legacy card-present POS POI terminal connections verified not susceptible to known exploits.",
        "citation": "PCI DSS v4.0.1 Req 4.2.1 & Appendix A2: Additional PCI DSS Requirements for Entities Using SSL/Early TLS for Card-Present POS POI Terminal Connections.",
        "stemExample": "An online retailer wants to keep TLS 1.0 enabled on its public e-commerce checkout server by filing an Appendix A2 Risk Mitigation and Migration Plan. Is this allowed?",
        "drillChoices": [
            "Yes — Appendix A2 covers any public web server with CFO approval",
            "No — SSL/early TLS is prohibited on e-commerce web servers; Appendix A2 applies strictly to legacy card-present POS POI terminals",
            "Yes — for up to 12 months between ASV scans",
            "Yes — if using SAQ A-EP"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "TLS 1.0 enabled on its public e-commerce checkout server",
            "Appendix A2",
            "Is this allowed"
        ],
        "aHighlights": [
            "No",
            "prohibited on e-commerce web servers",
            "applies strictly to legacy card-present POS POI terminals"
        ],
        "cHighlights": [
            "strictly prohibited on e-commerce",
            "Appendix A2 applies exclusively to legacy card-present POS POI terminal connections"
        ],
        "tHighlights": [
            "e-commerce website may continue supporting TLS 1.0"
        ],
        "simpleRule": "Appendix A2 (SSL/early TLS) is ONLY for legacy card-present POS POI terminals — SSL/TLS 1.0 on an e-commerce website is always an instant fail.",
        "searchRel": "Appendix A2"
    },
    {
        "id": 53,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-7-8-access-mfa",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Reqs 8.6.1 – 8.6.3 (Application & System Accounts)",
        "title": "'Application / Service Account' = Prevent Interactive Login, No Hard-Coded Script Passwords & Rotate Per TRA (`8.6`)",
        "clueKeywords": [
            "application and system accounts",
            "interactive login",
            "hard-coded in scripts",
            "8.6"
        ],
        "instantHint": "See 'application / system / service account' in v4.0.1 → Prevent routine interactive human logins (8.6.1), NEVER hard-code passwords in scripts/code (8.6.2), and rotate secrets per TRA (8.6.3)!",
        "clueExplanation": "PCI DSS v4.0.1 added dedicated controls in Req 8.6 for non-human application and system accounts: (1) prevent interactive login by humans (or strictly manage exceptional emergency interactive use with attribution to an individual, 8.6.1); (2) passwords/passphrases must NOT be hard-coded in scripts, configuration files, or source code (8.6.2); (3) rotate credentials periodically per the entity's Req 12.3.1 TRA (8.6.3).",
        "trapDistractor": "Service-account passwords may be hard-coded inside automation scripts if file permissions are `chmod 600`.",
        "trapReasoning": "Restricting file permissions is common Linux admin practice, but Req 8.6.2 explicitly forbids hard-coding passwords in scripts or source code.",
        "correctAnswer": "Application/system accounts must prevent routine interactive human login (8.6.1), never hard-code passwords in scripts or source code (8.6.2), and change passwords per the entity's TRA (8.6.3).",
        "citation": "PCI DSS v4.0.1 Reqs 8.6.1, 8.6.2 & 8.6.3.",
        "stemExample": "Developers embed a database service account's cleartext password directly inside a Python deployment script protected by strict OS file permissions. How does PCI DSS v4.0.1 Requirement 8.6.2 treat this?",
        "drillChoices": [
            "Compliant if only root can read the Python script",
            "Non-compliant — Req 8.6.2 prohibits hard-coding passwords/passphrases for application and system accounts in scripts or source code",
            "Compliant if rotated every three years",
            "Exempt because Req 8 applies only to human employees"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "database service account's cleartext password",
            "inside a Python deployment script",
            "Requirement 8.6.2"
        ],
        "aHighlights": [
            "Non-compliant",
            "prohibits hard-coding passwords/passphrases",
            "in scripts or source code"
        ],
        "cHighlights": [
            "never hard-code passwords in scripts or source code (8.6.2)"
        ],
        "tHighlights": [
            "may be hard-coded inside automation scripts"
        ],
        "simpleRule": "Under v4.0.1 Req 8.6, service/application accounts ban hard-coded script passwords and ban routine interactive human logins.",
        "searchRel": "8.6"
    },
    {
        "id": 54,
        "category": "verbs",
        "categoryName": "Action Verbs & Controls",
        "examCategory": "Requirements",
        "weakTopicId": "req-10-logging-ntp",
        "cheatSectionId": "cheat-v401-changes",
        "req": "Req 10.7.1 (SP) & Req 10.7.2 (Merchants!)",
        "title": "'Critical Security Control Failure Alerting' = Now Mandatory for MERCHANTS Too (`Req 10.7.2`), Not Just Service Providers!",
        "clueKeywords": [
            "failures of critical security control systems",
            "Merchant",
            "Req 10.7.2",
            "detected, alerted, and addressed"
        ],
        "instantHint": "See 'detect, alert & respond promptly to critical security control failures (firewall, IDS, AV, FIM, audit logging)' → Mandatory for BOTH Service Providers (10.7.1) AND Merchants (10.7.2) in v4.0.1!",
        "clueExplanation": "In older PCI DSS v3.2.1 (Req 10.8), prompt detection and alerting on critical security control failures applied ONLY to Service Providers. In PCI DSS v4.0.1, Req 10.7.2 extends critical security control failure detection, alerting, and response to ALL MERCHANTS as well!",
        "trapDistractor": "Requirement 10.7 critical security control failure detection is an 'Additional requirement for service providers only' and does not apply to merchants.",
        "trapReasoning": "Anyone remembering v3.2.1's famous SP-only Req 10.8 falls straight into this v4.0.1 upgrade trap!",
        "correctAnswer": "In PCI DSS v4.0.1, failures of critical security control systems must be detected, alerted, and addressed promptly by BOTH Service Providers (Req 10.7.1) and Merchants (Req 10.7.2).",
        "citation": "PCI DSS v4.0.1 Req 10.7.1, 10.7.2 & 10.7.3.",
        "stemExample": "A Level 1 Merchant's FIM agent silently crashes and stops running for two months without alerting anyone. Under PCI DSS v4.0.1 Requirement 10.7.2, does critical security control failure detection apply to Merchants?",
        "drillChoices": [
            "No — critical control failure detection applies exclusively to Service Providers",
            "Yes — PCI DSS v4.0.1 Req 10.7.2 requires Merchants to promptly detect, alert, and address failures of critical security controls (such as FIM, firewalls, AV, and logging)",
            "Only if the merchant uses the Customised Approach",
            "Only once every 12 months during penetration testing"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "Merchant's FIM agent silently crashes",
            "Requirement 10.7.2",
            "critical security control failure detection apply to Merchants"
        ],
        "aHighlights": [
            "Yes",
            "requires Merchants to promptly detect, alert, and address failures of critical security controls"
        ],
        "cHighlights": [
            "BOTH Service Providers (Req 10.7.1) and Merchants (Req 10.7.2)"
        ],
        "tHighlights": [
            "does not apply to merchants"
        ],
        "simpleRule": "In v3.2.1 critical-control failure alerts were Service-Provider-only — in v4.0.1 Req 10.7.2 makes them mandatory for Merchants too!",
        "searchRel": "10.7.2"
    },
    {
        "id": 55,
        "category": "ecosystem",
        "categoryName": "Ecosystem, Cards & Standards",
        "examCategory": "PCI Welcome",
        "weakTopicId": "wel-council-assessors",
        "cheatSectionId": "cheat-ecosystem-roles",
        "req": "PCI SSC Governance: POs, SIGs & Information Supplements",
        "title": "'Information Supplement / SIG Guidance' = Clarifies Only — NEVER Supersedes or Replaces PCI DSS Requirements!",
        "clueKeywords": [
            "Information Supplement",
            "Special Interest Group",
            "SIG",
            "supersede or replace PCI DSS"
        ],
        "instantHint": "See 'PCI SSC Information Supplement or SIG guidance paper' → Supplemental guidance ONLY; NEVER supersedes, modifies, or replaces mandatory PCI DSS requirements!",
        "clueExplanation": "Participating Organisations (POs) elect the Board of Advisors and collaborate in Special Interest Groups (SIGs) to produce Information Supplements (e.g. Scoping, Tokenisation, Cloud guidance). Every PCI SSC Information Supplement carries a golden disclaimer: supplemental guidance clarifies how to apply standards, and NEVER supersedes, waives, or replaces any PCI DSS requirement!",
        "trapDistractor": "A newer PCI SSC Information Supplement produced by a Special Interest Group legally supersedes conflicting clauses in PCI DSS v4.0.1.",
        "trapReasoning": "Because Information Supplements are published officially by the PCI SSC, test-takers assume a newer supplement overrides the core standard.",
        "correctAnswer": "PCI SSC Information Supplements and SIG papers provide supplemental clarification only and never supersede, extend, or replace requirements in any PCI SSC standard.",
        "citation": "PCI SSC Information Supplement Disclaimer & Participating Organisation Governance Guide.",
        "stemExample": "An IT manager claims a recommendation inside a PCI SSC Special Interest Group (SIG) Information Supplement overrides a mandatory Requirement 11 testing rule in PCI DSS v4.0.1. What is correct?",
        "drillChoices": [
            "Correct — newer SIG Information Supplements legally override earlier PCI DSS clauses",
            "Incorrect — Information Supplements provide guidance only and never supersede, waive, or replace mandatory PCI DSS requirements",
            "Correct — provided the entity is a Participating Organisation",
            "Correct — if signed by an ASV"
        ],
        "drillCorrectIdx": 1,
        "qHighlights": [
            "Special Interest Group (SIG) Information Supplement",
            "overrides a mandatory Requirement 11 testing rule"
        ],
        "aHighlights": [
            "Incorrect",
            "Information Supplements provide guidance only",
            "never supersede, waive, or replace mandatory PCI DSS requirements"
        ],
        "cHighlights": [
            "provide supplemental clarification only",
            "never supersede, extend, or replace requirements"
        ],
        "tHighlights": [
            "legally supersedes conflicting clauses"
        ],
        "simpleRule": "PCI SSC Information Supplements and SIG papers are helpful guidance ONLY — they never override or replace mandatory PCI DSS rules.",
        "searchRel": "Information Supplement"
    }
];

  let telltaleSearchTerm = '';
  let telltaleSelectedCategory = 'all';
  let telltaleSelectedExamCat = 'all';
  let telltaleExpandedCards = new Set([1, 43]);

  // Interactive Question-to-Answer Word-Matcher Drill state (Zero main stat impact)
  // Defaults to Visual Study Mode (highlights ON!) so yellow question words -> green answer words are immediately clear
  let telltaleDrillIdx = 0;
  let telltaleDrillOrder = telltalesData.map(x => x.id);
  let telltaleDrillQuizMode = false; // false = Visual Study Mode (highlights ON); true = Quiz Mode (hide highlights until answered/clicked)
  let telltaleDrillShowClues = true;
  let telltaleDrillChosenOpt = null;
  let telltaleDrillWeakOnly = false;

  const telltaleSearchInput = document.getElementById('telltale-search-input');
  const telltaleExamCatSelect = document.getElementById('telltale-exam-cat-select');
  const telltaleCountBadge = document.getElementById('telltale-count-badge');
  const telltaleToggleAllBtn = document.getElementById('telltale-toggle-all-btn');
  const telltalesCardsContainer = document.getElementById('telltales-cards-container');
  const telltaleCategoryPills = document.querySelectorAll('.telltale-cat-pill');
  const toggleTelltaleDrillBtn = document.getElementById('toggle-telltale-drill-btn');
  const telltaleDrillContainer = document.getElementById('telltale-drill-container');

  function escapeRegexStr(s) {
    return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Single-pass alternation highlighter so multiple phrases highlight cleanly without ever nesting <mark> tags
  function highlightPhrasesHtml(rawText, phrases, markClasses, enabled = true) {
    const text = String(rawText || '');
    if (!enabled || !Array.isArray(phrases) || !phrases.length) return text;
    const cleaned = [];
    const seen = new Set();
    phrases.forEach(p => {
      const s = String(p || '').trim();
      if (s.length >= 2 && !seen.has(s.toLowerCase())) {
        seen.add(s.toLowerCase());
        cleaned.push(s);
      }
    });
    if (!cleaned.length) return text;
    cleaned.sort((a, b) => b.length - a.length);
    try {
      const pattern = cleaned.map(escapeRegexStr).join('|');
      const re = new RegExp(`(${pattern})`, 'gi');
      return text.replace(re, `<mark class="${markClasses}">$1</mark>`);
    } catch (_) {
      return text;
    }
  }

  const Q_MARK_CLS = 'bg-amber-200 text-slate-950 px-1.5 py-0.5 rounded-md border-b-2 border-amber-500 font-black';
  const A_MARK_CLS = 'bg-emerald-200 text-emerald-950 px-1.5 py-0.5 rounded-md border-b-2 border-emerald-600 font-black';
  const T_MARK_CLS = 'bg-rose-200 text-rose-950 px-1 py-0.5 rounded font-extrabold';

  function getActiveWeakTopicIdSet() {
    const activeWeak = computeDynamicWeakTopics(false);
    return new Set(activeWeak.map(t => t.id));
  }

  function getPastMistakeTopicIdSet() {
    const blankSet = new Set(getUnansweredMockBlankQids());
    const set = new Set();
    allQuestions.forEach(q => {
      if (blankSet.has(q.id)) return;
      if (incorrectQids.has(q.id) || everIncorrectQids.has(q.id) || isQuestionUncertain(q)) {
        set.add(getQuestionWeakTopicId(q));
      }
    });
    return set;
  }

  function isTelltaleMatchedToPastMistake(item) {
    const pastTopics = getPastMistakeTopicIdSet();
    return !!(item.weakTopicId && pastTopics.has(item.weakTopicId));
  }

  function isTelltaleInPastWrongOrFailed4(item) {
    if (isTelltaleMatchedToPastMistake(item)) return true;
    const normCat = normaliseExamCategoryName(item.examCategory);
    if (LOWEST_FOUR_DOMAIN_SET.has(normCat)) return true;
    return false;
  }

  function isTelltaleInWeakAreas(item) {
    if (isTelltaleMatchedToPastMistake(item)) return true;
    const weakTopicIds = getActiveWeakTopicIdSet();
    if (item.weakTopicId && weakTopicIds.has(item.weakTopicId)) return true;
    const catDef = OFFICIAL_CATEGORY_MAP[item.examCategory];
    const catStats = catDef ? getOfficialCategoryStats(catDef.id) : null;
    if (catStats && catStats.attempted >= 2 && catStats.accPct !== null && catStats.accPct < 80) return true;
    if ((!catStats || catStats.attempted < 3) && catDef && catDef.prevExamPct < 70) return true;
    return false;
  }

  function rebuildTelltaleDrillPool(shuffleNow = false) {
    let pool = telltaleDrillWeakOnly
      ? telltalesData.filter(isTelltaleInWeakAreas)
      : [...telltalesData];
    if (!pool.length) pool = [...telltalesData];
    let ids = pool.map(x => x.id);
    if (shuffleNow) ids = shuffleArrayCopy(ids);
    telltaleDrillOrder = ids;
    telltaleDrillIdx = 0;
    telltaleDrillChosenOpt = null;
    telltaleDrillShowClues = !telltaleDrillQuizMode;
  }

  window.setTelltaleDrillQuizMode = function(isQuiz) {
    telltaleDrillQuizMode = !!isQuiz;
    telltaleDrillChosenOpt = null;
    telltaleDrillShowClues = !telltaleDrillQuizMode;
    renderTelltaleSpotterDrill();
  };

  window.toggleTelltaleDrillClues = function() {
    telltaleDrillShowClues = !telltaleDrillShowClues;
    renderTelltaleSpotterDrill();
  };

  window.answerTelltaleDrill = function(optIdx) {
    telltaleDrillChosenOpt = Number(optIdx);
    telltaleDrillShowClues = true;
    renderTelltaleSpotterDrill();
  };

  window.nextTelltaleDrillItem = function(delta = 1) {
    if (!telltaleDrillOrder.length) rebuildTelltaleDrillPool(false);
    telltaleDrillIdx = (telltaleDrillIdx + delta + telltaleDrillOrder.length) % telltaleDrillOrder.length;
    telltaleDrillChosenOpt = null;
    telltaleDrillShowClues = !telltaleDrillQuizMode;
    renderTelltaleSpotterDrill();
  };

  window.shuffleTelltaleDrill = function() {
    rebuildTelltaleDrillPool(true);
    renderTelltaleSpotterDrill();
  };

  window.toggleTelltaleDrillWeakMode = function() {
    telltaleDrillWeakOnly = !telltaleDrillWeakOnly;
    rebuildTelltaleDrillPool(true);
    renderTelltaleSpotterDrill();
  };

  function renderTelltaleSpotterDrill() {
    if (!telltaleDrillContainer) return;
    if (!telltaleDrillOrder.length) rebuildTelltaleDrillPool(false);
    const curId = telltaleDrillOrder[telltaleDrillIdx] || telltalesData[0].id;
    const item = telltalesData.find(x => x.id === curId) || telltalesData[0];
    const letters = ['A', 'B', 'C', 'D'];
    const answered = telltaleDrillChosenOpt !== null;
    const isCorrect = answered && telltaleDrillChosenOpt === item.drillCorrectIdx;
    const showHighlights = telltaleDrillShowClues || answered;

    const stemHtml = highlightPhrasesHtml(item.stemExample, item.qHighlights, Q_MARK_CLS, showHighlights);

    telltaleDrillContainer.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/80 pb-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-black uppercase">🎯 Word-Matcher Drill (${telltaleDrillIdx + 1} / ${telltaleDrillOrder.length})</span>
          <span class="px-2 py-0.5 rounded bg-white border border-indigo-200 text-indigo-900 text-xs font-bold">${item.examCategory}</span>
          <span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 text-xs font-mono font-bold">${item.req}</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-xs">
          <div class="inline-flex rounded-xl bg-white p-0.5 border border-slate-200">
            <button type="button" onclick="window.setTelltaleDrillQuizMode(false)" class="px-2.5 py-1 rounded-lg font-extrabold cursor-pointer ${!telltaleDrillQuizMode ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'}">
              👁️ Study Highlights
            </button>
            <button type="button" onclick="window.setTelltaleDrillQuizMode(true)" class="px-2.5 py-1 rounded-lg font-extrabold cursor-pointer ${telltaleDrillQuizMode ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'}">
              🎯 Quiz Yourself
            </button>
          </div>
          <button type="button" onclick="window.toggleTelltaleDrillWeakMode()" class="px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${telltaleDrillWeakOnly ? 'bg-rose-600 text-white' : 'bg-white text-rose-800 border border-rose-200 hover:bg-rose-50'}">
            ⚡ ${telltaleDrillWeakOnly ? 'Weak Areas Only (On)' : 'Weak Areas'}
          </button>
          <button type="button" onclick="window.toggleTelltaleDrillClues()" class="px-2.5 py-1.5 rounded-xl font-bold bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 cursor-pointer">
            💡 ${showHighlights ? 'Hide Highlights' : 'Highlight Question & Answer'}
          </button>
          <button type="button" onclick="window.shuffleTelltaleDrill()" class="px-2.5 py-1.5 rounded-xl font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 cursor-pointer">🔀 Shuffle</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-4 sm:p-6 border border-indigo-100 space-y-4">
        <div class="space-y-1.5">
          <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">Exam Question</span>
          <p class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">${stemHtml}</p>
        </div>

        ${showHighlights ? `
          <div class="rounded-2xl border-2 border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs">
            <div class="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
              <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-300 space-y-1.5">
                <span class="block text-[11px] font-black uppercase text-amber-950">🟡 1. Spot These Words in the Question:</span>
                <div class="flex flex-wrap gap-1.5">
                  ${(item.qHighlights || []).map(w => `<span class="px-2 py-0.5 rounded-md bg-amber-200 text-slate-950 border-b-2 border-amber-500 font-black">"${w}"</span>`).join('')}
                </div>
              </div>
              <div class="text-center font-black text-lg text-slate-400">➔</div>
              <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 space-y-1.5">
                <span class="block text-[11px] font-black uppercase text-emerald-950">🟢 2. Match These Words in Answer ${letters[item.drillCorrectIdx]}:</span>
                <div class="flex flex-wrap gap-1.5">
                  ${(item.aHighlights || []).map(w => `<span class="px-2 py-0.5 rounded-md bg-emerald-200 text-emerald-950 border-b-2 border-emerald-600 font-black">"${w}"</span>`).join('')}
                </div>
              </div>
            </div>
            <p class="text-slate-800 font-semibold px-1">💡 <strong>Why they connect:</strong> ${item.simpleRule}</p>
          </div>
        ` : ''}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${(item.drillChoices || []).map((choice, idx) => {
            const isWinningOpt = idx === item.drillCorrectIdx;
            const choiceHtml = (showHighlights && isWinningOpt)
              ? highlightPhrasesHtml(choice, item.aHighlights, A_MARK_CLS, true)
              : choice;

            let cls = 'border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
            if (answered) {
              if (isWinningOpt) cls = 'border-2 border-emerald-500 bg-emerald-50/70 text-slate-950 font-semibold shadow-2xs';
              else if (idx === telltaleDrillChosenOpt) cls = 'border-rose-400 bg-rose-50 text-rose-950 line-through';
              else cls = 'border-slate-200 bg-white text-slate-500 opacity-75';
            } else if (showHighlights && isWinningOpt) {
              cls = 'border-2 border-emerald-500 bg-emerald-50/50 text-slate-950 font-semibold shadow-2xs';
            }

            return `
              <button type="button" onclick="window.answerTelltaleDrill(${idx})" class="text-left p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed transition cursor-pointer ${cls}">
                <span class="font-black mr-1.5">${letters[idx]}.</span> ${choiceHtml}
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="p-3.5 rounded-xl ${isCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-950' : 'bg-rose-50 border border-rose-200 text-rose-950'} space-y-1 text-xs">
            <p class="font-black">${isCorrect ? '✓ Spot on — you connected the yellow question clue to the green answer!' : `✕ Correct answer is ${letters[item.drillCorrectIdx]} — check the yellow ➔ green highlighted words above!`}</p>
            <p><strong>Trap to Watch For:</strong> ${highlightPhrasesHtml(item.trapDistractor, item.tHighlights, T_MARK_CLS, true)}</p>
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="window.listenToTelltaleAudio('${item.weakTopicId}')" class="px-3 py-1.5 rounded-xl font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer">🔊 Listen (Neural HD)</button>
            <button type="button" onclick="window.openCheatSheetSection('${item.cheatSectionId}')" class="px-3 py-1.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">📋 Cheat Sheet</button>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="window.nextTelltaleDrillItem(-1)" class="px-3 py-1.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">← Prev</button>
            <button type="button" onclick="window.nextTelltaleDrillItem(1)" class="px-4 py-1.5 rounded-xl font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">Next Clue →</button>
          </div>
        </div>
      </div>
    `;
  }

  if (toggleTelltaleDrillBtn && telltaleDrillContainer) {
    toggleTelltaleDrillBtn.addEventListener('click', () => {
      telltaleDrillContainer.classList.toggle('hidden');
      if (!telltaleDrillContainer.classList.contains('hidden')) {
        renderTelltaleSpotterDrill();
      }
    });
  }

  if (telltaleSearchInput) {
    telltaleSearchInput.addEventListener('input', e => {
      telltaleSearchTerm = (e.target.value || '').trim().toLowerCase();
      renderTelltalesView();
    });
  }

  if (telltaleExamCatSelect) {
    telltaleExamCatSelect.addEventListener('change', e => {
      telltaleSelectedExamCat = e.target.value || 'all';
      renderTelltalesView();
    });
  }

  telltaleCategoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      telltaleCategoryPills.forEach(p => {
        const pCat = p.getAttribute('data-cat');
        if (pCat === 'weak') {
          p.className = 'telltale-cat-pill px-3 py-1.5 rounded-lg font-bold bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 whitespace-nowrap cursor-pointer';
        } else if (pCat === 'past-wrong-failed') {
          p.className = 'telltale-cat-pill px-3 py-1.5 rounded-lg font-bold bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 whitespace-nowrap cursor-pointer';
        } else {
          p.className = 'telltale-cat-pill px-3 py-1.5 rounded-lg font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 whitespace-nowrap cursor-pointer';
        }
      });
      pill.className = 'telltale-cat-pill active px-3 py-1.5 rounded-lg font-bold bg-indigo-600 text-white whitespace-nowrap cursor-pointer';
      telltaleSelectedCategory = pill.getAttribute('data-cat') || 'all';
      renderTelltalesView();
    });
  });

  function getFilteredTelltales() {
    return telltalesData.filter(item => {
      if (telltaleSelectedCategory === 'past-wrong-failed') {
        if (!isTelltaleInPastWrongOrFailed4(item)) return false;
      } else if (telltaleSelectedCategory === 'weak') {
        if (!isTelltaleInWeakAreas(item)) return false;
      } else if (telltaleSelectedCategory !== 'all' && item.category !== telltaleSelectedCategory) {
        return false;
      }
      if (telltaleSelectedExamCat !== 'all' && normaliseExamCategoryName(item.examCategory) !== normaliseExamCategoryName(telltaleSelectedExamCat)) {
        return false;
      }
      if (telltaleSearchTerm) {
        const blob = [
          item.title,
          item.req,
          item.categoryName,
          item.examCategory,
          item.simpleRule,
          (item.qHighlights || []).join(' '),
          (item.aHighlights || []).join(' '),
          (item.clueKeywords || []).join(' '),
          item.stemExample,
          item.correctAnswer,
          item.trapDistractor
        ].join(' ').toLowerCase();
        if (!blob.includes(telltaleSearchTerm)) return false;
      }
      return true;
    });
  }

  if (telltaleToggleAllBtn) {
    telltaleToggleAllBtn.addEventListener('click', () => {
      const f = getFilteredTelltales();
      const allExpanded = f.length > 0 && f.every(i => telltaleExpandedCards.has(i.id));
      if (allExpanded) f.forEach(i => telltaleExpandedCards.delete(i.id));
      else f.forEach(i => telltaleExpandedCards.add(i.id));
      renderTelltalesView();
    });
  }

  window.toggleTelltaleCard = function(id) {
    if (telltaleExpandedCards.has(id)) telltaleExpandedCards.delete(id);
    else telltaleExpandedCards.add(id);
    renderTelltalesView();
  };

  window.jumpToPracticeSearch = function(query) {
    practiceSession = null;
    activePracticeMode = 'browse';
    practiceFilter = 'all';
    practiceStatusFilter = 'all';
    practiceSearch = query.toLowerCase();
    if (searchInput) searchInput.value = query;
    if (practiceStatusSelect) practiceStatusSelect.value = 'all';
    switchTab('practice');
  };

  function renderTelltalesView() {
    if (!telltalesCardsContainer) return;
    const filtered = getFilteredTelltales();
    if (telltaleCountBadge) telltaleCountBadge.textContent = `${filtered.length} Tell-Tale${filtered.length === 1 ? '' : 's'}`;
    if (telltaleToggleAllBtn) {
      const allExp = filtered.length > 0 && filtered.every(i => telltaleExpandedCards.has(i.id));
      telltaleToggleAllBtn.textContent = allExp ? 'Hide All Traps' : 'Show All Traps & Notes';
    }

    if (!filtered.length) {
      telltalesCardsContainer.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
          <p class="text-sm font-bold text-slate-800">No keyword tell-tales match your current filter.</p>
          <p class="text-xs text-slate-500">Clear the search box or switch back to "All 45 Clues".</p>
        </div>
      `;
      return;
    }

    telltalesCardsContainer.innerHTML = filtered.map(item => {
      const isExp = telltaleExpandedCards.has(item.id);
      const isWeak = isTelltaleInWeakAreas(item);
      const winningOpt = (item.drillChoices && item.drillChoices[item.drillCorrectIdx]) || item.correctAnswer;
      const highlightedQ = highlightPhrasesHtml(item.stemExample, item.qHighlights, Q_MARK_CLS, true);
      const highlightedA = highlightPhrasesHtml(winningOpt, item.aHighlights, A_MARK_CLS, true);
      const highlightedFullRule = highlightPhrasesHtml(item.correctAnswer, item.cHighlights, A_MARK_CLS, true);
      const highlightedTrap = highlightPhrasesHtml(item.trapDistractor, item.tHighlights, T_MARK_CLS, true);

      return `
        <div class="bg-white rounded-2xl border ${isWeak ? 'border-rose-200' : 'border-slate-200'} shadow-2xs overflow-hidden">
          <div class="p-4 sm:p-5 space-y-3.5">
            <!-- Card Header -->
            <div class="flex items-start justify-between gap-3">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-1.5 text-xs">
                  <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-extrabold text-[11px]">#${item.id} · ${item.examCategory}</span>
                  ${isTelltaleMatchedToPastMistake(item) ? `<span class="px-2 py-0.5 rounded bg-amber-200 text-slate-950 font-extrabold text-[11px]">🕒 Matches Your Past Mistake / Guess</span>` : ''}
                  ${isWeak ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-200 font-extrabold text-[11px]">⚡ Priority Weak Area</span>` : ''}
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-bold">${item.req}</span>
                </div>
                <h3 class="text-sm sm:text-base font-black text-slate-900">${item.title}</h3>
              </div>
              <button type="button" onclick="window.toggleTelltaleCard(${item.id})" class="text-xs font-bold px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 shrink-0 cursor-pointer">
                ${isExp ? '▲ Hide Trap' : '▼ Trap & Links'}
              </button>
            </div>

            <!-- Side-by-Side Highlighted QUESTION (Yellow) ➔ ANSWER (Green) Always Visible! -->
            <div class="grid grid-cols-1 lg:grid-cols-[1.15fr_auto_1fr] items-stretch gap-2.5 text-xs sm:text-sm">
              <div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
                <span class="block text-[11px] font-black uppercase tracking-wide text-amber-900">🟡 Question (Spot the Yellow Words)</span>
                <p class="text-slate-900 font-medium leading-relaxed">${highlightedQ}</p>
              </div>
              <div class="flex items-center justify-center font-black text-lg text-slate-400 px-1">➔</div>
              <div class="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-300 space-y-1">
                <span class="block text-[11px] font-black uppercase tracking-wide text-emerald-900">🟢 Correct Answer (Match the Green Words)</span>
                <p class="text-slate-900 font-semibold leading-relaxed">${highlightedA}</p>
              </div>
            </div>

            <!-- One-Line Plain-English Connection -->
            <p class="text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 leading-relaxed">
              💡 <strong>Simple connection:</strong> ${item.simpleRule}
            </p>
          </div>

          ${isExp ? `
            <div class="px-4 sm:px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/50 space-y-3 text-xs leading-relaxed">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 space-y-1">
                  <strong class="block text-rose-800">✕ Wrong-Answer Trap to Ignore:</strong>
                  <p class="font-medium">${highlightedTrap}</p>
                  <p class="text-[11px] text-rose-800/90"><em>Why it's a trap:</em> ${item.trapReasoning}</p>
                </div>
                <div class="p-3.5 rounded-xl bg-white border border-emerald-200 text-slate-800 space-y-1">
                  <strong class="block text-emerald-800">📖 Full PCI DSS v4.0.1 Rule:</strong>
                  <p class="font-medium">${highlightedFullRule}</p>
                  <p class="text-[11px] text-slate-500">${item.citation}</p>
                </div>
              </div>

              <div class="flex flex-wrap justify-end items-center gap-1.5 pt-1">
                <button type="button" onclick="window.listenToTelltaleAudio('${item.weakTopicId}')" class="px-3 py-1.5 rounded-xl font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer">🔊 Listen (Neural HD)</button>
                <button type="button" onclick="window.openCheatSheetSection('${item.cheatSectionId}')" class="px-3 py-1.5 rounded-xl font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 cursor-pointer">📋 Open in Cheat Sheet</button>
                <button type="button" onclick="window.jumpToPracticeSearch('${item.searchRel}')" class="px-3.5 py-1.5 rounded-xl font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">🎯 Practise Questions →</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  // ---------------------------------------------------------------------
  // 14. TOP-LEVEL TAB NAVIGATION & INITIALISATION
  // ---------------------------------------------------------------------
  const tabButtons = {
    dashboard: document.getElementById('tab-dashboard-btn'),
    practice: document.getElementById('tab-practice-btn'),
    exam: document.getElementById('tab-exam-btn'),
    review: document.getElementById('tab-review-btn'),
    cheatsheet: document.getElementById('tab-cheatsheet-btn'),
    flashcards: document.getElementById('tab-flashcards-btn'),
    telltales: document.getElementById('tab-telltales-btn')
  };

  const tabViews = {
    dashboard: document.getElementById('view-dashboard'),
    practice: document.getElementById('view-practice'),
    exam: document.getElementById('view-exam'),
    review: document.getElementById('view-review'),
    cheatsheet: document.getElementById('view-cheatsheet'),
    flashcards: document.getElementById('view-flashcards'),
    telltales: document.getElementById('view-telltales')
  };

  function switchTab(tab) {
    currentTab = tabViews[tab] ? tab : 'dashboard';
    Object.entries(tabButtons).forEach(([k, btn]) => {
      if (!btn) return;
      if (k === currentTab) {
        btn.className = 'active-tab px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white whitespace-nowrap flex items-center gap-1.5 cursor-pointer';
      } else {
        btn.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex items-center gap-1.5 cursor-pointer';
      }
    });
    Object.entries(tabViews).forEach(([k, view]) => {
      if (!view) return;
      if (k === currentTab) view.classList.remove('hidden');
      else view.classList.add('hidden');
    });

    if (currentTab !== 'cheatsheet') stopAudioNarration();

    if (currentTab === 'dashboard') {
      renderDashboard();
    } else if (currentTab === 'practice') {
      justSubmittedQid = null;
      renderPracticeModeControls();
      updatePracticeList();
      renderPracticeQuestion();
    } else if (currentTab === 'exam') {
      renderExamView();
    } else if (currentTab === 'review') {
      renderReviewView();
    } else if (currentTab === 'cheatsheet') {
      syncStickyAudioBarOffset();
      renderTtsSectionFilterPills();
      window.renderCheatsheetWeakAreas();
    } else if (currentTab === 'flashcards') {
      activeFlashcards = getDeckCards(activeFlashcardDeck);
      renderFlashcard();
    } else if (currentTab === 'telltales') {
      renderTelltalesView();
    }
  }
  window.switchAppTab = switchTab;

  Object.entries(tabButtons).forEach(([k, btn]) => {
    if (btn) btn.addEventListener('click', () => switchTab(k));
  });

  window.activateNewExpansionMode = function() {
    window.filterPracticeToLowestDomains('preset:lowest4', 'all');
  };

  // Instant Cheat Sheet Live Search & Highlighting
  const cheatSearchInput = document.getElementById('cheatsheet-search-input');
  const cheatSearchCount = document.getElementById('cheatsheet-search-count');
  const cheatSearchClear = document.getElementById('cheatsheet-search-clear');

  function applyCheatSheetFilter(queryRaw) {
    const q = String(queryRaw || '').trim().toLowerCase();
    if (q) {
      const wrapper = document.getElementById('cheat-detailed-reference-wrapper');
      if (wrapper && wrapper.classList) wrapper.classList.remove('hidden');
    } else if (typeof window.setCheatSheetDisplayMode === 'function') {
      window.setCheatSheetDisplayMode(cheatSheetDisplayMode);
    }
    const blocks = document.querySelectorAll('#view-cheatsheet [data-audio-seg]');
    let matches = 0;
    blocks.forEach(el => {
      if (!el || !el.classList) return;
      el.classList.remove('cheat-search-match');
      if (!q) {
        if (el.style) el.style.opacity = '';
        return;
      }
      const txt = (el.innerText || el.textContent || '').toLowerCase();
      if (txt.includes(q)) {
        matches++;
        el.classList.add('cheat-search-match');
        if (el.style) el.style.opacity = '1';
      } else if (el.style) {
        el.style.opacity = '0.32';
      }
    });
    if (cheatSearchCount) {
      if (q) {
        cheatSearchCount.textContent = `${matches} matching block${matches === 1 ? '' : 's'}`;
        cheatSearchCount.classList.remove('hidden');
      } else {
        cheatSearchCount.classList.add('hidden');
      }
    }
    if (cheatSearchClear) {
      if (q) cheatSearchClear.classList.remove('hidden');
      else cheatSearchClear.classList.add('hidden');
    }
  }

  if (cheatSearchInput) {
    cheatSearchInput.addEventListener('input', e => applyCheatSheetFilter(e.target.value));
  }
  if (cheatSearchClear) {
    cheatSearchClear.addEventListener('click', () => {
      if (cheatSearchInput) cheatSearchInput.value = '';
      applyCheatSheetFilter('');
    });
  }

  // Global Keyboard Shortcuts (Practice, Mock Exam & Flashcards)
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', e => {
      if (!e || e.ctrlKey || e.metaKey || e.altKey) return;
      const tgt = e.target;
      if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.tagName === 'SELECT' || tgt.isContentEditable)) {
        return;
      }
      // Do not intercept keys while an overlay modal is open
      const drillModal = document.getElementById('remediation-drill-modal');
      const analyticsModal = document.getElementById('score-analytics-modal');
      if ((drillModal && !drillModal.classList.contains('hidden')) || (analyticsModal && !analyticsModal.classList.contains('hidden'))) {
        return;
      }

      const key = (e.key || '').toLowerCase();
      const keyToDispIdx = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };

      if (currentTab === 'practice') {
        const optBtns = document.querySelectorAll('#practice-card-container .practice-opt-btn');
        if (Object.prototype.hasOwnProperty.call(keyToDispIdx, key)) {
          const idx = keyToDispIdx[key];
          if (optBtns && optBtns[idx]) {
            e.preventDefault();
            optBtns[idx].click();
          }
          return;
        }
        if (key === 'enter') {
          const subBtn = document.getElementById('practice-submit-btn');
          const nxtBtn = document.getElementById('practice-next-btn');
          if (subBtn) { e.preventDefault(); subBtn.click(); }
          else if (nxtBtn) { e.preventDefault(); nxtBtn.click(); }
          return;
        }
        if (key === 'arrowright') {
          const nxtBtn = document.getElementById('practice-next-btn');
          if (nxtBtn) { e.preventDefault(); nxtBtn.click(); }
          return;
        }
        if (key === 'arrowleft') {
          const prvBtn = document.getElementById('practice-prev-btn');
          if (prvBtn && !prvBtn.disabled) { e.preventDefault(); prvBtn.click(); }
          return;
        }
        if (key === 'f' && practiceFilteredList[practiceIndex]) {
          e.preventDefault();
          window.toggleQuestionDifficult(practiceFilteredList[practiceIndex].id);
          return;
        }
        if (key === 's') {
          const bBtn = document.getElementById('bookmark-btn');
          if (bBtn) { e.preventDefault(); bBtn.click(); }
          return;
        }
      } else if (currentTab === 'exam' && examActive && !examFinished) {
        const optBtns = document.querySelectorAll('#view-exam .exam-opt-btn');
        if (Object.prototype.hasOwnProperty.call(keyToDispIdx, key)) {
          const idx = keyToDispIdx[key];
          if (optBtns && optBtns[idx]) {
            e.preventDefault();
            optBtns[idx].click();
          }
          return;
        }
        if (key === 'arrowright') {
          const nxtBtn = document.getElementById('exam-next-btn');
          if (nxtBtn && !nxtBtn.disabled) { e.preventDefault(); nxtBtn.click(); }
          return;
        }
        if (key === 'arrowleft') {
          const prvBtn = document.getElementById('exam-prev-btn');
          if (prvBtn && !prvBtn.disabled) { e.preventDefault(); prvBtn.click(); }
          return;
        }
        if (key === 'f') {
          const mBtn = document.getElementById('exam-mark-btn');
          if (mBtn) { e.preventDefault(); mBtn.click(); }
          return;
        }
      } else if (currentTab === 'flashcards') {
        if (key === 'arrowright') {
          const nBtn = document.getElementById('flashcard-next-btn');
          if (nBtn && !nBtn.disabled) { e.preventDefault(); nBtn.click(); }
        } else if (key === 'arrowleft') {
          const pBtn = document.getElementById('flashcard-prev-btn');
          if (pBtn && !pBtn.disabled) { e.preventDefault(); pBtn.click(); }
        } else if (key === ' ') {
          const card = document.querySelector('#flashcard-inner > div');
          if (card && typeof card.click === 'function') { e.preventDefault(); card.click(); }
        }
      }
    });
  }

  // Initial startup on clean MY PCIP EXAM PREPARATION Dashboard
  populateCategories();
  renderDashboard();
  updatePracticeList();
});
