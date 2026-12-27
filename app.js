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

  // Ordered by revision priority from 23 October 2026 exam report (section percentages only — never weighted into a fake exam score)
  const OFFICIAL_CATEGORIES = [
    {
      id: 'PCI DSS Overview',
      title: 'PCI DSS Overview',
      prevExamPct: 50,
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      balancedWeight: 20,
      dailyBaseCount: 10,
      summary: 'Applicability, 6 goals & 12 requirements overview, CDE, CHD vs SAD, scope, segmentation & multi-tenant boundaries.'
    },
    {
      id: 'SAQ Reporting',
      title: 'SAQ Reporting',
      prevExamPct: 57,
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      balancedWeight: 20,
      dailyBaseCount: 10,
      summary: 'SAQ A, A-EP, B, B-IP, C, C-VT, P2PE, SAQ D (Merchant & Service Provider) eligibility, disqualifiers & scenarios.'
    },
    {
      id: 'Requirements',
      title: 'Requirements',
      prevExamPct: 60,
      priority: 'Critical',
      priorityBadge: 'bg-rose-100 text-rose-800 border-rose-300',
      balancedWeight: 20,
      dailyBaseCount: 10,
      summary: 'PCI DSS Requirements 1–12 technical and operational controls, requirement numbers, testing frequencies & exceptions.'
    },
    {
      id: 'PCI Welcome',
      title: 'PCI Welcome',
      prevExamPct: 66,
      priority: 'High',
      priorityBadge: 'bg-amber-100 text-amber-900 border-amber-300',
      balancedWeight: 15,
      dailyBaseCount: 5,
      summary: 'PCIP credential rules, 3-year validity, CPE maintenance, Code of Professional Responsibility & PCI SSC assessor roles.'
    },
    {
      id: 'PCI Essentials',
      title: 'PCI Essentials',
      prevExamPct: 80,
      priority: 'Maintenance',
      priorityBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      balancedWeight: 10,
      dailyBaseCount: 5,
      summary: 'Payment card ecosystem (PCI SSC, Brands, Issuers, Acquirers), authorisation/clearing/settlement, 3- vs 4-party models & brand programmes.'
    },
    {
      id: 'PCI Standard Overview',
      title: 'PCI Standard Overview',
      prevExamPct: 80,
      priority: 'Maintenance',
      priorityBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      balancedWeight: 10,
      dailyBaseCount: 5,
      summary: 'Companion PCI SSC standards: PTS (POI/HSM/EPP), P2PE, Software Security Framework (SSF replacing PA-DSS), PIN, 3DS & MPoC.'
    },
    {
      id: 'Reporting Fundamentals',
      title: 'Reporting Fundamentals',
      prevExamPct: 100,
      priority: 'Maintenance',
      priorityBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      balancedWeight: 5,
      dailyBaseCount: 5,
      summary: 'ROC vs AOC vs SAQ reporting rules, AOC sections & signatures, sampling, Defined Approach/Compensating Controls vs Customised Approach & TRA.'
    }
  ];

  const OFFICIAL_CATEGORY_MAP = {};
  OFFICIAL_CATEGORIES.forEach(c => { OFFICIAL_CATEGORY_MAP[c.id] = c; });

  const SIMPLIFIED_GROUPS = [
    {
      id: 'PCI Fundamentals',
      title: 'Group 1: PCI Fundamentals',
      includesText: 'PCI Welcome · PCI Essentials · PCI Standard Overview',
      summary: 'Payment ecosystem roles, transaction flow, PCI SSC vs payment brands, companion standards (PTS, P2PE, SSF) and PCIP ethics.'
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
    'PCI Welcome': {
      title: 'PCI Welcome & PCIP Qualification — Core Study Guide',
      intro: 'This section covers the PCIP credential lifecycle, the PCI SSC Code of Professional Responsibility, and how PCI SSC qualifications differ from one another.',
      bullets: [
        'PCIP Credential: Valid for 3 years and maintained via Continuing Professional Education (CPE) hours (retaining CPE evidence records). It is an individual, portable credential — if you change employers, your PCIP stays with you.',
        'Authority Limits: A PCIP demonstrates foundational PCI knowledge, but is NOT authorised to sign third-party Reports on Compliance (ROCs) as a QSA or change an employer\'s merchant level.',
        'QSA vs ISA: QSAs are independent third-party assessors employed by QSA Companies to audit clients and sign ROCs. ISAs are company-sponsored internal employees qualified to perform internal assessments for their own employer.',
        'Code of Professional Responsibility: Requires integrity, confidentiality, disclosing conflicts of interest in writing, and resisting pressure to falsify compliance. Sanctions by the PCI SSC are: (1) Warning, (2) Suspension, or (3) Revocation.'
      ],
      trap: 'If management pressures a PCIP or assessor to overlook a missing control, you must refuse to falsify records and follow the Code of Professional Responsibility.'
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
    if (q && q.examCategory && OFFICIAL_CATEGORY_MAP[q.examCategory]) return q.examCategory;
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
    if (ec === 'PCI Welcome' || ec === 'PCI Essentials' || ec === 'PCI Standard Overview') groups.push('PCI Fundamentals');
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

  // Active Practice Mode: 'quick' | 'weak' | 'balanced' | 'learn' | 'browse'
  let activePracticeMode = 'quick';
  let quickConfig = { count: 10, target: 'all' };
  let weakConfig = { count: 20 };
  let balancedConfig = { count: 20, useAdaptive: false };
  let learnConfig = { target: 'PCI DSS Overview', hideGuide: false };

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

  // Historical preserved localStorage keys
  let userAnswers = JSON.parse(localStorage.getItem('pcip_practice_answers') || '{}');
  let userSubmitted = JSON.parse(localStorage.getItem('pcip_practice_submitted') || '{}');
  const storedCompleted = JSON.parse(localStorage.getItem('pcip_completed_qids') || '[]');
  let completedQids = new Set(storedCompleted.map(Number));

  Object.keys(userSubmitted).forEach(qid => {
    if (userSubmitted[qid]) completedQids.add(Number(qid));
  });
  Object.keys(userAnswers).forEach(qid => {
    if (Array.isArray(userAnswers[qid]) && userAnswers[qid].length > 0) completedQids.add(Number(qid));
  });
  completedQids.forEach(qid => { userSubmitted[qid] = true; });

  let bookmarks = new Set(JSON.parse(localStorage.getItem('pcip_bookmarks') || '[]').map(Number));
  let incorrectQids = new Set(JSON.parse(localStorage.getItem('pcip_incorrect') || '[]').map(Number));
  let everIncorrectQids = new Set(JSON.parse(localStorage.getItem('pcip_ever_incorrect') || '[]').map(Number));
  incorrectQids.forEach(id => everIncorrectQids.add(Number(id)));

  // Smart Revision & Spaced-Repetition Metadata
  let revisionMeta = JSON.parse(localStorage.getItem('pcip_revision_meta') || '{}');
  let activityLog = JSON.parse(localStorage.getItem('pcip_activity_log') || '[]');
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

  window.jumpToCheatSheetForQuestion = function(qid) {
    const q = allQuestions.find(x => x.id === Number(qid));
    let targetId = 'cheat-12-requirements';
    if (q) {
      const ec = getQuestionExamCategory(q);
      const blob = `${q.category || ''} ${q.v4_ref || ''} ${q.question || ''}`;
      if (ec === 'SAQ Reporting' || /\bSAQ\b/i.test(blob)) targetId = 'cheat-saq-decision';
      else if (ec === 'Reporting Fundamentals' || /\b(ROC|AOC|In Place with Remediation|Not Tested|Sampling|Compensating|Customi[sz]ed)\b/i.test(blob)) targetId = 'cheat-reporting-roc-aoc';
      else if (ec === 'PCI Welcome' || ec === 'PCI Essentials' || /\b(CPE|PCIP|Clearing|Settlement|Open-Loop|Closed-Loop|CISP|SDP|DSOP|DISC|EMV|Luhn|PayFac)\b/i.test(blob)) targetId = 'cheat-payment-lifecycle-brands';
      else if (/\b(CHD|SAD|CVV|PAN|truncat|masking|tokeni[sz])/i.test(blob)) targetId = 'cheat-chd-vs-sad';
      else if (ec === 'PCI Standard Overview' || /\b(Appendix|PTS|SRED|P2PE|SSF|MPoC|3DS|Connected-To|Security-Impacting)\b/i.test(blob)) targetId = 'cheat-scoping-segmentation';
      else if (/\b(every three months|every six months|within 30|within one month|12 months|90 days|15 minutes|quarterly|semi-annual)\b/i.test(blob)) targetId = 'cheat-table-frequencies';
    }
    if (typeof window.switchAppTab === 'function') window.switchAppTab('cheatsheet');
    const secEl = document.getElementById(targetId);
    if (secEl && typeof secEl.scrollIntoView === 'function') {
      secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    let revisionCount = 0;
    let confRated = 0;
    let confScoreSum = 0;

    pool.forEach(q => {
      const m = revisionMeta[q.id];
      if (completedQids.has(q.id)) {
        attempted++;
        if (incorrectQids.has(q.id)) incorrect++;
        else correct++;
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
      const catEvents = activityLog.filter(e => e.examCategory === catId);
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
        headline: 'Not yet assessed.',
        detail: 'Complete a 20-question Balanced Practice session across all seven examination categories to establish your starting practice baseline.',
        ctaLabel: 'Start 20-Question Balanced Practice',
        ctaFn: "window.startBalancedSession(20, false)"
      };
    }

    // 1. Check if any previously strong category has declined in recent practice (Addition 4)
    const declinedStrong = OFFICIAL_CATEGORIES.find(c => catStatsMap[c.id].declinedFromStrong);
    if (declinedStrong) {
      const st = catStatsMap[declinedStrong.id];
      return {
        headline: `Your ${declinedStrong.title} recent accuracy has dipped to ${st.recentAcc}%.`,
        detail: `You scored ${declinedStrong.prevExamPct}% on your previous exam, so complete 10 ${declinedStrong.title} questions now to restore retention before moving on.`,
        ctaLabel: `Practise 10 ${declinedStrong.title} Questions`,
        ctaFn: `window.startCategoryQuickSession('${declinedStrong.id}', 10)`
      };
    }

    // 2. Check lowest-performing category with at least 3 attempts below 80%
    const assessedCats = OFFICIAL_CATEGORIES
      .filter(c => catStatsMap[c.id].attempted >= 3 && catStatsMap[c.id].accPct !== null)
      .sort((a, b) => catStatsMap[a.id].accPct - catStatsMap[b.id].accPct);

    if (assessedCats.length > 0 && catStatsMap[assessedCats[0].id].accPct < 80) {
      const weakest = assessedCats[0];
      const st = catStatsMap[weakest.id];
      const suggestedCount = st.accPct < 70 ? 15 : 10;
      return {
        headline: `Your ${weakest.title} accuracy is currently ${st.accPct}%.`,
        detail: `Complete ${suggestedCount} ${weakest.title} questions before moving to another topic (personal category target: ≥${PERSONAL_CATEGORY_TARGET}%).`,
        ctaLabel: `Complete ${suggestedCount} ${weakest.title} Questions`,
        ctaFn: `window.startCategoryQuickSession('${weakest.id}', ${suggestedCount})`
      };
    }

    // 3. Check unassessed categories so none of the 7 categories get neglected
    const unassessed = OFFICIAL_CATEGORIES.find(c => catStatsMap[c.id].attempted < 3);
    if (unassessed) {
      return {
        headline: `${unassessed.title} needs more practice data (${catStatsMap[unassessed.id].attempted} attempted).`,
        detail: `Complete 10 ${unassessed.title} questions so all seven examination categories are properly assessed.`,
        ctaLabel: `Practise 10 ${unassessed.title} Questions`,
        ctaFn: `window.startCategoryQuickSession('${unassessed.id}', 10)`
      };
    }

    // 4. Check unresolved wrong answers
    if (incorrectQids.size > 0) {
      return {
        headline: `You have ${incorrectQids.size} active wrong answer(s) awaiting remediation.`,
        detail: 'Review and retry your previously incorrect questions to eliminate persistent topic weaknesses.',
        ctaLabel: 'Practise Wrong Answers Now',
        ctaFn: 'window.startWrongAnswersPracticeSession()'
      };
    }

    return {
      headline: 'All assessed categories are currently at or above 80% in practice.',
      detail: 'Take a full 75-question timed Mock Exam across all seven categories to test towards your 85% personal target.',
      ctaLabel: 'Open Full 75-Question Mock Exam',
      ctaFn: "window.switchAppTab('exam')"
    };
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
        ? (st.improvement >= 0 ? `+${st.improvement}% vs Oct exam` : `${st.improvement}% vs Oct exam`)
        : 'Need ≥3 Qs for comparison';

      return `
        <div class="p-5 rounded-2xl border ${st.declinedFromStrong ? 'border-rose-300 bg-rose-50/20' : 'border-slate-200 bg-white'} space-y-3.5 flex flex-col justify-between">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${c.priorityBadge}">
                  ${c.priority} Priority
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Prev Exam: ${c.prevExamPct}%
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
                  Incorrect: <strong class="text-rose-700">${st.incorrect}</strong>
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
              Previously Incorrect (${st.incorrect})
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
    if (filterVal.startsWith('official:')) {
      return getQuestionExamCategory(q) === filterVal.slice('official:'.length);
    }
    if (filterVal.startsWith('group:')) {
      return getQuestionStudyGroups(q).includes(filterVal.slice('group:'.length));
    }
    if (OFFICIAL_CATEGORY_MAP[filterVal]) {
      return getQuestionExamCategory(q) === filterVal;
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
    allOpt.textContent = `All 7 Exam Categories (${allQuestions.length} Qs · ${unansAll} unanswered)`;
    categoryFilterSelect.appendChild(allOpt);

    // Optgroup 1: 7 Official PCIP Exam Categories
    const ogOfficial = document.createElement('optgroup');
    ogOfficial.label = '1. Seven Official PCIP Examination Categories';
    OFFICIAL_CATEGORIES.forEach(c => {
      const st = getOfficialCategoryStats(c.id);
      const accStr = st.accPct !== null ? `Practice: ${st.accPct}%` : 'Not yet assessed';
      const opt = document.createElement('option');
      opt.value = `official:${c.id}`;
      opt.textContent = `[${c.priority} · Prev ${c.prevExamPct}%] ${c.title} — ${accStr} (${st.unanswered}/${st.total} left)`;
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
    activePracticeMode = (mode === 'quick' || mode === 'weak' || mode === 'balanced' || mode === 'learn') ? mode : 'quick';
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

  window.startCategorySpecialSession = function(catId, kind) {
    if (!allQuestions.length) allQuestions = getQuestions();
    const catPool = allQuestions.filter(q => getQuestionExamCategory(q) === catId);
    let filtered = [];
    let title = '';
    if (kind === 'incorrect') {
      filtered = catPool.filter(q => incorrectQids.has(q.id) || everIncorrectQids.has(q.id));
      title = `${catId} — Previously Incorrect Questions`;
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
      `<option value="all" ${quickConfig.target === 'all' ? 'selected' : ''}>All 7 Exam Categories</option>`,
      `<optgroup label="7 Official Exam Categories">` +
        OFFICIAL_CATEGORIES.map(c => `<option value="official:${c.id}" ${quickConfig.target === `official:${c.id}` ? 'selected' : ''}>${c.title} (Prev: ${c.prevExamPct}%)</option>`).join('') +
      `</optgroup>`,
      `<optgroup label="5 Simplified Learning Groups">` +
        SIMPLIFIED_GROUPS.map(g => `<option value="group:${g.id}" ${quickConfig.target === `group:${g.id}` ? 'selected' : ''}>${g.title}</option>`).join('') +
      `</optgroup>`
    ].join('');

    if (activePracticeMode === 'quick') {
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
          <span><strong>Browse &amp; Search All ${allQuestions.length} Questions:</strong> Filter by any of the 7 official categories, 5 simplified groups, status, or keyword below.</span>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="window.activateNewExpansionMode()" class="px-2.5 py-1 rounded-lg font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-pointer">🆕 160 New v4.0.1 Qs (Q541–Q700)</button>
            <button type="button" onclick="activateRetakeNewMode()" class="px-2.5 py-1 rounded-lg font-bold bg-rose-50 text-rose-800 border border-rose-200 cursor-pointer">⚡ Q501–Q700 Retake &amp; Expansion</button>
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
      } else if (practiceStatusFilter === 'new_expansion') {
        matchStatus = (q.id >= 541);
      } else if (practiceStatusFilter === 'has_note') {
        matchStatus = !!questionNotes[q.id];
      } else if (practiceStatusFilter === 'retake_new') {
        matchStatus = (q.id >= 501);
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
      // Broad coverage: guarantees minimum representation in all 7 categories + strong Requirements 1-12 share
      const broadWeights = {
        'Requirements': 40,
        'PCI DSS Overview': 15,
        'SAQ Reporting': 13,
        'Reporting Fundamentals': 8,
        'PCI Welcome': 8,
        'PCI Essentials': 8,
        'PCI Standard Overview': 8
      };
      let assigned = 0;
      OFFICIAL_CATEGORIES.forEach(c => {
        const avail = allQuestions.filter(q => getQuestionExamCategory(q) === c.id).length;
        const qn = Math.min(avail, Math.max(1, Math.round((count * broadWeights[c.id]) / 100)));
        quotas[c.id] = qn;
        assigned += qn;
      });
      while (assigned > count) {
        quotas['Requirements'] = Math.max(1, quotas['Requirements'] - 1);
        assigned--;
      }
      while (assigned < count) {
        quotas['Requirements']++;
        assigned++;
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

      recordQuestionAttempt(q, sel, isPerfect, 'mock_exam');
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

      <div class="space-y-2.5">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Seven Official Examination Categories</h4>
        <div class="space-y-2">
          ${catRows.map(({ def, st }) => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <strong class="font-extrabold text-slate-900">${def.title}</strong>
                <span class="text-slate-500 ml-1">(Prev Exam: ${def.prevExamPct}% · Bank: ${st.total} Qs)</span>
                <div class="text-[11px] text-slate-500 mt-0.5">Attempted: ${st.attempted} · Correct: ${st.correct} · Incorrect: ${st.incorrect} · Need Revision: ${st.revisionCount}</div>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-1 rounded-full font-bold border ${st.band.colorBg}">
                  ${st.accPct !== null ? `${st.accPct}% — ${st.band.readinessNote}` : 'Not yet assessed.'}
                </span>
                <button type="button" onclick="closeScoreAnalyticsModal(); window.startCategoryQuickSession('${def.id}', 10);" class="px-2.5 py-1 rounded-lg font-bold bg-indigo-600 text-white cursor-pointer">
                  Practise →
                </button>
              </div>
            </div>
          `).join('')}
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
    practiceSession = null;
    activePracticeMode = 'browse';
    practiceFilter = 'all';
    practiceStatusFilter = 'retake_new';
    const statSel = document.getElementById('practice-status-filter');
    if (statSel) statSel.value = 'retake_new';
    switchTab('practice');
  };

  window.activateRetakeMode = function() {
    window.startAdaptiveWeakAreaSession(25);
  };

  // ---------------------------------------------------------------------
  // 10. FLASHCARDS ENGINE (PRESERVED + STRUCTURED BACKS)
  // ---------------------------------------------------------------------
  let flashcardIndex = 0;
  let flashcardFlipped = false;

  const CORE_FLASHCARDS = [
    {
        "cat": "Account Data",
        "front": "What is the core distinction between Cardholder Data (CHD) and Sensitive Authentication Data (SAD)?",
        "back": "\u2022 CHD = PAN, Cardholder Name, Expiration Date, Service Code. May be stored post-authorization if protected (rendered unreadable).\n\n\u2022 SAD = Full Track Data, CAV2/CVC2/CVV2/CID, PIN/PIN Block. CAN NEVER BE STORED POST-AUTHORIZATION under any circumstances (even if encrypted!). Only issuers with business justification may retain SAD."
    },
    {
        "cat": "Foundations & Governance",
        "front": "What are the 6 overarching Control Objectives of PCI DSS?",
        "back": "1. Build and Maintain a Secure Network and Systems (Req 1, 2)\n2. Protect Account Data (Req 3, 4)\n3. Maintain a Vulnerability Management Program (Req 5, 6)\n4. Implement Strong Access Control Measures (Req 7, 8, 9)\n5. Regularly Monitor and Test Networks (Req 10, 11)\n6. Maintain an Information Security Policy (Req 12)"
    },
    {
        "cat": "Ecosystem Roles",
        "front": "Who enforces PCI DSS compliance and assesses fines/penalties?",
        "back": "Payment Brands (Visa, MasterCard, Amex, Discover, JCB) and Acquirers (Merchant Banks).\n\nCRITICAL TRAP: The PCI SSC ONLY creates, manages, and publishes standards and trains assessors. The PCI SSC has NO enforcement power, imposes NO fines, and does NOT mandate compliance programs!"
    },
    {
        "cat": "Req 3: Data Protection",
        "front": "What are the 4 approved methods to render stored PAN unreadable (Req 3.5)?",
        "back": "1. One-way hashing based on strong cryptography of the entire PAN (with keyed salt in v4.0)\n2. Truncation (permanent removal of digits, e.g. first 6/8 and last 4)\n3. Index tokens and securely stored token pads\n4. Strong cryptography with associated key-management processes (e.g. AES-128/256)"
    },
    {
        "cat": "Req 11: Testing",
        "front": "What are the key timeframes for Vulnerability Scans vs Penetration Testing?",
        "back": "\u2022 Internal Scans: At least quarterly + after significant changes (qualified internal or external personnel)\n\u2022 External Scans: At least quarterly + after significant changes (must be performed by a PCI-approved ASV)\n\u2022 Penetration Testing: At least annually (every 12 months) + after significant infrastructure/app changes\n\u2022 Service Provider Segmentation Pentest: At least once every 6 months"
    },
    {
        "cat": "Compensating Controls",
        "front": "What are the 4 mandatory validation criteria for a Compensating Control (Appendix C)?",
        "back": "1. Meets the intent and rigor of the original requirement\n2. Provides an equivalent level of defense (offsets the risk)\n3. Above and beyond other PCI DSS requirements (cannot just be doing another required control)\n4. Commensurate with the additional risk\n\n*TRAP: Financial constraints or budget limitations are NEVER accepted as justification!"
    },
    {
        "cat": "Customized Approach",
        "front": "What is the PCI DSS v4.0 'Customized Approach' (Appendix D)?",
        "back": "Allows mature entities to design their own custom security controls to meet a Requirement's Stated Objective rather than following the prescriptive Defined Approach.\n\nKey Requirements:\n\u2022 Entity must perform and document a Targeted Risk Analysis (TRA)\n\u2022 Entity designs custom controls & testing procedures\n\u2022 The Assessor must independently design and execute custom testing procedures to validate effectiveness."
    },
    {
        "cat": "Req 6 & 11: Web Security",
        "front": "What are the new PCI DSS v4.0 requirements for E-Commerce Payment Pages?",
        "back": "\u2022 Req 6.4.3: Inventory, document business justification, and ensure cryptographic integrity/authorization for ALL scripts executing in consumer browsers on payment pages.\n\u2022 Req 11.6.1: Implement tamper-detection mechanisms (alerts on unauthorized script/header modification) evaluated at least weekly."
    },
    {
        "cat": "Req 7 & 8: Access Control",
        "front": "What are the major new account and authentication rules in PCI DSS v4.0?",
        "back": "\u2022 Inactive accounts: Disabled or deleted within 90 days of inactivity (Req 8.2.6)\n\u2022 User access review: Conducted at least once every 6 months (Req 7.2.4)\n\u2022 Passwords: Minimum 12 characters (or 8 if system technically incapable) (Req 8.3.6)\n\u2022 MFA: Required for ALL users entering the CDE, not just remote/admin users (Req 8.4.2)"
    },
    {
        "cat": "SAQs",
        "front": "What is the difference between SAQ A and SAQ A-EP?",
        "back": "\u2022 SAQ A: Card-not-present merchant who 100% outsources payment processing to a compliant third party via hosted iframe or URL redirect. No merchant system ever sees or impacts cardholder data.\n\u2022 SAQ A-EP: Merchant hosts the e-commerce website/checkout page that directs payment data to a third party (e.g. JavaScript SDK / Direct Post). Merchant server impacts transaction security!"
    },
    {
        "cat": "SAQs",
        "front": "Which SAQ do Service Providers use?",
        "back": "SAQ D for Service Providers.\n\nCRITICAL RULE: Service Providers are NEVER eligible to complete SAQ A, B, or C. They must complete SAQ D for Service Providers (or have an on-site ROC assessment)."
    },
    {
        "cat": "Software Security",
        "front": "What standard officially replaced PA-DSS?",
        "back": "The PCI Software Security Framework (SSF), composed of:\n1. Secure Software Standard (technical security of payment software)\n2. Secure Software Lifecycle (Secure SLC) Standard (software vendor's internal development processes)"
    },
    {
        "cat": "Ecosystem Roles",
        "front": "What are the 3 phases of the payment card transaction cycle (ACS)?",
        "back": "1. Authorization: Merchant requests approval from Issuer via Acquirer and Brand network; Issuer checks funds and returns authorization approval/decline code.\n2. Clearing: Exchange of final transaction information between Acquirer and Issuer via the Brand network.\n3. Settlement: Financial transfer of funds from Issuer to Acquirer, and from Acquirer into the Merchant bank account."
    },
    {
        "cat": "Ecosystem Roles",
        "front": "What is the exact distinction between the Acquirer and the Issuer?",
        "back": "\u2022 Acquirer (Merchant Bank): Financial institution contracted with the merchant to accept payments, process card batches, and disburse settled funds. Passes brand compliance fines to merchants.\n\u2022 Issuer (Cardholder Bank): Financial institution that issues credit/debit cards to consumers. ONLY THE ISSUER has the authority to approve or decline a purchase during authorization."
    },
    {
        "cat": "Ecosystem Roles",
        "front": "What is an Open-Loop (4-Party) vs Closed-Loop (3-Party) card system?",
        "back": "\u2022 Open-Loop (4-Party): Visa, MasterCard. Brand does not issue cards or acquire merchants directly. Four parties: Cardholder, Issuer, Acquirer, Merchant.\n\u2022 Closed-Loop (3-Party): American Express, Discover. Brand acts as both Issuer to consumers and Acquirer to merchants directly."
    },
    {
        "cat": "Professional Responsibility",
        "front": "What are the 3 disciplinary actions the PCI SSC can take against a certified professional (PCIP/QSA/ISA)?",
        "back": "1. Warning (formal notice of deficiency)\n2. Suspension (temporary removal of qualification)\n3. Revocation (permanent termination of credential)"
    },
    {
        "cat": "Scoping & Architecture",
        "front": "What systems are in scope for a PCI DSS assessment?",
        "back": "1. Cardholder Data Environment (CDE): Systems that store, process, or transmit CHD/SAD, plus any systems on the same unsegmented network.\n2. Connected-To Systems: Systems directly connected to the CDE (e.g. jump boxes, admin workstations).\n3. Security-Impacting Systems: Systems that can affect the security of the CDE (e.g. Active Directory/LDAP, NTP, patch servers, SIEM, firewalls)."
    },
    {
        "cat": "Req 1: Network Security",
        "front": "What term replaced 'firewalls and routers' in PCI DSS v4.0, and why?",
        "back": "Network Security Controls (NSCs).\n\nPCI DSS v4.0 adopted 'NSCs' to be technology-neutral, embracing cloud security groups, virtual firewalls, container policies, and software-defined networking (SDN) alongside traditional hardware firewalls."
    },
    {
        "cat": "Req 1: Network Security",
        "front": "What are the primary NSC configuration rules for incoming and outgoing traffic?",
        "back": "\u2022 Inbound traffic: Restrict to only necessary protocols, services, and ports; deny all other traffic by default.\n\u2022 Outbound traffic: Restrict outbound traffic from the CDE to only explicitly authorized destinations; deny all other egress traffic by default.\n\u2022 Direct connections between the Internet and CDE are strictly forbidden (DMZ required)."
    },
    {
        "cat": "Req 2: Secure Configurations",
        "front": "What are the core requirements of Requirement 2 (Secure Configurations)?",
        "back": "\u2022 Change all vendor-supplied defaults (passwords, encryption keys, SNMP community strings) before system deployment.\n\u2022 Develop system configuration standards (hardening benchmarks such as CIS or NIST).\n\u2022 Remove unnecessary accounts, protocols, scripts, and services.\n\u2022 Disable or secure all non-console administrative access (SSH, HTTPS only; no plain telnet or HTTP)."
    },
    {
        "cat": "Req 3: Data Protection",
        "front": "What is Dual Control and Split Knowledge in Cryptographic Key Management?",
        "back": "\u2022 Split Knowledge: Key components are divided among multiple custodians such that no single person knows or possesses the full key.\n\u2022 Dual Control: Two separate individuals must authenticate or be present to authorize or execute a cryptographic key operation (e.g. generation, loading, rotation, destruction)."
    },
    {
        "cat": "Req 3: Data Protection",
        "front": "What is the difference between a Data Encryption Key (DEK) and a Key Encrypting Key (KEK)?",
        "back": "\u2022 DEK (Data Encryption Key): Directly encrypts and decrypts account data (PAN).\n\u2022 KEK (Key Encrypting Key): Encrypts the DEK to protect it in storage.\n\u2022 Principle: KEK must be at least as cryptographically strong as the DEK it protects, and stored separately from the encrypted DEK."
    },
    {
        "cat": "Req 4: Encryption in Transit",
        "front": "What networks require strong cryptography for PAN transmission under Requirement 4?",
        "back": "Open, public networks (e.g. the Internet, wireless/Wi-Fi, cellular, satellite).\n\nMust use trusted industry protocols (TLS 1.2 or TLS 1.3 with secure cipher suites; SSL and early TLS versions are strictly prohibited)."
    },
    {
        "cat": "Req 5: Malware Defense",
        "front": "How does PCI DSS v4.0 treat systems considered 'not commonly affected by malware'?",
        "back": "The entity must perform a documented Targeted Risk Analysis (TRA) to evaluate and confirm why anti-malware software is not necessary on those systems, and re-evaluate this risk analysis at least annually."
    },
    {
        "cat": "Req 6: Vulnerability & Patching",
        "front": "Within what timeframe must Critical and High security patches be deployed (Req 6.3.3)?",
        "back": "Within 30 calendar days of vendor release for all 'Critical' or 'High' vulnerabilities.\n\nLesser patches must be applied within an entity-defined timeframe based on formal risk assessment."
    },
    {
        "cat": "Req 6: Web Applications",
        "front": "What are the two compliance options for public-facing web applications under Req 6.4.1/6.4.2?",
        "back": "1. Automated technical solution that continually detects and prevents web-based attacks (e.g., Web Application Firewall - WAF) \u2014 MANDATORY as of March 31, 2025.\n2. Manual or automated application vulnerability assessments at least annually and after any changes (historically an option, but WAF is required under v4.0 for public-facing apps)."
    },
    {
        "cat": "Req 7: Access Control",
        "front": "What is the core principle governing user access under Requirement 7?",
        "back": "Principle of Least Privilege and Need-to-Know:\n\u2022 Access must be restricted strictly to the minimum necessary for the user's specific job role (Role-Based Access Control - RBAC).\n\u2022 Default access privilege must be set to 'Deny All'."
    },
    {
        "cat": "Req 8: Authentication",
        "front": "Where is Multi-Factor Authentication (MFA) required under PCI DSS v4.0 (Req 8.4)?",
        "back": "1. All non-console administrative access into the CDE.\n2. All remote access originating from outside the entity's network into the CDE.\n3. Req 8.4.2 (New in v4.0): ALL access (admin AND regular non-admin users) entering the Cardholder Data Environment."
    },
    {
        "cat": "Req 8: Authentication",
        "front": "Are shared or generic accounts permitted in PCI DSS?",
        "back": "STRICTLY PROHIBITED for individual users.\n\u2022 Every individual user must be assigned a unique ID to ensure non-repudiation and individual accountability.\n\u2022 Generic or shared administrative accounts (e.g. 'root' or 'administrator') may only be used on an exception basis with documented justification and individual secondary authentication."
    },
    {
        "cat": "Req 9: Physical Security",
        "front": "How long must physical visitor logs and video camera surveillance footage be retained (Req 9)?",
        "back": "At least 90 calendar days.\n\nVisitor logs must include: visitor name, firm represented, host employee, date, entry/exit time, and badge number."
    },
    {
        "cat": "Req 9: Physical Security",
        "front": "What controls are required for offsite media transport containing cardholder data?",
        "back": "\u2022 Media must be securely packaged and logged upon departure and receipt.\n\u2022 Must be transported via secure courier or other traceable delivery mechanism with signature verification.\n\u2022 Management authorization must be documented prior to release."
    },
    {
        "cat": "Req 10: Logging & Monitoring",
        "front": "How often must audit logs be reviewed, and which logs require daily review?",
        "back": "\u2022 Daily review (manual or automated): Security events, system components that perform security functions (firewalls, IDS/IPS, authentication servers), and all systems storing, processing, or transmitting CHD.\n\u2022 Periodic review (defined by TRA): All other system components."
    },
    {
        "cat": "Req 10: Logging & Monitoring",
        "front": "What is the mandatory retention timeline for audit logs (Req 10.5.1)?",
        "back": "At least 1 year total retention.\n\nWith at least the most recent 3 months immediately available for immediate analysis (online/readily accessible)."
    },
    {
        "cat": "Req 10: Logging & Monitoring",
        "front": "What time synchronization standard is required across all in-scope systems?",
        "back": "Network Time Protocol (NTP) or equivalent technology.\n\u2022 Must synchronize from designated, reliable central internal time servers.\n\u2022 Time sync ensures chronological accuracy and legal admissability of forensic audit trails across distributed systems."
    },
    {
        "cat": "Req 11: Security Testing",
        "front": "What constitutes a 'clean' passing ASV external vulnerability scan?",
        "back": "\u2022 No vulnerabilities scored CVSS 4.0 or higher.\n\u2022 No automatic failures (e.g. unsupported OS, default account, SQL injection, open recursive DNS, visible PAN).\n\u2022 All scan exceptions must be addressed through formal ASV dispute process."
    },
    {
        "cat": "Req 11: Security Testing",
        "front": "How frequently must internal and external penetration testing be conducted?",
        "back": "\u2022 Annually (at least once every 12 months).\n\u2022 After any significant infrastructure or application changes.\n\u2022 Must cover both application-layer and network-layer pentesting inside and outside the perimeter.\n\u2022 Critical vulnerabilities must be remediated and retested until clean."
    },
    {
        "cat": "Req 11: Security Testing",
        "front": "How often must rogue wireless access points be detected (Req 11.2)?",
        "back": "At least once every 3 months (quarterly).\n\nConducted via automated Wireless Intrusion Detection/Prevention Systems (WIDS/WIPS) or physical site walk-around RF scanning."
    },
    {
        "cat": "Req 12: Policies & Programs",
        "front": "How often must the PCI DSS scope documentation be updated and verified (Req 12.5.2)?",
        "back": "\u2022 Merchants: At least once every 12 months (annually).\n\u2022 Service Providers: At least once every 6 months (semi-annually) + after significant architectural changes."
    },
    {
        "cat": "Req 12: Policies & Programs",
        "front": "What are the rules regarding Third-Party Service Provider (TPSP) agreements (Req 12.8.2)?",
        "back": "The entity must maintain written agreements with all TPSPs in which the TPSP explicitly acknowledges in writing its responsibility for the security of cardholder data it possesses, stores, processes, or transmits on behalf of the customer."
    },
    {
        "cat": "Req 12: Policies & Programs",
        "front": "How often must security awareness training and Incident Response Plan testing be conducted?",
        "back": "\u2022 Security Awareness Training: Upon hire and at least once every 12 months thereafter (with role-specific training for developers and administrators).\n\u2022 Incident Response Plan Testing: Tested at least once every 12 months (annually), including simulated scenarios."
    },
    {
        "cat": "Appendices",
        "front": "What is Appendix A1 (Multi-Tenant Service Providers)?",
        "back": "Applies to hosting and cloud providers serving multiple clients.\n\u2022 Must ensure logical isolation between tenant environments.\n\u2022 Must prevent one tenant from accessing or viewing another tenant's cardholder data or logs.\n\u2022 Provider must facilitate client penetration testing and audit rights."
    },
    {
        "cat": "Appendices",
        "front": "What is Appendix A3 (DESV - Designated Entities Supplemental Validation)?",
        "back": "Additional rigorous oversight requirements invoked by a Card Brand or Acquirer for entities that:\n1. Have suffered a significant data compromise\n2. Maintain high transaction aggregation risk\n3. Exhibit ongoing systemic non-compliance\nRequires formal BAU compliance program and designated executive compliance officer."
    },
    {
        "cat": "Other Standards",
        "front": "What is a PCI Point-to-Point Encryption (P2PE) solution?",
        "back": "A comprehensive hardware-to-hardware encryption system where account data is encrypted inside a certified PTS Point of Interaction (POI) terminal and remains encrypted until reaching the provider's secure decryption environment.\n\nMassively reduces merchant PCI DSS scope (allowing merchant to use SAQ P2PE - only ~33 requirements!)."
    },
    {
        "cat": "Other Standards",
        "front": "What does the PCI PIN Security Standard govern?",
        "back": "The secure management, processing, and transmission of personal identification numbers (PINs) during online and offline payment card transactions at ATMs and unattended/attended POS terminals.\n\nMandates that PINs must NEVER exist in plaintext outside a certified secure cryptographic device (HSM/PTS)."
    },
    {
        "cat": "Other Standards",
        "front": "What is PCI 3-D Secure (3DS Core)?",
        "back": "An authentication protocol that provides an additional identity validation layer for Card-Not-Present (CNP) e-commerce transactions.\n\nEnables cardholders to authenticate with their card issuer (via one-time passcode, biometrics, or risk analytics) before the purchase authorization occurs, reducing fraudulent chargebacks."
    },
    {
        "cat": "SAQs",
        "front": "What is SAQ B vs SAQ B-IP?",
        "back": "\u2022 SAQ B: Merchants using standalone, dial-up (brick-and-mortar) payment terminals connected via traditional phone line; no electronic cardholder data storage.\n\u2022 SAQ B-IP: Merchants using standalone PTS-approved point-of-interaction (POI) terminals connected via IP network/Ethernet to the payment processor; no electronic storage."
    },
    {
        "cat": "SAQs",
        "front": "What is SAQ C-VT vs SAQ C?",
        "back": "\u2022 SAQ C-VT: Merchants who manually enter transactions one-by-one into an online virtual terminal hosted by a third-party processor via web browser; no hardware card readers; no cardholder data storage.\n\u2022 SAQ C: Merchants with dedicated payment application systems connected to the Internet (e.g. POS software on a local PC); no electronic cardholder data storage."
    },
    {
        "cat": "Assessor Programs",
        "front": "What are the distinct roles of QSA, ISA, and PCIP?",
        "back": "\u2022 QSA (Qualified Security Assessor): Independent consultant working for an approved QSA Company; performs external audits, issues Reports on Compliance (ROC).\n\u2022 ISA (Internal Security Assessor): Employee of an entity trained by PCI SSC to sponsor internal compliance, perform internal assessments, and liaise with QSAs.\n\u2022 PCIP (Payment Card Industry Professional): Individual credential demonstrating foundational expertise in PCI standards; does not sign official audit ROCs."
    },
    {
        "cat": "Scoping & Tokenization",
        "front": "Does tokenization always remove systems completely from PCI DSS scope?",
        "back": "NO.\n\u2022 The tokenization server, token database, and key-management systems are IN FULL SCOPE.\n\u2022 Systems that store or process non-reversible tokens (with no ability to detokenize) are generally OUT of scope, provided they cannot access the detokenization mechanism."
    },
    {
        "cat": "Emergency Cram Rule",
        "front": "What is the #1 Cardinal Rule to remember for every single question on the PCIP exam?",
        "back": "SAD CAN NEVER BE STORED POST-AUTHORIZATION!\n\nIf any question asks if full track data, CVV/CVC, or PIN can be kept for recurring billing, chargebacks, troubleshooting, or fraud analysis\u2014the answer is ALWAYS NO. Even with customer consent, even with AES-256 encryption, post-auth storage of SAD is strictly illegal!"
    }
];



  let activeFlashcardDeck = 'core';
  let activeFlashcards = [...CORE_FLASHCARDS];

  function getDeckCards(deckType) {
    if (!allQuestions.length) allQuestions = getQuestions();
    if (deckType === 'questions') {
      return allQuestions.map(q => {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        const correctAnswers = q.correct.map(idx => `${letters[idx]}. ${q.options[idx]}`).join('\n');
        return {
          cat: `${getQuestionExamCategory(q)} (#${q.id})`,
          front: `Q${q.id}. ${q.question}\n\n` + q.options.map((o, idx) => `${letters[idx]}. ${o}`).join('\n'),
          back: `CORRECT ANSWER:\n${correctAnswers}\n\nWHY THIS IS CORRECT:\n${q.whyCorrect || q.explanation}\n\nEXAM TIP:\n${q.memoryTip || q.tip}\n\nREFERENCE: ${q.pciReference || q.v4_ref}`
        };
      });
    } else if (deckType === 'missed') {
      const missed = allQuestions.filter(q => incorrectQids.has(q.id) || everIncorrectQids.has(q.id));
      if (!missed.length) {
        return [{
          cat: 'Wrong Answers Deck',
          front: 'You have no previously incorrect questions recorded yet.',
          back: 'Complete questions in Practise or Mock Exam mode — any wrong answers will automatically appear here as revision flashcards.'
        }];
      }
      return missed.map(q => {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        const correctAnswers = q.correct.map(idx => `${letters[idx]}. ${q.options[idx]}`).join('\n');
        return {
          cat: `Previously Wrong · ${getQuestionExamCategory(q)}`,
          front: `${q.question}\n\n` + q.options.map((o, idx) => `${letters[idx]}. ${o}`).join('\n'),
          back: `CORRECT ANSWER:\n${correctAnswers}\n\nWHY THIS IS CORRECT:\n${q.whyCorrect || q.explanation}\n\nEXAM TIP:\n${q.memoryTip || q.tip}`
        };
      });
    }
    return [...CORE_FLASHCARDS];
  }

  function renderFlashcard() {
    if (!activeFlashcards.length) activeFlashcards = [...CORE_FLASHCARDS];
    if (flashcardIndex >= activeFlashcards.length) flashcardIndex = 0;
    const card = activeFlashcards[flashcardIndex];
    const curEl = document.getElementById('flashcard-current');
    const totEl = document.getElementById('flashcard-total');
    if (curEl) curEl.textContent = flashcardIndex + 1;
    if (totEl) totEl.textContent = activeFlashcards.length;

    const cardInner = document.getElementById('flashcard-inner');
    if (!cardInner) return;
    cardInner.innerHTML = `
      <div class="w-full min-h-[20rem] rounded-3xl border border-slate-200 bg-white shadow-xs p-6 sm:p-8 flex flex-col justify-between cursor-pointer ${flashcardFlipped ? 'bg-indigo-50/50 border-indigo-200' : ''}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">${card.cat || 'PCIP Concept'}</span>
          <span class="text-xs font-semibold text-indigo-600">Click to ${flashcardFlipped ? 'show question ↩' : 'reveal answer ↪'}</span>
        </div>
        <div class="my-auto py-6 text-left">
          <div class="text-sm sm:text-base whitespace-pre-line leading-relaxed ${flashcardFlipped ? 'text-slate-800' : 'text-slate-900 font-semibold'}">${flashcardFlipped ? card.back : card.front}</div>
        </div>
        <div class="text-xs text-slate-400 border-t border-slate-100 pt-3 flex justify-between">
          <span>Deck: ${activeFlashcardDeck}</span>
          <span>${flashcardIndex + 1} / ${activeFlashcards.length}</span>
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
      activeFlashcardDeck = e.target.value;
      activeFlashcards = getDeckCards(activeFlashcardDeck);
      flashcardIndex = 0;
      flashcardFlipped = false;
      renderFlashcard();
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
    if (ec === 'PCI Welcome') {
      if (/\b(PCIP|CPE|Code of Professional|ethics|conflict of interest|Warning|Suspension|Revocation|portable)\b/i.test(blob)) return 'wel-pcip-ethics';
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
      const isComp = completedQids.has(q.id);
      const isWr = incorrectQids.has(q.id);
      const m = revisionMeta[q.id];
      const isUnc = !!(m && !m.understood && (m.difficult || m.confidence === 'guessed' || m.confidence === 'unsure'));
      if (isComp) {
        b.attempted++;
        if (!isWr) b.correct++;
      }
      if (isWr) b.wrongQs.push(q);
      else if (isUnc) b.uncertainQs.push(q);
    });

    const prevBaselineBoost = {
      'PCI DSS Overview': 36,    // 50% prev exam (Critical)
      'SAQ Reporting': 30,       // 57% prev exam (Critical)
      'Requirements': 22,        // 60% prev exam (Critical)
      'PCI Welcome': 16,         // 66% prev exam (High)
      'PCI Essentials': 0,       // 80%
      'PCI Standard Overview': 0,// 80%
      'Reporting Fundamentals': 0// 100%
    };

    const evaluated = topicIds.map(tid => {
      const b = buckets[tid];
      const accPct = b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : null;
      const isMastered = (b.attempted >= 3 && accPct !== null && accPct >= 85 && b.wrongQs.length === 0 && b.uncertainQs.length === 0);

      let score = 0;
      const reasons = [];

      if (b.wrongQs.length > 0) {
        score += b.wrongQs.length * 100;
        reasons.push(`${b.wrongQs.length} Active Wrong`);
      }
      if (b.uncertainQs.length > 0) {
        score += b.uncertainQs.length * 55;
        reasons.push(`${b.uncertainQs.length} Unsure/Difficult`);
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
    launchStructuredPracticeSession('weak', `Targeted Weak-Topic Drill: ${title}`, `${picked.length} prioritised questions mapped to this weak micro-topic`, picked);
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
      const flaggedItems = [...item.wrongQs, ...item.uncertainQs].slice(0, 4);
      const hasLiveErrors = item.wrongQs.length > 0 || item.uncertainQs.length > 0;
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
                      <span class="font-extrabold text-slate-800">Q#${q.id} ${incorrectQids.has(q.id) ? '· ✕ Active Wrong' : '· ? Unsure/Difficult'}</span>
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
  const ttsPrevBtn = document.getElementById('tts-prev-btn');
  const ttsPlayBtn = document.getElementById('tts-play-btn');
  const ttsPauseBtn = document.getElementById('tts-pause-btn');
  const ttsNextBtn = document.getElementById('tts-next-btn');
  const ttsStopBtn = document.getElementById('tts-stop-btn');
  const ttsStatusText = document.getElementById('tts-status-text');
  const ttsProgressContainer = document.getElementById('tts-progress-container');
  const ttsProgressBar = document.getElementById('tts-progress-bar');

  const AUDIO_PREF_KEY = 'pcip_audio_narrator_v52';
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
    s = s.replace(/\bCHD\/SAD\b/g, 'CHD or SAD');
    s = s.replace(/\bSSL\/early TLS\b/gi, 'SSL or early TLS');
    s = s.replace(/\bAES-128\/256\b/gi, 'AES 128 or 256');
    s = s.replace(/\bTLS\s*1\.2\/1\.3\b/gi, 'TLS 1.2 or 1.3');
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
      if (allSec && allSec.length) allSec.forEach(sec => sections.push(sec));
      else {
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
        if (rect.top < 130 || rect.bottom > vh - 60) {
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
        neuralPlaylist = [...(manifest.sectionOrder || Object.keys(manifest.sections))];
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

  if (ttsPlayBtn) ttsPlayBtn.addEventListener('click', () => startAudioNarration());
  if (ttsPauseBtn) ttsPauseBtn.addEventListener('click', () => pauseAudioNarration());
  if (ttsStopBtn) ttsStopBtn.addEventListener('click', stopAudioNarration);
  if (ttsPrevBtn) ttsPrevBtn.addEventListener('click', () => skipTtsChunk(-1));
  if (ttsNextBtn) ttsNextBtn.addEventListener('click', () => skipTtsChunk(1));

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
        // Seamlessly switch narrator at the exact current Cheat Sheet card!
        const info = getActiveSectionTrackInfo();
        const activeCue = info && info.track.cues && info.track.cues[neuralActiveCueIdx];
        const curSection = (activeAudioEngine === 'neural' && info) ? info.sectionId : ((ttsSectionSelect && ttsSectionSelect.value) || 'all');
        ttsIsPaused = false;
        startAudioNarration(curSection, activeCue ? activeCue.segId : null);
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

  document.querySelectorAll('.section-audio-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const tid = btn.getAttribute('data-target');
      if (ttsSectionSelect) ttsSectionSelect.value = tid;
      ttsIsPaused = false;
      startAudioNarration(tid);
    });
  });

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
      questionNotes
    };
  }

  function processImportedData(data) {
    if (!data || !Array.isArray(data.completedQids)) {
      alert('Invalid backup file.');
      return;
    }
    data.completedQids.forEach(id => completedQids.add(Number(id)));
    if (data.userAnswers && typeof data.userAnswers === 'object') Object.assign(userAnswers, data.userAnswers);
    if (data.userSubmitted && typeof data.userSubmitted === 'object') Object.assign(userSubmitted, data.userSubmitted);
    completedQids.forEach(qid => { userSubmitted[qid] = true; });
    if (Array.isArray(data.incorrectQids)) data.incorrectQids.forEach(id => { incorrectQids.add(Number(id)); everIncorrectQids.add(Number(id)); });
    if (Array.isArray(data.everIncorrectQids)) data.everIncorrectQids.forEach(id => everIncorrectQids.add(Number(id)));
    if (Array.isArray(data.bookmarks)) data.bookmarks.forEach(id => bookmarks.add(Number(id)));
    if (data.revisionMeta && typeof data.revisionMeta === 'object') Object.assign(revisionMeta, data.revisionMeta);
    if (data.questionNotes && typeof data.questionNotes === 'object') Object.assign(questionNotes, data.questionNotes);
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
  // 13. QUESTION TELL-TALES VIEW (PRESERVED)
  // ---------------------------------------------------------------------

  const telltalesData = [
    {
      id: 1,
      category: "verbs",
      categoryName: "Action Verbs & Controls",
      req: "Req 5.4.1 vs 12.6.3",
      title: "'Detect & Defend' Phishing vs. Security Awareness Training",
      clueKeywords: ["detect and defend", "personnel", "phishing attacks"],
      clueExplanation: "The specific verbs 'detect and defend' test technical, automated defensive mechanisms against phishing. In contrast, stems asking to 'educate', 'train', or 'maintain awareness' test the administrative human training program under Requirement 12.6.",
      trapDistractor: "Annual employee security awareness training presentations detailing social engineering vectors.",
      trapReasoning: "Awareness training is a mandatory PCI DSS requirement (Req 12.6.3), so test-takers immediately recognize it as a real rule and pick it. However, training is an administrative control that does not 'detect and defend' email flow.",
      correctAnswer: "Automated technical mechanisms (anti-spoofing protocols like SPF, DKIM, DMARC, and automated email filtering).",
      citation: "PCI DSS v4.0.1 Req 5.4.1: Automated mechanisms are in place to detect and protect personnel against phishing attacks.",
      stemExample: "Under PCI DSS Requirement 5.4.1, what controls must an entity implement to detect and defend personnel against phishing attacks?",
      searchRel: "5.4.1"
    },
    {
      id: 2,
      category: "scoping",
      categoryName: "Entity Roles & Scoping",
      req: "Req 12.5.2 vs 12.5.2.1",
      title: "Scope Confirmation Frequency: Merchants vs. Service Providers",
      clueKeywords: ["Service Provider", "PCI DSS scope confirmation", "frequency"],
      clueExplanation: "Pay immediate attention to whether the entity in the stem is specified as a 'Merchant' or a 'Service Provider'. PCI DSS v4 assigns stricter confirmation frequencies to Service Providers.",
      trapDistractor: "At least once every 12 months (annually) and after significant business changes.",
      trapReasoning: "Annual review is the standard requirement for Merchants under Req 12.5.2. Candidates who memorize 'annual' miss the Service Provider specific rule.",
      correctAnswer: "At least once every six months (semi-annually) and upon significant changes to the environment.",
      citation: "PCI DSS v4.0.1 Req 12.5.2.1: Additional requirement for service providers: PCI DSS scope is documented and confirmed at least once every six months and upon significant changes.",
      stemExample: "Under PCI DSS Requirement 12.5.2.1, how frequently must a Third-Party Service Provider formally document and confirm their PCI DSS scope?",
      searchRel: "12.5.2"
    },
    {
      id: 3,
      category: "data",
      categoryName: "Data Protection & SAD",
      req: "Req 3.3.1 - 3.3.3",
      title: "Post-Authorization SAD Storage vs. PAN Encryption",
      clueKeywords: ["post-authorization", "CVV / CAV2 / CID", "full track data", "PIN block"],
      clueExplanation: "Whenever you spot the qualifier 'post-authorization' paired with Sensitive Authentication Data (SAD), the answer is absolute: NEVER store, regardless of encryption strength.",
      trapDistractor: "Stored in a dedicated database encrypted with AES-256 with split-knowledge key custody.",
      trapReasoning: "Item-writers describe bulletproof encryption, HSMs, and split-custody key management to tempt candidates into believing storage is permitted if secure enough.",
      correctAnswer: "Sensitive Authentication Data (SAD) must NEVER be retained or stored after transaction authorization, even if encrypted.",
      citation: "PCI DSS v4.0.1 Req 3.3.1: Sensitive authentication data is not retained after authorization, even if encrypted. (Exception strictly limited to documented issuers with legitimate business need under Req 3.3.3).",
      stemExample: "A merchant processes e-commerce payments. Under Requirement 3.3.1, which security control is required for storing card verification codes (CVV2/CVC2) post-authorization?",
      searchRel: "3.3.1"
    },
    {
      id: 4,
      category: "data",
      categoryName: "Data Protection & SAD",
      req: "Req 3.4.1 vs 3.5.1",
      title: "Screen Masking vs. Database Cryptographic Storage",
      clueKeywords: ["display", "viewing on screen / receipt", "masking", "at rest storage"],
      clueExplanation: "Look for 'displayed' vs 'stored'. Masking applies ONLY when displaying PANs to humans. Cryptography, truncation, or one-way hashing applies to data stored at rest in databases and files.",
      trapDistractor: "Masking the PAN to only show the BIN and last 4 digits satisfies Requirement 3.5.1 for database storage.",
      trapReasoning: "Candidates confuse masking (replacing digits with asterisks on a display/receipt) with truncation (permanently deleting middle digits from storage). Masking on screen does not render stored database records unreadable.",
      correctAnswer: "Masking (BIN + last 4 digits) is strictly for displays and paper receipts (Req 3.4.1). Stored PANs require strong encryption (AES-256), keyed one-way hash, index tokens, or truncation (Req 3.5.1).",
      citation: "PCI DSS v4.0.1 Req 3.4.1 & 3.5.1: Masking PAN when displayed protects visual exposure; render PAN unreadable anywhere it is stored using cryptography.",
      stemExample: "When customer service representatives view account details on internal portals, what is the maximum number of PAN digits that may be displayed under Requirement 3.4.1 without documented business need?",
      searchRel: "3.4.1"
    },
    {
      id: 5,
      category: "frequencies",
      categoryName: "Frequencies & Timeframes",
      req: "Req 11.3.1 vs 11.3.2",
      title: "External ASV Scans vs. Internal Vulnerability Scans",
      clueKeywords: ["external vulnerability scan", "ASV", "clean scan", "internal scan"],
      clueExplanation: "If the stem specifies 'external perimeter' or 'Internet-facing', the scan MUST be conducted by an Approved Scanning Vendor (ASV) and must result in a passing (clean) report with no vulnerabilities score 4.0+.",
      trapDistractor: "Conducted quarterly by internal certified security personnel using commercially available scanning tools.",
      trapReasoning: "Qualified internal personnel ARE permitted to run internal scans (Req 11.3.1), but external scans (Req 11.3.2) can ONLY be certified by a PCI SSC Approved Scanning Vendor.",
      correctAnswer: "External scans must be performed at least quarterly by an Approved Scanning Vendor (ASV), resulting in an ASV-certified passing scan report.",
      citation: "PCI DSS v4.0.1 Req 11.3.2: External vulnerability scans are performed at least once every three months by a PCI SSC Approved Scanning Vendor (ASV).",
      stemExample: "Which entity is authorized to perform external vulnerability scans to satisfy PCI DSS Requirement 11.3.2?",
      searchRel: "11.3.2"
    },
    {
      id: 6,
      category: "verbs",
      categoryName: "Action Verbs & Controls",
      req: "Req 11.4 vs 11.3",
      title: "Penetration Testing (Exploitation) vs. Vulnerability Scanning",
      clueKeywords: ["penetration test", "exploit vulnerabilities", "simulate attacker", "automated scan"],
      clueExplanation: "Look for verbs of action: 'exploit', 'simulate attack', 'validate defenses' = Penetration Testing. 'Identify', 'detect missing patches', 'automated catalog' = Vulnerability Scanning.",
      trapDistractor: "Automated monthly vulnerability scans configured with administrative credentials.",
      trapReasoning: "Scanning identifies theoretical flaws from a database of signatures, but does not simulate an active adversary attempting to exploit them to breach the CDE.",
      correctAnswer: "Penetration testing is an active assessment involving manual and exploitative testing to simulate real-world attacks, performed annually and after significant changes.",
      citation: "PCI DSS v4.0.1 Req 11.4: Penetration testing methodology is implemented; external and internal pen testing performed at least once every 12 months.",
      stemExample: "What distinguishes a penetration test under Requirement 11.4 from an automated vulnerability scan under Requirement 11.3?",
      searchRel: "11.4"
    },
    {
      id: 7,
      category: "scoping",
      categoryName: "Entity Roles & Scoping",
      req: "Req 11.4.5 vs 11.4.6",
      title: "Segmentation Testing: Merchants (Annual) vs. Service Providers (Semi-Annual)",
      clueKeywords: ["segmentation controls", "isolation verification", "Service Provider frequency"],
      clueExplanation: "PCI DSS tests isolation of the CDE from out-of-scope networks. Merchants test annually; Service Providers must test twice as often (every 6 months)!",
      trapDistractor: "Every 12 months (annually) during the regular assessment window.",
      trapReasoning: "Annual testing is correct for merchants (Req 11.4.5), so candidates reflexively pick 'every 12 months' without noticing the stem specified a service provider.",
      correctAnswer: "Service providers must test segmentation controls at least once every six months (semi-annually) and after any change to segmentation controls (Req 11.4.6).",
      citation: "PCI DSS v4.0.1 Req 11.4.6: If segmentation is used by a service provider, test at least once every six months and after any changes to segmentation controls/methods.",
      stemExample: "Under Requirement 11.4.6, how often must a cloud hosting service provider validate that its network segmentation isolates customer cardholder data environments?",
      searchRel: "11.4.6"
    },
    {
      id: 8,
      category: "frequencies",
      categoryName: "Frequencies & Timeframes",
      req: "Req 6.3.3",
      title: "Critical Security Patch Timeframe: Exactly 30 Days",
      clueKeywords: ["critical patches", "high-security vulnerabilities", "vendor release"],
      clueExplanation: "PCI DSS sets an exact calendar deadline for critical patches: within 30 days of release. Other patches are applied based on the entity's targeted risk analysis.",
      trapDistractor: "Immediately within 14 calendar days, or quarterly during scheduled maintenance windows.",
      trapReasoning: "14 days sounds safely stringent, while quarterly sounds like normal IT maintenance. The exact PCI DSS standard is within one month (30 days).",
      correctAnswer: "Critical security patches and high-risk vulnerabilities must be installed within 30 days of release.",
      citation: "PCI DSS v4.0.1 Req 6.3.3: All system components are protected from known vulnerabilities by installing applicable security patches within 30 days of release for critical/high-risk patches.",
      stemExample: "Under PCI DSS Requirement 6.3.3, what is the maximum timeframe permitted for deploying critical vendor-supplied security patches to CDE systems?",
      searchRel: "6.3.3"
    },
    {
      id: 9,
      category: "verbs",
      categoryName: "Action Verbs & Controls",
      req: "Req 6.4.3 & 11.6.1",
      title: "Browser-Side Payment Scripts vs. Network Perimeter WAF",
      clueKeywords: ["consumer browser", "payment page scripts", "tampering", "Magecart"],
      clueExplanation: "Stems referencing threats executing in the consumer's web browser (such as digital skimming, Magecart, or unauthorized script injection) test client-side script controls, NOT server-side firewalls.",
      trapDistractor: "Deploy a Web Application Firewall (WAF) in front of the payment web servers to filter HTTP requests.",
      trapReasoning: "A WAF inspects network traffic reaching the server; it has zero visibility into third-party JavaScript executing directly inside the user's browser DOM.",
      correctAnswer: "Req 6.4.3 requires an inventory, written business justification, and integrity check for all scripts executing on payment pages; Req 11.6.1 mandates a tamper/change detection mechanism running at least weekly.",
      citation: "PCI DSS v4.0.1 Req 6.4.3 & 11.6.1: Manage and ensure integrity of all scripts in consumer browsers on payment pages; detect unauthorized header and script changes.",
      stemExample: "To protect e-commerce customers from client-side script tampering and form-jacking attacks in their web browsers, what control does Requirement 6.4.3 mandate?",
      searchRel: "6.4.3"
    },
    {
      id: 10,
      category: "verbs",
      categoryName: "Action Verbs & Controls",
      req: "Req 8.4.2 & 8.4.3",
      title: "MFA for ALL Access into CDE vs. Remote Administrative Access Only",
      clueKeywords: ["Multi-Factor Authentication", "MFA", "access into the CDE", "console vs non-console"],
      clueExplanation: "In legacy PCI DSS v3.2.1, MFA was primarily required for remote access into the network and non-console admin access. In v4.0.1, MFA is required for ALL access into the CDE for all personnel.",
      trapDistractor: "MFA is only mandated for external remote network access originating outside the corporate firewall.",
      trapReasoning: "Candidates relying on outdated study materials remember remote access. Under v4.0.1 Req 8.4.2, all individual access into the CDE requires MFA.",
      correctAnswer: "MFA is mandatory for ALL individuals with non-console administrative access into the CDE, AND for ALL access into the CDE (Req 8.4.2).",
      citation: "PCI DSS v4.0.1 Req 8.4.2: Multi-factor authentication (MFA) is implemented for all access into the cardholder data environment (CDE).",
      stemExample: "Under PCI DSS v4.0.1 Requirement 8.4.2, when is multi-factor authentication (MFA) required for personnel connecting to systems in the CDE?",
      searchRel: "8.4.2"
    },
    {
      id: 11,
      category: "assessment",
      categoryName: "Assessment & TRA",
      req: "Appendix B & C",
      title: "Financial Cost / Budget Constraint vs. Valid Technical Constraint",
      clueKeywords: ["compensating control", "justification", "budget shortfall", "cost of upgrade"],
      clueExplanation: "Item-writers frequently present a scenario where an organization claims replacing legacy equipment is 'financially prohibitive' or 'too costly'. Financial cost is NEVER an allowable justification.",
      trapDistractor: "The high financial expense of replacing legacy hardware constitutes a documented business constraint.",
      trapReasoning: "Business leaders often cite budget constraints in real life, but the PCI SSC explicitly forbids financial reasons for compensating controls.",
      correctAnswer: "Compensating controls require documented legitimate technical constraints (e.g. system incompatibility) or legal/regulatory limitations. Financial expense or inconvenience is strictly prohibited.",
      citation: "PCI DSS v4.0.1 Appendix B & C: Financial constraints are not considered a valid reason for implementing compensating controls.",
      stemExample: "An entity wishes to implement a compensating control because upgrading legacy POS terminals is cost-prohibitive. How should a QSA evaluate this justification?",
      searchRel: "Compensating"
    },
    {
      id: 12,
      category: "assessment",
      categoryName: "Assessment & TRA",
      req: "Defined vs Customized",
      title: "Customized Approach & TRA vs. Defined Approach & CCW",
      clueKeywords: ["Customized Approach", "Stated Customized Objective", "Appendix D", "Compensating Control Worksheet"],
      clueExplanation: "Distinguish between the Defined Approach (with Compensating Controls in Appendix C when constrained) and the Customized Approach (meeting the Customized Objective documented in Appendix D).",
      trapDistractor: "Customized Approach requires filing a formal Compensating Control Worksheet (CCW) demonstrating an insurmountable technical barrier.",
      trapReasoning: "A CCW is strictly for the Defined Approach when an entity cannot meet a requirement as stated. The Customized Approach is a forward-looking method that does not require an obstacle.",
      correctAnswer: "The Customized Approach requires meeting the Stated Customized Objective, completing a formal Targeted Risk Analysis (TRA), and documenting the control in Appendix D for assessor evaluation.",
      citation: "PCI DSS v4.0.1 Section 'Customized Approach': Entities meeting the Stated Customized Objective must document each customized implementation and TRA in Appendix D.",
      stemExample: "When an organization elects to use the Customized Approach for a PCI DSS requirement, what must it document and provide to the assessor?",
      searchRel: "Customized"
    },
    {
      id: 13,
      category: "assessment",
      categoryName: "Assessment & TRA",
      req: "Req 12.3.1 & 12.3.2",
      title: "Targeted Risk Analysis (TRA) Annual Review Requirement",
      clueKeywords: ["Targeted Risk Analysis", "TRA", "frequency determined by entity", "review cycle"],
      clueExplanation: "Whenever a requirement states that an activity's frequency is defined by the entity (e.g. log reviews, malware scans, POI inspections), it requires a formal TRA that must be reviewed at least annually.",
      trapDistractor: "The frequency can be set at management discretion without documented risk justification.",
      trapReasoning: "PCI DSS v4 gives flexibility, but it is strictly conditioned on a formal, documented TRA (Req 12.3.1) reviewed at least once every 12 months.",
      correctAnswer: "Each TRA must identify assets, threats, and risk factors, justify the chosen frequency, and be formally reviewed at least once every 12 months (annually).",
      citation: "PCI DSS v4.0.1 Req 12.3.1: For each requirement where the frequency is determined by a targeted risk analysis, the entity documents the analysis and reviews it every 12 months.",
      stemExample: "How often must an organization review its documented Targeted Risk Analyses (TRAs) under PCI DSS Requirement 12.3.1?",
      searchRel: "12.3.1"
    },
    {
      id: 14,
      category: "saq",
      categoryName: "SAQ Disqualifiers",
      req: "SAQ A vs SAQ A-EP",
      title: "E-commerce URL Redirect / Iframe vs. Direct Post / Merchant Script",
      clueKeywords: ["e-commerce", "URL redirect", "iframe", "Direct Post", "merchant web server"],
      clueExplanation: "Look at the payment page architecture: If 100% of cardholder data entry and processing is completely outsourced (URL redirect or validated iframe hosted by processor) = SAQ A. If the merchant web server delivers the form or impact payment page security = SAQ A-EP.",
      trapDistractor: "A merchant using Direct Post (browser posts directly to gateway from merchant-delivered HTML form) qualifies for SAQ A.",
      trapReasoning: "Because card data goes directly from browser to gateway, candidates think it is SAQ A. But because the merchant's server delivers the payment page code, it qualifies as SAQ A-EP.",
      correctAnswer: "SAQ A: 100% card data entry outsourced (URL redirect or third-party hosted iframe). SAQ A-EP: Merchant's website hosts or impacts payment pages (Direct Post, APIs, or merchant-delivered JavaScript).",
      citation: "PCI SSC Self-Assessment Questionnaire Instructions: SAQ A applies only when all card data functions are completely outsourced to PCI DSS validated third parties.",
      stemExample: "An online retailer hosts its own shopping cart website and uses an API Direct-Post method where the customer enters card data into fields delivered by the merchant's server. Which SAQ applies?",
      searchRel: "SAQ A"
    },
    {
      id: 15,
      category: "saq",
      categoryName: "SAQ Disqualifiers",
      req: "SAQ C-VT vs SAQ B-IP",
      title: "Virtual Terminal (Web Portal Keyboard Entry) vs. Standalone IP Terminal",
      clueKeywords: ["Virtual Terminal", "web browser", "single transaction manually typed", "isolated workstation"],
      clueExplanation: "When the stem describes a keyboard operator manually entering single telephone/mail-order card transactions into a browser web portal provided by a processor, the tell-tale points directly to SAQ C-VT.",
      trapDistractor: "SAQ B-IP or SAQ C.",
      trapReasoning: "SAQ B-IP requires standalone PTS-approved hardware terminals connected via IP. SAQ C requires dedicated payment application systems connected to the Internet.",
      correctAnswer: "SAQ C-VT applies strictly to manual keyboard entry of individual transactions into an online virtual terminal hosted by a PCI DSS compliant service provider, on an isolated workstation with no card reader.",
      citation: "PCI SSC SAQ C-VT Eligibility: Merchants who manually enter transactions one at a time via keyboard into a web-based virtual terminal solution provided by a PCI DSS compliant service provider.",
      stemExample: "A call center receives phone orders and agents type card details directly into a secure web browser portal provided by their payment processor. Which SAQ should they complete?",
      searchRel: "SAQ C-VT"
    },
    {
      id: 16,
      category: "saq",
      categoryName: "SAQ Disqualifiers",
      req: "SAQ D Service Provider",
      title: "Service Provider SAQ Mandate: NEVER Eligible for SAQ A, B, or C",
      clueKeywords: ["Service Provider", "eligible SAQ", "self-assessment questionnaire"],
      clueExplanation: "If the entity is explicitly identified as a 'Service Provider', they can NEVER use merchant-specific SAQs (SAQ A, B, B-IP, C, C-VT, P2PE). They must complete SAQ D for Service Providers.",
      trapDistractor: "A hosting service provider that does not store card data is eligible to complete SAQ A.",
      trapReasoning: "Candidates focus on 'does not store card data' and jump to SAQ A. But SAQ A is strictly for Merchants. All service providers eligible for SAQs must complete SAQ D for Service Providers.",
      correctAnswer: "Service providers performing self-assessment must ALWAYS complete SAQ D for Service Providers. Shortened SAQs (A, B, C) are reserved exclusively for eligible merchants.",
      citation: "PCI SSC SAQ Instructions: All service providers defined by a payment brand as eligible to complete a Self-Assessment Questionnaire must use SAQ D for Service Providers.",
      stemExample: "Which Self-Assessment Questionnaire (SAQ) is an eligible Third-Party Service Provider permitted to complete to validate compliance?",
      searchRel: "SAQ D"
    },
    {
      id: 17,
      category: "saq",
      categoryName: "SAQ Disqualifiers",
      req: "SAQ Disqualification",
      title: "Electronic Storage of Cardholder Data Disqualifies Shorter SAQs",
      clueKeywords: ["stores cardholder data electronically", "retains PAN on servers", "eligible SAQ"],
      clueExplanation: "Any electronic cardholder data storage immediately disqualifies a merchant from SAQs A, B, B-IP, C, C-VT, and P2PE, forcing full SAQ D for Merchants.",
      trapDistractor: "A merchant storing encrypted PANs in a local database can use SAQ C if an HSM manages keys.",
      trapReasoning: "Candidates assume encryption exempts the merchant from SAQ D. In reality, electronic storage of PAN anywhere on local disks immediately mandates SAQ D.",
      correctAnswer: "ANY electronic storage of cardholder data on local or corporate systems eliminates eligibility for shorter SAQs and mandates SAQ D for Merchants.",
      citation: "PCI SSC SAQ Eligibility: Merchants that store cardholder data electronically must use SAQ D for Merchants.",
      stemExample: "If a merchant stores encrypted cardholder data electronically in an on-premise database, which SAQ must they complete?",
      searchRel: "SAQ D"
    },
    {
      id: 18,
      category: "frequencies",
      categoryName: "Frequencies & Timeframes",
      req: "Req 10.4.1 vs 10.4.2",
      title: "Daily Log Reviews for CDE & Security Systems vs. Periodic TRA",
      clueKeywords: ["log review", "daily review", "security events", "firewalls / IDS / IPS"],
      clueExplanation: "Look at the system role: Daily log review is mandatory for all CDE components, servers performing security functions (firewalls, IDS/IPS, authentication), and critical servers. Other corporate systems are reviewed periodically per TRA.",
      trapDistractor: "Review all logs across the entire corporate network once a week or monthly.",
      trapReasoning: "Weekly reviews are insufficient for CDE systems and security gateways, which strictly require daily log reviews under Requirement 10.4.1.",
      correctAnswer: "Daily log review is mandatory for: (1) all components storing/processing/transmitting CHD, (2) components performing security functions (firewalls, IDS/IPS, MFA/RADIUS), and (3) critical system components.",
      citation: "PCI DSS v4.0.1 Req 10.4.1: Audit logs are reviewed at least once daily for systems that store, process, or transmit CHD, and systems performing security functions.",
      stemExample: "Under PCI DSS Requirement 10.4.1, which system logs must be reviewed at least once daily?",
      searchRel: "10.4.1"
    },
    {
      id: 19,
      category: "verbs",
      categoryName: "Action Verbs & Controls",
      req: "Req 10.5.1 & 11.5.2",
      title: "File Integrity Monitoring (FIM) for Unauthorized File Tampering",
      clueKeywords: ["unauthorized modification", "critical system files", "configuration files", "alert personnel"],
      clueExplanation: "When the stem focuses on 'detecting unauthorized changes/modifications to critical system binaries, configurations, or application libraries and alerting personnel', the answer is FIM (change detection software).",
      trapDistractor: "Antivirus software running real-time heuristic scans on all server partitions.",
      trapReasoning: "Antivirus scans for malware signatures, but does not monitor legitimate configuration files or system executables for unauthorized parameter modifications.",
      correctAnswer: "File Integrity Monitoring (FIM) or change-detection mechanisms to alert personnel to unauthorized modifications of critical files at least once weekly.",
      citation: "PCI DSS v4.0.1 Req 11.5.2: A change-detection mechanism (such as FIM) is deployed to alert personnel to unauthorized modification of critical system files.",
      stemExample: "Under Requirement 11.5.2, what mechanism must be deployed to monitor and alert personnel to unauthorized changes in critical operating system files?",
      searchRel: "11.5.2"
    },
    {
      id: 20,
      category: "frequencies",
      categoryName: "Frequencies & Timeframes",
      req: "Req 12.10.2",
      title: "Incident Response Plan: Tested at Least Annually",
      clueKeywords: ["incident response plan", "test frequency", "tabletop exercise"],
      clueExplanation: "PCI DSS tests how often emergency incident response plans are rehearsed. The minimum baseline is at least once every 12 months (annually).",
      trapDistractor: "Tested semi-annually (every six months) or only following a confirmed data breach.",
      trapReasoning: "Semi-annually sounds like a safe best practice, but Req 12.10.2 establishes an annual baseline.",
      correctAnswer: "The security incident response plan must be tested at least once every 12 months (annually) and include all breach scenarios and lessons learned.",
      citation: "PCI DSS v4.0.1 Req 12.10.2: The incident response plan is tested at least once every 12 months, including all elements defined in Req 12.10.1.",
      stemExample: "According to Requirement 12.10.2, how frequently must an entity test its security incident response plan?",
      searchRel: "12.10.2"
    },
    {
      id: 21,
      category: "scoping",
      categoryName: "Entity Roles & Scoping",
      req: "Card Processing Roles",
      title: "Authorization Approval / Decline Decision: Card Issuer Only",
      clueKeywords: ["authorization approval", "approves or declines", "transaction decision"],
      clueExplanation: "Questions on payment flow test who actually makes the financial credit/funds approval decision. The answer is ALWAYS the Card Issuer (the consumer's issuing bank).",
      trapDistractor: "The Payment Gateway, Merchant Acquirer, or Processing Switch.",
      trapReasoning: "The gateway and acquirer facilitate and route the transaction, but they have no authority or visibility to approve credit lines or funds.",
      correctAnswer: "ONLY the Card Issuer (Issuing Bank) possesses the authority to approve or decline an authorization request.",
      citation: "PCI DSS Glossary & Core Payment Flow: The Issuer authorizes payment card transactions based on cardholder account status and available balance/credit.",
      stemExample: "During an online e-commerce credit card transaction, which entity makes the final real-time decision to approve or decline the authorization request?",
      searchRel: "Issuer"
    },
    {
      id: 22,
      category: "data",
      categoryName: "Data Protection & SAD",
      req: "Req 6.5.5",
      title: "Live Production PAN in Development & Test Environments: Absolute Prohibition",
      clueKeywords: ["production PAN", "live cardholder data", "development / test / QA", "sanitized data"],
      clueExplanation: "Under no circumstances is live production PAN allowed in development, staging, or test environments. Even with CISO sign-off or strong encryption, it is strictly non-compliant.",
      trapDistractor: "Permitted if the database is encrypted with AES-256 and restricted to vetted developers.",
      trapReasoning: "Candidates believe strong controls can justify using production data for testing. PCI DSS Req 6.5.5 contains a strict, non-negotiable prohibition.",
      correctAnswer: "Live PANs are NEVER permitted in pre-production, development, or test environments. Test data must be fictionalized, masked, or synthetic.",
      citation: "PCI DSS v4.0.1 Req 6.5.5: Live PANs are not used in pre-production environments, except where those environments are included in the CDE and protected in accordance with all PCI DSS requirements.",
      stemExample: "A development team wants to test database performance using a copy of real customer card numbers stored in an air-gapped test lab. Under Req 6.5.5, is this permitted?",
      searchRel: "6.5.5"
    },
    {
      id: 23,
      category: "scoping",
      categoryName: "Entity Roles & Scoping",
      req: "Req 12.8",
      title: "Third-Party Service Provider (TPSP) Written Agreements & Annual Status Tracking",
      clueKeywords: ["third-party service provider", "TPSP oversight", "written agreement", "compliance status"],
      clueExplanation: "Outsourcing cardholder data processing does NOT outsource compliance liability. The entity must maintain an inventory, track TPSP compliance annually (AOC/ROC), and execute written agreements.",
      trapDistractor: "Executing a contract with a PCI-compliant TPSP transfers all compliance responsibility and removes the entity from PCI DSS scope.",
      trapReasoning: "Managers wishful-think that vendors take full responsibility. PCI DSS explicitly states the merchant retains responsibility to monitor and verify TPSP compliance.",
      correctAnswer: "The entity must maintain a TPSP inventory, execute written agreements where TPSPs acknowledge responsibility for CHD security, and verify compliance status at least once every 12 months.",
      citation: "PCI DSS v4.0.1 Req 12.8.2, 12.8.3, 12.8.4: Written agreements acknowledging responsibility; program to monitor TPSP compliance status at least once every 12 months.",
      stemExample: "Under Requirement 12.8.4, what procedure must an entity implement regarding its third-party service providers (TPSPs)?",
      searchRel: "12.8"
    },
    {
      id: 24,
      category: "saq",
      categoryName: "SAQ Disqualifiers",
      req: "SAQ P2PE",
      title: "Point-to-Point Encryption: Merchant Has Zero Access to Decryption Keys",
      clueKeywords: ["Point-to-Point Encryption", "P2PE", "decryption keys", "cleartext card data"],
      clueExplanation: "In a validated PCI P2PE solution, the merchant has zero cryptographic keys, no access to unencrypted card data, and no decryption hardware on premises.",
      trapDistractor: "Merchant stores decryption keys in an on-premise hardware security module (HSM) to inspect transaction payloads.",
      trapReasoning: "If the merchant could decrypt the data, their entire network would remain inside the scope of PCI DSS! Decryption takes place solely in the validated provider's environment.",
      correctAnswer: "In a validated PCI P2PE solution, card data is encrypted at the PTS-approved POI terminal and can ONLY be decrypted by the validated P2PE Solution Provider. The merchant never has access to keys.",
      citation: "PCI P2PE Standard & SAQ P2PE Instructions: All decryption is performed outside the merchant environment by a PCI SSC-listed P2PE Solution Provider.",
      stemExample: "To qualify for SAQ P2PE, where must the cryptographic decryption of encrypted cardholder data take place?",
      searchRel: "P2PE"
    },
    {
      id: 25,
      category: "frequencies",
      categoryName: "Frequencies & Timeframes",
      req: "Req 8.3.5 & 8.3.6",
      title: "PCI DSS v4.0.1 Password Length: Minimum 12 Characters (or 8 with TRA)",
      clueKeywords: ["password length", "minimum characters", "authentication credentials", "v4.0.1 standard"],
      clueExplanation: "PCI DSS v4.0.1 increased the minimum password length requirement from 7 characters (v3.2.1) to 12 characters (alphabetic and numeric). Stems testing this look for awareness of v4 modern standards.",
      trapDistractor: "Minimum 7 or 8 characters containing alphanumeric characters.",
      trapReasoning: "7 characters was the rule for over a decade in PCI DSS v3.2.1. Candidates using legacy memory will pick 7 or 8 instead of the new 12-character standard.",
      correctAnswer: "Under PCI DSS v4.0.1 Requirement 8.3.6, passwords must be a minimum of 12 characters (or at least 8 characters if the system cannot support 12 and documented via TRA), containing both numeric and alphabetic characters.",
      citation: "PCI DSS v4.0.1 Req 8.3.6: Passwords/passphrases have a minimum length of 12 characters (or at least 8 if system cannot support 12).",
      stemExample: "Under PCI DSS v4.0.1 Requirement 8.3.6, what is the default minimum character length required for user account passwords?",
      searchRel: "8.3.6"
    }
  ];



  let telltaleSearchTerm = '';
  let telltaleSelectedCategory = 'all';
  let telltaleExpandedCards = new Set([1]);

  const telltaleSearchInput = document.getElementById('telltale-search-input');
  const telltaleCountBadge = document.getElementById('telltale-count-badge');
  const telltaleToggleAllBtn = document.getElementById('telltale-toggle-all-btn');
  const telltalesCardsContainer = document.getElementById('telltales-cards-container');
  const telltaleCategoryPills = document.querySelectorAll('.telltale-cat-pill');
  const toggleTelltaleDrillBtn = document.getElementById('toggle-telltale-drill-btn');
  const telltaleDrillContainer = document.getElementById('telltale-drill-container');

  if (toggleTelltaleDrillBtn && telltaleDrillContainer) {
    toggleTelltaleDrillBtn.addEventListener('click', () => {
      telltaleDrillContainer.classList.toggle('hidden');
    });
  }
  if (telltaleSearchInput) {
    telltaleSearchInput.addEventListener('input', e => {
      telltaleSearchTerm = (e.target.value || '').trim().toLowerCase();
      renderTelltalesView();
    });
  }
  telltaleCategoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      telltaleCategoryPills.forEach(p => {
        p.className = 'telltale-cat-pill px-3 py-1.5 rounded-lg font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 whitespace-nowrap cursor-pointer';
      });
      pill.className = 'telltale-cat-pill active px-3 py-1.5 rounded-lg font-bold bg-indigo-600 text-white whitespace-nowrap cursor-pointer';
      telltaleSelectedCategory = pill.getAttribute('data-cat') || 'all';
      renderTelltalesView();
    });
  });

  function getFilteredTelltales() {
    return telltalesData.filter(item => {
      if (telltaleSelectedCategory !== 'all' && item.category !== telltaleSelectedCategory) return false;
      if (telltaleSearchTerm) {
        const blob = [item.title, item.req, item.categoryName, item.clueKeywords.join(' '), item.clueExplanation, item.trapDistractor, item.correctAnswer].join(' ').toLowerCase();
        if (!blob.includes(telltaleSearchTerm)) return false;
      }
      return true;
    });
  }

  if (telltaleToggleAllBtn) {
    telltaleToggleAllBtn.addEventListener('click', () => {
      const f = getFilteredTelltales();
      if (telltaleExpandedCards.size >= f.length) telltaleExpandedCards.clear();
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
    if (telltaleCountBadge) telltaleCountBadge.textContent = `${filtered.length} Tell-Tales`;
    telltalesCardsContainer.innerHTML = filtered.map(item => {
      const isExp = telltaleExpandedCards.has(item.id);
      return `
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div class="p-5 cursor-pointer flex items-center justify-between gap-4" onclick="window.toggleTelltaleCard(${item.id})">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold">${item.categoryName}</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-bold">${item.req}</span>
              </div>
              <h3 class="text-base font-black text-slate-900">${item.title}</h3>
            </div>
            <span class="text-xs font-bold text-slate-500">${isExp ? '▲' : '▼'}</span>
          </div>
          ${isExp ? `
            <div class="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3 text-xs">
              <p class="text-slate-700"><strong>Clue Logic:</strong> ${item.clueExplanation}</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-950">
                  <strong class="block text-rose-800 mb-1">✕ Plausible Distractor:</strong> ${item.trapDistractor}
                </div>
                <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <strong class="block text-emerald-800 mb-1">✓ PCI DSS v4.0.1 Rule:</strong> ${item.correctAnswer}
                </div>
              </div>
              <div class="flex justify-between items-center pt-1">
                <span class="text-slate-500">${item.citation}</span>
                <button type="button" onclick="window.jumpToPracticeSearch('${item.searchRel}')" class="px-3 py-1.5 rounded-xl font-bold bg-indigo-600 text-white cursor-pointer">Practise Related Questions →</button>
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
      window.renderCheatsheetWeakAreas();
    } else if (currentTab === 'flashcards') {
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
    practiceSession = null;
    activePracticeMode = 'browse';
    practiceFilter = 'all';
    practiceStatusFilter = 'new_expansion';
    practiceSearch = '';
    practiceIndex = 0;
    if (categoryFilterSelect) categoryFilterSelect.value = 'all';
    if (practiceStatusSelect) practiceStatusSelect.value = 'new_expansion';
    if (searchInput) searchInput.value = '';
    switchTab('practice');
  };

  // Instant Cheat Sheet Live Search & Highlighting
  const cheatSearchInput = document.getElementById('cheatsheet-search-input');
  const cheatSearchCount = document.getElementById('cheatsheet-search-count');
  const cheatSearchClear = document.getElementById('cheatsheet-search-clear');

  function applyCheatSheetFilter(queryRaw) {
    const q = String(queryRaw || '').trim().toLowerCase();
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
