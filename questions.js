// Curated, Deduplicated High-Signal PCIP_New_V4 Question Bank (160 Verified Questions — PCI DSS v4.0.1)
// Tailored to 29 Dec 2026 vs 23 Oct 2026 Diagnostic: SAQ Reporting (32), PCI DSS Overview (30),
// PCI Essentials (26), PCIP Welcome (20), Requirements (32), PCI Standard Overview (10), Reporting Fundamentals (10).
const PCIP_QUESTIONS = [
  {
    "question": "According to the PCI DSS v4.0.1 SAQ Instructions and Guidelines, how are the three main sections of every official Self-Assessment Questionnaire (SAQ) document structured, and what is the purpose of the 'Expected Testing' column?",
    "options": [
      "Section 1 contains Assessment Information and Executive Summary; Section 2 contains the SAQ questions and 'Expected Testing' actions the self-assessor must perform before marking 'In Place'; and Section 3 contains Validation/Attestation Details and any Part 4 Action Plan",
      "Section 1 contains the PCI SSC fee invoice; Section 2 contains optional guidance notes that only apply to QSAs during a ROC; and Section 3 contains the quarterly ASV external vulnerability scan output logs",
      "Section 1 lists Compensating Control Worksheets; Section 2 lists Customised Approach Objectives for self-assessing merchants; and Section 3 transfers legal liability for card breaches to the acquiring bank",
      "Section 1 is completed by the payment brand; Section 2 is completed only if the merchant suffered a breach in the prior year; and 'Expected Testing' applies exclusively to Level 1 service providers"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Every official PCI SSC SAQ booklet integrates the AOC and questionnaire into three parts: Section 1 (AOC Parts 1 & 2 Executive Summary), Section 2 (the PCI DSS questions alongside an 'Expected Testing' column specifying the exact verification actions—examine, observe, interview—that a self-assessing entity should complete before ticking 'In Place'), and Section 3 (AOC Parts 3 & 4 attestation sign-off and Action Plan for Non-Compliant Status).",
    "tip": "SAQ Anatomy: Section 1 = AOC Parts 1–2 · Section 2 = Questionnaire + Expected Testing · Section 3 = AOC Parts 3–4 (Sign-off + Action Plan).",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ Format & Expected Testing",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQ Reporting"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ Format & Expected Testing",
    "whyCorrect": "Every official PCI SSC SAQ booklet integrates the AOC and questionnaire into three parts: Section 1 (AOC Parts 1 & 2 Executive Summary), Section 2 (the PCI DSS questions alongside an 'Expected Testing' column specifying the exact verification actions—examine, observe, interview—that a self-assessing entity should complete before ticking 'In Place'), and Section 3 (AOC Parts 3 & 4 attestation sign-off and Action Plan for Non-Compliant Status).",
    "optionReasons": [
      "Correct: Every official PCI SSC SAQ booklet integrates the AOC and questionnaire into three parts: Section 1 (AOC Parts 1 & 2 Executive Summary), Section 2 (the PCI DSS questions alongside an 'Expected Testing' column specifying the exact verification actions—examine, observe, interview—that a self-assessing entity should complete before ticking 'In Place'), and Section 3 (AOC Parts 3 & 4 attestation sign-off and Action Plan for Non-Compliant Status).",
      "Incorrect: There is no PCI SSC fee invoice in an SAQ, and 'Expected Testing' guides the self-assessing entity itself—not just QSAs.",
      "Incorrect: The Customised Approach is strictly prohibited on all SAQs, and an SAQ never transfers breach liability to an acquirer.",
      "Incorrect: The assessed entity completes the SAQ, and 'Expected Testing' applies to every entity completing an SAQ."
    ],
    "memoryTip": "SAQ Anatomy: Section 1 = AOC Parts 1–2 · Section 2 = Questionnaire + Expected Testing · Section 3 = AOC Parts 3–4 (Sign-off + Action Plan).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 1
  },
  {
    "question": "An online clothing retailer embeds a PCI DSS–validated payment processor's hosted payment i-frame onto its checkout webpage. However, the merchant's own web server hosts that outer checkout webpage AND loads an unvalidated third-party marketing JavaScript tag manager directly into the checkout page DOM, where scripts can influence or intercept the payment frame flow. How does this impact SAQ eligibility?",
    "options": [
      "The merchant remains unconditionally eligible for SAQ A without checking scripts because using any third-party i-frame automatically removes the merchant's entire website from PCI DSS scope",
      "Because the merchant's web server delivers the outer checkout page and scripts capable of impacting the security of the payment page/frame, the merchant fails SAQ A unless script-attack protection is confirmed—and where merchant-delivered scripts direct or impact the payment page flow, falls into SAQ A-EP (or SAQ D)",
      "The merchant qualifies for SAQ C-VT because shoppers type card digits into a web browser rather than tapping a physical card terminal",
      "The merchant must complete SAQ D for Service Providers because loading third-party JavaScript automatically reclassifies any retailer as a service provider"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "A classic PCIP 'scope-swap' trap: embedding a third-party i-frame does NOT let a merchant ignore scripts on the outer checkout page. Under PCI DSS v4.0.1 SAQ A (r1), an i-frame merchant must confirm its site is not susceptible to script attacks from the merchant's page; if merchant-served checkout HTML or unvalidated scripts direct or impact payment-page security without touching CHD directly on the server, the merchant is pushed to SAQ A-EP (with Req 6.4.2 WAF, Req 6.4.3/11.6.1 script controls, ASV scans, and pen-testing).",
    "tip": "Parent-page scripts/HTML affecting checkout security = loses pure SAQ A (pushed to SAQ A-EP, or confirm v4.0.1 SAQ A script-attack protection!).",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ A (r1) vs SAQ A-EP Eligibility",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQ Reporting"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ A (r1) vs SAQ A-EP Eligibility",
    "whyCorrect": "A classic PCIP 'scope-swap' trap: embedding a third-party i-frame does NOT let a merchant ignore scripts on the outer checkout page. Under PCI DSS v4.0.1 SAQ A (r1), an i-frame merchant must confirm its site is not susceptible to script attacks from the merchant's page; if merchant-served checkout HTML or unvalidated scripts direct or impact payment-page security without touching CHD directly on the server, the merchant is pushed to SAQ A-EP (with Req 6.4.2 WAF, Req 6.4.3/11.6.1 script controls, ASV scans, and pen-testing).",
    "optionReasons": [
      "Incorrect: An i-frame never grants unconditional immunity—malicious scripts on the parent merchant page can overlay fake fields or hijack the i-frame URL!",
      "Correct: A classic PCIP 'scope-swap' trap: embedding a third-party i-frame does NOT let a merchant ignore scripts on the outer checkout page. Under PCI DSS v4.0.1 SAQ A (r1), an i-frame merchant must confirm its site is not susceptible to script attacks from the merchant's page; if merchant-served checkout HTML or unvalidated scripts direct or impact payment-page security without touching CHD directly on the server, the merchant is pushed to SAQ A-EP (with Req 6.4.2 WAF, Req 6.4.3/11.6.1 script controls, ASV scans, and pen-testing).",
      "Incorrect: SAQ C-VT is strictly for merchant staff manually typing single transactions into a TPSP virtual terminal, never consumer e-commerce websites.",
      "Incorrect: Accepting payments for your own retail goods makes you a Merchant, never a Service Provider."
    ],
    "memoryTip": "Parent-page scripts/HTML affecting checkout security = loses pure SAQ A (pushed to SAQ A-EP, or confirm v4.0.1 SAQ A script-attack protection!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 2
  },
  {
    "question": "An e-commerce merchant uses a direct server-to-server API integration with a validated payment processor. When a customer checks out, cardholder data passes from the customer's browser through the merchant's application server—where it is held only in volatile RAM (and temporarily written to a plain-text debug log scrubbed every 2 hours)—before forwarding to the processor. Which SAQ applies?",
    "options": [
      "SAQ A, because the debug log is scrubbed within 2 hours so there is no permanent database storage",
      "SAQ A-EP, because the merchant integrates with a validated payment gateway API rather than storing card numbers long-term",
      "SAQ D for Merchants, because cardholder data is received, processed, and temporarily logged on the merchant's own application server",
      "SAQ B-IP, because the transaction travels over Internet Protocol between the application server and the payment processor"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "The moment a merchant's own server receives, processes, transmits, or temporarily logs cardholder data—even purely in volatile RAM for milliseconds or in a 2-hour debug log—both SAQ A and SAQ A-EP are immediately disqualified. The merchant must complete SAQ D for Merchants covering all 12 PCI DSS requirements.",
    "tip": "Touches merchant server RAM, API proxy, or temporary debug log = ALWAYS SAQ D for Merchants!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ A-EP vs SAQ D for Merchants",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQ Reporting"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines — SAQ A-EP vs SAQ D for Merchants",
    "whyCorrect": "The moment a merchant's own server receives, processes, transmits, or temporarily logs cardholder data—even purely in volatile RAM for milliseconds or in a 2-hour debug log—both SAQ A and SAQ A-EP are immediately disqualified. The merchant must complete SAQ D for Merchants covering all 12 PCI DSS requirements.",
    "optionReasons": [
      "Incorrect: PCI DSS has no 'under 24 hours' grace window freeing electronic CHD storage/processing from SAQ D.",
      "Incorrect: SAQ A-EP strictly requires that the merchant's server NEVER receives or transmits cardholder data (the consumer's browser must post directly to the TPSP).",
      "Correct: The moment a merchant's own server receives, processes, transmits, or temporarily logs cardholder data—even purely in volatile RAM for milliseconds or in a 2-hour debug log—both SAQ A and SAQ A-EP are immediately disqualified. The merchant must complete SAQ D for Merchants covering all 12 PCI DSS requirements.",
      "Incorrect: SAQ B-IP applies exclusively to standalone PTS-approved physical POI card terminals, never e-commerce application servers."
    ],
    "memoryTip": "Touches merchant server RAM, API proxy, or temporary debug log = ALWAYS SAQ D for Merchants!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 3
  },
  {
    "id": 4,
    "question": "A small village florist takes card payments exclusively on a standalone dial-out terminal connected to an analogue telephone landline. The terminal prints truncated customer receipts and paper merchant copies that the florist locks in a metal filing cabinet; the florist has NO computer database or electronic storage of cardholder data. Does keeping those paper merchant receipts disqualify the florist from SAQ B?",
    "options": [
      "No, SAQ B prohibits ELECTRONIC storage of cardholder data, while permitting paper reports or paper copies of receipts provided applicable Requirement 9 physical media rules are met.",
      "Yes, keeping any paper receipt containing account data automatically forces the merchant into SAQ D for Merchants.",
      "Yes, unless the florist scans the paper receipts onto a desktop hard drive and deletes the paper originals.",
      "No, because paper receipts never fall under any PCI DSS requirement and may be discarded in ordinary street recycling bins."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Classic PCIP SAQ trap! Shorter merchant SAQs (SAQ A, SAQ B, SAQ B-IP, SAQ C, SAQ C-VT, SAQ P2PE) explicitly require that the merchant does not store cardholder data in ELECTRONIC format—and explicitly note that if the merchant retains paper reports or paper copies of receipts containing account data, those shorter SAQs STILL apply (which is precisely why shorter SAQs include Requirement 9.4 paper-media locking and cross-cut shredding questions!). Scanning them onto a PC would create electronic CHD storage and immediately force SAQ D!",
    "tip": "Huge SAQ Exam Trap: ELECTRONIC CHD storage forces SAQ D—PAPER-only receipts/order forms do NOT disqualify SAQ A, B, B-IP, C, C-VT, or P2PE (that's why those SAQs include Req 9.4 paper security questions!).",
    "v4_ref": "PCI DSS v4.0.1 SAQ B Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B",
      "Paper Receipts Trap"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ B Instructions and Guidelines",
    "whyCorrect": "Classic PCIP SAQ trap! Shorter merchant SAQs (SAQ A, SAQ B, SAQ B-IP, SAQ C, SAQ C-VT, SAQ P2PE) explicitly require that the merchant does not store cardholder data in ELECTRONIC format—and explicitly note that if the merchant retains paper reports or paper copies of receipts containing account data, those shorter SAQs STILL apply (which is precisely why shorter SAQs include Requirement 9.4 paper-media locking and cross-cut shredding questions!). Scanning them onto a PC would create electronic CHD storage and immediately force SAQ D!",
    "optionReasons": [
      "Correct: SAQ B allows retaining paper receipts/reports (protected under Requirement 9.4 physical storage and cross-cut shredding controls) so long as zero cardholder data is stored electronically.",
      "Only ELECTRONIC storage of cardholder data disqualifies a merchant from shorter SAQs; paper-only receipt retention is explicitly permitted under SAQ B (and A, B-IP, C, C-VT, P2PE).",
      "Scanning paper receipts onto a computer creates electronic cardholder data storage, which WOULD immediately disqualify SAQ B and trigger SAQ D!",
      "Paper receipts showing CHD are strictly governed by Requirement 9.4 (locked storage and cross-cut shredding/incineration/pulping)."
    ],
    "memoryTip": "Huge SAQ Exam Trap: ELECTRONIC CHD storage forces SAQ D—PAPER-only receipts/order forms do NOT disqualify SAQ A, B, B-IP, C, C-VT, or P2PE (that's why those SAQs include Req 9.4 paper security questions!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 576
  },
  {
    "id": 5,
    "question": "A retail chain deploys PTS-approved IP card terminals configured with strong end-to-end TLS and terminal-level AES encryption provided by its payment gateway. However, the gateway's encryption solution is NOT listed on the official PCI SSC Validated P2PE Solutions list. The terminals sit on an isolated network with no electronic CHD storage. Which SAQ applies?",
    "options": [
      "SAQ P2PE, because any hardware terminal using AES-256 encryption qualifies automatically for SAQ P2PE scope reduction.",
      "SAQ B-IP or SAQ C/D depending on POS integration—NEVER SAQ P2PE, because SAQ P2PE requires a PCI SSC–listed, validated P2PE solution.",
      "SAQ A, because strong AES encryption inside the keypad makes card-present retail transactions equivalent to hosted e-commerce.",
      "SAQ B, because non-listed encrypted IP terminals are classified identically to analogue telephone landline dial-up modems."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "One of the top 5 PCIP SAQ traps! A merchant is eligible for SAQ P2PE ONLY if it uses a hardware-to-hardware Point-to-Point Encryption solution that is formally validated and currently LISTED on the PCI SSC website (and implements all controls in the provider's P2PE Instruction Manual, or PIM). Proprietary 'end-to-end encryption (E2EE)' that is NOT PCI SSC–listed as a validated P2PE solution NEVER qualifies for SAQ P2PE!",
    "tip": "Memorise this trap: 'End-to-End Encryption (E2EE)' ≠ 'PCI-Listed Validated P2PE'! If it isn't on the official PCI SSC Validated P2PE list, you CANNOT use SAQ P2PE!",
    "v4_ref": "PCI DSS v4.0.1 SAQ P2PE Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ P2PE vs Non-Listed Encryption",
      "Exam Trap"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ P2PE Instructions and Guidelines",
    "whyCorrect": "One of the top 5 PCIP SAQ traps! A merchant is eligible for SAQ P2PE ONLY if it uses a hardware-to-hardware Point-to-Point Encryption solution that is formally validated and currently LISTED on the PCI SSC website (and implements all controls in the provider's P2PE Instruction Manual, or PIM). Proprietary 'end-to-end encryption (E2EE)' that is NOT PCI SSC–listed as a validated P2PE solution NEVER qualifies for SAQ P2PE!",
    "optionReasons": [
      "Non-listed 'end-to-end encryption' (E2EE)—no matter how strong the AES cipher—never qualifies a merchant for SAQ P2PE.",
      "Correct: Without a PCI SSC–listed validated P2PE solution, SAQ P2PE is off-limits; standalone isolated PTS IP terminals with no electronic storage fall under SAQ B-IP (or SAQ C if connected to a POS application, or SAQ D if unsegmented).",
      "SAQ A is strictly restricted to card-not-present (e-commerce and mail/telephone-order) channels, never card-present retail terminals.",
      "SAQ B applies only to imprint machines or analogue dial-out phone-line terminals with zero IP network connectivity."
    ],
    "memoryTip": "Memorise this trap: 'End-to-End Encryption (E2EE)' ≠ 'PCI-Listed Validated P2PE'! If it isn't on the official PCI SSC Validated P2PE list, you CANNOT use SAQ P2PE!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 577
  },
  {
    "id": 6,
    "question": "A mail-order/telephone-order (MOTO) charity outsources 100% of its telephone payment intake to a PCI DSS–validated third-party call-centre processor, with zero e-commerce website and zero electronic CHD storage. Between SAQ A and SAQ A-EP, which questionnaire can cover purely outsourced MOTO channels?",
    "options": [
      "SAQ A-EP, because SAQ A-EP covers both e-commerce websites and outsourced telephone-order call centres.",
      "Neither; any mail-order or telephone-order merchant must always complete SAQ C-VT even when a third party answers the phones.",
      "SAQ A, because SAQ A covers card-not-present merchants that fully outsource all account data functions.",
      "SAQ B-IP, because telephone calls travel across voice networks operated by public telecommunications carriers."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Check the exact PCI SSC SAQ eligibility tables: SAQ A applies to 'Card-not-present Merchants (E-commerce or Mail/Telephone-Order)' that fully outsource all cardholder data functions to PCI DSS–compliant TPSPs with no electronic storage. By contrast, SAQ A-EP is explicitly restricted to 'E-commerce ONLY' merchants!",
    "tip": "Sharp SAQ distinction: SAQ A = E-commerce OR Mail/Telephone-Order (100% outsourced to validated TPSP). SAQ A-EP = E-commerce ONLY!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A & SAQ A-EP Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A vs SAQ A-EP",
      "MOTO Eligibility"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ A & SAQ A-EP Eligibility Criteria",
    "whyCorrect": "Check the exact PCI SSC SAQ eligibility tables: SAQ A applies to 'Card-not-present Merchants (E-commerce or Mail/Telephone-Order)' that fully outsource all cardholder data functions to PCI DSS–compliant TPSPs with no electronic storage. By contrast, SAQ A-EP is explicitly restricted to 'E-commerce ONLY' merchants!",
    "optionReasons": [
      "SAQ A-EP is strictly limited to e-commerce channels only—it never applies to mail-order or telephone-order (MOTO) channels.",
      "SAQ C-VT is for merchants whose *own* staff manually key individual transactions into a web browser Virtual Terminal, not merchants who 100% outsource call intake to a validated TPSP.",
      "Correct: SAQ A covers both e-commerce and MOTO card-not-present merchants that 100% outsource all account data handling to validated TPSPs with no electronic CHD storage.",
      "SAQ B-IP is exclusively for card-present standalone PTS-approved POI terminals connected via IP."
    ],
    "memoryTip": "Sharp SAQ distinction: SAQ A = E-commerce OR Mail/Telephone-Order (100% outsourced to validated TPSP). SAQ A-EP = E-commerce ONLY!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 578
  },
  {
    "id": 7,
    "question": "A veterinary clinic uses an isolated Windows PC dedicated solely to accessing its payment processor's web-based Virtual Terminal. To save typing time when walk-in pet owners pay at the desk, the clinic plugs a USB magnetic-stripe card-swipe reader into the PC's USB port so card numbers populate the browser box automatically. Remains the clinic eligible for SAQ C-VT?",
    "options": [
      "Yes, plugging a USB swipe dongle into a browser Virtual Terminal PC preserves SAQ C-VT eligibility provided no files are saved.",
      "No, attaching a USB card reader converts the veterinary clinic into a Level 1 Third-Party Service Provider.",
      "Yes, USB swipe readers upgrade the workstation from SAQ C-VT to the even shorter SAQ A questionnaire.",
      "No, SAQ C-VT strictly requires manual entry of one transaction at a time via a keyboard and explicitly disqualifies systems with any attached card reader hardware."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Read the SAQ C-VT eligibility rules carefully: SAQ C-VT requires that transactions are entered manually one at a time via a keyboard into an internet-based virtual terminal solution provided by a validated TPSP, and explicitly states that the computer system does NOT have hardware attached to read card data (such as magnetic-stripe readers or PIN pads)—attaching hardware card readers disqualifies SAQ C-VT (moving the merchant to SAQ C if a validated POS/POI architecture on an isolated segment, or SAQ D)!",
    "tip": "SAQ C-VT = Keyboard ONLY! The moment you plug a USB swipe/chip card reader into that Virtual Terminal PC, you are DISQUALIFIED from SAQ C-VT!",
    "v4_ref": "PCI DSS v4.0.1 SAQ C-VT Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ C-VT",
      "Attached Card Reader Trap"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ C-VT Eligibility Criteria",
    "whyCorrect": "Read the SAQ C-VT eligibility rules carefully: SAQ C-VT requires that transactions are entered manually one at a time via a keyboard into an internet-based virtual terminal solution provided by a validated TPSP, and explicitly states that the computer system does NOT have hardware attached to read card data (such as magnetic-stripe readers or PIN pads)—attaching hardware card readers disqualifies SAQ C-VT (moving the merchant to SAQ C if a validated POS/POI architecture on an isolated segment, or SAQ D)!",
    "optionReasons": [
      "Attaching any card-reading hardware (such as a USB magstripe wedge) immediately violates SAQ C-VT's explicit 'keyboard-only, no attached card reader' eligibility rule.",
      "Accepting cards for clinic fees keeps the clinic a Merchant rather than a Service Provider, though it loses SAQ C-VT eligibility.",
      "SAQ A applies only to card-not-present fully outsourced channels, never face-to-face USB card swipes.",
      "Correct: SAQ C-VT is strictly for manual single-transaction keyboard entry into a browser Virtual Terminal with NO attached hardware card readers."
    ],
    "memoryTip": "SAQ C-VT = Keyboard ONLY! The moment you plug a USB swipe/chip card reader into that Virtual Terminal PC, you are DISQUALIFIED from SAQ C-VT!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 579
  },
  {
    "id": 8,
    "question": "A bakery replaces its standalone IP card terminal with a PC-based electronic point-of-sale (EPOS) till running commercial checkout software linked to a tethered USB PIN pad on a segmented store payment VLAN (with zero electronic CHD storage). How does its SAQ eligibility change?",
    "options": [
      "It moves from SAQ B-IP to SAQ C, because SAQ B-IP only allows standalone PTS-approved POI terminals not connected to other merchant computer systems.",
      "It remains on SAQ B-IP because the store payment VLAN is still segmented from back-office computers.",
      "It moves from SAQ B-IP to SAQ A-EP because commercial EPOS software communicates over TCP/IP sockets.",
      "It moves automatically to SAQ P2PE regardless of whether the EPOS vendor appears on the PCI SSC website."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "SAQ B-IP requires standalone PTS-approved POI devices that are NOT connected to any other systems within the merchant environment (relying purely on the PTS device communicating straight over IP to the processor). Once a card reader is connected to a computer/till running payment application software (EPOS) on an isolated network with no electronic CHD storage, the merchant falls under SAQ C.",
    "tip": "SAQ B-IP vs SAQ C in 6 words: Standalone IP terminal = B-IP; Computer/POS software + reader = C!",
    "v4_ref": "PCI DSS v4.0.1 SAQ B-IP & SAQ C Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B-IP vs SAQ C",
      "POS Integration"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ B-IP & SAQ C Instructions and Guidelines",
    "whyCorrect": "SAQ B-IP requires standalone PTS-approved POI devices that are NOT connected to any other systems within the merchant environment (relying purely on the PTS device communicating straight over IP to the processor). Once a card reader is connected to a computer/till running payment application software (EPOS) on an isolated network with no electronic CHD storage, the merchant falls under SAQ C.",
    "optionReasons": [
      "Correct: Standalone IP POI terminal alone = SAQ B-IP; payment application software on a computer/EPOS till on an isolated network with no electronic CHD storage = SAQ C.",
      "Connecting the card reader to a PC/EPOS till violates SAQ B-IP's 'standalone POI device not connected to any other systems' rule.",
      "SAQ A-EP is strictly for e-commerce websites, never brick-and-mortar EPOS tills.",
      "SAQ P2PE applies only when using an officially PCI SSC–listed validated hardware P2PE solution."
    ],
    "memoryTip": "SAQ B-IP vs SAQ C in 6 words: Standalone IP terminal = B-IP; Computer/POS software + reader = C!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 580
  },
  {
    "id": 9,
    "question": "Under PCI DSS v4.0.1 SAQ A (Revision 1), an e-commerce merchant embeds a validated payment service provider's hosted iframe on its own webpage rather than using a full HTTP URL redirect. What specific e-commerce eligibility criterion must the merchant confirm to use SAQ A?",
    "options": [
      "That the merchant conducts semi-annual internal network penetration testing across its corporate employee laptops.",
      "That the merchant has confirmed its site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s).",
      "That the merchant retains encrypted CVV2 codes inside an external cloud key-management service for chargeback defence.",
      "That the merchant operates its own on-premises Hardware Security Module validated under PCI PTS HSM."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "In PCI DSS v4.0.1 SAQ A (Revision 1), for e-commerce merchants embedding third-party payment forms/iframes on their webpage, PCI SSC replaced standalone 6.4.3/11.6.1 line-item questions inside SAQ A with a mandatory SAQ A eligibility criterion: 'The merchant has confirmed that their site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)'—satisfied either by deploying script/tamper protections on the parent page or obtaining confirmation from the PCI-compliant TPSP that its embedded solution protects against script attacks when implemented per TPSP instructions.",
    "tip": "Know the v4.0.1 SAQ A (r1) update: Embedded iframe merchants must confirm in SAQ A Eligibility Criteria that their site is not susceptible to script attacks affecting their e-commerce system!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A (Revision 1) Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A v4.0.1",
      "Script Eligibility Criterion"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ A (Revision 1) Eligibility Criteria",
    "whyCorrect": "In PCI DSS v4.0.1 SAQ A (Revision 1), for e-commerce merchants embedding third-party payment forms/iframes on their webpage, PCI SSC replaced standalone 6.4.3/11.6.1 line-item questions inside SAQ A with a mandatory SAQ A eligibility criterion: 'The merchant has confirmed that their site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)'—satisfied either by deploying script/tamper protections on the parent page or obtaining confirmation from the PCI-compliant TPSP that its embedded solution protects against script attacks when implemented per TPSP instructions.",
    "optionReasons": [
      "SAQ A merchants do not perform internal network penetration testing (Req 11.4).",
      "Correct: Under PCI DSS v4.0.1 SAQ A (r1), e-commerce merchants using embedded payment forms/iframes must confirm as an eligibility condition that their site is not susceptible to script attacks affecting the e-commerce system.",
      "Storing CVV2 post-authorisation is strictly prohibited everywhere in PCI DSS, and electronic CHD storage disqualifies SAQ A.",
      "SAQ A merchants completely outsource account data functions and do not operate payment HSMs."
    ],
    "memoryTip": "Know the v4.0.1 SAQ A (r1) update: Embedded iframe merchants must confirm in SAQ A Eligibility Criteria that their site is not susceptible to script attacks affecting their e-commerce system!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 581
  },
  {
    "id": 10,
    "question": "An online electronics shop serves its own HTML checkout webpage where shoppers type their card number into `<input>` fields rendered directly by the merchant's HTML page; when the shopper clicks 'Pay', client-side JavaScript posts those fields straight from the browser to the payment processor's API (Direct Post). Why is this merchant INELIGIBLE for SAQ A and required to use SAQ A-EP (or SAQ D)?",
    "options": [
      "Because JavaScript is classified by PCI DSS as an insecure legacy protocol equivalent to unencrypted Telnet.",
      "Because Direct Post APIs automatically write unencrypted Magnetic Stripe Track 1 strings into browser cookies.",
      "Because the card-entry form elements originate from the merchant's own web server rather than being 100% hosted/delivered inside a validated TPSP's page or iframe—meaning a compromise of the merchant's web server could directly intercept typed card data.",
      "Because e-commerce shops selling consumer electronics are barred by payment brands from using any SAQ."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "To qualify for SAQ A, the entire payment form/elements collecting cardholder data must originate directly from a PCI DSS–validated TPSP (via full redirect to a TPSP-hosted page or an entirely TPSP-served embedded iframe). When the merchant's own web server serves the checkout HTML `<input>` fields or Direct Post JavaScript that captures/posts card digits, the merchant's web server directly impacts the security of the payment transaction—requiring SAQ A-EP (if all other A-EP rules are met) or SAQ D.",
    "tip": "SAQ A vs A-EP litmus test: Who serves the HTML `<input>` box where card numbers are typed? Validated TPSP (redirect or TPSP iframe) = SAQ A; Merchant's own web server (Direct Post / JS form) = SAQ A-EP!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A & SAQ A-EP Instructions",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A vs SAQ A-EP",
      "Direct Post / JS API"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ A & SAQ A-EP Instructions",
    "whyCorrect": "To qualify for SAQ A, the entire payment form/elements collecting cardholder data must originate directly from a PCI DSS–validated TPSP (via full redirect to a TPSP-hosted page or an entirely TPSP-served embedded iframe). When the merchant's own web server serves the checkout HTML `<input>` fields or Direct Post JavaScript that captures/posts card digits, the merchant's web server directly impacts the security of the payment transaction—requiring SAQ A-EP (if all other A-EP rules are met) or SAQ D.",
    "optionReasons": [
      "JavaScript is standard web technology governed by Req 6.4.3, not prohibited like Telnet.",
      "Direct Post sends HTTPS POST fields rather than magnetic-stripe track cookies.",
      "Correct: Serving the card-entry HTML/Direct Post form from the merchant's own web server disqualifies SAQ A and requires SAQ A-EP (provided zero CHD hits the merchant server and no electronic CHD is stored).",
      "Merchant retail sector does not dictate SAQ type; payment architecture and data flow dictate SAQ eligibility."
    ],
    "memoryTip": "SAQ A vs A-EP litmus test: Who serves the HTML `<input>` box where card numbers are typed? Validated TPSP (redirect or TPSP iframe) = SAQ A; Merchant's own web server (Direct Post / JS form) = SAQ A-EP!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 582
  },
  {
    "id": 11,
    "question": "A boutique hotel accepts payments through two channels: (1) an e-commerce booking website using a full URL redirect to a validated PSP (which alone matches SAQ A), and (2) front-desk reception PCs running integrated property-management POS software connected to card readers on an unsegmented hotel LAN shared with guest-services computers (though storing no electronic PANs). Which SAQ must the hotel complete if reporting as a single merchant entity?",
    "options": [
      "SAQ A, because online bookings represent seventy percent of the hotel's annual room revenue.",
      "SAQ P2PE, because the website redirect uses HTTPS TLS 1.3 transport encryption.",
      "SAQ B-IP, because hotel reception card readers communicate over Ethernet cables.",
      "SAQ D for Merchants, because the hotel combines multiple payment channels and its front-desk POS systems sit on an unsegmented network that fails SAQ C's strict isolation criteria."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "According to the PCI SSC SAQ Instructions and Guidelines, whenever a merchant environment combines multiple payment channels or fails to meet every single eligibility criterion of a shorter targeted SAQ (here, front-desk POS software sits on an unsegmented LAN AND mixes channels not covered by a single short SAQ), the merchant defaults to SAQ D for Merchants (unless the acquirer explicitly authorises separate per-channel assessments for completely isolated environments).",
    "tip": "SAQ Golden Fallback: Miss EVEN ONE eligibility bullet on a short SAQ (or mix channels under one assessment) -> straight to SAQ D for Merchants!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Merchants with Multiple Payment Channels)",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Multi-Channel Merchant",
      "Composite SAQ Rule"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Merchants with Multiple Payment Channels)",
    "whyCorrect": "According to the PCI SSC SAQ Instructions and Guidelines, whenever a merchant environment combines multiple payment channels or fails to meet every single eligibility criterion of a shorter targeted SAQ (here, front-desk POS software sits on an unsegmented LAN AND mixes channels not covered by a single short SAQ), the merchant defaults to SAQ D for Merchants (unless the acquirer explicitly authorises separate per-channel assessments for completely isolated environments).",
    "optionReasons": [
      "Revenue share never lets a merchant ignore a higher-exposure payment channel.",
      "Website TLS encryption has nothing to do with PCI-listed hardware P2PE terminal validation.",
      "SAQ B-IP requires standalone POI devices not connected to PCs/POS software AND isolated from other networks.",
      "Correct: Failing SAQ C's strict network-isolation requirement—and mixing channels outside a single short SAQ's scope—requires completing SAQ D for Merchants (unless the acquirer agrees to separate isolated channel reporting after segmentation)."
    ],
    "memoryTip": "SAQ Golden Fallback: Miss EVEN ONE eligibility bullet on a short SAQ (or mix channels under one assessment) -> straight to SAQ D for Merchants!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 583
  },
  {
    "id": 12,
    "question": "A small cloud-based payment gateway start-up processes 40,000 transactions per year (Level 2 Service Provider) and stores zero cardholder data on disk—merely forwarding encrypted API calls in memory to acquiring processors. Its acquirer permits self-assessment rather than a QSA ROC. Which SAQ must this service provider complete?",
    "options": [
      "SAQ D for Service Providers, because service providers are NEVER eligible for SAQs A, A-EP, B, B-IP, C, C-VT, or P2PE.",
      "SAQ A-EP, because the start-up never stores cardholder data on persistent disk drives.",
      "SAQ A, because transaction volume is below three hundred thousand transactions per year.",
      "SAQ D for Merchants, leaving all 'Additional Requirements for Service Providers Only' marked Not Applicable."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Notice the absolute PCI SSC rule: SAQs A, A-EP, B, B-IP, C, C-VT, and P2PE are strictly 'for Merchants ONLY'. Even if a service provider stores zero CHD on disk and processes low volumes, EVERY SAQ-eligible service provider must complete SAQ D for Service Providers (which includes the service-provider-specific requirements such as 3.6.1.1, 10.7.1, 11.4.6, 11.5.1.1, 12.4.1, 12.4.2, 12.5.2.1, 12.5.3, 12.9, and Appendix A1 if multi-tenant).",
    "tip": "Zero exceptions: Service Provider + SAQ = ALWAYS 'SAQ D for Service Providers' (never A, A-EP, B, B-IP, C, C-VT, P2PE, or SAQ D-Merchant)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Service Providers)",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Service Provider SAQ Rule",
      "SAQ D-SP"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Service Providers)",
    "whyCorrect": "Notice the absolute PCI SSC rule: SAQs A, A-EP, B, B-IP, C, C-VT, and P2PE are strictly 'for Merchants ONLY'. Even if a service provider stores zero CHD on disk and processes low volumes, EVERY SAQ-eligible service provider must complete SAQ D for Service Providers (which includes the service-provider-specific requirements such as 3.6.1.1, 10.7.1, 11.4.6, 11.5.1.1, 12.4.1, 12.4.2, 12.5.2.1, 12.5.3, 12.9, and Appendix A1 if multi-tenant).",
    "optionReasons": [
      "Correct: SAQ D for Service Providers is the ONLY Self-Assessment Questionnaire valid for service providers.",
      "SAQ A-EP is strictly reserved for e-commerce merchants—no service provider may ever use it.",
      "Low transaction volume may allow a Level 2 service provider to complete an SAQ instead of a ROC (per brand/acquirer rules), but that SAQ is ALWAYS SAQ D for Service Providers.",
      "Service providers must complete SAQ D for Service Providers (not SAQ D for Merchants) so all mandatory service-provider clauses are assessed."
    ],
    "memoryTip": "Zero exceptions: Service Provider + SAQ = ALWAYS 'SAQ D for Service Providers' (never A, A-EP, B, B-IP, C, C-VT, P2PE, or SAQ D-Merchant)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 584
  },
  {
    "id": 13,
    "question": "Which set of Merchant Self-Assessment Questionnaires explicitly includes quarterly external Approved Scanning Vendor (ASV) vulnerability scans (Requirement 11.3.2) for internet-facing in-scope IP addresses?",
    "options": [
      "Only SAQ D for Merchants; all shorter merchant SAQs are completely exempt from ASV scanning.",
      "SAQ A-EP, SAQ B-IP, SAQ C, and SAQ D.",
      "Exclusively SAQ B and SAQ P2PE, because analogue landlines and P2PE hardware vaults expose public web ports.",
      "SAQ C-VT and SAQ B only, while SAQ A-EP and SAQ C rely solely on annual self-signed firewall checklists."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "High-yield SAQ comparison fact for the PCIP exam: Quarterly ASV external scans (Req 11.3.2) ARE required in SAQ A-EP, SAQ B-IP (if public-facing/applicable IP perimeter), SAQ C, and SAQ D (for both Merchants and Service Providers)—whereas SAQ B (analogue phone line, no IP), SAQ C-VT (outbound browser virtual terminal only), SAQ P2PE, and standard SAQ A do not include Req 11.3.2 ASV scan line items.",
    "tip": "Which SAQs include quarterly ASV scans (Req 11.3.2)? Remember 'A-EP, B-IP, C, and D' (the IP-exposed merchant environments—NOT A, B, C-VT, or P2PE)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines & Requirement 11.3.2",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "ASV Scans in SAQs",
      "Which SAQs Require ASV"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines & Requirement 11.3.2",
    "whyCorrect": "High-yield SAQ comparison fact for the PCIP exam: Quarterly ASV external scans (Req 11.3.2) ARE required in SAQ A-EP, SAQ B-IP (if public-facing/applicable IP perimeter), SAQ C, and SAQ D (for both Merchants and Service Providers)—whereas SAQ B (analogue phone line, no IP), SAQ C-VT (outbound browser virtual terminal only), SAQ P2PE, and standard SAQ A do not include Req 11.3.2 ASV scan line items.",
    "optionReasons": [
      "Several shorter IP-connected SAQs—specifically SAQ A-EP, SAQ B-IP, and SAQ C—explicitly include Requirement 11.3.2 ASV scans!",
      "Correct: SAQ A-EP, SAQ B-IP, SAQ C, and SAQ D include Requirement 11.3.2 external ASV vulnerability scanning, whereas SAQ B, SAQ C-VT, and SAQ P2PE do not.",
      "SAQ B has zero IP connectivity and SAQ P2PE encrypts inside hardware terminals; neither includes ASV scanning.",
      "This reverses the actual rule: SAQ A-EP and SAQ C DO require quarterly ASV scans, while SAQ B and SAQ C-VT do not."
    ],
    "memoryTip": "Which SAQs include quarterly ASV scans (Req 11.3.2)? Remember 'A-EP, B-IP, C, and D' (the IP-exposed merchant environments—NOT A, B, C-VT, or P2PE)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 585
  },
  {
    "id": 14,
    "question": "A retail merchant purchases a PCI SSC–listed validated P2PE terminal solution, but skips following the vendor's P2PE Instruction Manual (PIM)—failing to track terminal serial numbers or verify courier tamper seals upon delivery. Can the merchant still attest compliance using SAQ P2PE?",
    "options": [
      "Yes, purchasing hardware listed on the PCI SSC website automatically guarantees SAQ P2PE eligibility regardless of merchant operational steps.",
      "Yes, provided the merchant's store managers reboot the terminals weekly to refresh the vendor's DUKPT keys.",
      "No, SAQ P2PE eligibility strictly requires the merchant to implement all controls in the solution's P2PE Instruction Manual (PIM); failing to follow the PIM disqualifies SAQ P2PE scope reduction.",
      "No, the merchant must instead complete SAQ A because P2PE terminals encrypt transactions before hitting the LAN."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Buying a listed P2PE terminal is only half of SAQ P2PE eligibility! Every validated P2PE solution comes with a mandatory P2PE Instruction Manual (PIM) governing chain-of-custody, device inventory, tamper-seal checks, and physical terminal inspection. SAQ P2PE explicitly requires the merchant to implement ALL controls in the PIM—otherwise P2PE scope reduction is invalid!",
    "tip": "SAQ P2PE requires TWO things: (1) PCI SSC–listed validated P2PE solution AND (2) strictly following the vendor's P2PE Instruction Manual (PIM)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ P2PE Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ P2PE",
      "PIM Compliance"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ P2PE Eligibility Criteria",
    "whyCorrect": "Buying a listed P2PE terminal is only half of SAQ P2PE eligibility! Every validated P2PE solution comes with a mandatory P2PE Instruction Manual (PIM) governing chain-of-custody, device inventory, tamper-seal checks, and physical terminal inspection. SAQ P2PE explicitly requires the merchant to implement ALL controls in the PIM—otherwise P2PE scope reduction is invalid!",
    "optionReasons": [
      "Hardware listing alone does not protect against pre-delivery tampering or rogue device substitution if the merchant ignores the PIM.",
      "Rebooting terminals cannot substitute for mandatory PIM chain-of-custody and physical device security controls.",
      "Correct: Adhering to the validated P2PE Instruction Manual (PIM) is a mandatory eligibility requirement (and core control section) of SAQ P2PE.",
      "SAQ A is strictly for card-not-present merchants; failing SAQ P2PE pushes a card-present retailer to SAQ B-IP, SAQ C, or SAQ D depending on architecture."
    ],
    "memoryTip": "SAQ P2PE requires TWO things: (1) PCI SSC–listed validated P2PE solution AND (2) strictly following the vendor's P2PE Instruction Manual (PIM)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 586
  },
  {
    "id": 15,
    "question": "What are the four standard response checkboxes available for individual requirement testing rows inside a PCI DSS v4.0.1 Self-Assessment Questionnaire (SAQ)?",
    "options": [
      "Yes, Yes with Customised Approach, Waived by Acquirer, and Deferred to Next Year.",
      "Pass, Pass with Customised Approach Matrix, Fail with Grace Period, and Exempt.",
      "Compliant, Partially Compliant, Risk Accepted by CFO, and Outsourced to Cloud.",
      "In Place, In Place with CCW, Not Applicable, and Not in Place."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "In PCI DSS v4.0/v4.0.1, SAQ response columns were updated from the legacy v3.2.1 ('Yes', 'Yes with CCW', 'No', 'N/A') to align cleanly with ROC terminology: 'In Place', 'In Place with CCW' (Compensating Control Worksheet completed in Appendix C), 'Not Applicable' (requires documented justification), and 'Not in Place' (with 'Not Tested' appearing only in SAQ D for rare acquirer-directed partial assessments—and never 'Customised Approach', which is barred on SAQs!).",
    "tip": "Know the v4.0.1 SAQ column rename: 'Yes / No' became 'In Place / In Place with CCW / Not Applicable / Not in Place'—and NEVER 'Customised Approach' on an SAQ!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Completing the Self-Assessment Questionnaire)",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ Responses",
      "v4.0.1 Response Options"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines (Completing the Self-Assessment Questionnaire)",
    "whyCorrect": "In PCI DSS v4.0/v4.0.1, SAQ response columns were updated from the legacy v3.2.1 ('Yes', 'Yes with CCW', 'No', 'N/A') to align cleanly with ROC terminology: 'In Place', 'In Place with CCW' (Compensating Control Worksheet completed in Appendix C), 'Not Applicable' (requires documented justification), and 'Not in Place' (with 'Not Tested' appearing only in SAQ D for rare acquirer-directed partial assessments—and never 'Customised Approach', which is barred on SAQs!).",
    "optionReasons": [
      "The Customised Approach is strictly prohibited on all SAQs, and there are no 'Waived' or 'Deferred' SAQ columns.",
      "Customised Approach Matrices apply only to ROCs, never SAQs.",
      "'Risk Accepted by CFO' is never a valid PCI DSS assessment response.",
      "Correct: PCI DSS v4.0.1 SAQs use 'In Place', 'In Place with CCW', 'Not Applicable', and 'Not in Place' (plus 'Not Tested' only in SAQ D when specifically directed)."
    ],
    "memoryTip": "Know the v4.0.1 SAQ column rename: 'Yes / No' became 'In Place / In Place with CCW / Not Applicable / Not in Place'—and NEVER 'Customised Approach' on an SAQ!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 587
  },
  {
    "id": 16,
    "question": "A travelling plumber uses a personal smartphone that also runs personal social-media apps, text messaging, and open public Wi-Fi connections to log into a payment gateway's web browser Virtual Terminal and type customer card numbers at job sites. Can the plumber validate using SAQ C-VT?",
    "options": [
      "No, SAQ C-VT requires a single-use, isolated computer terminal dedicated to Virtual Terminal entry on a controlled network—not a general-purpose mobile phone running untrusted consumer apps.",
      "Yes, SAQ C-VT covers any browser-based Virtual Terminal login from any consumer smartphone or tablet.",
      "Yes, provided the plumber clears the mobile Safari browser history at the end of every working Friday.",
      "No, the plumber must instead complete SAQ B because mobile cellular signals emulate analogue telephone lines."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "SAQ C-VT eligibility strictly requires that the Virtual Terminal runs on an isolated computing system situated in a single controlled environment (not shared with general-purpose untrusted mobile apps or unsegmented networks) and dedicated to processing single keyboard-entered transactions. Using a multi-purpose personal smartphone disqualifies SAQ C-VT (unless using a PCI-validated MPoC/P2PE mobile solution under its respective rules, or else SAQ D).",
    "tip": "SAQ C-VT requires an ISOLATED, dedicated workstation + keyboard only + no card reader + no electronic CHD storage.",
    "v4_ref": "PCI DSS v4.0.1 SAQ C-VT Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ C-VT",
      "Mobile Tablet Trap"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ C-VT Instructions and Guidelines",
    "whyCorrect": "SAQ C-VT eligibility strictly requires that the Virtual Terminal runs on an isolated computing system situated in a single controlled environment (not shared with general-purpose untrusted mobile apps or unsegmented networks) and dedicated to processing single keyboard-entered transactions. Using a multi-purpose personal smartphone disqualifies SAQ C-VT (unless using a PCI-validated MPoC/P2PE mobile solution under its respective rules, or else SAQ D).",
    "optionReasons": [
      "Correct: Multi-purpose personal smartphones running arbitrary consumer apps fail SAQ C-VT's strict dedicated/isolated workstation eligibility criteria.",
      "SAQ C-VT explicitly requires an isolated computer system rather than an unsegmented, multi-purpose personal mobile phone.",
      "Clearing browser history does not isolate the device from mobile malware or keylogging apps.",
      "Cellular IP data connections are open public IP networks, never analogue PSTN dial-up landlines under SAQ B."
    ],
    "memoryTip": "SAQ C-VT requires an ISOLATED, dedicated workstation + keyboard only + no card reader + no electronic CHD storage.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 588
  },
  {
    "id": 17,
    "question": "When an eligible Level 3 merchant completes a Self-Assessment Questionnaire (such as SAQ A or SAQ C) without hiring an external QSA, must an Attestation of Compliance (AOC) still be completed and signed?",
    "options": [
      "No, an Attestation of Compliance is produced exclusively when a Qualified Security Assessor conducts an on-site ROC.",
      "Yes, every SAQ includes its own matching SAQ Attestation of Compliance that must be completed and signed by a duly authorised executive officer of the merchant.",
      "No, merchants completing short SAQs simply email raw yes/no spreadsheet rows to the PCI Security Standards Council.",
      "Yes, but the SAQ AOC must be countersigned by a PCI Forensic Investigator before an acquirer can accept it."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Every official PCI SSC Self-Assessment Questionnaire package includes two parts that go together: the SAQ itself AND the corresponding SAQ Attestation of Compliance (AOC). Even when self-assessing without a QSA or ISA, an authorised executive officer of the merchant must sign the AOC formally attesting the truthfulness and accuracy of the self-assessment, and submit it to the requesting acquirer (never to the PCI SSC!).",
    "tip": "Remember: BOTH a ROC and an SAQ require a signed AOC—and reports go to your ACQUIRER (or requesting payment brand), NEVER to the PCI SSC!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ AOC Accompaniment",
      "Who Signs SAQ AOC"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "whyCorrect": "Every official PCI SSC Self-Assessment Questionnaire package includes two parts that go together: the SAQ itself AND the corresponding SAQ Attestation of Compliance (AOC). Even when self-assessing without a QSA or ISA, an authorised executive officer of the merchant must sign the AOC formally attesting the truthfulness and accuracy of the self-assessment, and submit it to the requesting acquirer (never to the PCI SSC!).",
    "optionReasons": [
      "An AOC accompanies BOTH a ROC (ROC AOC) and every SAQ (SAQ-specific AOC).",
      "Correct: Every SAQ must be accompanied by its completed, executive-signed SAQ Attestation of Compliance when submitted to the acquirer.",
      "Completed SAQs and AOCs are submitted to the merchant's acquiring bank (or payment brand if requested), never to the PCI SSC.",
      "PFIs investigate confirmed or suspected card data breaches; they do not sign routine SAQ AOCs."
    ],
    "memoryTip": "Remember: BOTH a ROC and an SAQ require a signed AOC—and reports go to your ACQUIRER (or requesting payment brand), NEVER to the PCI SSC!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 589
  },
  {
    "id": 18,
    "question": "A dry-cleaning shop disconnects its traditional copper PSTN landline to save telecom costs and plugs its old dial-out card terminal's RJ11 phone cord into a VoIP Analogue Telephone Adapter (ATA) connected to the shop's broadband Internet router. Remains the shop eligible for SAQ B?",
    "options": [
      "Yes, because the terminal itself still uses an RJ11 telephone plug rather than an RJ45 Ethernet cable.",
      "Yes, VoIP Analogue Telephone Adapters are certified by the PCI SSC as passive copper wire extensions.",
      "No, SAQ B strictly requires analogue telephone dial-out connections with NO network or Internet connectivity; routing dial-out tones over an IP broadband router/VoIP adapter disqualifies SAQ B.",
      "No, the shop becomes automatically eligible for SAQ A because broadband routers outsource packet switching to the ISP."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Classic Pearson VUE scenario! SAQ B explicitly requires that standalone dial-out terminals communicate exclusively over an analogue telephone network and are NOT connected to any IP network or the Internet. Plugging a dial-up terminal into a VoIP converter over the shop's IP broadband router transmits packetised card data across an IP network/Internet—disqualifying SAQ B!",
    "tip": "Watch out for the VoIP ATA trap on SAQ B: Dial-up terminal plugged into a VoIP box on broadband = IP network traffic -> NOT eligible for SAQ B!",
    "v4_ref": "PCI DSS v4.0.1 SAQ B Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B",
      "VoIP Adapter Disqualification"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ B Eligibility Criteria",
    "whyCorrect": "Classic Pearson VUE scenario! SAQ B explicitly requires that standalone dial-out terminals communicate exclusively over an analogue telephone network and are NOT connected to any IP network or the Internet. Plugging a dial-up terminal into a VoIP converter over the shop's IP broadband router transmits packetised card data across an IP network/Internet—disqualifying SAQ B!",
    "optionReasons": [
      "The physical RJ11 plug on the terminal does not matter once an ATA converts the signal into IP packets traversing the shop's broadband network.",
      "PCI SSC does not treat VoIP adapters as analogue PSTN lines; VoIP traffic is IP network transmission.",
      "Correct: Routing a dial-out terminal through a VoIP adapter over IP/Internet violates SAQ B's strict 'no IP/Internet connection' eligibility rule.",
      "SAQ A is strictly for card-not-present merchants, never card-present countertop terminals."
    ],
    "memoryTip": "Watch out for the VoIP ATA trap on SAQ B: Dial-up terminal plugged into a VoIP box on broadband = IP network traffic -> NOT eligible for SAQ B!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 590
  },
  {
    "id": 19,
    "question": "An e-commerce merchant redirects all shoppers to a third-party hosted checkout provider. During its annual SAQ A review, the merchant discovers that the checkout provider's PCI DSS AOC expired eight months ago and the provider failed its most recent assessment. Can the merchant sign a Compliant SAQ A?",
    "options": [
      "Yes, because the merchant's own web server still never touches Primary Account Numbers directly.",
      "No, unless the merchant switches from SAQ A to SAQ B while keeping the same non-compliant e-commerce gateway.",
      "Yes, provided the merchant adds a browser pop-up warning shoppers that the checkout gateway's AOC lapsed.",
      "No, SAQ A explicitly requires that all outsourced account data functions are performed exclusively by PCI DSS–compliant TPSPs."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "A core eligibility condition of SAQ A (and Requirement 12.8.4 included inside SAQ A!) is that every third-party service provider handling the merchant's outsourced account data functions is validated as PCI DSS compliant. If the TPSP handling card capture/processing is non-compliant, the merchant fails both SAQ A eligibility and Requirement 12.8.4, and cannot sign a Compliant AOC.",
    "tip": "SAQ A isn't 'set and forget': Requirement 12.8 (written agreements + annual check of TPSP PCI DSS compliance) IS inside SAQ A!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A Eligibility Criteria & Requirement 12.8.4",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A",
      "TPSP PCI Compliance Expiry"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ A Eligibility Criteria & Requirement 12.8.4",
    "whyCorrect": "A core eligibility condition of SAQ A (and Requirement 12.8.4 included inside SAQ A!) is that every third-party service provider handling the merchant's outsourced account data functions is validated as PCI DSS compliant. If the TPSP handling card capture/processing is non-compliant, the merchant fails both SAQ A eligibility and Requirement 12.8.4, and cannot sign a Compliant AOC.",
    "optionReasons": [
      "Outsourcing card handling only satisfies SAQ A when the third-party provider is actually PCI DSS compliant!",
      "SAQ B is for card-present dial-up terminals and has nothing to do with e-commerce.",
      "Customer warnings never cure using a non-compliant payment service provider.",
      "Correct: SAQ A mandates that all account data functions be outsourced exclusively to PCI DSS–validated TPSPs and includes Requirement 12.8.4 annual TPSP compliance monitoring."
    ],
    "memoryTip": "SAQ A isn't 'set and forget': Requirement 12.8 (written agreements + annual check of TPSP PCI DSS compliance) IS inside SAQ A!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 591
  },
  {
    "id": 20,
    "question": "Even though an SAQ A merchant completely outsources electronic card handling to a validated third party, which PCI DSS requirement areas still appear inside SAQ A (Revision 1)?",
    "options": [
      "Selected controls from Requirement 2 (secure configurations/vendor defaults), Requirement 8, Requirement 9, and Requirement 12.",
      "Zero requirements; SAQ A consists solely of a one-page executive signature sheet with no technical or policy questions.",
      "Only Requirement 3 HSM cryptographic key-ceremony controls and Requirement 11.4 internal network penetration testing.",
      "All 300+ PCI DSS v4.0.1 testing procedures identical word-for-word to SAQ D for Service Providers."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Even in SAQ A—the shortest merchant questionnaire—merchants still have crucial responsibilities! SAQ A (r1) includes selected controls covering changing vendor defaults on systems managing redirects/iframes (Req 2), strong authentication/passwords on accounts controlling web redirects/TPSP portals (Req 8), physical media protection/destruction if paper receipts/forms exist (Req 9), and TPSP agreements/annual compliance monitoring plus an incident response plan (Req 12.8 & 12.10.1).",
    "tip": "Even in SAQ A, you STILL must secure web servers/accounts controlling the redirect/iframe (Reqs 2 & 8), lock/shred any paper CHD (Req 9), monitor TPSPs (Req 12.8), and keep an Incident Response Plan (Req 12.10)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A (Revision 1)",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A Contents",
      "Which Requirements Are in SAQ A"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ A (Revision 1)",
    "whyCorrect": "Even in SAQ A—the shortest merchant questionnaire—merchants still have crucial responsibilities! SAQ A (r1) includes selected controls covering changing vendor defaults on systems managing redirects/iframes (Req 2), strong authentication/passwords on accounts controlling web redirects/TPSP portals (Req 8), physical media protection/destruction if paper receipts/forms exist (Req 9), and TPSP agreements/annual compliance monitoring plus an incident response plan (Req 12.8 & 12.10.1).",
    "optionReasons": [
      "Correct: SAQ A tests targeted controls across Req 2 (defaults), Req 8 (authentication on redirect/web systems), Req 9 (paper media, if applicable), and Req 12 (TPSP management & incident response).",
      "SAQ A is short (~20–30 questions), not zero questions—merchants must still secure redirect control systems, paper media (if any), TPSP management, and incident response.",
      "SAQ A merchants store no electronic PANs (no HSM key ceremonies) and do not perform internal penetration tests.",
      "Containing all requirements is the definition of SAQ D, whereas SAQ A contains only the small subset relevant to fully outsourced card-not-present merchants."
    ],
    "memoryTip": "Even in SAQ A, you STILL must secure web servers/accounts controlling the redirect/iframe (Reqs 2 & 8), lock/shred any paper CHD (Req 9), monitor TPSPs (Req 12.8), and keep an Incident Response Plan (Req 12.10)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 592
  },
  {
    "id": 21,
    "question": "A boutique café runs validated POS payment software on a dedicated iPad connected via WPA3-Enterprise Wi-Fi to an isolated payment wireless LAN (strictly firewalled from guest Wi-Fi and back-office devices), with no electronic CHD storage on premises. Can an isolated wireless POS segment qualify for SAQ C?",
    "options": [
      "No, any use of Wi-Fi inside a retail store automatically forces every merchant into SAQ D regardless of WPA3 or segmentation.",
      "Yes, SAQ C permits wireless payment application networks provided the wireless environment is isolated to a single payment segment, strongly secured, and stores zero electronic CHD.",
      "No, wireless POS tablets must always be reported on SAQ B because radio waves travel through open air like telephone tones.",
      "Yes, and using Wi-Fi exempts the café from quarterly external ASV scans and wireless security controls in SAQ C."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Unlike legacy misconceptions, SAQ C does NOT forbid wireless networking—in fact, SAQ C explicitly includes wireless security questions (such as Requirement 1.3.3 firewalling wireless, Requirement 2.3 changing wireless vendor defaults, Requirement 4.2.1.2 strong wireless encryption, and Requirement 11.2.1 rogue wireless checks) specifically for merchants whose isolated POS payment segment uses secure Wi-Fi without storing electronic CHD!",
    "tip": "SAQ C DOES allow Wi-Fi on an isolated POS segment (with zero electronic CHD storage)—which is why SAQ C includes wireless defaults (2.3), strong WPA2/3 crypto (4.2.1.2), and rogue-AP scan (11.2.1) questions!",
    "v4_ref": "PCI DSS v4.0.1 SAQ C Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ C",
      "Wireless Store LAN"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ C Eligibility Criteria",
    "whyCorrect": "Unlike legacy misconceptions, SAQ C does NOT forbid wireless networking—in fact, SAQ C explicitly includes wireless security questions (such as Requirement 1.3.3 firewalling wireless, Requirement 2.3 changing wireless vendor defaults, Requirement 4.2.1.2 strong wireless encryption, and Requirement 11.2.1 rogue wireless checks) specifically for merchants whose isolated POS payment segment uses secure Wi-Fi without storing electronic CHD!",
    "optionReasons": [
      "Properly segmented and encrypted wireless POS segments are explicitly accommodated inside SAQ C (which contains dedicated wireless security rows).",
      "Correct: SAQ C allows wireless connectivity for an isolated POS payment application environment with zero electronic CHD storage, and tests wireless hardening, WPA2/WPA3 encryption, and rogue-AP scanning.",
      "SAQ B applies exclusively to imprint machines and analogue telephone dial-out terminals with zero IP/Wi-Fi networking.",
      "Using Wi-Fi never exempts an SAQ C merchant from ASV scans (Req 11.3.2) or SAQ C's mandatory wireless controls!"
    ],
    "memoryTip": "SAQ C DOES allow Wi-Fi on an isolated POS segment (with zero electronic CHD storage)—which is why SAQ C includes wireless defaults (2.3), strong WPA2/3 crypto (4.2.1.2), and rogue-AP scan (11.2.1) questions!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 593
  },
  {
    "id": 22,
    "question": "A restaurant uses standalone PTS-approved IP card terminals. To automate tip reconciliation, the manager configures an office Windows PC on the same LAN to query transaction logs directly from the card terminals over TCP port 8443 every evening. How does this affect SAQ B-IP eligibility?",
    "options": [
      "It preserves SAQ B-IP eligibility because the office PC only downloads tip totals rather than raw PIN blocks.",
      "It upgrades the restaurant to SAQ A because reconciliation queries run automatically after closing hours.",
      "It disqualifies the restaurant from SAQ B-IP, because SAQ B-IP strictly requires that standalone POI terminals are NOT connected to any other systems within the merchant environment.",
      "It preserves SAQ B-IP eligibility provided the restaurant disables Windows File Explorer on the office PC."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "SAQ B-IP's most tested eligibility condition is that the PTS-approved POI devices are standalone and 'are not connected to any other systems within your environment' (communicating solely via IP out to the payment processor). Allowing a back-office PC on the merchant LAN to connect directly to the terminals breaks standalone isolation and disqualifies SAQ B-IP!",
    "tip": "SAQ B-IP = Truly STANDALONE! The IP terminal talks ONLY to the payment processor via the router/firewall—never to an office PC or till!",
    "v4_ref": "PCI DSS v4.0.1 SAQ B-IP Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B-IP",
      "Cloud Back-Office Poll Trap"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ B-IP Eligibility Criteria",
    "whyCorrect": "SAQ B-IP's most tested eligibility condition is that the PTS-approved POI devices are standalone and 'are not connected to any other systems within your environment' (communicating solely via IP out to the payment processor). Allowing a back-office PC on the merchant LAN to connect directly to the terminals breaks standalone isolation and disqualifies SAQ B-IP!",
    "optionReasons": [
      "Any direct network connection between a merchant PC and the POI terminals breaks SAQ B-IP's strict 'not connected to any other merchant systems' rule.",
      "SAQ A is strictly for card-not-present merchants.",
      "Correct: Connecting an office PC directly to the IP card terminals violates SAQ B-IP standalone isolation, moving the merchant to SAQ C (if a segmented payment system) or SAQ D.",
      "Disabling Windows File Explorer does not sever network connectivity to the POI terminals."
    ],
    "memoryTip": "SAQ B-IP = Truly STANDALONE! The IP terminal talks ONLY to the payment processor via the router/firewall—never to an office PC or till!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 594
  },
  {
    "id": 23,
    "question": "Who holds final authority to confirm whether a merchant is permitted to validate PCI DSS compliance via a specific Self-Assessment Questionnaire (SAQ) rather than an on-site Report on Compliance (ROC)?",
    "options": [
      "The PCI Security Standards Council helpdesk, which issues formal SAQ eligibility certificates to merchants.",
      "The merchant's external Approved Scanning Vendor upon issuing four consecutive passing quarterly scan reports.",
      "Any employee holding a Payment Card Industry Professional (PCIP) credential inside the merchant's finance team.",
      "The merchant's acquiring bank, which define validation tiers and must agree that the merchant qualifies for self-assessment and the chosen SAQ type."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Throughout the PCI SSC SAQ Instructions and Guidelines, PCI SSC stresses that acquirers and payment brands determine whether an entity is eligible to self-assess (versus requiring a ROC) and which specific SAQ is acceptable—merchants should always consult their acquirer when in doubt.",
    "tip": "When an exam question asks 'Who confirms if a merchant can use an SAQ (or which SAQ is acceptable)?' -> ALWAYS the Acquirer / Payment Brand (never PCI SSC)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Who Determines SAQ Eligibility",
      "Acquirer Final Say"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "whyCorrect": "Throughout the PCI SSC SAQ Instructions and Guidelines, PCI SSC stresses that acquirers and payment brands determine whether an entity is eligible to self-assess (versus requiring a ROC) and which specific SAQ is acceptable—merchants should always consult their acquirer when in doubt.",
    "optionReasons": [
      "The PCI SSC publishes the SAQ templates and eligibility guidelines, but never approves or certifies individual merchants' SAQ choices.",
      "ASVs validate quarterly external IP vulnerability scans (Req 11.3.2), not overall merchant SAQ eligibility.",
      "A PCIP can advise their employer on SAQ criteria, but has zero regulatory authority to grant SAQ eligibility.",
      "Correct: Acquirers and payment card brands hold final authority over whether a merchant may self-assess and which SAQ applies."
    ],
    "memoryTip": "When an exam question asks 'Who confirms if a merchant can use an SAQ (or which SAQ is acceptable)?' -> ALWAYS the Acquirer / Payment Brand (never PCI SSC)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 595
  },
  {
    "id": 24,
    "question": "Compare Compensating Controls (Appendix B/C) and the Customised Approach (Appendix D/E) for an eligible merchant completing SAQ D for Merchants: which is permitted on an SAQ?",
    "options": [
      "Compensating Controls ARE permitted on SAQs where a legitimate technical/business constraint exists, whereas the Customised Approach is strictly PROHIBITED on all SAQs.",
      "Neither Compensating Controls nor the Customised Approach may ever be used on any Self-Assessment Questionnaire.",
      "The Customised Approach IS permitted on SAQ D for Merchants, whereas Compensating Controls are restricted to QSA ROCs.",
      "Both Compensating Controls and the Customised Approach are freely permitted on all eight merchant SAQs."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "Crucial PCIP distinction! Every SAQ includes an 'In Place with CCW' response column and Appendix C (Compensating Controls Worksheet) so self-assessing entities with a genuine technical or documented business constraint can document a valid compensating control (subject to acquirer acceptance). By contrast, the PCI DSS v4.0.1 Customised Approach is strictly prohibited across ALL SAQs (including SAQ D) and requires a formal ROC!",
    "tip": "Super high-yield distinction: On an SAQ -> Compensating Controls (CCW) = ALLOWED (with constraint + Appendix C); Customised Approach = STRICTLY FORBIDDEN!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines & Appendix C",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Compensating Controls on SAQ",
      "CCW vs Customised"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines & Appendix C",
    "whyCorrect": "Crucial PCIP distinction! Every SAQ includes an 'In Place with CCW' response column and Appendix C (Compensating Controls Worksheet) so self-assessing entities with a genuine technical or documented business constraint can document a valid compensating control (subject to acquirer acceptance). By contrast, the PCI DSS v4.0.1 Customised Approach is strictly prohibited across ALL SAQs (including SAQ D) and requires a formal ROC!",
    "optionReasons": [
      "Correct: Compensating Controls ('In Place with CCW' + Appendix C worksheet) are permitted on SAQs, whereas the Customised Approach is strictly prohibited on all SAQs.",
      "Compensating controls ('In Place with CCW') have always been—and remain in v4.0.1—available on SAQs when Appendix B/C criteria are met.",
      "This reverses the rule: Customised Approach is ROC-only, whereas Compensating Controls are permitted on both ROCs and SAQs.",
      "The Customised Approach is never allowed on any SAQ."
    ],
    "memoryTip": "Super high-yield distinction: On an SAQ -> Compensating Controls (CCW) = ALLOWED (with constraint + Appendix C); Customised Approach = STRICTLY FORBIDDEN!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 596
  },
  {
    "id": 25,
    "question": "A mail-order/telephone-order retailer routes incoming customer calls straight to a validated TPSP payment IVR, EXCEPT when VIP customers call the executive desk—where an assistant records the phone call as an `.mp3` audio file containing the customer's spoken 16-digit PAN on a shared network drive (redacting only the CVV2). Can this retailer use SAQ A?",
    "options": [
      "Yes, because `.mp3` audio files are multimedia sound waves rather than structured SQL database rows.",
      "No, storing spoken PANs inside `.mp3` digital audio files on a network drive constitutes electronic storage of cardholder data, disqualifying SAQ A and requiring SAQ D for Merchants.",
      "Yes, provided the VIP customers account for less than five percent of annual card turnover.",
      "No, the retailer qualifies instead for SAQ B-IP because `.mp3` files sit on an internal Ethernet NAS box."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Digital `.mp3` or `.wav` call recordings stored on a computer drive or cloud bucket ARE electronic files! Saving spoken PANs in digital audio files means the merchant is both handling CHD internally and storing cardholder data electronically—immediately disqualifying SAQ A (and all shorter SAQs) and requiring SAQ D for Merchants!",
    "tip": "Digital `.mp3`/`.wav` call recordings of spoken PANs = ELECTRONIC storage of CHD -> instantly disqualifies SAQ A, A-EP, B, B-IP, C, C-VT, and P2PE (-> SAQ D)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ A",
      "Call Recording / Electronic Storage"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ A Eligibility Criteria",
    "whyCorrect": "Digital `.mp3` or `.wav` call recordings stored on a computer drive or cloud bucket ARE electronic files! Saving spoken PANs in digital audio files means the merchant is both handling CHD internally and storing cardholder data electronically—immediately disqualifying SAQ A (and all shorter SAQs) and requiring SAQ D for Merchants!",
    "optionReasons": [
      "Digital `.mp3` files stored on computer disks are electronic storage of cardholder data under PCI DSS.",
      "Correct: Recording spoken PANs into digital `.mp3` files on a network share is electronic CHD storage and internal CHD handling, disqualifying SAQ A and requiring SAQ D for Merchants.",
      "There is no '5% VIP exception' in PCI DSS; even a single channel storing electronic CHD brings that storage into full scope and disqualifies shorter SAQs.",
      "SAQ B-IP prohibits electronic CHD storage and applies only to standalone card-present PTS terminals."
    ],
    "memoryTip": "Digital `.mp3`/`.wav` call recordings of spoken PANs = ELECTRONIC storage of CHD -> instantly disqualifies SAQ A, A-EP, B, B-IP, C, C-VT, and P2PE (-> SAQ D)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 597
  },
  {
    "id": 26,
    "question": "A remote mountain lodge with no mobile signal, no broadband, and no electricity at its trail hut uses a mechanical manual knuckle-buster card imprinter with carbon-paper slips (storing no electronic data and locking paper slips in a safe). Which SAQ covers manual imprint-only merchants?",
    "options": [
      "SAQ A, because no electronic terminal hardware is plugged into a wall socket.",
      "Zero SAQ is needed because PCI DSS exempts mechanical carbon-paper card imprinters.",
      "SAQ C-VT, because the lodge clerk later reads the paper slip onto a processor's phone line.",
      "SAQ B, which explicitly covers brick-and-mortar merchants using only imprint machines and/or standalone dial-out terminals with no electronic CHD storage."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "SAQ B is titled 'Imprint Machines or Standalone, Dial-Out Terminals only, no electronic Cardholder Data Storage'—making SAQ B the exact questionnaire for merchants using only manual imprint machines (and/or standalone analogue dial-out terminals) with physical Requirement 9.4 protection over paper imprint slips.",
    "tip": "Manual mechanical card imprinter ('knuckle-buster') OR analogue phone-line dial-out terminal (no IP, no electronic CHD storage) = SAQ B!",
    "v4_ref": "PCI DSS v4.0.1 SAQ B Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B",
      "Imprint Machines"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 SAQ B Eligibility Criteria",
    "whyCorrect": "SAQ B is titled 'Imprint Machines or Standalone, Dial-Out Terminals only, no electronic Cardholder Data Storage'—making SAQ B the exact questionnaire for merchants using only manual imprint machines (and/or standalone analogue dial-out terminals) with physical Requirement 9.4 protection over paper imprint slips.",
    "optionReasons": [
      "SAQ A applies strictly to card-not-present (e-commerce/MOTO) merchants, never face-to-face card imprinters.",
      "Paper imprint slips contain full embossed PANs (CHD) and are regulated under PCI DSS (specifically Requirement 9.4 & 12.10 inside SAQ B).",
      "SAQ C-VT applies only to manual keyboard entry into an internet browser Virtual Terminal on an isolated PC.",
      "Correct: SAQ B explicitly covers merchants using only manual imprint machines and/or standalone analogue dial-out terminals with no electronic CHD storage."
    ],
    "memoryTip": "Manual mechanical card imprinter ('knuckle-buster') OR analogue phone-line dial-out terminal (no IP, no electronic CHD storage) = SAQ B!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 599
  },
  {
    "id": 27,
    "question": "A catalogue furniture store has ZERO e-commerce website and accepts ALL payments—both in-store customer taps AND telephone orders typed directly by staff into the physical keypad of its PCI SSC–listed validated P2PE hardware terminal—storing no electronic CHD anywhere and locking paper telephone order slips (with no CVV2 retained) in a safe. Can this merchant still use SAQ P2PE?",
    "options": [
      "No, typing a telephone card number onto a listed P2PE terminal keypad automatically forces SAQ C-VT.",
      "No, because SAQ P2PE prohibits keeping any paper order forms inside the retail store.",
      "Yes, SAQ P2PE covers both card-present and card-not-present (MOTO) transactions PROVIDED all card data is entered directly into the PCI-listed validated P2PE hardware POI device with zero electronic CHD storage and Req 9.4 protection for any paper slips.",
      "Yes, and the merchant may also type half of its telephone orders into an unencrypted Microsoft Excel spreadsheet on the store PC."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Subtle real-world SAQ P2PE rule: SAQ P2PE applies to merchants that process cardholder data *only* via hardware payment terminals included in a PCI SSC–listed, validated P2PE solution! Keying a MOTO card number directly onto the validated P2PE terminal's physical keypad (without ever typing or storing it on a PC, and excising any written CVV2 post-authorisation while securing paper CHD per Req 9.4) keeps all electronic processing strictly inside the validated P2PE hardware!",
    "tip": "In SAQ P2PE, keying MOTO directly onto the P2PE hardware keypad is fine—typing a single PAN onto a PC/Excel instantly destroys P2PE eligibility (-> SAQ D)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ P2PE Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ P2PE",
      "Paper Moto + P2PE Mix"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ P2PE Instructions and Guidelines",
    "whyCorrect": "Subtle real-world SAQ P2PE rule: SAQ P2PE applies to merchants that process cardholder data *only* via hardware payment terminals included in a PCI SSC–listed, validated P2PE solution! Keying a MOTO card number directly onto the validated P2PE terminal's physical keypad (without ever typing or storing it on a PC, and excising any written CVV2 post-authorisation while securing paper CHD per Req 9.4) keeps all electronic processing strictly inside the validated P2PE hardware!",
    "optionReasons": [
      "SAQ C-VT applies to browser Virtual Terminals on a PC, not physical hardware keypads of a PCI-listed P2PE terminal.",
      "Like other short SAQs, SAQ P2PE allows paper receipts/forms protected under Requirement 9.4 so long as zero electronic CHD is stored.",
      "Correct: Entering MOTO PANs directly onto the physical keypad of a PCI-listed validated P2PE terminal (with zero PC entry/electronic storage and paper secured under Req 9.4) remains eligible for SAQ P2PE.",
      "Typing even one PAN into Excel on a store PC creates electronic CHD processing/storage outside P2PE and immediately forces SAQ D!"
    ],
    "memoryTip": "In SAQ P2PE, keying MOTO directly onto the P2PE hardware keypad is fine—typing a single PAN onto a PC/Excel instantly destroys P2PE eligibility (-> SAQ D)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 602
  },
  {
    "id": 28,
    "question": "An e-commerce merchant completing SAQ A-EP has zero physical card terminals and zero paper receipts containing cardholder data, so several physical media questions in Requirement 9 do not apply to its environment. How should those rows be completed in the SAQ?",
    "options": [
      "Leave the checkboxes completely blank so the acquiring bank knows those controls were skipped.",
      "Mark 'Not in Place' and attach an executive cover letter explaining that digital shops have no paper.",
      "Mark 'In Place with CCW' and attach a blank Compensating Controls Worksheet.",
      "Mark 'Not Applicable' and complete the Appendix/Summary justification explaining clearly why the control does not apply."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "In every PCI DSS SAQ, any control that genuinely does not apply to the merchant's environment (such as paper-shredding rules when zero paper CHD ever exists, or wireless controls verified as absent where permitted) must be marked 'Not Applicable' AND supported by a documented written justification in the SAQ's 'Explanation of Non-Applicability' appendix—never left blank or marked 'Not in Place'!",
    "tip": "Every 'Not Applicable (N/A)' tick in an SAQ MUST have a written explanation in the SAQ's Non-Applicability appendix—never leave rows blank!",
    "v4_ref": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Not Applicable on SAQ",
      "Documentation Duty"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 SAQ Instructions and Guidelines",
    "whyCorrect": "In every PCI DSS SAQ, any control that genuinely does not apply to the merchant's environment (such as paper-shredding rules when zero paper CHD ever exists, or wireless controls verified as absent where permitted) must be marked 'Not Applicable' AND supported by a documented written justification in the SAQ's 'Explanation of Non-Applicability' appendix—never left blank or marked 'Not in Place'!",
    "optionReasons": [
      "Leaving SAQ rows blank renders the questionnaire incomplete and unacceptable to the acquirer.",
      "Marking 'Not in Place' indicates a compliance failure and prevents signing a Compliant AOC.",
      "'In Place with CCW' is only for applicable requirements met via an alternative Compensating Control due to a constraint.",
      "Correct: Genuinely inapplicable requirements are marked 'Not Applicable' and backed by a clear written explanation in the SAQ Non-Applicability worksheet."
    ],
    "memoryTip": "Every 'Not Applicable (N/A)' tick in an SAQ MUST have a written explanation in the SAQ's Non-Applicability appendix—never leave rows blank!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 603
  },
  {
    "id": 29,
    "question": "Compare two online subscription gyms: Gym 1 uses a validated PSP's hosted iframe so Gym 1 stores ONLY the PSP's surrogate payment token (`tok_9x8a...`) in its local SQL database for monthly rebilling. Gym 2 stores AES-256 encrypted 16-digit PANs in its local SQL database (with decryption keys in Gym 2's cloud KMS). Which SAQs apply?",
    "options": [
      "Both Gym 1 and Gym 2 qualify for SAQ A because neither stores plaintext PANs on disk.",
      "Gym 1 can qualify for SAQ A, whereas Gym 2 MUST complete SAQ D for Merchants.",
      "Both Gym 1 and Gym 2 must complete SAQ D for Merchants because recurring billing always disqualifies SAQ A.",
      "Gym 1 must complete SAQ A-EP and Gym 2 qualifies for SAQ P2PE."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "This comparison tests two favourite PCIP concepts at once! First, surrogate payment tokens issued by a validated TPSP vault are NOT cardholder data—so storing tokens for recurring billing does NOT count as electronic CHD storage, keeping Gym 1 eligible for SAQ A (provided all other SAQ A criteria are met). Second, AES-encrypted PANs ARE still cardholder data—so storing encrypted PANs electronically disqualifies Gym 2 from every short SAQ and requires SAQ D for Merchants!",
    "tip": "Tokens stored in your DB ≠ Electronic CHD (keeps SAQ A alive!). Encrypted PANs stored in your DB = Electronic CHD (forces SAQ D!).",
    "v4_ref": "PCI DSS v4.0.1 SAQ A & SAQ D Eligibility Criteria",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ D-Merchant",
      "Tokenisation vs Encrypted PAN Storage"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ A & SAQ D Eligibility Criteria",
    "whyCorrect": "This comparison tests two favourite PCIP concepts at once! First, surrogate payment tokens issued by a validated TPSP vault are NOT cardholder data—so storing tokens for recurring billing does NOT count as electronic CHD storage, keeping Gym 1 eligible for SAQ A (provided all other SAQ A criteria are met). Second, AES-encrypted PANs ARE still cardholder data—so storing encrypted PANs electronically disqualifies Gym 2 from every short SAQ and requires SAQ D for Merchants!",
    "optionReasons": [
      "Encrypted PANs are still electronic cardholder data! Storing encrypted PANs always disqualifies SAQ A.",
      "Correct: Storing only TPSP surrogate tokens is not electronic CHD storage (preserving SAQ A eligibility for Gym 1), whereas storing encrypted PANs is electronic CHD storage (forcing SAQ D for Merchants for Gym 2).",
      "Recurring billing via TPSP tokens is one of the primary real-world use cases of SAQ A.",
      "Hosted iframes match SAQ A (not A-EP), and database AES encryption has nothing to do with SAQ P2PE."
    ],
    "memoryTip": "Tokens stored in your DB ≠ Electronic CHD (keeps SAQ A alive!). Encrypted PANs stored in your DB = Electronic CHD (forces SAQ D!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 605
  },
  {
    "id": 30,
    "question": "Does SAQ A-EP include external and internal penetration testing requirements (Requirement 11.4) in addition to quarterly ASV vulnerability scans (Requirement 11.3.2)?",
    "options": [
      "No, penetration testing appears exclusively in SAQ D for Service Providers and never in any merchant SAQ.",
      "No, SAQ A-EP includes only physical visitor badge checks and requires zero technical testing under Requirement 11.",
      "Yes, unlike SAQ A, SAQ A-EP includes external and internal penetration testing because a breach of the merchant's e-commerce web server can compromise checkout scripts and redirect shoppers.",
      "Yes, SAQ A-EP requires penetration testing every thirty days conducted by the PCI Security Standards Council."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Candidates often underestimate how rigorous SAQ A-EP is compared to SAQ A! Because an SAQ A-EP merchant's web server delivers the payment page/scripts directly to shoppers' browsers, SAQ A-EP includes nearly 150+ controls—including WAF (6.4.2), script integrity (6.4.3), tamper detection (11.6.1), MFA into the CDE (8.4.2), quarterly ASV & internal vulnerability scans (11.3), AND annual penetration testing / segmentation testing (11.4)!",
    "tip": "Don't underestimate SAQ A-EP: moving from SAQ A -> SAQ A-EP adds WAF (6.4.2), script/tamper controls (6.4.3/11.6.1), quarterly ASV/internal scans (11.3), AND annual penetration testing (11.4)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ A-EP & Requirement 11.4",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ Penetration Testing",
      "SAQ A-EP Req 11.4"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ A-EP & Requirement 11.4",
    "whyCorrect": "Candidates often underestimate how rigorous SAQ A-EP is compared to SAQ A! Because an SAQ A-EP merchant's web server delivers the payment page/scripts directly to shoppers' browsers, SAQ A-EP includes nearly 150+ controls—including WAF (6.4.2), script integrity (6.4.3), tamper detection (11.6.1), MFA into the CDE (8.4.2), quarterly ASV & internal vulnerability scans (11.3), AND annual penetration testing / segmentation testing (11.4)!",
    "optionReasons": [
      "Penetration testing (Req 11.4) is included in both SAQ A-EP and SAQ D (for Merchants and Service Providers), plus segmentation pen testing where segmentation is used.",
      "SAQ A-EP is heavily focused on technical web-server hardening, access control, logging, WAF, and Requirement 11 security testing.",
      "Correct: SAQ A-EP is substantially larger than SAQ A and includes Requirement 11.4 penetration testing, Requirement 11.3 vulnerability scans, WAF (6.4.2), and payment-page script/tamper controls (6.4.3 / 11.6.1).",
      "Penetration testing for merchants is annual and after significant changes (Req 11.4), never monthly or run by PCI SSC."
    ],
    "memoryTip": "Don't underestimate SAQ A-EP: moving from SAQ A -> SAQ A-EP adds WAF (6.4.2), script/tamper controls (6.4.3/11.6.1), quarterly ASV/internal scans (11.3), AND annual penetration testing (11.4)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 606
  },
  {
    "id": 31,
    "question": "If an entity completing an SAQ (or undergoing a ROC) has two requirements marked 'Not in Place', what section of the Attestation of Compliance (AOC) is used to document remediation targets and expected completion dates for the acquirer?",
    "options": [
      "Part 4, listing each 'Not in Place' requirement, the remediation actions needed, and the target completion date.",
      "Part 1 (Contact Information), by crossing out the company's trading name until remediation finishes.",
      "Appendix A2, by self-declaring an indefinite legacy protocol migration grace period.",
      "No AOC can be filled out at all; the entity is forbidden from communicating with its acquirer until 100% compliant."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Part 4 of the official PCI DSS v4.0.1 Attestation of Compliance ('Action Plan for Non-Compliant Requirements') exists specifically for entities that cannot attest full compliance (when requested by the acquirer/payment brand): the entity checks 'Non-Compliant' in Part 3 and lists every 'Not in Place' requirement alongside its remediation plan and target remediation date in Part 4.",
    "tip": "Know the 4 parts of an AOC: Part 1 = Contact Info; Part 2 = Executive Summary / Scope / Channels / SAQ or ROC details; Part 3 = PCI DSS Validation & Signatures; Part 4 = Action Plan for Non-Compliant Requirements!",
    "v4_ref": "PCI DSS v4.0.1 SAQ & ROC Attestation of Compliance (Part 4: Action Plan for Non-Compliant Requirements)",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Action Plan for Non-Compliant AOC",
      "AOC Part 4"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 SAQ & ROC Attestation of Compliance (Part 4: Action Plan for Non-Compliant Requirements)",
    "whyCorrect": "Part 4 of the official PCI DSS v4.0.1 Attestation of Compliance ('Action Plan for Non-Compliant Requirements') exists specifically for entities that cannot attest full compliance (when requested by the acquirer/payment brand): the entity checks 'Non-Compliant' in Part 3 and lists every 'Not in Place' requirement alongside its remediation plan and target remediation date in Part 4.",
    "optionReasons": [
      "Correct: AOC Part 4 ('Action Plan for Non-Compliant Requirements') documents each requirement found 'Not in Place', what will be done to remediate it, and the target date.",
      "Part 1 simply records the assessed entity's and assessor's organisation and contact details.",
      "Appendix A2 applies solely to card-present POS POI SSL/early TLS controls, not general AOC remediation plans.",
      "Acquirers frequently require a Non-Compliant AOC with a completed Part 4 Action Plan to track an entity's remediation milestones."
    ],
    "memoryTip": "Know the 4 parts of an AOC: Part 1 = Contact Info; Part 2 = Executive Summary / Scope / Channels / SAQ or ROC details; Part 3 = PCI DSS Validation & Signatures; Part 4 = Action Plan for Non-Compliant Requirements!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 608
  },
  {
    "id": 32,
    "question": "A food-truck merchant processes all chip-and-contactless card payments on a standalone, battery-powered, PTS-approved payment terminal equipped with a built-in 4G/LTE cellular SIM card that transmits directly to the acquirer's processor (with zero Wi-Fi/Bluetooth link to any laptop or phone, no non-listed P2PE, and zero electronic CHD storage). Which SAQ applies?",
    "options": [
      "SAQ B, because cellular mobile SIM cards use wireless radio towers rather than physical Ethernet cables.",
      "SAQ B-IP, because cellular data is an IP-based network connection used by a standalone PTS-approved POI terminal with zero connection to other merchant systems and no electronic CHD storage.",
      "SAQ A, because the food truck operates outdoors without a permanent brick-and-mortar street address.",
      "SAQ C-VT, because the food-truck owner enters the meal price onto the terminal's numeric keypad."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Watch out for the cellular SIM card terminal question! Cellular mobile data (GPRS/3G/4G/5G) transports packetised IP data—it is NOT an analogue PSTN landline phone call (so NOT SAQ B). Because the terminal is a standalone PTS-approved POI device communicating over an IP cellular carrier directly to the processor without connecting to any other merchant systems and storing zero electronic CHD, it falls under SAQ B-IP (unless part of a PCI-listed validated P2PE solution, which could qualify for SAQ P2PE).",
    "tip": "Classic terminal trap: Analogue landline dial-up = SAQ B; Standalone cellular 4G/5G SIM card OR Ethernet/Wi-Fi PTS terminal = SAQ B-IP (unless PCI-listed P2PE -> SAQ P2PE)!",
    "v4_ref": "PCI DSS v4.0.1 SAQ B-IP Instructions and Guidelines",
    "examCategory": "SAQ Reporting",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "SAQ B-IP",
      "Cellular 4G/5G Terminal"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 SAQ B-IP Instructions and Guidelines",
    "whyCorrect": "Watch out for the cellular SIM card terminal question! Cellular mobile data (GPRS/3G/4G/5G) transports packetised IP data—it is NOT an analogue PSTN landline phone call (so NOT SAQ B). Because the terminal is a standalone PTS-approved POI device communicating over an IP cellular carrier directly to the processor without connecting to any other merchant systems and storing zero electronic CHD, it falls under SAQ B-IP (unless part of a PCI-listed validated P2PE solution, which could qualify for SAQ P2PE).",
    "optionReasons": [
      "SAQ B covers only traditional dial-out analogue telephone landlines—cellular 4G/5G mobile data is IP networking, not analogue dial-up!",
      "Correct: A standalone PTS-approved wireless cellular (4G/5G IP) terminal not connected to any other merchant devices and storing no electronic CHD falls under SAQ B-IP (if not a listed P2PE solution).",
      "SAQ A is strictly for card-not-present merchants; food-truck taps/dips are card-present transactions.",
      "Typing a sale price onto a hardware POI terminal is normal card-present acceptance, not a web-browser Virtual Terminal (SAQ C-VT)."
    ],
    "memoryTip": "Classic terminal trap: Analogue landline dial-up = SAQ B; Standalone cellular 4G/5G SIM card OR Ethernet/Wi-Fi PTS terminal = SAQ B-IP (unless PCI-listed P2PE -> SAQ P2PE)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 609
  },
  {
    "question": "In the standardised table layout of PCI DSS v4.0.1, each requirement includes 'Defined Approach Requirements', 'Defined Approach Testing Procedures', 'Customised Approach Objectives', 'Applicability Notes', and a 'Guidance' column. How do 'Applicability Notes' differ from the 'Guidance' column during an assessment?",
    "options": [
      "Applicability Notes provide binding rules on when or how a requirement applies to specific environments, whereas the Guidance column provides non-binding explanatory context that never replaces or overrides the requirement",
      "The Guidance column contains mandatory sub-clauses that override Defined Approach Requirements, whereas Applicability Notes are optional marketing summaries for hardware vendors",
      "Both Applicability Notes and the Guidance column are strictly optional suggestions that assessors must ignore unless the entity uses the Customised Approach",
      "Applicability Notes apply exclusively to Level 1 Service Providers, whereas the Guidance column sets legal fines enforced by the PCI SSC"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Mastering how to read the PCI DSS v4.0.1 document table is a core PCIP Overview objective: 'Applicability Notes' define binding conditional boundaries and exceptions governing how/when a requirement applies, whereas the 'Guidance' column (Purpose, Good Practice, Definitions, Examples, Further Information) aids understanding but is non-binding and never replaces or weakens the requirement text.",
    "tip": "Applicability Notes = binding rules on when/how a clause applies · Guidance column = helpful non-binding advice/examples.",
    "v4_ref": "PCI DSS v4.0.1 Section 3 — Structure of PCI DSS Requirements, Applicability Notes & Guidance Column",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 3 — Structure of PCI DSS Requirements, Applicability Notes & Guidance Column",
    "whyCorrect": "Mastering how to read the PCI DSS v4.0.1 document table is a core PCIP Overview objective: 'Applicability Notes' define binding conditional boundaries and exceptions governing how/when a requirement applies, whereas the 'Guidance' column (Purpose, Good Practice, Definitions, Examples, Further Information) aids understanding but is non-binding and never replaces or weakens the requirement text.",
    "optionReasons": [
      "Correct: Mastering how to read the PCI DSS v4.0.1 document table is a core PCIP Overview objective: 'Applicability Notes' define binding conditional boundaries and exceptions governing how/when a requirement applies, whereas the 'Guidance' column (Purpose, Good Practice, Definitions, Examples, Further Information) aids understanding but is non-binding and never replaces or weakens the requirement text.",
      "Incorrect: The Guidance column never overrides mandatory requirements, and Applicability Notes are normative scoping/applicability rules, not marketing summaries.",
      "Incorrect: Assessors must always apply Applicability Notes when evaluating Defined or Customised compliance.",
      "Incorrect: Applicability Notes apply across merchant and service-provider requirements alike, and the PCI SSC never sets fines."
    ],
    "memoryTip": "Applicability Notes = binding rules on when/how a clause applies · Guidance column = helpful non-binding advice/examples.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 33
  },
  {
    "question": "PCI DSS organises its 12 principal requirements beneath 6 overarching Control Objectives (Goals). Which of the following pairings accurately maps a PCI DSS Control Objective to its exact numbered requirements?",
    "options": [
      "'Implement Strong Access Control Measures' maps exclusively to Requirement 7 and Requirement 8, while Requirement 9 sits under 'Build and Maintain a Secure Network'",
      "'Implement Strong Access Control Measures' maps to Requirements 7, 8, and 9 (logical need-to-know, authentication/MFA, AND physical access to cardholder data)",
      "'Protect Account Data' maps to Requirements 3, 4, and 5, while Requirement 6 sits alone under 'Maintain an Information Security Policy'",
      "'Regularly Monitor and Test Networks' maps to Requirements 9, 10, and 12, while Requirement 11 sits under 'Vulnerability Management'"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A classic PCI DSS Overview exam question tests the exact 6-Goals-to-12-Requirements table: Goal 1 (Secure Network & Systems) = Reqs 1–2; Goal 2 (Protect Account Data) = Reqs 3–4; Goal 3 (Vulnerability Management Programme) = Reqs 5–6; Goal 4 (Implement Strong Access Control Measures) = Reqs 7, 8, AND 9 (including physical access!); Goal 5 (Regularly Monitor and Test Networks) = Reqs 10–11; Goal 6 (Information Security Policy) = Req 12.",
    "tip": "6 Goals Map: G1=1–2 · G2=3–4 · G3=5–6 · G4=7–8–9 (don't forget Req 9 Physical!) · G5=10–11 · G6=12.",
    "v4_ref": "PCI DSS v4.0.1 Section 1 — Table 1: The 6 Principal Control Objectives and 12 PCI DSS Requirements",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 1 — Table 1: The 6 Principal Control Objectives and 12 PCI DSS Requirements",
    "whyCorrect": "A classic PCI DSS Overview exam question tests the exact 6-Goals-to-12-Requirements table: Goal 1 (Secure Network & Systems) = Reqs 1–2; Goal 2 (Protect Account Data) = Reqs 3–4; Goal 3 (Vulnerability Management Programme) = Reqs 5–6; Goal 4 (Implement Strong Access Control Measures) = Reqs 7, 8, AND 9 (including physical access!); Goal 5 (Regularly Monitor and Test Networks) = Reqs 10–11; Goal 6 (Information Security Policy) = Req 12.",
    "optionReasons": [
      "Incorrect: Requirement 9 (Restrict Physical Access to Cardholder Data) sits under Goal 4 (Strong Access Control Measures), NOT Goal 1!",
      "Correct: A classic PCI DSS Overview exam question tests the exact 6-Goals-to-12-Requirements table: Goal 1 (Secure Network & Systems) = Reqs 1–2; Goal 2 (Protect Account Data) = Reqs 3–4; Goal 3 (Vulnerability Management Programme) = Reqs 5–6; Goal 4 (Implement Strong Access Control Measures) = Reqs 7, 8, AND 9 (including physical access!); Goal 5 (Regularly Monitor and Test Networks) = Reqs 10–11; Goal 6 (Information Security Policy) = Req 12.",
      "Incorrect: Goal 2 (Protect Account Data) covers Reqs 3 & 4 only; Req 5 & 6 form Goal 3 (Vulnerability Management), and Goal 6 is Req 12.",
      "Incorrect: Goal 5 (Regularly Monitor and Test Networks) covers Reqs 10 & 11 only."
    ],
    "memoryTip": "6 Goals Map: G1=1–2 · G2=3–4 · G3=5–6 · G4=7–8–9 (don't forget Req 9 Physical!) · G5=10–11 · G6=12.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 34
  },
  {
    "question": "During a security architecture review, a retailer groups two upcoming initiatives together: (1) deploying automated anti-malware and anti-phishing protections across endpoints, and (2) patching web applications within 30 days while protecting public checkout apps with an automated WAF. Under which single PCI DSS Control Objective do BOTH initiatives belong?",
    "options": [
      "Build and Maintain a Secure Network and Systems (Requirements 1 and 2)",
      "Protect Account Data (Requirements 3 and 4)",
      "Maintain a Vulnerability Management Programme (Requirements 5 and 6)",
      "Regularly Monitor and Test Networks (Requirements 10 and 11)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Initiative (1) is Requirement 5 (Protect all systems and networks from malicious software) and Initiative (2) is Requirement 6 (Develop and maintain secure systems and software). Together, Requirements 5 and 6 make up Control Objective 3: 'Maintain a Vulnerability Management Programme'.",
    "tip": "Malware/Phishing (Req 5) + Patching/Secure Coding/WAF/Scripts (Req 6) = Goal 3: Maintain a Vulnerability Management Programme.",
    "v4_ref": "PCI DSS v4.0.1 Section 1 — Mapping Requirements 5 & 6 to Control Objective 3",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 1 — Mapping Requirements 5 & 6 to Control Objective 3",
    "whyCorrect": "Initiative (1) is Requirement 5 (Protect all systems and networks from malicious software) and Initiative (2) is Requirement 6 (Develop and maintain secure systems and software). Together, Requirements 5 and 6 make up Control Objective 3: 'Maintain a Vulnerability Management Programme'.",
    "optionReasons": [
      "Incorrect: Requirements 1 and 2 cover network security controls (firewalls) and secure configuration baselines, not anti-malware or application patching/WAFs.",
      "Incorrect: Requirements 3 and 4 cover protecting stored account data and encrypting PAN in transit across open, public networks.",
      "Correct: Initiative (1) is Requirement 5 (Protect all systems and networks from malicious software) and Initiative (2) is Requirement 6 (Develop and maintain secure systems and software). Together, Requirements 5 and 6 make up Control Objective 3: 'Maintain a Vulnerability Management Programme'.",
      "Incorrect: Requirements 10 and 11 cover audit logging/monitoring and periodic security testing (wireless, vulnerability scans, pen-tests, FIM)."
    ],
    "memoryTip": "Malware/Phishing (Req 5) + Patching/Secure Coding/WAF/Scripts (Req 6) = Goal 3: Maintain a Vulnerability Management Programme.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 35
  },
  {
    "question": "PCI DSS v4.0.1 Section 7 ('Timeframes Used in PCI DSS') defines exact day windows for recurring compliance tasks. How does the standard define 'Quarterly' (every three months) and 'Semi-annually' (every six months), and what occurs if a merchant waits 100 days between two quarterly scans?",
    "options": [
      "Quarterly means at least once every 90 to 92 days and Semi-annually means every 180 to 184 days; waiting 100 days exceeds the window and requires following a documented missed-activity remediation process",
      "Quarterly means any four dates within a calendar year—even if clustered in November and December—and Semi-annually means any two dates at least 30 days apart",
      "Quarterly allows up to 120 days of flexibility automatically without documentation, provided the annual average equals four scans per year",
      "Quarterly and Semi-annual cadences are defined individually by each entity's Requirement 12.3.1 Targeted Risk Analysis rather than by PCI DSS Section 7"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Section 7 of PCI DSS v4.0.1 explicitly defines 'Every three months (Quarterly)' as at least once every 90 to 92 days (or on the nth day of each 3rd month) and 'Every six months (Semi-annually)' as every 180 to 184 days. Clustering tasks at year-end or waiting 100 days breaches the cadence; missed windows require documenting why the activity was missed, executing it immediately, and fixing the BAU process.",
    "tip": "Section 7 Cadences: Quarterly = 90–92 days · Semi-annual = 180–184 days · Annually = 365–366 days · Periodically = Req 12.3.1 TRA.",
    "v4_ref": "PCI DSS v4.0.1 Section 7 — Timeframes Used in PCI DSS",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 7 — Timeframes Used in PCI DSS",
    "whyCorrect": "Section 7 of PCI DSS v4.0.1 explicitly defines 'Every three months (Quarterly)' as at least once every 90 to 92 days (or on the nth day of each 3rd month) and 'Every six months (Semi-annually)' as every 180 to 184 days. Clustering tasks at year-end or waiting 100 days breaches the cadence; missed windows require documenting why the activity was missed, executing it immediately, and fixing the BAU process.",
    "optionReasons": [
      "Correct: Section 7 of PCI DSS v4.0.1 explicitly defines 'Every three months (Quarterly)' as at least once every 90 to 92 days (or on the nth day of each 3rd month) and 'Every six months (Semi-annually)' as every 180 to 184 days. Clustering tasks at year-end or waiting 100 days breaches the cadence; missed windows require documenting why the activity was missed, executing it immediately, and fixing the BAU process.",
      "Incorrect: Clustering four scans at year-end violates Section 7's 90-to-92-day spacing rule.",
      "Incorrect: There is no 120-day automatic buffer on quarterly requirements.",
      "Incorrect: Only 'Periodically' is set via a Requirement 12.3.1 Targeted Risk Analysis; Quarterly (90–92d) and Semi-annual (180–184d) are fixed by the standard."
    ],
    "memoryTip": "Section 7 Cadences: Quarterly = 90–92 days · Semi-annual = 180–184 days · Annually = 365–366 days · Periodically = Req 12.3.1 TRA.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 36
  },
  {
    "question": "Several PCI DSS requirements (such as scoping checks, vulnerability scans, and penetration testing) must be executed not only on a calendar schedule, but also after any 'Significant Change'. According to PCI DSS v4.0.1 Section 7, which of the following is ALWAYS evaluated as a baseline Significant Change?",
    "options": [
      "Resetting a single cashier's forgotten workstation password via the helpdesk using standard identity verification",
      "Adding new hardware/software/networking into the CDE, altering account data flows/boundaries, changing supporting infrastructure, or changing a CDE third-party service provider",
      "Rotating daily log archive files onto an existing immutable SIEM volume according to an automated Business-as-Usual script",
      "Updating an employee phone directory on an isolated marketing intranet that has zero connectivity to the CDE"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "PCI DSS v4.0.1 Section 7 defines six baseline triggers that must always be evaluated as a Significant Change: (1) new CDE hardware, software, or networking equipment, (2) major upgrades/replacements in the CDE, (3) changes in flow or storage of account data, (4) changes to CDE boundaries/scope, (5) changes to supporting infrastructure (directory services, NTP, logging, monitoring), and (6) changes to TPSPs supporting the CDE.",
    "tip": "Significant Change = Event-triggered (New/upgraded CDE tech, new data flow, CDE boundary shift, AD/NTP/logging change, or TPSP change).",
    "v4_ref": "PCI DSS v4.0.1 Section 7 — Definition of Significant Change",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 7 — Definition of Significant Change",
    "whyCorrect": "PCI DSS v4.0.1 Section 7 defines six baseline triggers that must always be evaluated as a Significant Change: (1) new CDE hardware, software, or networking equipment, (2) major upgrades/replacements in the CDE, (3) changes in flow or storage of account data, (4) changes to CDE boundaries/scope, (5) changes to supporting infrastructure (directory services, NTP, logging, monitoring), and (6) changes to TPSPs supporting the CDE.",
    "optionReasons": [
      "Incorrect: Routine password resets are standard BAU operations, not architectural or boundary changes.",
      "Correct: PCI DSS v4.0.1 Section 7 defines six baseline triggers that must always be evaluated as a Significant Change: (1) new CDE hardware, software, or networking equipment, (2) major upgrades/replacements in the CDE, (3) changes in flow or storage of account data, (4) changes to CDE boundaries/scope, (5) changes to supporting infrastructure (directory services, NTP, logging, monitoring), and (6) changes to TPSPs supporting the CDE.",
      "Incorrect: Automated daily log rotation onto an existing SIEM is routine BAU operation.",
      "Incorrect: Changes on a genuinely isolated, out-of-scope intranet cannot impact CDE security."
    ],
    "memoryTip": "Significant Change = Event-triggered (New/upgraded CDE tech, new data flow, CDE boundary shift, AD/NTP/logging change, or TPSP change).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 37
  },
  {
    "question": "An online retailer deploys an internal firewall to isolate its corporate office workstations from its cloud-hosted CDE. During the annual assessment, the IT manager presents a network diagram and a CISO-signed policy stating that cross-traffic is blocked—but admits no segmentation penetration test or firewall ruleset verification has been performed for 15 months. How must those corporate workstations be treated?",
    "options": [
      "Out of scope, because physical/logical firewall hardware is shown on the diagram and backed by an executive-signed security policy",
      "Brought into PCI DSS scope, because segmentation controls must be actively tested and verified before they can be relied upon to reduce scope",
      "Automatically covered under SAQ A, because corporate office workstations never host public e-commerce webpages",
      "Exempted via a temporary 90-day verbal waiver granted by the QSA without testing the firewall"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "A classic PCIP scoping & evidence trap: network segmentation is never 'set-it-and-forget-it', and administrative policy assertions NEVER substitute for verifiable technical configurations and active testing. Under Requirement 11.4.5, a merchant using segmentation to reduce scope must penetration-test segmentation at least annually (and after changes); without verified segmentation testing, the 'isolated' corporate network must be pulled back into full assessment scope.",
    "tip": "Untested segmentation = NOT segmented! Active firewall config + current segmentation pen-test ALWAYS beats a signed policy.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Segmentation) & Requirement 11.4.5",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Segmentation) & Requirement 11.4.5",
    "whyCorrect": "A classic PCIP scoping & evidence trap: network segmentation is never 'set-it-and-forget-it', and administrative policy assertions NEVER substitute for verifiable technical configurations and active testing. Under Requirement 11.4.5, a merchant using segmentation to reduce scope must penetration-test segmentation at least annually (and after changes); without verified segmentation testing, the 'isolated' corporate network must be pulled back into full assessment scope.",
    "optionReasons": [
      "Incorrect: A diagram and signed policy alone do not prove the firewall actually blocks all routing paths.",
      "Correct: A classic PCIP scoping & evidence trap: network segmentation is never 'set-it-and-forget-it', and administrative policy assertions NEVER substitute for verifiable technical configurations and active testing. Under Requirement 11.4.5, a merchant using segmentation to reduce scope must penetration-test segmentation at least annually (and after changes); without verified segmentation testing, the 'isolated' corporate network must be pulled back into full assessment scope.",
      "Incorrect: SAQ A applies only to fully outsourced card-not-present merchants with zero in-scope systems handling or impacting CHD.",
      "Incorrect: QSAs have zero authority to grant verbal waivers of mandatory scoping or segmentation verification rules."
    ],
    "memoryTip": "Untested segmentation = NOT segmented! Active firewall config + current segmentation pen-test ALWAYS beats a signed policy.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 38
  },
  {
    "question": "A network administrator uses her corporate Windows laptop on the general office LAN to SSH into a hardened management jump server (bastion host), and from that jump server administers the firewall rules protecting the Cardholder Data Environment (CDE). Neither the laptop nor the jump server ever stores card numbers. Which scoping determination is correct?",
    "options": [
      "Both the management jump server and the administrator's laptop are in scope for applicable PCI DSS controls because they connect to or can directly impact the security of the CDE",
      "Both systems are completely out of scope because PCI DSS applies exclusively to database servers that store Primary Account Numbers on disk",
      "Only the CDE firewall is in scope; jump boxes and admin workstations used to configure CDE firewalls are excluded from PCI DSS v4.0.1",
      "The laptop is out of scope provided the administrator signs an annual acceptable-use policy promising not to download card numbers"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "PCI DSS scope covers not just systems that store, process, or transmit CHD/SAD, but also Connected-To systems and Security-Impacting / administrative workstations capable of altering or compromising CDE security controls. Compromising the admin's laptop allows an attacker to hijack the SSH session to the jump box and disable the CDE firewall—putting both in scope for applicable controls (such as MFA, patching, anti-malware, and hardening).",
    "tip": "Admin Laptop ➔ Jump Box ➔ CDE Firewall = ALL in scope! Scope follows attack paths and security-impacting control planes, not just stored PANs.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 — Scope of PCI DSS Requirements (Connected-To & Security-Impacting Systems)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 4 — Scope of PCI DSS Requirements (Connected-To & Security-Impacting Systems)",
    "whyCorrect": "PCI DSS scope covers not just systems that store, process, or transmit CHD/SAD, but also Connected-To systems and Security-Impacting / administrative workstations capable of altering or compromising CDE security controls. Compromising the admin's laptop allows an attacker to hijack the SSH session to the jump box and disable the CDE firewall—putting both in scope for applicable controls (such as MFA, patching, anti-malware, and hardening).",
    "optionReasons": [
      "Correct: PCI DSS scope covers not just systems that store, process, or transmit CHD/SAD, but also Connected-To systems and Security-Impacting / administrative workstations capable of altering or compromising CDE security controls. Compromising the admin's laptop allows an attacker to hijack the SSH session to the jump box and disable the CDE firewall—putting both in scope for applicable controls (such as MFA, patching, anti-malware, and hardening).",
      "Incorrect: Limiting scope solely to servers storing PAN ignores Connected-To and Security-Impacting components—the #1 scoping error tested on the PCIP exam.",
      "Incorrect: Jump hosts and administrative endpoints managing CDE security devices are explicitly in-scope components.",
      "Incorrect: An acceptable-use policy never removes a connected administrative endpoint from PCI DSS scope."
    ],
    "memoryTip": "Admin Laptop ➔ Jump Box ➔ CDE Firewall = ALL in scope! Scope follows attack paths and security-impacting control planes, not just stored PANs.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 39
  },
  {
    "question": "When an organisation prepares for a PCI DSS assessment of a newly acquired retail division, what foundational activity MUST occur FIRST before selecting an SAQ template, designing compensating controls, or sampling servers?",
    "options": [
      "Purchasing an Approved Scanning Vendor (ASV) subscription and scanning only the company's main marketing homepage",
      "Accurately identifying all account data flows and formally defining and documenting the PCI DSS scope",
      "Submitting an Attestation of Compliance (AOC) marked 'In Place' and scheduling scoping discovery for next quarter",
      "Replacing all database encryption with display masking so stored PAN tables show only the first six and last four digits"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Defining and documenting PCI DSS scope—mapping every person, process, technology, data flow, connected system, and TPSP touching or impacting account data—must always happen FIRST. Until scope boundaries and data flows are accurately established, you cannot know which systems to test, whether segmentation works, or which SAQ/ROC path is eligible.",
    "tip": "Exam Rule #1 of Scoping: Scope ALWAYS comes FIRST — trace data flows & define CDE/Connected-To/Security-Impacting before picking controls or SAQs!",
    "v4_ref": "PCI DSS v4.0.1 Section 4 & Requirement 12.5.2 — Annual Scope Confirmation",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Overview"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 4 & Requirement 12.5.2 — Annual Scope Confirmation",
    "whyCorrect": "Defining and documenting PCI DSS scope—mapping every person, process, technology, data flow, connected system, and TPSP touching or impacting account data—must always happen FIRST. Until scope boundaries and data flows are accurately established, you cannot know which systems to test, whether segmentation works, or which SAQ/ROC path is eligible.",
    "optionReasons": [
      "Incorrect: Running a single homepage scan before mapping scope misses unknown public IPs, APIs, and internal CDE boundaries.",
      "Correct: Defining and documenting PCI DSS scope—mapping every person, process, technology, data flow, connected system, and TPSP touching or impacting account data—must always happen FIRST. Until scope boundaries and data flows are accurately established, you cannot know which systems to test, whether segmentation works, or which SAQ/ROC path is eligible.",
      "Incorrect: Signing an AOC before scoping or testing violates both PCI DSS Requirement 12.5.2 and executive attestation integrity.",
      "Incorrect: Masking is a visual display rule (Req 3.4.1), not a storage protection method, and never replaces scoping."
    ],
    "memoryTip": "Exam Rule #1 of Scoping: Scope ALWAYS comes FIRST — trace data flows & define CDE/Connected-To/Security-Impacting before picking controls or SAQs!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 40
  },
  {
    "id": 41,
    "question": "Which of the following entities is required to comply with the PCI DSS?",
    "options": [
      "Only Level 1 e-commerce merchants processing more than six million payment card transactions annually.",
      "Any entity that stores, processes, or transmits account data or can impact the security of the CDE.",
      "Exclusively financial institutions and merchant acquiring banks operating interbank clearing houses.",
      "Only third-party service providers that manage multi-tenant infrastructure hosting payment databases."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "PCI DSS applies globally to all entities that store, process, or transmit account data (CHD and/or SAD) and/or systems that can impact the security of the Cardholder Data Environment (CDE), regardless of entity size or transaction volume.",
    "tip": "Transaction volume determines the reporting validation level (e.g., SAQ vs. QSA ROC), but compliance with the standard is mandatory for all entities touching card data.",
    "v4_ref": "PCI DSS v4.0.1 Applicability",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Applicability",
      "Account Data",
      "CDE Scope"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Section 2 (PCI DSS Applicability Information)",
    "whyCorrect": "PCI DSS applies to any organisation—regardless of size or transaction volume—that stores, processes, or transmits account data, or whose systems could impact the security of the cardholder data environment (CDE). Transaction volume only affects which validation method and level a payment brand requires.",
    "optionReasons": [
      "Transaction volume determines how a merchant validates compliance (such as ROC versus SAQ), not whether PCI DSS applies.",
      "Correct: PCI DSS applies to every entity that stores, processes, or transmits account data or operates systems that could affect the security of the CDE.",
      "Acquirers and clearing houses are not the only entities in scope; merchants and service providers of all sizes must also comply.",
      "Single-tenant service providers and merchants are equally subject to PCI DSS whenever they handle account data or impact CDE security."
    ],
    "memoryTip": "If your environment stores, processes, transmits, or can affect account data security, PCI DSS applies regardless of size.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 2
  },
  {
    "id": 42,
    "question": "A cloud provider hosts virtual machines (VMs) for forty different merchants on shared physical server hardware, where each merchant stores or processes cardholder data. What additional requirements apply to this hosting provider under PCI DSS?",
    "options": [
      "Appendix A1 applies because the entity is a Multi-Tenant Service Provider hosting cardholder data on shared infrastructure.",
      "Appendix A2 applies because the provider must eliminate legacy encryption protocols across all tenant hypervisors.",
      "Appendix A3 applies because the entity must implement supplementary validation criteria as a designated entity.",
      "No appendix applies because multi-tenant cloud providers are classified as out of scope if tenant storage is encrypted."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Scope & Segmentation",
    "explanation": "Appendix A1 applies specifically to Multi-Tenant Service Providers (MTSPs) that host cardholder data or provide shared infrastructure, platforms, or applications to multiple customers. Appendix A2 addresses legacy SSL/early TLS, while Appendix A3 contains Designated Entities Supplementary Validation (DESV) requirements.",
    "tip": "Multi-tenant cloud providers hosting multiple merchants on shared hardware must comply with Appendix A1.",
    "v4_ref": "PCI DSS Appendix A1",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Scope & Segmentation",
      "Appendix A1",
      "Multi-Tenant Service Providers",
      "Cloud Scoping"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Appendix A1",
    "whyCorrect": "Under PCI DSS v4.0.1, a service provider that offers various customers shared infrastructure, platforms, or applications where cardholder data is stored, processed, or transmitted is a Multi-Tenant Service Provider (MTSP). Consequently, it must satisfy all additional requirements in Appendix A1 in addition to the core requirements for service providers.",
    "optionReasons": [
      "Correct: Hosting multiple merchants' cardholder data workloads on shared physical infrastructure classifies the provider as a Multi-Tenant Service Provider subject to Appendix A1.",
      "Appendix A2 applies specifically to entities that still use SSL or early TLS in POS/POI terminal environments, not multi-tenant cloud hosting.",
      "Appendix A3 contains Designated Entities Supplementary Validation (DESV) requirements, which only apply if specifically mandated by a payment brand or acquirer.",
      "Encrypting tenant storage does not remove a multi-tenant service provider from PCI DSS scope; the shared hypervisor and management plane remain in scope."
    ],
    "memoryTip": "Shared infrastructure hosting multiple customers' CDEs triggers Appendix A1 (Multi-Tenant Service Providers).",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 101
  },
  {
    "id": 43,
    "question": "A retail call centre uses a corporate VoIP telephone system on an unsegmented internal VLAN to take customer card payments over the phone. Call recordings are paused manually by agents, but VoIP media streams traverse the corporate core switch. How does this affect PCI DSS scope?",
    "options": [
      "VoIP phones and call servers are automatically exempt from PCI DSS because voice audio is analogue speech rather than digital account data.",
      "The VoIP network infrastructure, call servers, and unsegmented VLAN are in PCI DSS scope because spoken cardholder data is transmitted digitally across IP.",
      "Only the agents' paper notepads are in scope, provided the merchant signs an annual risk acceptance waiver with its telecommunications carrier.",
      "VoIP infrastructure enters scope only if the call centre processes more than six million telephone card transactions within a twelve-month period."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Digitised voice traffic carrying spoken PAN and SAD over an IP network (VoIP) is treated as electronic transmission of account data. Unless suppressed or isolated before entering the corporate network (for example via validated DTMF masking/redirect at the telecom carrier edge), the VoIP phones, call managers, recording servers, and any unsegmented VLAN they share are in PCI DSS scope.",
    "tip": "Analogue PSTN phone lines alone aren't IP networks, but internal VoIP systems carrying spoken card numbers are in PCI DSS scope unless carrier-edge DTMF isolation prevents card audio reaching your network.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements) & Telephone-Based Payment Guidance",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Scoping",
      "VoIP",
      "Call Centre"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements) & Telephone-Based Payment Guidance",
    "whyCorrect": "Digitised voice traffic carrying spoken PAN and SAD over an IP network (VoIP) is treated as electronic transmission of account data. Unless suppressed or isolated before entering the corporate network (for example via validated DTMF masking/redirect at the telecom carrier edge), the VoIP phones, call managers, recording servers, and any unsegmented VLAN they share are in PCI DSS scope.",
    "optionReasons": [
      "Once voice is packetised over IP (VoIP), spoken account data travels as digital network packets and is fully subject to PCI DSS scoping.",
      "Correct: VoIP components and any unsegmented network carrying digitised spoken card data transmit account data electronically and fall into PCI DSS scope.",
      "Telecommunications carrier waivers cannot exempt internal merchant IP infrastructure that transmits or records spoken account data.",
      "PCI DSS scoping depends on whether systems store, process, transmit, or impact account data—never on annual transaction volume thresholds."
    ],
    "memoryTip": "Analogue PSTN phone lines alone aren't IP networks, but internal VoIP systems carrying spoken card numbers are in PCI DSS scope unless carrier-edge DTMF isolation prevents card audio reaching your network.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 541
  },
  {
    "id": 44,
    "question": "During a scoping workshop, an architect notes that an internal DNS server and an NTP time server sit on a management subnet outside the CDE firewall, providing name resolution and clock synchronisation to CDE payment servers. Are those DNS and NTP servers in scope for PCI DSS?",
    "options": [
      "No, because neither server ever stores, processes, or transmits Primary Account Numbers or Sensitive Authentication Data.",
      "No, provided outbound UDP ports 53 and 123 are documented on the semi-annual network security control review spreadsheet.",
      "Yes, because systems providing security or operational services that can affect the security of the CDE are in-scope security-impacting systems.",
      "Yes, but exclusively for Requirement 10 time-synchronisation checks while remaining exempt from patching and access control rules."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "PCI DSS scope includes not only CDE systems that store, process, or transmit account data, but also connected-to and security-impacting systems—such as authentication servers, firewalls, SIEMs, patch servers, DNS, and NTP servers—whose compromise or misconfiguration could impact the security of the CDE.",
    "tip": "If compromising a server (AD, DNS, NTP, SIEM, jump box, patch server) could weaken or redirect the CDE, that server is in PCI DSS scope.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Scoping",
      "Security-Impacting Systems",
      "DNS & NTP"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements)",
    "whyCorrect": "PCI DSS scope includes not only CDE systems that store, process, or transmit account data, but also connected-to and security-impacting systems—such as authentication servers, firewalls, SIEMs, patch servers, DNS, and NTP servers—whose compromise or misconfiguration could impact the security of the CDE.",
    "optionReasons": [
      "A system does not need to touch PAN or SAD directly to be in scope if it controls or impacts the security or operation of CDE components.",
      "Documenting firewall ports satisfies Requirement 1.2.5/1.2.7 but does not remove connected or security-impacting infrastructure from PCI DSS scope.",
      "Correct: DNS and NTP servers serving the CDE can redirect payment traffic or corrupt forensic timestamps, making them in-scope security-impacting systems.",
      "In-scope security-impacting systems must meet all applicable PCI DSS requirements (such as hardening, patching, MFA/access controls, and logging), not just a single clause."
    ],
    "memoryTip": "If compromising a server (AD, DNS, NTP, SIEM, jump box, patch server) could weaken or redirect the CDE, that server is in PCI DSS scope.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 542
  },
  {
    "id": 45,
    "question": "During a QSA on-site Report on Compliance assessment, a large enterprise wants to validate 95% of PCI DSS requirements using the standard Defined Approach and use the Customised Approach for just three specific technical controls. Is mixing approaches permitted?",
    "options": [
      "No, an organisation must commit its entire assessment exclusively to either the Defined Approach or the Customised Approach.",
      "Yes, eligible ROC-assessed entities may mix the Defined Approach and Customised Approach across different requirements—or even for different system components within the same requirement.",
      "Yes, provided the enterprise reports those three controls on a separate SAQ A questionnaire alongside its primary Report on Compliance.",
      "No, unless the enterprise first proves a legitimate legacy hardware constraint preventing compliance with those three Defined Approach controls."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "PCI DSS v4.0.1 explicitly permits organisations undergoing a ROC assessment to use both the Defined Approach and the Customised Approach within the same assessment—applying the Defined Approach to most requirements while applying the Customised Approach to specific requirements (or even specific system populations within a single requirement), except where a requirement explicitly prohibits the Customised Approach.",
    "tip": "In a ROC, you can mix Defined + Customised Approaches per requirement (except clauses like 3.3.1 that forbid Customised Approach)—and no 'constraint' is required for Customised!",
    "v4_ref": "PCI DSS v4.0.1 Section 8 (Approaches for Implementing and Validating PCI DSS)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Customised Approach",
      "Defined Approach",
      "Mix & Match"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 8 (Approaches for Implementing and Validating PCI DSS)",
    "whyCorrect": "PCI DSS v4.0.1 explicitly permits organisations undergoing a ROC assessment to use both the Defined Approach and the Customised Approach within the same assessment—applying the Defined Approach to most requirements while applying the Customised Approach to specific requirements (or even specific system populations within a single requirement), except where a requirement explicitly prohibits the Customised Approach.",
    "optionReasons": [
      "PCI DSS v4.0.1 was deliberately designed so organisations can adopt the Customised Approach selectively on individual controls rather than all-or-nothing.",
      "Correct: Entities undergoing a ROC can combine the Defined Approach and Customised Approach across different requirements or distinct system groups, unless a clause forbids the Customised Approach.",
      "The Customised Approach is strictly prohibited on all SAQs; it can only be validated within a formal ROC by a QSA or qualified ISA.",
      "A documented technical or business constraint is required for Compensating Controls (Appendix B/C), NOT for the Customised Approach (Appendix D/E)."
    ],
    "memoryTip": "In a ROC, you can mix Defined + Customised Approaches per requirement (except clauses like 3.3.1 that forbid Customised Approach)—and no 'constraint' is required for Customised!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 545
  },
  {
    "id": 46,
    "question": "Can an assessed organisation use the PCI DSS v4.0.1 Customised Approach to meet Requirement 3.3.1 (the prohibition on retaining Sensitive Authentication Data after authorisation)?",
    "options": [
      "Yes, provided a QSA designs bespoke penetration tests verifying that stored CVV2 values remain inside an isolated vault.",
      "Yes, any organisation completing SAQ D may submit an Appendix E Targeted Risk Analysis to justify retaining encrypted PIN blocks.",
      "No, certain requirements—including Requirement 3.3.1 on non-retention of SAD—explicitly state that the Customised Approach is not available.",
      "No, because the Customised Approach is restricted solely to physical security controls under Requirement 9."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "While most PCI DSS v4.0.1 requirements include a Customised Approach Objective, a small number of absolute prohibitions—most notably Requirement 3.3.1 (not retaining SAD after authorisation)—explicitly state: 'This requirement is not eligible for the customized approach.'",
    "tip": "Watch for the classic v4.0.1 exam trap: Requirement 3.3.1 (never store SAD after authorisation) is explicitly NOT eligible for the Customised Approach!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 3.3.1 Customized Approach Objective",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Customised Approach",
      "Prohibited Requirements",
      "SAD"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 3.3.1 Customized Approach Objective",
    "whyCorrect": "While most PCI DSS v4.0.1 requirements include a Customised Approach Objective, a small number of absolute prohibitions—most notably Requirement 3.3.1 (not retaining SAD after authorisation)—explicitly state: 'This requirement is not eligible for the customized approach.'",
    "optionReasons": [
      "Not even a QSA can authorise a Customised Approach where the standard explicitly declares a requirement ineligible.",
      "SAQ entities can never use the Customised Approach for any requirement, and post-authorisation SAD retention is forbidden regardless.",
      "Correct: Requirement 3.3.1 explicitly prohibits using the Customised Approach (and similarly prohibits compensating controls for keeping SAD post-authorisation).",
      "The Customised Approach is available across almost all technical and operational requirements (1–12), except specific excluded clauses such as 3.3.1."
    ],
    "memoryTip": "Watch for the classic v4.0.1 exam trap: Requirement 3.3.1 (never store SAD after authorisation) is explicitly NOT eligible for the Customised Approach!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 546
  },
  {
    "id": 47,
    "question": "A retailer replaces all stored PANs in its CRM and analytics servers with irreversible format-preserving tokens generated by an on-premises Token Vault server that the retailer manages internally. Which systems remain in PCI DSS scope?",
    "options": [
      "Neither the CRM servers nor the on-premises Token Vault remain in scope once tokens replace fourteen-digit numbers in reports.",
      "Only external payment brand settlement gateways remain in scope because on-premises token vaults are regulated solely under ISO 27001.",
      "All CRM and analytics servers remain permanently in scope even if segmented and holding only irreversible tokens with zero detokenisation capability.",
      "The on-premises Token Vault remain fully in PCI DSS scope."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Tokenisation can remove downstream systems (such as segmented CRM or analytics servers holding only tokens with no ability to detokenise or retrieve PAN) from PCI DSS scope, PROVIDED they are properly segmented. However, the Token Vault itself stores the PAN-to-token mapping (and point-of-capture systems still touch live PAN before tokenisation), so the Token Vault and capture channels remain fully in PCI DSS scope.",
    "tip": "Tokenisation shrinks scope for isolated downstream token-only apps, NEVER for the Token Vault itself or systems that handle PAN before it is tokenised.",
    "v4_ref": "PCI DSS v4.0.1 Scoping Guidance & PCI SSC Tokenization Guidelines",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Tokenisation",
      "Scope Reduction",
      "Token Vault"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Scoping Guidance & PCI SSC Tokenization Guidelines",
    "whyCorrect": "Tokenisation can remove downstream systems (such as segmented CRM or analytics servers holding only tokens with no ability to detokenise or retrieve PAN) from PCI DSS scope, PROVIDED they are properly segmented. However, the Token Vault itself stores the PAN-to-token mapping (and point-of-capture systems still touch live PAN before tokenisation), so the Token Vault and capture channels remain fully in PCI DSS scope.",
    "optionReasons": [
      "An on-premises Token Vault stores live PANs and cryptographic keys/mappings, placing it squarely inside the Cardholder Data Environment.",
      "On-premises tokenisation servers storing PANs are core CDE components governed directly by PCI DSS.",
      "If downstream systems store only tokens, cannot retrieve PANs, and are isolated from the CDE/Token Vault, tokenisation successfully removes them from scope.",
      "Correct: Properly segmented token-only downstream systems can be scoped out, while the on-premises Token Vault, its security-impacting systems, and initial PAN-capture interfaces stay fully in scope."
    ],
    "memoryTip": "Tokenisation shrinks scope for isolated downstream token-only apps, NEVER for the Token Vault itself or systems that handle PAN before it is tokenised.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 547
  },
  {
    "id": 48,
    "question": "A merchant migrates its e-commerce database from an on-premises server room to a PCI DSS–validated Infrastructure-as-a-Service (IaaS) cloud provider. Which PCI DSS responsibilities transfer completely to the IaaS provider?",
    "options": [
      "Physical data-centre security and hypervisor hardware controls typically sit with the IaaS provider, whereas guest OS, database encryption, access control, and app security remain with the merchant.",
      "All twelve PCI DSS requirements transfer automatically once the cloud provider supplies a current Attestation of Compliance.",
      "Guest operating system patching and web application firewall rule tuning transfer to the IaaS provider, while physical rack locks stay with the merchant.",
      "None; the merchant must dispatch its own QSA to physically inspect the cloud provider's biometric server-hall doors every quarter."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "In an IaaS cloud model, responsibility is shared (documented in a Requirement 12.8.5 responsibility matrix): the cloud provider typically manages physical facility security (Requirement 9 for data centres) and underlying hypervisor/hardware infrastructure, while the merchant remains responsible for everything it builds and configures above the hypervisor (guest OS, NSC security groups, data encryption/keys, IAM/MFA, logging, and web applications).",
    "tip": "IaaS = Provider owns physical racks & hypervisor; Customer owns guest OS, cloud firewall rules, keys, MFA, logs, and apps (always verify the Req 12.8.5 Responsibility Matrix!).",
    "v4_ref": "PCI DSS v4.0.1 Appendix A1 & Cloud Computing Guidelines",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Cloud Shared Responsibility",
      "SaaS vs IaaS"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Appendix A1 & Cloud Computing Guidelines",
    "whyCorrect": "In an IaaS cloud model, responsibility is shared (documented in a Requirement 12.8.5 responsibility matrix): the cloud provider typically manages physical facility security (Requirement 9 for data centres) and underlying hypervisor/hardware infrastructure, while the merchant remains responsible for everything it builds and configures above the hypervisor (guest OS, NSC security groups, data encryption/keys, IAM/MFA, logging, and web applications).",
    "optionReasons": [
      "Correct: Under IaaS shared responsibility, the provider secures physical facilities and host hardware/hypervisors while the customer secures guest OS, data, keys, access, and applications.",
      "Outsourcing infrastructure never transfers ultimate compliance accountability or customer-layer configuration controls.",
      "This reverses the IaaS model: physical racks belong to the cloud provider, while guest OS patching and WAF rules belong to the customer.",
      "Merchants rely on the cloud provider's validated PCI DSS AOC and responsibility matrix for physical data-centre controls rather than physically auditing hyperscale facilities themselves."
    ],
    "memoryTip": "IaaS = Provider owns physical racks & hypervisor; Customer owns guest OS, cloud firewall rules, keys, MFA, logs, and apps (always verify the Req 12.8.5 Responsibility Matrix!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 548
  },
  {
    "id": 49,
    "question": "Who is ultimately responsible for performing and documenting the formal annual PCI DSS scope confirmation exercise required under Requirement 12.5.2—and can the entity rely solely on its QSA to define the scope during the annual audit?",
    "options": [
      "The QSA holds sole responsibility for defining PCI DSS scope during on-site fieldwork so the merchant avoids bias.",
      "The acquiring bank defines the technical CDE boundary annually using external Approved Scanning Vendor IP discovery sweeps.",
      "The assessed entity itself must perform and document its own PCI DSS scope confirmation at least annually, separate from the assessor's validation.",
      "Scope confirmation is optional for merchants unless a corporate merger or acquisition occurs during the calendar year."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "PCI DSS v4.0.1 Requirement 12.5.2 explicitly states that the assessed entity itself is responsible for identifying, confirming, and documenting its PCI DSS scope at least every 12 months (every 6 months for service providers under 12.5.2.1) and after significant changes. While an assessor validates the accuracy of scope during an assessment, the entity cannot outsource its own annual scope-confirmation duty solely to the QSA engagement.",
    "tip": "Huge exam favourite: The ENTITY owns defining and confirming PCI DSS scope (Req 12.5.2)—the QSA validates it, never replaces the entity's duty!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 12.5.2",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Annual Scope Confirmation",
      "Req 12.5.2"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 12.5.2",
    "whyCorrect": "PCI DSS v4.0.1 Requirement 12.5.2 explicitly states that the assessed entity itself is responsible for identifying, confirming, and documenting its PCI DSS scope at least every 12 months (every 6 months for service providers under 12.5.2.1) and after significant changes. While an assessor validates the accuracy of scope during an assessment, the entity cannot outsource its own annual scope-confirmation duty solely to the QSA engagement.",
    "optionReasons": [
      "Assessors independently verify that scope is accurate during an audit, but PCI DSS explicitly prohibits entities from relying on the assessor to perform the entity's own Req 12.5.2 scope confirmation.",
      "Acquirers oversee merchant compliance reporting and ASV scans check external IPs, neither of which maps internal CDE data flows.",
      "Correct: Requirement 12.5.2 places formal scope confirmation squarely on the assessed entity (annually for merchants, every 6 months for service providers), including data-flow reviews and segmentation checks.",
      "Annual scope confirmation is mandatory for all entities under Requirement 12.5.2, not only during mergers or acquisitions."
    ],
    "memoryTip": "Huge exam favourite: The ENTITY owns defining and confirming PCI DSS scope (Req 12.5.2)—the QSA validates it, never replaces the entity's duty!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 550
  },
  {
    "id": 50,
    "question": "Company A encrypts PANs using AES-256 and transmits the ciphertext files to Company B (a cloud backup storage provider). Company B stores the encrypted files but has ZERO access to the decryption keys or cryptographic processes. How does PCI DSS scoping apply to the encrypted data?",
    "options": [
      "Encrypted cardholder data remains in PCI DSS scope for Company A, while Company B only scopes in physical/access controls agreed for storing ciphertext if it truly cannot decrypt.",
      "Encrypted cardholder data is completely exempt from PCI DSS for both Company A and Company B because AES-256 renders it unreadable.",
      "Company B must complete full Requirement 3 cryptographic key-custodian ceremonies even though it never possesses Company A's keys.",
      "Encryption alone removes all servers inside Company A's database cluster from PCI DSS scope without requiring network segmentation."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Under PCI DSS v4.0.1 scoping rules ('Encrypted Cardholder Data and Impact on PCI DSS Scope'), encrypted CHD is STILL cardholder data and remains fully in scope for any entity that possesses the decryption keys or performs encryption/decryption (Company A). Only a third party storing solely ciphertext with zero access to decryption keys or cleartext processes (Company B) may have reduced applicability, apart from agreed storage/access responsibilities.",
    "tip": "Golden Scoping Rule: Encrypted PAN is STILL in PCI DSS scope if your organisation holds or can access the decryption keys!",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Encrypted Cardholder Data and Impact on PCI DSS Scope)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Encrypted PAN Scope",
      "Decryption Keys"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Encrypted Cardholder Data and Impact on PCI DSS Scope)",
    "whyCorrect": "Under PCI DSS v4.0.1 scoping rules ('Encrypted Cardholder Data and Impact on PCI DSS Scope'), encrypted CHD is STILL cardholder data and remains fully in scope for any entity that possesses the decryption keys or performs encryption/decryption (Company A). Only a third party storing solely ciphertext with zero access to decryption keys or cleartext processes (Company B) may have reduced applicability, apart from agreed storage/access responsibilities.",
    "optionReasons": [
      "Correct: Any entity with access to decryption keys (Company A) keeps those encrypted data stores in full PCI DSS scope, whereas an external party holding only ciphertext without keys cannot decrypt the PAN.",
      "Encryption NEVER removes cardholder data from PCI DSS scope inside the organisation that controls the encryption or decryption keys.",
      "An entity that neither generates, stores, nor accesses cryptographic keys cannot perform key-custodian ceremonies for keys it does not hold.",
      "Inside Company A's own environment, encrypting a database satisfies Requirement 3.5.1, NOT scope removal!"
    ],
    "memoryTip": "Golden Scoping Rule: Encrypted PAN is STILL in PCI DSS scope if your organisation holds or can access the decryption keys!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 552
  },
  {
    "id": 51,
    "question": "PCI DSS v4.0.1 defines two distinct Targeted Risk Analysis (TRA) requirements: Requirement 12.3.1 and Requirement 12.3.2. What is the exact difference between them?",
    "options": [
      "Req 12.3.1 applies exclusively to Level 1 merchants, whereas Req 12.3.2 applies exclusively to multi-tenant service providers.",
      "Req 12.3.1 justifies entity-defined execution frequencies for flexible Defined Approach controls.",
      "Req 12.3.1 replaces quarterly external ASV vulnerability scans, whereas Req 12.3.2 replaces annual internal penetration tests.",
      "Req 12.3.1 documents Appendix C Compensating Controls constraints, whereas Req 12.3.2 documents SAQ A website redirects."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "PCI DSS v4.0.1 split Targeted Risk Analyses into two clauses: Requirement 12.3.1 governs TRAs for any Defined Approach requirement that gives the entity flexibility over *how frequently* an activity is performed (such as POI inspections under 9.5.1.2.1 or periodic log reviews under 10.4.2.1), whereas Requirement 12.3.2 governs TRAs required for every requirement met via the Customised Approach (Appendix E).",
    "tip": "TRA pair to know cold: 12.3.1 = Flexible Frequency (Defined Approach); 12.3.2 = Customised Approach (Appendix E, reviewed annually).",
    "v4_ref": "PCI DSS v4.0.1 Requirements 12.3.1 & 12.3.2",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Targeted Risk Analysis",
      "Req 12.3.1 vs 12.3.2"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 12.3.1 & 12.3.2",
    "whyCorrect": "PCI DSS v4.0.1 split Targeted Risk Analyses into two clauses: Requirement 12.3.1 governs TRAs for any Defined Approach requirement that gives the entity flexibility over *how frequently* an activity is performed (such as POI inspections under 9.5.1.2.1 or periodic log reviews under 10.4.2.1), whereas Requirement 12.3.2 governs TRAs required for every requirement met via the Customised Approach (Appendix E).",
    "optionReasons": [
      "Both 12.3.1 and 12.3.2 apply based on which validation approach or flexible-frequency control an entity uses, not merchant tier vs service-provider status.",
      "Correct: Requirement 12.3.1 justifies entity-defined frequencies in flexible Defined Approach clauses, while Requirement 12.3.2 underpins every Customised Approach control.",
      "Neither TRA replaces mandatory quarterly ASV scans (Req 11.3.2) or annual penetration testing (Req 11.4).",
      "Compensating controls use Appendix B/C worksheets, and SAQ A cannot use the Customised Approach (12.3.2) at all."
    ],
    "memoryTip": "TRA pair to know cold: 12.3.1 = Flexible Frequency (Defined Approach); 12.3.2 = Customised Approach (Appendix E, reviewed annually).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 553
  },
  {
    "id": 52,
    "question": "A medium-sized retailer places its POS back-office server on VLAN 10 and its corporate office laptops on VLAN 20, connected to a Layer-3 core switch that routes all traffic freely between VLAN 10 and VLAN 20 with no access control lists or firewall rules. Are the office laptops on VLAN 20 out of PCI DSS scope?",
    "options": [
      "Yes, assigning different IEEE 802.1Q VLAN IDs automatically achieves valid PCI DSS network segmentation.",
      "Yes, provided office staff sign an acceptable-use policy promising never to connect to the POS back-office server.",
      "No, because unrestricted Layer-3 routing between VLANs allows direct connectivity to the CDE, keeping VLAN 20 in PCI DSS scope.",
      "No, because VLAN technology is prohibited by PCI DSS and only air-gapped physical cabling can ever segment a CDE."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Simply placing systems on separate VLANs or subnets does NOT achieve PCI DSS segmentation if a Layer-3 router or switch routes traffic freely between them. Valid segmentation requires enforcing Network Security Controls (such as firewall rules or strict router ACLs) that block unauthorised traffic between out-of-scope networks and the CDE, validated by segmentation penetration testing.",
    "tip": "VLANs alone ≠ Segmentation! If a router routes freely between VLANs without strict deny-by-default firewall/ACL filtering, both VLANs remain in scope.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Segmentation)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Flat Network",
      "VLANs vs NSCs"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Segmentation)",
    "whyCorrect": "Simply placing systems on separate VLANs or subnets does NOT achieve PCI DSS segmentation if a Layer-3 router or switch routes traffic freely between them. Valid segmentation requires enforcing Network Security Controls (such as firewall rules or strict router ACLs) that block unauthorised traffic between out-of-scope networks and the CDE, validated by segmentation penetration testing.",
    "optionReasons": [
      "VLAN tags without inter-VLAN traffic filtering provide broadcast separation only—not security isolation—when a switch routes freely between them.",
      "Administrative policies alone cannot segment a network; technical isolation controls must actually prevent network communication.",
      "Correct: Without NSC rules blocking unauthorised traffic between VLAN 20 and VLAN 10, VLAN 20 has direct network connectivity to the CDE and remains in scope.",
      "Logical segmentation using firewalls, cloud security groups, or strictly ACL-enforced virtual routers IS valid under PCI DSS; physical air-gapping is not required."
    ],
    "memoryTip": "VLANs alone ≠ Segmentation! If a router routes freely between VLANs without strict deny-by-default firewall/ACL filtering, both VLANs remain in scope.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 554
  },
  {
    "id": 53,
    "question": "What is the primary purpose of embedding PCI DSS controls into 'Business-as-Usual' (BAU) operational activities?",
    "options": [
      "To allow an enterprise to skip alternate annual assessments once it passes two consecutive QSA audits.",
      "To transfer ongoing vulnerability management monitoring liability from the merchant to its Approved Scanning Vendor.",
      "To qualify a Level 1 merchant to downgrade its reporting obligation from a Report on Compliance to SAQ A.",
      "To maintain continuous year-round security and prevent compliance from lapsing between point-in-time annual assessments."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "PCI DSS emphasises Business-as-Usual (BAU) practices—such as ongoing monitoring of security controls, prompt detection of control failures, change-management impact reviews, and periodic review of hardware/software technologies—so security remains effective 365 days a year rather than treating compliance as a frantic once-a-year audit event.",
    "tip": "BAU = keeping PCI DSS controls alive 365 days a year (monitoring, change management, prompt failure response), not a once-a-year scramble.",
    "v4_ref": "PCI DSS v4.0.1 Section 5 (Best Practices for Implementing PCI DSS into Business-as-Usual Processes)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Business-as-Usual",
      "BAU"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Section 5 (Best Practices for Implementing PCI DSS into Business-as-Usual Processes)",
    "whyCorrect": "PCI DSS emphasises Business-as-Usual (BAU) practices—such as ongoing monitoring of security controls, prompt detection of control failures, change-management impact reviews, and periodic review of hardware/software technologies—so security remains effective 365 days a year rather than treating compliance as a frantic once-a-year audit event.",
    "optionReasons": [
      "BAU never waives annual compliance validation cycles set by payment brands or acquirers.",
      "ASVs perform external quarterly scans; the assessed entity always retains responsibility for its own continuous vulnerability management.",
      "Merchant levels and ROC vs SAQ obligations are set by payment brands/acquirers based on transaction volume and risk, not BAU maturity.",
      "Correct: BAU integrates monitoring, change control, and failure response into daily operations so security does not decay between annual assessments."
    ],
    "memoryTip": "BAU = keeping PCI DSS controls alive 365 days a year (monitoring, change management, prompt failure response), not a once-a-year scramble.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 555
  },
  {
    "id": 54,
    "question": "A finance clerk uses her standard corporate Windows laptop—which also runs Microsoft Outlook email, general web browsing, and shared drive access on the corporate LAN—to log into a payment processor's browser Virtual Terminal twice a week to key in customer card numbers. What is in PCI DSS scope?",
    "options": [
      "Only the web browser tab while logged into the payment processor portal; the laptop and corporate LAN remain out of scope.",
      "Only the finance department's laser printer used to print monthly bank reconciliation summaries.",
      "Nothing on the merchant's premises, because the Virtual Terminal web application is hosted by a PCI DSS–validated processor.",
      "The finance clerk's laptop AND the entire unsegmented corporate LAN to which that laptop connects are brought into PCI DSS scope."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Because cardholder data is typed directly into the clerk's laptop keyboard and transmitted through its browser, that laptop processes and transmits CHD (making it part of the CDE). Because that laptop sits directly on the unsegmented corporate LAN alongside email and office systems, every system on that unsegmented LAN is pulled into PCI DSS scope!",
    "tip": "Never run a browser Virtual Terminal on a general-purpose office PC on a flat LAN—doing so drags the PC AND the whole corporate LAN into PCI DSS scope (and ruins SAQ C-VT eligibility!).",
    "v4_ref": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Corporate Workstation",
      "Virtual Terminal"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Scope of PCI DSS Requirements)",
    "whyCorrect": "Because cardholder data is typed directly into the clerk's laptop keyboard and transmitted through its browser, that laptop processes and transmits CHD (making it part of the CDE). Because that laptop sits directly on the unsegmented corporate LAN alongside email and office systems, every system on that unsegmented LAN is pulled into PCI DSS scope!",
    "optionReasons": [
      "PCI DSS scopes entire system components and connected network segments, never an individual browser tab.",
      "Reconciliation summaries without full PANs do not define scope; the unsegmented Virtual Terminal workstation does.",
      "Hosting the Virtual Terminal externally secures the processor's server, not the merchant's endpoint where card digits are typed (and where keyloggers or malware could steal them).",
      "Correct: Keying PANs on a workstation brings that workstation into the CDE, and without network segmentation isolating that workstation, the entire connected corporate LAN enters PCI DSS scope."
    ],
    "memoryTip": "Never run a browser Virtual Terminal on a general-purpose office PC on a flat LAN—doing so drags the PC AND the whole corporate LAN into PCI DSS scope (and ruins SAQ C-VT eligibility!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 559
  },
  {
    "id": 55,
    "question": "An enterprise received QSA approval for an Appendix C Compensating Control during last year's Report on Compliance because a legacy payment application could not support 12-character passwords. During this year's assessment, the vendor released an update supporting 16-character passwords, though upgrading requires a scheduled maintenance window. Remains the compensating control valid?",
    "options": [
      "No, every Compensating Control must be re-evaluated at each annual assessment, and once the underlying technical constraint no longer exists, the original PCI DSS requirement must be met.",
      "Yes, approved Compensating Controls remain valid for three years matching the PCIP credential lifecycle.",
      "Yes, provided executive management signs a memo confirming the existing compensating control suffered zero security breaches.",
      "No, unless the organisation converts the expired Compensating Control into an SAQ D self-declared permanent exemption."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "Compensating controls are temporary, assessment-specific measures documented in Appendix C that remain valid ONLY for the current assessment cycle while a legitimate technical or documented business constraint persists. At every annual assessment, the QSA must verify whether the constraint still exists; once a vendor patch removes the technical constraint, the entity must implement the actual PCI DSS requirement.",
    "tip": "Compensating Controls expire every assessment cycle: each year the assessor re-checks if the constraint still exists—if a vendor patch fixed it, you must comply directly!",
    "v4_ref": "PCI DSS v4.0.1 Appendix B & Appendix C (Compensating Controls)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Compensating Controls",
      "Validity Period"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Appendix B & Appendix C (Compensating Controls)",
    "whyCorrect": "Compensating controls are temporary, assessment-specific measures documented in Appendix C that remain valid ONLY for the current assessment cycle while a legitimate technical or documented business constraint persists. At every annual assessment, the QSA must verify whether the constraint still exists; once a vendor patch removes the technical constraint, the entity must implement the actual PCI DSS requirement.",
    "optionReasons": [
      "Correct: Compensating controls apply only while the documented constraint remains genuine and must be re-validated at every annual assessment.",
      "Compensating controls never carry a three-year blanket approval; they are re-assessed every year.",
      "Zero past breaches does not allow keeping a compensating control once the system natively supports the PCI DSS control.",
      "There is no permanent exemption mechanism in SAQ D or PCI DSS."
    ],
    "memoryTip": "Compensating Controls expire every assessment cycle: each year the assessor re-checks if the constraint still exists—if a vendor patch fixed it, you must comply directly!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 560
  },
  {
    "id": 56,
    "question": "A university accepts credit cards for student tuition and campus bookshop purchases, AND also operates a shared data-centre firewall and payment gateway service on behalf of three independent local charities. How is the university classified under PCI DSS?",
    "options": [
      "Solely as a Merchant, because higher-education institutions are non-profit entities rather than commercial IT vendors.",
      "As BOTH a Merchant (for its own tuition/bookshop acceptance) and a Service Provider.",
      "Solely as an Acquirer, because routing transactions for three external charities classifies it as a financial institution.",
      "Exempt from service-provider requirements unless it charges the three charities a commercial profit margin."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under PCI DSS v4.0.1, an organisation that accepts payment cards for its own goods/services AND stores, processes, transmits, or impacts the security of account data on behalf of other distinct legal entities is classified as BOTH a Merchant and a Service Provider—meaning its service-provider environment must also satisfy all 'Additional Requirements for Service Providers Only'.",
    "tip": "Fee or no fee: if you accept cards for your own sales AND manage CHD/CDE security for separate legal entities, you are BOTH a Merchant and a Service Provider!",
    "v4_ref": "PCI DSS v4.0.1 Section 2 (When an Entity is Both a Merchant and a Service Provider)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Merchant AND Service Provider",
      "Dual Role"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 2 (When an Entity is Both a Merchant and a Service Provider)",
    "whyCorrect": "Under PCI DSS v4.0.1, an organisation that accepts payment cards for its own goods/services AND stores, processes, transmits, or impacts the security of account data on behalf of other distinct legal entities is classified as BOTH a Merchant and a Service Provider—meaning its service-provider environment must also satisfy all 'Additional Requirements for Service Providers Only'.",
    "optionReasons": [
      "Non-profit status does not exempt an organisation from Merchant or Service Provider classification under PCI DSS.",
      "Correct: Accepting cards for its own sales makes it a Merchant, while providing payment or CDE-security services to separate legal entities makes it a Service Provider as well.",
      "Only licensed financial institutions holding principal payment-brand acquiring memberships are Acquirers.",
      "Whether a fee or profit is charged is irrelevant; handling or impacting account data security for another legal entity triggers Service Provider status."
    ],
    "memoryTip": "Fee or no fee: if you accept cards for your own sales AND manage CHD/CDE security for separate legal entities, you are BOTH a Merchant and a Service Provider!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 561
  },
  {
    "id": 57,
    "question": "Which of the following items are explicitly included within the PCI DSS v4.0.1 definition of 'system components' when determining assessment scope?",
    "options": [
      "Only physical bare-metal rack servers and hardware payment terminals bearing manufacturer serial numbers.",
      "Exclusively relational database engines storing more than one thousand Primary Account Numbers at rest.",
      "Network devices, servers, computing devices, virtual components, cloud components, containers, serverless functions, and applications.",
      "Only employee workstations located inside the same physical building as the merchant's retail point-of-sale lanes."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "PCI DSS v4.0.1 defines 'system components' broadly to encompass physical and virtual infrastructure alike: network devices, servers, computing devices, virtual machines/hypervisors, cloud infrastructure/workloads, containers/orchestration, serverless functions, and off-the-shelf or bespoke software/applications in or connected to/impacting the CDE.",
    "tip": "In PCI DSS v4.0.1, 'system components' covers modern cloud workloads too: VMs, hypervisors, containers, serverless functions, APIs, apps, servers, and NSCs.",
    "v4_ref": "PCI DSS v4.0.1 Section 4 & Glossary (System Components)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "System Component Definition",
      "Cloud & Containers"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Section 4 & Glossary (System Components)",
    "whyCorrect": "PCI DSS v4.0.1 defines 'system components' broadly to encompass physical and virtual infrastructure alike: network devices, servers, computing devices, virtual machines/hypervisors, cloud infrastructure/workloads, containers/orchestration, serverless functions, and off-the-shelf or bespoke software/applications in or connected to/impacting the CDE.",
    "optionReasons": [
      "Limiting scope to physical bare-metal hardware would ignore virtual machines, containers, cloud services, and applications.",
      "Even a single stored, processed, or transmitted PAN—or security-impacting connectivity—places a component in scope; there is no 1,000-record threshold.",
      "Correct: PCI DSS v4.0.1 explicitly defines system components to include physical, virtual, cloud, containerised, serverless, network, endpoint, and application components.",
      "Remote or cloud components outside retail buildings are equally in scope whenever they connect to or impact the CDE."
    ],
    "memoryTip": "In PCI DSS v4.0.1, 'system components' covers modern cloud workloads too: VMs, hypervisors, containers, serverless functions, APIs, apps, servers, and NSCs.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 562
  },
  {
    "id": 58,
    "question": "In a country where national employment privacy legislation strictly forbids retaining workplace CCTV camera footage for longer than 30 days, how does a merchant address PCI DSS Requirement 9.2.1.1 (which requires retaining CDE video camera footage for at least three months, unless otherwise restricted by law)?",
    "options": [
      "PCI DSS overrides national privacy legislation whenever an entity signs a commercial merchant agreement with an acquirer.",
      "Mark the entire Report on Compliance as Non-Compliant until parliament amends the national privacy statute.",
      "Disconnect all CCTV cameras monitoring the data-centre entrance so no video recordings exist to trigger a legal conflict.",
      "Comply with the national 30-day statutory limit and document the legal restriction for the assessor."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "PCI DSS is a contractual industry standard and never supersedes national or local law. Moreover, clauses such as Requirement 9.2.1.1 (3-month CCTV retention) and Requirement 12.7.1 (pre-employment screening) explicitly include 'unless otherwise restricted by law' / 'within the constraints of local laws'—and where a genuine statutory conflict prevents meeting a requirement, the AOC even provides 'Compliant with Legal Exception' subject to documented legal justification.",
    "tip": "Sovereign law ALWAYS wins over PCI DSS—and notice Reqs 9.2.1.1 (CCTV 3m) and 12.7.1 (background checks) explicitly include 'unless restricted by local law'!",
    "v4_ref": "PCI DSS v4.0.1 Section 2 (Relationship between PCI DSS and Local Laws)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Local Laws vs PCI DSS",
      "Sovereign Law Conflict"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 2 (Relationship between PCI DSS and Local Laws)",
    "whyCorrect": "PCI DSS is a contractual industry standard and never supersedes national or local law. Moreover, clauses such as Requirement 9.2.1.1 (3-month CCTV retention) and Requirement 12.7.1 (pre-employment screening) explicitly include 'unless otherwise restricted by law' / 'within the constraints of local laws'—and where a genuine statutory conflict prevents meeting a requirement, the AOC even provides 'Compliant with Legal Exception' subject to documented legal justification.",
    "optionReasons": [
      "Private industry standards and banking contracts never override sovereign national legislation.",
      "A documented statutory restriction does not force a Non-Compliant outcome when handled per the clause's legal-restriction provision or Legal Exception rules.",
      "Removing physical entry monitoring altogether would violate Requirement 9.2.1.1 rather than complying up to the statutory 30-day ceiling.",
      "Correct: National law always takes precedence, Requirement 9.2.1.1 specifically accounts for legal restrictions on video retention, and the entity documents the statutory constraint."
    ],
    "memoryTip": "Sovereign law ALWAYS wins over PCI DSS—and notice Reqs 9.2.1.1 (CCTV 3m) and 12.7.1 (background checks) explicitly include 'unless restricted by local law'!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 563
  },
  {
    "id": 59,
    "question": "A retailer segments its wired POS network completely from its corporate guest Wi-Fi using a dedicated stateful firewall that blocks all traffic between the guest Wi-Fi and the POS VLAN. Is the guest Wi-Fi out of scope for ALL PCI DSS controls, including wireless rogue-AP checks?",
    "options": [
      "Every smartphone belonging to a retail shopper connecting to the guest Wi-Fi becomes an in-scope CDE system component requiring anti-malware.",
      "The guest Wi-Fi systems are segmented out of the CDE, but quarterly rogue wireless testing (Req 11.2.1) must still cover physical retail locations to ensure no unauthorised AP bridges into the wired POS network.",
      "Because a firewall separates the guest Wi-Fi from the POS VLAN, the retailer never needs to scan its retail stores for unauthorised wireless access points.",
      "PCI DSS prohibits operating any guest Wi-Fi network inside the same physical building as a card-present retail checkout lane."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Proper firewall segmentation removes the guest Wi-Fi subnet and shopper smartphones from the CDE; however, Requirement 11.2.1 still mandates quarterly testing across physical CDE locations to verify that nobody has plugged a rogue wireless access point directly into an in-scope wired POS switch port!",
    "tip": "Segmenting Guest Wi-Fi keeps guest phones out of scope, yet quarterly rogue-AP scans (Req 11.2.1) ALWAYS remain mandatory on the physical CDE!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 11.2.1 & Scoping Guidance",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Corporate Wi-Fi Proximity",
      "Rogue Wireless"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 11.2.1 & Scoping Guidance",
    "whyCorrect": "Proper firewall segmentation removes the guest Wi-Fi subnet and shopper smartphones from the CDE; however, Requirement 11.2.1 still mandates quarterly testing across physical CDE locations to verify that nobody has plugged a rogue wireless access point directly into an in-scope wired POS switch port!",
    "optionReasons": [
      "Shopper smartphones on an isolated guest Wi-Fi network have no path to the CDE and are completely out of PCI DSS scope.",
      "Correct: Firewall isolation keeps guest Wi-Fi clients out of scope, while quarterly rogue-AP testing (Req 11.2.1) remains mandatory around the physical POS environment to detect unauthorized wireless bridges.",
      "Requirement 11.2.1 applies even when wireless is segmented or completely prohibited by policy, specifically to catch someone plugging a rogue AP into the wired CDE.",
      "Guest Wi-Fi in retail stores is common and fully compliant provided Network Security Controls isolate it from the CDE."
    ],
    "memoryTip": "Segmenting Guest Wi-Fi keeps guest phones out of scope, yet quarterly rogue-AP scans (Req 11.2.1) ALWAYS remain mandatory on the physical CDE!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 565
  },
  {
    "id": 60,
    "question": "Under the PCI DSS v4.0.1 Customised Approach (Appendix D), how are responsibilities divided between the assessed entity and the assessor (QSA/ISA)?",
    "options": [
      "The QSA designs and implements the technical control for the entity, then attests its own design inside the Report on Compliance.",
      "The PCI Security Standards Council pre-writes the custom testing steps after reviewing the entity's network architecture diagrams.",
      "The entity designs the control, completes the Controls Matrix and Req 12.3.2 Targeted Risk Analysis, and monitors effectiveness; the assessor independently derives custom testing procedures and validates the control.",
      "The entity writes its own testing procedures and executes them internally, while the QSA merely countersigns Part 3 of the AOC."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "Strict independence applies under the Customised Approach: the assessed entity designs, implements, maintains, and documents the bespoke control (producing the Appendix E Controls Matrix and Requirement 12.3.2 Targeted Risk Analysis), while the qualified assessor independently reviews that documentation, derives custom testing procedures, and tests whether the control meets the Customised Approach Objective (without ever designing the control they assess, which would violate QSA independence!).",
    "tip": "Customised Approach split: Entity = Design + Controls Matrix + 12.3.2 TRA; Assessor = Derive custom testing procedures + independently test!",
    "v4_ref": "PCI DSS v4.0.1 Appendix D & Appendix E (Customized Approach)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Customised Approach Roles",
      "QSA vs Entity Duties"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Appendix D & Appendix E (Customized Approach)",
    "whyCorrect": "Strict independence applies under the Customised Approach: the assessed entity designs, implements, maintains, and documents the bespoke control (producing the Appendix E Controls Matrix and Requirement 12.3.2 Targeted Risk Analysis), while the qualified assessor independently reviews that documentation, derives custom testing procedures, and tests whether the control meets the Customised Approach Objective (without ever designing the control they assess, which would violate QSA independence!).",
    "optionReasons": [
      "A QSA designing or implementing controls they subsequently audit violates the PCI SSC Code of Professional Responsibility and QSA independence rules.",
      "The PCI SSC does not pre-approve individual entities' Customised Approach designs or write entity-specific test plans.",
      "Correct: The entity owns control design, the Controls Matrix, and the 12.3.2 TRA; the assessor independently derives custom testing procedures and validates effectiveness.",
      "Under a ROC Customised Approach, the independent assessor—not the assessed entity—must derive and perform the custom testing procedures."
    ],
    "memoryTip": "Customised Approach split: Entity = Design + Controls Matrix + 12.3.2 TRA; Assessor = Derive custom testing procedures + independently test!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 566
  },
  {
    "id": 61,
    "question": "An outsourced IT company remotely administers a merchant's CDE perimeter firewall rules and active directory patching, even though the IT company never stores, processes, or transmits a single payment card number on its own servers. Is the outsourced IT company a Third-Party Service Provider (TPSP) under PCI DSS?",
    "options": [
      "No, an entity can only be a Service Provider if Primary Account Numbers physically traverse its own data-centre routers.",
      "Yes, but only if the outsourced IT company is formally listed as a Qualified Integrator and Reseller by the PCI SSC.",
      "No, outsourced firewall administrators are classified as Internal Security Assessors rather than Third-Party Service Providers.",
      "Yes, any business entity directly involved in managing or controlling components that can impact the security of another entity's CDE is a Service Provider under PCI DSS."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI DSS definition of a Service Provider explicitly covers not only business entities that store, process, or transmit account data on behalf of another entity, MUST ALSO entities that 'could impact the security of the cardholder data environment'—such as managed firewall providers, managed SIEM/SOC providers, web hosting companies, and remote IT administrators with CDE access.",
    "tip": "TPSP definition = stores/processes/transmits CHD for others OR can impact the security of another entity's CDE (e.g. managed firewall, hosting, remote IT admin).",
    "v4_ref": "PCI DSS v4.0.1 Glossary (Service Provider) & Section 2",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Service Provider Impacting Security",
      "Managed Firewall"
    ],
    "studyGroups": [
      "PCI DSS Overview",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Glossary (Service Provider) & Section 2",
    "whyCorrect": "The PCI DSS definition of a Service Provider explicitly covers not only business entities that store, process, or transmit account data on behalf of another entity, MUST ALSO entities that 'could impact the security of the cardholder data environment'—such as managed firewall providers, managed SIEM/SOC providers, web hosting companies, and remote IT administrators with CDE access.",
    "optionReasons": [
      "Touching PAN directly is not required; ability to impact the security of a customer's CDE is sufficient to classify a vendor as a TPSP.",
      "TPSP classification depends on the functional services performed, regardless of whether the vendor holds a QIR listing.",
      "ISAs are internal employees certified by PCI SSC to assess their own sponsoring employer, not third-party managed IT vendors.",
      "Correct: Managing a merchant's CDE perimeter firewall or patching directly impacts CDE security, making the outsourced IT firm a TPSP subject to Requirement 12.8/12.9."
    ],
    "memoryTip": "TPSP definition = stores/processes/transmits CHD for others OR can impact the security of another entity's CDE (e.g. managed firewall, hosting, remote IT admin).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 567
  },
  {
    "id": 62,
    "question": "Under PCI DSS Appendix B, why can an existing PCI DSS requirement—such as having daily audit log reviews under Requirement 10.4.1—NOT be used by itself as a Compensating Control for missing anti-malware or missing password length on a legacy server?",
    "options": [
      "Because Requirement 10 audit logs are reviewed by security analysts rather than database administrators.",
      "Because Compensating Controls may only use hardware appliances manufactured by PCI SSC Participating Organisations.",
      "Because Appendix B prohibits referencing any control from Requirements 10, 11, or 12 inside a Compensating Controls Worksheet.",
      "Because a valid Compensating Control must go 'above and beyond' other PCI DSS requirements—controls already required elsewhere by PCI DSS cannot simply be double-counted without additional risk-mitigating rigour."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Compensating Controls & v4.0 Customized Approach",
    "explanation": "One of the core Appendix B rules for Compensating Controls is that existing PCI DSS requirements CANNOT be considered as compensating controls if they are already required for the item under review—a compensating control must be 'above and beyond' other PCI DSS requirements (though existing controls may be combined with new, additional controls that specifically offset the added risk).",
    "tip": "Appendix B Golden Rule: A Compensating Control must go ABOVE AND BEYOND existing PCI DSS requirements—you cannot double-count another baseline PCI DSS requirement you already had to do anyway!",
    "v4_ref": "PCI DSS v4.0.1 Appendix B (Compensating Controls)",
    "examCategory": "PCI DSS Overview",
    "secondaryTags": [
      "Compensating Controls & v4.0 Customized Approach",
      "Above and Beyond",
      "Compensating Control Rule"
    ],
    "studyGroups": [
      "PCI DSS Overview"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Appendix B (Compensating Controls)",
    "whyCorrect": "One of the core Appendix B rules for Compensating Controls is that existing PCI DSS requirements CANNOT be considered as compensating controls if they are already required for the item under review—a compensating control must be 'above and beyond' other PCI DSS requirements (though existing controls may be combined with new, additional controls that specifically offset the added risk).",
    "optionReasons": [
      "Job titles of log reviewers are irrelevant to Appendix B eligibility rules.",
      "PCI SSC does not certify or manufacture general security appliances under Participating Organisation memberships.",
      "Monitoring and procedural controls can contribute when combined with additional safeguards; there is no ban on Requirements 10–12.",
      "Correct: Under Appendix B, you cannot double-count a control you are already required to perform under another PCI DSS clause; a compensating control must go above and beyond baseline requirements to address the specific risk."
    ],
    "memoryTip": "Appendix B Golden Rule: A Compensating Control must go ABOVE AND BEYOND existing PCI DSS requirements—you cannot double-count another baseline PCI DSS requirement you already had to do anyway!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 575
  },
  {
    "question": "In the payment card processing ecosystem, which of the following operational functions is associated with an Acquirer (also known as the merchant bank or acquiring financial institution)?",
    "options": [
      "Providing settlement services to a merchant only, while having zero involvement in authorisation routing, clearing, or merchant PCI compliance",
      "Providing authorisation services, clearing services, and settlement services to a merchant, while enforcing merchant PCI DSS compliance",
      "Issuing payment cards directly to consumers and holding sole authority to approve or decline cardholder credit limits on behalf of every cardholder globally",
      "Writing the PCI DSS technical standard, qualifying QSAs, and maintaining the public list of Validated P2PE Solutions"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Per official PCI SSC glossary and PCI Essentials training definitions, an Acquirer (merchant bank) processes payment card transactions on behalf of a merchant—participating across authorisation services (routing merchant auth requests to the brand/issuer), clearing services (exchanging batch transaction records), AND settlement services (paying funds to the merchant)—while also enforcing its merchants' PCI DSS compliance under payment brand rules.",
    "tip": "Acquirer TO Merchant = provides Authorisation routing + Clearing + Settlement services (& enforces merchant PCI compliance). Issuer = issues cards & approves/declines cardholder auth!",
    "v4_ref": "PCI DSS v4.0.1 Glossary & PCI Essentials — Definition of Acquirer vs Issuer",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI Essentials"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Glossary & PCI Essentials — Definition of Acquirer vs Issuer",
    "whyCorrect": "Per official PCI SSC glossary and PCI Essentials training definitions, an Acquirer (merchant bank) processes payment card transactions on behalf of a merchant—participating across authorisation services (routing merchant auth requests to the brand/issuer), clearing services (exchanging batch transaction records), AND settlement services (paying funds to the merchant)—while also enforcing its merchants' PCI DSS compliance under payment brand rules.",
    "optionReasons": [
      "Incorrect: Acquirers do not handle settlement in isolation—they facilitate authorisation, clearing, and settlement services for the merchant as well as merchant compliance oversight.",
      "Correct: Per official PCI SSC glossary and PCI Essentials training definitions, an Acquirer (merchant bank) processes payment card transactions on behalf of a merchant—participating across authorisation services (routing merchant auth requests to the brand/issuer), clearing services (exchanging batch transaction records), AND settlement services (paying funds to the merchant)—while also enforcing its merchants' PCI DSS compliance under payment brand rules.",
      "Incorrect: Issuing cards to consumers and making the cardholder credit/funds approval decision belongs to the Issuer (cardholder's bank)—except in 3-party closed-loop schemes where one brand acts as both.",
      "Incorrect: Developing PCI standards, qualifying QSAs, and hosting validated product lists belongs strictly to the PCI Security Standards Council (PCI SSC)."
    ],
    "memoryTip": "Acquirer TO Merchant = provides Authorisation routing + Clearing + Settlement services (& enforces merchant PCI compliance). Issuer = issues cards & approves/declines cardholder auth!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 63
  },
  {
    "question": "A retail merchant misses its annual PCI DSS validation deadline and asks whether the PCI Security Standards Council (PCI SSC) will impose a monthly non-compliance fine or grant a 60-day compliance extension. As a PCIP, what is the accurate explanation of ecosystem governance?",
    "options": [
      "The PCI SSC levies direct monthly fines on Level 1–4 merchants and is the sole body authorised to grant compliance deadline extensions",
      "The PCI SSC develops and maintains PCI security standards and qualification programmes, but NEVER enforces compliance, grants deadline extensions, or levies fines—those powers belong strictly to the Payment Brands and Acquirers",
      "The Cardholder's Issuing Bank directly audits the merchant's firewall rules and determines the merchant's SAQ eligibility tier",
      "Compliance fines and merchant validation tiers are set by national telecom regulators rather than payment brands or acquiring banks"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A foundational PCI Essentials distinction: the PCI SSC is an independent standards-setting body (writing PCI DSS, PTS, P2PE, SSF, qualifying assessors, and hosting validated lists) with ZERO enforcement or fining authority over merchants. Individual Payment Brands (Visa CISP, Mastercard SDP, Amex DSOP, Discover DISC, JCB) and Acquiring Banks set compliance tiers, grant any deadline extensions, enforce reporting, and impose non-compliance penalties.",
    "tip": "PCI SSC = Standards, Assessors & Lists (NEVER fines or grants merchant waivers!). Payment Brands & Acquirers = Tiers, Deadlines, Enforcement & Fines!",
    "v4_ref": "PCI DSS v4.0.1 Section 1 & PCI Essentials — Role of PCI SSC vs Payment Brands & Acquirers",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI Essentials"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 1 & PCI Essentials — Role of PCI SSC vs Payment Brands & Acquirers",
    "whyCorrect": "A foundational PCI Essentials distinction: the PCI SSC is an independent standards-setting body (writing PCI DSS, PTS, P2PE, SSF, qualifying assessors, and hosting validated lists) with ZERO enforcement or fining authority over merchants. Individual Payment Brands (Visa CISP, Mastercard SDP, Amex DSOP, Discover DISC, JCB) and Acquiring Banks set compliance tiers, grant any deadline extensions, enforce reporting, and impose non-compliance penalties.",
    "optionReasons": [
      "Incorrect: The PCI SSC never enforces compliance, grants merchant extensions, or issues fines.",
      "Correct: A foundational PCI Essentials distinction: the PCI SSC is an independent standards-setting body (writing PCI DSS, PTS, P2PE, SSF, qualifying assessors, and hosting validated lists) with ZERO enforcement or fining authority over merchants. Individual Payment Brands (Visa CISP, Mastercard SDP, Amex DSOP, Discover DISC, JCB) and Acquiring Banks set compliance tiers, grant any deadline extensions, enforce reporting, and impose non-compliance penalties.",
      "Incorrect: The Merchant's Acquirer—not the cardholder's Issuer—holds the merchant relationship and enforces merchant SAQ/AOC validation.",
      "Incorrect: Payment card compliance levels and non-compliance assessments are governed by payment brand programmes and merchant acquiring contracts."
    ],
    "memoryTip": "PCI SSC = Standards, Assessors & Lists (NEVER fines or grants merchant waivers!). Payment Brands & Acquirers = Tiers, Deadlines, Enforcement & Fines!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 64
  },
  {
    "question": "A subscription meal-kit merchant wants to store the following five fields in its database after initial checkout authorisation so monthly renewals run smoothly: (1) Primary Account Number, (2) Cardholder Name, (3) Expiration Date, (4) 3-digit Service Code, and (5) 3-digit printed CVV2 encrypted with AES-256 keys inside an HSM. Which PCI DSS Account Data rule applies?",
    "options": [
      "All five fields may be stored post-authorisation provided the merchant completes a ROC and protects the database with an HSM",
      "Fields 1–4 are Cardholder Data (CHD) that may be stored if justified by business need and protected per Requirement 3.",
      "Both the 3-digit Service Code and the 3-digit CVV2 are Sensitive Authentication Data and must both be deleted immediately after authorisation",
      "Only the Cardholder Name and Expiration Date may be stored; merchants are prohibited from ever storing a Primary Account Number after authorisation"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Account Data splits into two strict buckets: Cardholder Data (PAN, Cardholder Name, Expiration Date, and 3-digit Service Code—storable post-authorisation when needed for business and protected per Req 3) and Sensitive Authentication Data (Full Track Data, CAV2/CVC2/CVV2/CID, and PIN/PIN Block). Under Requirement 3.3.1, SAD must NEVER be stored after authorisation, even if encrypted with AES-256 in an HSM, and is not needed for recurring billing.",
    "tip": "CHD (PAN, Name, Expiry, 3-digit Service Code) = Can store if protected. SAD (Full Track, CVV2/CVC2/CID, PIN) = NEVER store after auth, even encrypted!",
    "v4_ref": "PCI DSS v4.0.1 Section 2 (Table 2: Account Data) & Requirement 3.3.1",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI Essentials"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Section 2 (Table 2: Account Data) & Requirement 3.3.1",
    "whyCorrect": "Account Data splits into two strict buckets: Cardholder Data (PAN, Cardholder Name, Expiration Date, and 3-digit Service Code—storable post-authorisation when needed for business and protected per Req 3) and Sensitive Authentication Data (Full Track Data, CAV2/CVC2/CVV2/CID, and PIN/PIN Block). Under Requirement 3.3.1, SAD must NEVER be stored after authorisation, even if encrypted with AES-256 in an HSM, and is not needed for recurring billing.",
    "optionReasons": [
      "Incorrect: No HSM encryption or ROC audit ever permits a merchant to store CVV2 post-authorisation (Req 3.3.1).",
      "Correct: Account Data splits into two strict buckets: Cardholder Data (PAN, Cardholder Name, Expiration Date, and 3-digit Service Code—storable post-authorisation when needed for business and protected per Req 3) and Sensitive Authentication Data (Full Track Data, CAV2/CVC2/CVV2/CID, and PIN/PIN Block). Under Requirement 3.3.1, SAD must NEVER be stored after authorisation, even if encrypted with AES-256 in an HSM, and is not needed for recurring billing.",
      "Incorrect: Watch the 3-digit trap: the 3-digit Service Code is CHD (allowed to store), whereas the 3-digit CVV2 is SAD (never store post-auth)!",
      "Incorrect: Merchants ARE permitted to store PAN post-authorisation (e.g., for recurring billing) if business-justified, subject to retention limits and rendered unreadable per Req 3.5.1."
    ],
    "memoryTip": "CHD (PAN, Name, Expiry, 3-digit Service Code) = Can store if protected. SAD (Full Track, CVV2/CVC2/CID, PIN) = NEVER store after auth, even encrypted!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 65
  },
  {
    "question": "A developer asks how PCI DSS v4.0.1 treats storing a Primary Account Number (PAN) on disk versus displaying a PAN on a customer-service screen. Specifically, the developer proposes (a) storing plain unsalted SHA-256 hashes of PANs in SQL on a Windows server protected by BitLocker full-disk encryption, and (b) showing `411111******1234` on call-centre screens. What is wrong with the developer's storage plan?",
    "options": [
      "Nothing is wrong—both plain SHA-256 and Windows BitLocker full-disk encryption independently satisfy Requirement 3.5.1 on production database servers, while `411111******1234` violates display masking",
      "Display masking is valid for screens if needed, but plain SHA-256 FAILS Requirement 3.5.1.1 and BitLocker full-disk encryption alone FAILS Requirement 3.5.1.2 on non-removable server drives",
      "Masking `411111******1234` on disk satisfies Requirement 3.5.1 stored-data protection without needing encryption, hashing, truncation, or tokens",
      "PCI DSS v4.0.1 prohibits showing more than the last four digits of a PAN on any screen under any business circumstance, even for fraud analysts verifying BINs"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "This scenario tests three high-yield v4.0.1 PAN protection rules at once: (1) Masking (Req 3.4.1 — minimum digits needed, up to first 6–8 BIN digits + last 4) is valid for visual displays/receipts only, never disk storage; (2) One-way PAN hashes on disk MUST be keyed cryptographic hashes (e.g. HMAC with protected secret keys, Req 3.5.1.1)—plain SHA-256 is brute-forceable in seconds across finite PAN ranges; and (3) Standalone full-disk encryption like BitLocker counts ONLY on removable electronic media (Req 3.5.1.2), never on live database servers!",
    "tip": "Screen = Masking (max BIN + last 4). Disk = Strong Crypto, KEYED Hash (HMAC 3.5.1.1), Truncation, or Token — BitLocker counts on REMOVABLE media only (3.5.1.2)!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 3.4.1, 3.5.1, 3.5.1.1 & 3.5.1.2",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI Essentials"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 3.4.1, 3.5.1, 3.5.1.1 & 3.5.1.2",
    "whyCorrect": "This scenario tests three high-yield v4.0.1 PAN protection rules at once: (1) Masking (Req 3.4.1 — minimum digits needed, up to first 6–8 BIN digits + last 4) is valid for visual displays/receipts only, never disk storage; (2) One-way PAN hashes on disk MUST be keyed cryptographic hashes (e.g. HMAC with protected secret keys, Req 3.5.1.1)—plain SHA-256 is brute-forceable in seconds across finite PAN ranges; and (3) Standalone full-disk encryption like BitLocker counts ONLY on removable electronic media (Req 3.5.1.2), never on live database servers!",
    "optionReasons": [
      "Incorrect: Both plain SHA-256 and server-level BitLocker fail PCI DSS v4.0.1 Requirements 3.5.1.1 and 3.5.1.2!",
      "Correct: This scenario tests three high-yield v4.0.1 PAN protection rules at once: (1) Masking (Req 3.4.1 — minimum digits needed, up to first 6–8 BIN digits + last 4) is valid for visual displays/receipts only, never disk storage; (2) One-way PAN hashes on disk MUST be keyed cryptographic hashes (e.g. HMAC with protected secret keys, Req 3.5.1.1)—plain SHA-256 is brute-forceable in seconds across finite PAN ranges; and (3) Standalone full-disk encryption like BitLocker counts ONLY on removable electronic media (Req 3.5.1.2), never on live database servers!",
      "Incorrect: Masking hides digits only on a screen/receipt while leaving the full PAN sitting in the underlying file—permanent removal on disk is Truncation, not Masking.",
      "Incorrect: Req 3.4.1 permits displaying up to the BIN (first 6–8 digits) plus last 4 digits where a documented business need exists."
    ],
    "memoryTip": "Screen = Masking (max BIN + last 4). Disk = Strong Crypto, KEYED Hash (HMAC 3.5.1.1), Truncation, or Token — BitLocker counts on REMOVABLE media only (3.5.1.2)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 66
  },
  {
    "id": 67,
    "question": "Which entity is responsible for approving or declining a payment transaction during authorization?",
    "options": [
      "The acquiring bank that provides the merchant processing contract and payment gateway terminal.",
      "The payment brand network switch that routes the authorization request between member banks.",
      "The merchant point-of-sale software that performs initial account validation during checkout.",
      "The issuing bank that provides the payment card and verifies funds availability for the user."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The issuing bank (issuer) is the financial institution that issued the card to the cardholder. During transaction authorization, the issuer evaluates account status, card validity, available credit/funds, and fraud risk before returning an approval or decline response.",
    "tip": "The acquirer is the merchant's bank; the issuer is the cardholder's bank and the sole entity that approves/declines transactions.",
    "v4_ref": "Payment Processing Fundamentals",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Payment Ecosystem",
      "Issuing Bank",
      "Authorisation"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Payment Ecosystem & Transaction Lifecycle",
    "whyCorrect": "During transaction authorisation, the issuing bank—the financial institution that issued the card to the cardholder—verifies the card's status, available funds or credit limit, and fraud indicators. Only the issuer can return an approval or decline response.",
    "optionReasons": [
      "The acquiring bank manages the merchant's processing relationship and forwards requests, but it cannot approve cardholder funds.",
      "The payment brand network routes authorisation messages between the acquirer and issuer without making the credit decision itself.",
      "Merchant point-of-sale software initiates the transaction request and performs basic formatting checks, not fund authorisation.",
      "Correct: The issuing bank holds the cardholder's account and checks validity, available funds or credit, and fraud risk to approve or decline the transaction."
    ],
    "memoryTip": "The issuer holds the cardholder's account and always says yes or no during authorisation.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 5
  },
  {
    "id": 68,
    "question": "Which of the following lists the correct chronological order for the three primary phases of a payment transaction?",
    "options": [
      "Authorization, Clearing, Settlement",
      "Clearing, Authorization, Settlement",
      "Authorization, Settlement, Clearing",
      "Clearing, Settlement, Authorization"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A payment card transaction flows in three chronological phases: 1. Authorization (merchant requests and receives issuer approval at purchase); 2. Clearing (transaction details are exchanged between acquirer and issuer via network); 3. Settlement (actual funds transfer between banks).",
    "tip": "Mnemonic: ACS - Authorization (immediate approval), Clearing (reconciliation exchange), Settlement (funds transferred).",
    "v4_ref": "Payment Lifecycle Guidance",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Payment Lifecycle",
      "Authorisation",
      "Clearing & Settlement"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Payment Transaction Lifecycle",
    "whyCorrect": "Payment card transactions progress through three sequential stages: Authorisation (real-time approval from the issuer at the point of sale), Clearing (batch exchange of transaction records between acquirer and issuer), and Settlement (the actual transfer of funds between financial institutions).",
    "optionReasons": [
      "Correct: A card transaction moves through Authorisation at checkout, followed by Clearing of transaction records, and finally Settlement of funds between banks.",
      "Clearing cannot happen before authorisation because the issuer must approve the transaction before records are exchanged for payment.",
      "Settlement of funds cannot precede clearing because the banks must exchange and reconcile final transaction details first.",
      "Authorisation always takes place first at the point of purchase rather than after clearing and settlement."
    ],
    "memoryTip": "Remember ACS: Authorisation approves it, Clearing exchanges it, and Settlement moves the money.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 6
  },
  {
    "id": 69,
    "question": "A merchant database table stores ONLY customer names and card expiry dates—with no Primary Account Numbers (PANs) stored anywhere in that database or linked environment. How does PCI DSS treat cardholder name and expiry date when stored without the PAN?",
    "options": [
      "They remain regulated as Sensitive Authentication Data and must be purged immediately following transaction authorisation.",
      "Storing cardholder name alongside an expiry date is prohibited for all merchants unless they operate as a card-issuing bank.",
      "They must always be rendered unreadable using keyed SHA-256 hashes and Hardware Security Modules under Requirement 3.5.1.",
      "Without the PAN, standalone cardholder name and expiry date do not trigger full Requirement 3 PAN-encryption rules on their own."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "In the official PCI DSS Account Data table, the Primary Account Number (PAN) is the defining factor of cardholder data. Cardholder name, service code, and expiration date are considered cardholder data when stored, processed, or transmitted alongside the PAN (or in a CDE); when stored completely apart from any PAN, they do not require Requirement 3.5.1 unreadable-PAN transformations.",
    "tip": "PAN is the defining magnet of Cardholder Data: Requirement 3.5.1 (render unreadable) and 3.4.1 (masking) apply to the PAN itself.",
    "v4_ref": "PCI DSS v4.0.1 Section 2 (Account Data, Cardholder Data, and Sensitive Authentication Data)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "CHD vs SAD",
      "Account Data Table",
      "Expiration Date"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Section 2 (Account Data, Cardholder Data, and Sensitive Authentication Data)",
    "whyCorrect": "In the official PCI DSS Account Data table, the Primary Account Number (PAN) is the defining factor of cardholder data. Cardholder name, service code, and expiration date are considered cardholder data when stored, processed, or transmitted alongside the PAN (or in a CDE); when stored completely apart from any PAN, they do not require Requirement 3.5.1 unreadable-PAN transformations.",
    "optionReasons": [
      "Cardholder name and expiration date are Cardholder Data elements, never Sensitive Authentication Data (SAD).",
      "Merchants with a documented business need may store CHD elements (including PAN, name, and expiry date) post-authorisation when properly protected; only SAD is forbidden post-authorisation.",
      "Requirement 3.5.1 hashing, truncation, tokenisation, and strong encryption apply specifically to rendering the PAN unreadable—not to cardholder names or expiry dates.",
      "Correct: PAN is the defining factor of cardholder data; Requirement 3.5.1 unreadable-storage rules specifically target PAN, and standalone name/expiry without PAN do not constitute a PAN record."
    ],
    "memoryTip": "PAN is the defining magnet of Cardholder Data: Requirement 3.5.1 (render unreadable) and 3.4.1 (masking) apply to the PAN itself.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 543
  },
  {
    "id": 70,
    "question": "An acquiring payment gateway temporarily queues incoming authorisation requests on disk for 45 seconds during peak holiday traffic spikes before forwarding them to card networks. Those queued pre-authorisation records contain the PAN and CVV2. What does PCI DSS v4.0.1 require?",
    "options": [
      "SAD stored electronically prior to completion of authorisation must be encrypted using strong cryptography, then securely deleted once authorisation completes.",
      "Pre-authorisation storage of SAD on disk is strictly illegal under all circumstances, even for milliseconds prior to authorisation.",
      "SAD may remain in cleartext until the nightly settlement batch runs, provided it is purged within twenty-four hours of capture.",
      "Pre-authorisation SAD only requires masking the first digit of the CVV2 while awaiting response codes from the issuing bank."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Under PCI DSS v4.0.1 Requirement 3.3.2, any Sensitive Authentication Data (SAD) stored electronically prior to completion of authorisation must be encrypted using strong cryptography—and under Requirement 3.3.1, it must not be retained after authorisation completes (even if encrypted).",
    "tip": "Know the v4.0.1 SAD timeline: BEFORE authorisation finishes -> must be strongly encrypted if stored electronically (Req 3.3.2). AFTER authorisation finishes -> must NEVER be stored, even encrypted (Req 3.3.1)!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 3.3.1 & 3.3.2",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "SAD",
      "Pre-Authorisation",
      "Encryption"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 3.3.1 & 3.3.2",
    "whyCorrect": "Under PCI DSS v4.0.1 Requirement 3.3.2, any Sensitive Authentication Data (SAD) stored electronically prior to completion of authorisation must be encrypted using strong cryptography—and under Requirement 3.3.1, it must not be retained after authorisation completes (even if encrypted).",
    "optionReasons": [
      "Correct: Requirement 3.3.2 mandates strong cryptography for any SAD stored electronically before authorisation finishes, and Requirement 3.3.1 mandates immediate non-retention once authorisation completes.",
      "Temporary electronic storage *prior* to completion of authorisation is permitted when business workflows require queuing, provided it is strongly encrypted under Req 3.3.2.",
      "Waiting until a nightly settlement batch violates Requirement 3.3.1 because authorisation has already completed, and leaving pre-authorisation SAD in cleartext violates Requirement 3.3.2.",
      "Masking applies to displayed PANs (Req 3.4.1), never to stored SAD, which requires strong cryptography pre-authorisation and complete deletion post-authorisation."
    ],
    "memoryTip": "Know the v4.0.1 SAD timeline: BEFORE authorisation finishes -> must be strongly encrypted if stored electronically (Req 3.3.2). AFTER authorisation finishes -> must NEVER be stored, even encrypted (Req 3.3.1)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 544
  },
  {
    "id": 71,
    "question": "A retail analytics database stores a truncated version of each customer's PAN (`411111******1234`) in the Orders table and an unsalted SHA-256 hash of the same full 16-digit PAN in the Loyalty table, joined by Customer ID. Why does PCI DSS v4.0.1 flag this architecture as high risk?",
    "options": [
      "Because SHA-256 produces a 256-bit digest that exceeds relational database column indexing standards.",
      "Because PCI DSS v4.0.1 mandates keyed cryptographic hashes (Req 3.5.1.1), and combining truncated digits with an unkeyed hash lets an attacker brute-force the missing six digits in milliseconds.",
      "Because storing truncated PANs in any analytics database violates Requirement 3.3.1 on Sensitive Authentication Data.",
      "Because Customer ID foreign keys are classified as Primary Account Numbers whenever linked to loyalty points."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "There are only 1,000,000 possibilities (10^6) for the missing 6 middle digits of a 16-digit PAN when the first 6 and last 4 digits are visible. If an attacker obtains both a truncated PAN and an unkeyed hash of the same PAN, they can hash all 1,000,000 combinations in milliseconds to reconstruct the cleartext PAN! For this reason, PCI DSS v4.0.1 Requirement 3.5.1.1 mandates keyed cryptographic hashes (such as HMAC with secret keys protected like encryption keys) and warns against correlating hashed and truncated instances.",
    "tip": "v4.0.1 Upgrade: Simple salted/unsalted hashes are NO LONGER enough for Req 3.5.1.1—one-way PAN hashes MUST be KEYED cryptographic hashes (e.g. HMAC) with protected secret keys!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 3.5.1 Guidance (Correlating Truncated and Hashed PAN)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Truncation + Hashing Trap",
      "Req 3.5.1"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 3.5.1 Guidance (Correlating Truncated and Hashed PAN)",
    "whyCorrect": "There are only 1,000,000 possibilities (10^6) for the missing 6 middle digits of a 16-digit PAN when the first 6 and last 4 digits are visible. If an attacker obtains both a truncated PAN and an unkeyed hash of the same PAN, they can hash all 1,000,000 combinations in milliseconds to reconstruct the cleartext PAN! For this reason, PCI DSS v4.0.1 Requirement 3.5.1.1 mandates keyed cryptographic hashes (such as HMAC with secret keys protected like encryption keys) and warns against correlating hashed and truncated instances.",
    "optionReasons": [
      "Database indexing limits have nothing to do with the cryptographic recoverability risk of unkeyed PAN hashes.",
      "Correct: Unkeyed hashes of a narrow 16-digit numeric space—especially alongside truncated digits—are trivially reversible, which is why v4.0.1 Req 3.5.1.1 mandates keyed cryptographic hashes.",
      "PAN is Cardholder Data (Req 3.5.1), not Sensitive Authentication Data (Req 3.3.1).",
      "Surrogate Customer IDs are not PANs; the vulnerability stems from combining truncated PAN digits with an unkeyed hash."
    ],
    "memoryTip": "v4.0.1 Upgrade: Simple salted/unsalted hashes are NO LONGER enough for Req 3.5.1.1—one-way PAN hashes MUST be KEYED cryptographic hashes (e.g. HMAC) with protected secret keys!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 557
  },
  {
    "id": 72,
    "question": "Why is 'Full Track Data' (magnetic-stripe Track 1, Track 2, or the EMV chip Track 2 equivalent) classified as Sensitive Authentication Data that must NEVER be stored after authorisation, even though individual elements like PAN and expiry date may be stored separately?",
    "options": [
      "Because full track strings are encoded in ASCII EBCDIC formats that corrupt modern UTF-8 relational databases.",
      "Because full track data contains dynamic discretionary cryptographic fields that allow criminals to clone counterfeit cards or replay fraudulent transactions.",
      "Because storing the cardholder's surname inside Track 1 violates international trademark law owned by card schemes.",
      "Because full track data exceeds 4,096 bytes per transaction and overwhelms central audit logging servers."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Full Track Data contains not only the PAN, expiry date, and service code, but also discretionary security/authentication values (such as magnetic-stripe CVV1/CVC1 or chip iCVV and PIN Verification Values) needed to authenticate the physical card. Extracting and storing ONLY needed CHD fields (PAN, name, expiry, service code) is permitted under Requirement 3, whereas keeping the intact Full Track string post-authorisation is strictly prohibited as SAD!",
    "tip": "Full Track Data intact = SAD (NEVER store post-auth!). Extracted PAN + Name + Expiry + Service Code stored separately without discretionary CVV/track data = CHD (allowed if justified & protected per Req 3).",
    "v4_ref": "PCI DSS v4.0.1 Section 2 (Table 2: Account Data — Full Track Data)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Track 1 vs Track 2 Equivalent",
      "SAD Definition"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Section 2 (Table 2: Account Data — Full Track Data)",
    "whyCorrect": "Full Track Data contains not only the PAN, expiry date, and service code, but also discretionary security/authentication values (such as magnetic-stripe CVV1/CVC1 or chip iCVV and PIN Verification Values) needed to authenticate the physical card. Extracting and storing ONLY needed CHD fields (PAN, name, expiry, service code) is permitted under Requirement 3, whereas keeping the intact Full Track string post-authorisation is strictly prohibited as SAD!",
    "optionReasons": [
      "Character encoding has nothing to do with PCI DSS classifying full track data as Sensitive Authentication Data.",
      "Correct: Full track data includes embedded card-authentication values (CVV1/iCVV/discretionary data) used to verify physical card authenticity, making intact track strings SAD that must never be stored post-authorisation.",
      "Cardholder Name extracted on its own is Cardholder Data (CHD) and may be stored when needed and protected.",
      "Magnetic-stripe tracks are fewer than 120 characters long, not 4,096 bytes."
    ],
    "memoryTip": "Full Track Data intact = SAD (NEVER store post-auth!). Extracted PAN + Name + Expiry + Service Code stored separately without discretionary CVV/track data = CHD (allowed if justified & protected per Req 3).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 573
  },
  {
    "id": 73,
    "question": "During the three core phases of a payment card transaction (Authorisation, Clearing, and Settlement), what specifically happens during the 'Clearing' phase?",
    "options": [
      "The cardholder taps their card at the checkout terminal and the issuer places a real-time hold on credit.",
      "The acquiring bank physically wires net cash proceeds into the cardholder's personal savings account.",
      "The merchant's physical POS terminal generates a dynamic EMV Application Cryptogram using card chip keys.",
      "Final transaction batch details and interchange data are exchanged between the acquirer and the issuer via the payment brand network to reconcile amounts owed prior to moving funds."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Know the three payment phases distinctly: (1) Authorisation happens in real time at purchase (merchant -> acquirer -> brand network -> issuer approves/declines and places a hold); (2) Clearing exchanges final finalised transaction records/batches, currency conversions, and fees between acquirer and issuer through the card network; and (3) Settlement is the actual transfer of funds (issuer pays acquirer net of interchange, acquirer credits merchant's bank account).",
    "tip": "3 Transaction Phases: Authorisation = Real-time yes/no approval by Issuer; Clearing = Batch transaction/fee record exchange; Settlement = Actual money movement to Acquirer/Merchant!",
    "v4_ref": "PCI Essentials: Payment Card Transaction Lifecycle",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Authorisation vs Clearing vs Settlement",
      "Payment Lifecycle"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Payment Card Transaction Lifecycle",
    "whyCorrect": "Know the three payment phases distinctly: (1) Authorisation happens in real time at purchase (merchant -> acquirer -> brand network -> issuer approves/declines and places a hold); (2) Clearing exchanges final finalised transaction records/batches, currency conversions, and fees between acquirer and issuer through the card network; and (3) Settlement is the actual transfer of funds (issuer pays acquirer net of interchange, acquirer credits merchant's bank account).",
    "optionReasons": [
      "Real-time tap/approval and credit hold occur during the Authorisation phase, not Clearing.",
      "During Settlement, funds flow from Issuer -> Acquirer -> Merchant's account (not into the cardholder's savings account).",
      "EMV cryptogram generation occurs at the terminal/chip during real-time Authorisation.",
      "Correct: Clearing exchanges finalised batch transaction details and fee/interchange calculations between acquirer and issuer via the card scheme ahead of Settlement."
    ],
    "memoryTip": "3 Transaction Phases: Authorisation = Real-time yes/no approval by Issuer; Clearing = Batch transaction/fee record exchange; Settlement = Actual money movement to Acquirer/Merchant!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 631
  },
  {
    "id": 74,
    "question": "Why are traditional American Express and Discover direct models historically described as 'Three-Party (Closed-Loop)' card schemes, whereas Visa and Mastercard are 'Four-Party (Open-Loop)' card schemes?",
    "options": [
      "Because in a Three-Party scheme, the card brand network itself traditionally acts as BOTH the Issuer and the Acquirer, whereas Four-Party schemes separate independent issuing banks and acquiring banks connected by the brand network.",
      "Because Three-Party schemes omit the cardholder and settle business-to-business invoices directly between banks.",
      "Because Three-Party schemes require only three digits in their Card Verification Code instead of four.",
      "Because Four-Party schemes exempt merchants from PCI DSS whenever an independent ISO processes transactions."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "In a Four-Party (Open-Loop) model (Visa/Mastercard), the four parties are (1) Cardholder, (2) Issuing Bank, (3) Acquiring Bank, and (4) Merchant—interconnected by the Payment Brand network. In a traditional Three-Party (Closed-Loop) model (Amex/Discover direct), the Payment Brand itself acts directly as both Issuer and Acquirer between (1) Cardholder, (2) Brand/Issuer-Acquirer, and (3) Merchant.",
    "tip": "4-Party (Open-Loop: Visa/MC) = Cardholder + Separate Issuer + Separate Acquirer + Merchant. 3-Party (Closed-Loop: traditional Amex/Discover) = Cardholder + Brand (acting as Issuer & Acquirer) + Merchant!",
    "v4_ref": "PCI Essentials: Payment Network Models",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Four-Party vs Three-Party Scheme",
      "Open vs Closed Loop"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI Essentials: Payment Network Models",
    "whyCorrect": "In a Four-Party (Open-Loop) model (Visa/Mastercard), the four parties are (1) Cardholder, (2) Issuing Bank, (3) Acquiring Bank, and (4) Merchant—interconnected by the Payment Brand network. In a traditional Three-Party (Closed-Loop) model (Amex/Discover direct), the Payment Brand itself acts directly as both Issuer and Acquirer between (1) Cardholder, (2) Brand/Issuer-Acquirer, and (3) Merchant.",
    "optionReasons": [
      "Correct: In a 3-party closed-loop scheme, the payment brand directly performs the issuing and acquiring roles, whereas 4-party open-loop schemes connect separate licensed issuing and acquiring banks.",
      "Every retail card transaction involves a cardholder and a merchant.",
      "Amex CID printed on the front of the card is actually 4 digits, while Visa/Mastercard CVV2/CVC2 is 3 digits—unrelated to 3-party vs 4-party model names!",
      "Both 3-party and 4-party PCI SSC member brands enforce PCI DSS compliance."
    ],
    "memoryTip": "4-Party (Open-Loop: Visa/MC) = Cardholder + Separate Issuer + Separate Acquirer + Merchant. 3-Party (Closed-Loop: traditional Amex/Discover) = Cardholder + Brand (acting as Issuer & Acquirer) + Merchant!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 632
  },
  {
    "id": 75,
    "question": "How does an EMV chip card prevent criminals from skimming a face-to-face transaction and manufacturing a working counterfeit clone card—and why must EMV merchants STILL comply with PCI DSS?",
    "options": [
      "EMV chips never transmit the Primary Account Number to the POS terminal, eliminating all cardholder data.",
      "EMV chips generate a unique, one-time dynamic cryptographic code (cryptogram) per transaction that stops physical card cloning, BUT the cleartext PAN still traverses the payment system, so PCI DSS still applies.",
      "EMV chips store the cardholder's CVV2 printed on the back of the card inside Track 2 so web shops can verify taps.",
      "EMV chips encrypt the PAN end-to-end all the way to the issuing bank so merchants automatically qualify for SAQ P2PE."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Crucial PCIP concept! Standard EMV chip authentication prevents counterfeit card-present cloning using a per-transaction dynamic cryptogram (and chip Track 2 uses an iCVV distinct from the magnetic-stripe CVV1 and printed CVV2). HOWEVER, standard EMV does NOT encrypt the PAN itself! If malware scrapes the PAN and expiry date from unencrypted POS RAM/networks, criminals can still abuse that PAN on e-commerce sites—so EMV alone NEVER removes PCI DSS obligations!",
    "tip": "Two classic EMV truths: (1) EMV stops card cloning via dynamic per-transaction cryptograms, NOT encryption of the PAN—so PCI DSS still fully applies! (2) Printed CVV2 is NEVER on the magstripe or chip!",
    "v4_ref": "PCI Essentials: EMV Chip Technology & PCI DSS Applicability",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "EMV Chip vs Magstripe",
      "Dynamic Cryptogram"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: EMV Chip Technology & PCI DSS Applicability",
    "whyCorrect": "Crucial PCIP concept! Standard EMV chip authentication prevents counterfeit card-present cloning using a per-transaction dynamic cryptogram (and chip Track 2 uses an iCVV distinct from the magnetic-stripe CVV1 and printed CVV2). HOWEVER, standard EMV does NOT encrypt the PAN itself! If malware scrapes the PAN and expiry date from unencrypted POS RAM/networks, criminals can still abuse that PAN on e-commerce sites—so EMV alone NEVER removes PCI DSS obligations!",
    "optionReasons": [
      "Standard EMV transactions DO transmit the Primary Account Number and expiry date; EMV authenticates the chip, it is not P2PE encryption!",
      "Correct: EMV's dynamic per-transaction cryptogram blocks physical card cloning, yet the PAN itself remains exposed unless encrypted (e.g. via P2PE), so PCI DSS remains fully mandatory.",
      "Neither magnetic-stripe Track 1/2 nor the EMV chip ever contains the printed card-not-present CVV2/CVC2 code!",
      "EMV is an authentication protocol, NOT Point-to-Point Encryption (P2PE); EMV alone never qualifies a merchant for SAQ P2PE."
    ],
    "memoryTip": "Two classic EMV truths: (1) EMV stops card cloning via dynamic per-transaction cryptograms, NOT encryption of the PAN—so PCI DSS still fully applies! (2) Printed CVV2 is NEVER on the magstripe or chip!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 633
  },
  {
    "id": 76,
    "question": "Why does stealing magnetic-stripe Track 2 data from a retail POS breach generally NOT reveal the 3-digit CVV2/CVC2 printed on the back of the customer's physical card?",
    "options": [
      "Because CVV2 is derived solely from the cardholder's home postcode during 3-D Secure checkout.",
      "Because issuing banks rotate the printed CVV2 ink value on physical plastic cards every ninety days.",
      "Because magnetic-stripe Track 2 contains CVV1/CVC1, EMV chips contain iCVV, and the printed back-of-card CVV2/CVC2 is deliberately excluded from both magnetic tracks and chip data to protect card-not-present channels.",
      "Because Track 2 stores only the four-digit cardholder PIN in plaintext rather than verification values."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Payment cards use distinct cryptographic verification codes per channel so compromising one channel does not automatically defeat another: CVV1/CVC1 is encoded on the magnetic stripe for card-present swipes; iCVV (Integrated Circuit Card Verification Value) is stored on the EMV chip; and CVV2/CVC2/CID is printed physically on the card (never encoded on the magstripe or chip) for card-not-present transactions. All of them are SAD!",
    "tip": "Know the 3 CVVs (all are SAD!): CVV1 = Magnetic Stripe; iCVV = EMV Chip; CVV2/CVC2/CID (4 digits front on Amex, 3 digits back on Visa/MC) = Printed on card ONLY (never on chip or stripe)!",
    "v4_ref": "PCI Essentials: Card Verification Values",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "CVV1 vs CVV2 vs iCVV",
      "Card Verification Codes"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI Essentials: Card Verification Values",
    "whyCorrect": "Payment cards use distinct cryptographic verification codes per channel so compromising one channel does not automatically defeat another: CVV1/CVC1 is encoded on the magnetic stripe for card-present swipes; iCVV (Integrated Circuit Card Verification Value) is stored on the EMV chip; and CVV2/CVC2/CID is printed physically on the card (never encoded on the magstripe or chip) for card-not-present transactions. All of them are SAD!",
    "optionReasons": [
      "Postcode/street checks are Address Verification Service (AVS), completely separate from cryptographic CVV calculations.",
      "Static printed plastic cards cannot rotate printed ink numbers every 90 days.",
      "Correct: CVV1 (magstripe), iCVV (EMV chip), and CVV2 (printed on card) are intentionally distinct values—so skimming Track 2 does not disclose the printed CVV2!",
      "Cards never store the cardholder's plaintext PIN on magnetic-stripe Track 2."
    ],
    "memoryTip": "Know the 3 CVVs (all are SAD!): CVV1 = Magnetic Stripe; iCVV = EMV Chip; CVV2/CVC2/CID (4 digits front on Amex, 3 digits back on Visa/MC) = Printed on card ONLY (never on chip or stripe)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 634
  },
  {
    "id": 77,
    "question": "In the modern payment ecosystem, what is the role of a 'Payment Facilitator' (PayFac / Payment Service Provider aggregator such as Square, Stripe, or Adyen sub-merchant models) compared to a traditional Acquiring Bank?",
    "options": [
      "A PayFac is a central-bank regulator that issues Visa and Mastercard principal banking charters.",
      "A PayFac is an internal software library that exempts sub-merchants from all SAQ obligations.",
      "A PayFac manufactures plastic smartcards and injects issuer master keys inside a card bureau.",
      "A PayFac contracts with an Acquiring Bank under a master merchant account to onboard and underwrite sub-merchants rapidly, aggregating and processing payments on their behalf."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A Payment Facilitator (PayFac) holds a master relationship with a licensed Acquiring Bank, allowing smaller 'sub-merchants' to sign up rapidly under the PayFac rather than negotiating individual direct merchant bank accounts. Because the PayFac processes, transmits, or stores account data for sub-merchants, the PayFac is a Service Provider under PCI DSS (and sub-merchants remain merchants responsible for their own applicable SAQ/compliance!).",
    "tip": "PayFac = Master entity sponsored by an Acquirer that boards 'sub-merchants' (PayFac = Service Provider; Sub-merchant = still a Merchant subject to PCI DSS!).",
    "v4_ref": "PCI Essentials: Acquiring Ecosystem Roles (ISO, Payment Gateway, Payment Facilitator)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Payment Facilitator (PayFac)",
      "ISO / Marketplace"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI Essentials: Acquiring Ecosystem Roles (ISO, Payment Gateway, Payment Facilitator)",
    "whyCorrect": "A Payment Facilitator (PayFac) holds a master relationship with a licensed Acquiring Bank, allowing smaller 'sub-merchants' to sign up rapidly under the PayFac rather than negotiating individual direct merchant bank accounts. Because the PayFac processes, transmits, or stores account data for sub-merchants, the PayFac is a Service Provider under PCI DSS (and sub-merchants remain merchants responsible for their own applicable SAQ/compliance!).",
    "optionReasons": [
      "PayFacs are commercial payment service providers sponsored by an Acquiring Bank, not banking regulators.",
      "Using a PayFac simplifies payment onboarding (often matching SAQ A or SAQ P2PE/B-IP depending on setup), but never exempts sub-merchants from PCI DSS.",
      "Plastic card manufacturing and chip personalisation are governed by PCI Card Production & Provisioning.",
      "Correct: A PayFac boards sub-merchants under a master acquirer relationship and operates as a PCI DSS Service Provider handling transaction processing/aggregation."
    ],
    "memoryTip": "PayFac = Master entity sponsored by an Acquirer that boards 'sub-merchants' (PayFac = Service Provider; Sub-merchant = still a Merchant subject to PCI DSS!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 635
  },
  {
    "id": 78,
    "question": "In a standard payment card Primary Account Number (PAN), what are the three structural segments from left to right?",
    "options": [
      "The Bank Identification Number / Issuer Identification Number, the individual account identifier, and the final single Luhn check digit.",
      "The 3-digit Service Code, the Individual Account Identifier, and the 3-digit CVV2.",
      "The Acquirer Routing Number (first 4 digits), the Merchant ID, and a two-digit expiry year.",
      "The Country Currency Prefix, the Cardholder National Insurance digits, and an AES parity byte."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Under ISO/IEC 7812 (reflected in PCI DSS v4.0.1), every PAN consists of: (1) the Issuer Identification Number (IIN) / Bank Identification Number (BIN)—historically 6 digits and expanded to 8 digits—identifying the card brand and issuing institution; (2) the variable-length individual account number assigned by the issuer; and (3) the final single check digit calculated via the Luhn (Mod 10) algorithm to catch data-entry typos.",
    "tip": "PAN structure (13–19 digits): [6-to-8 digit BIN/IIN] + [Individual Account Digits] + [1 Luhn Mod-10 Check Digit]. (Note: Luhn catches typos—it is NOT encryption!)",
    "v4_ref": "ISO/IEC 7812 & PCI DSS v4.0.1 Glossary (BIN / PAN)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "PAN Anatomy",
      "8-Digit BIN & Luhn Check"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "ISO/IEC 7812 & PCI DSS v4.0.1 Glossary (BIN / PAN)",
    "whyCorrect": "Under ISO/IEC 7812 (reflected in PCI DSS v4.0.1), every PAN consists of: (1) the Issuer Identification Number (IIN) / Bank Identification Number (BIN)—historically 6 digits and expanded to 8 digits—identifying the card brand and issuing institution; (2) the variable-length individual account number assigned by the issuer; and (3) the final single check digit calculated via the Luhn (Mod 10) algorithm to catch data-entry typos.",
    "optionReasons": [
      "Correct: PAN = BIN/IIN (first 6–8 digits) + Individual Account Identifier + final single Luhn (Mod 10) check digit.",
      "Service Code and CVV2 are separate fields, never part of the 13–19 digit PAN.",
      "PANs identify the card issuer and cardholder account, never the merchant or acquirer.",
      "PANs contain no government ID numbers or AES bytes."
    ],
    "memoryTip": "PAN structure (13–19 digits): [6-to-8 digit BIN/IIN] + [Individual Account Digits] + [1 Luhn Mod-10 Check Digit]. (Note: Luhn catches typos—it is NOT encryption!)",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 636
  },
  {
    "id": 79,
    "question": "In payment processing, what is a 'chargeback'?",
    "options": [
      "An automated nightly rebate paid by the PCI Security Standards Council to compliant Level 1 merchants.",
      "A transaction reversal initiated by the cardholder's Issuing Bank that pulls disputed funds back from the Acquirer/Merchant through the payment brand network.",
      "A real-time cryptographic handshake between a POS terminal and a local DNS resolver.",
      "A quarterly membership fee invoiced to Participating Organisations attending Community Meetings."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A chargeback occurs when an Issuer reverses a cleared/settled card transaction on behalf of a disputing cardholder (or under brand fraud/dispute rules), debiting the Acquirer (which typically passes the debit and chargeback fee onto the Merchant unless successfully represented under brand liability rules such as 3DS/EMV liability shift).",
    "tip": "Chargeback = Issuer reverses a transaction through the card network to protect/refund the cardholder (and note: merchants must NEVER store CVV2/full track SAD 'just in case of chargebacks'!).",
    "v4_ref": "PCI Essentials: Chargebacks and Dispute Resolution",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Chargebacks",
      "Dispute Lifecycle"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Chargebacks and Dispute Resolution",
    "whyCorrect": "A chargeback occurs when an Issuer reverses a cleared/settled card transaction on behalf of a disputing cardholder (or under brand fraud/dispute rules), debiting the Acquirer (which typically passes the debit and chargeback fee onto the Merchant unless successfully represented under brand liability rules such as 3DS/EMV liability shift).",
    "optionReasons": [
      "PCI SSC processes zero financial rebates or payment transactions.",
      "Correct: A chargeback is an issuer-initiated reversal of a card transaction returning disputed/fraudulent funds from the acquirer/merchant side.",
      "Chargebacks are financial dispute reversals, not DNS handshakes.",
      "PO membership fees are unrelated to payment transaction chargebacks."
    ],
    "memoryTip": "Chargeback = Issuer reverses a transaction through the card network to protect/refund the cardholder (and note: merchants must NEVER store CVV2/full track SAD 'just in case of chargebacks'!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 637
  },
  {
    "id": 80,
    "question": "What business and security problem was the 3-D Secure (3DS / EMV 3DS, such as Visa Secure and Mastercard Identity Check) protocol created to solve?",
    "options": [
      "Encrypting magnetic-stripe PIN blocks between countertop retail terminals and wired receipt printers.",
      "Replacing TLS 1.2 transport encryption across internal database replication links.",
      "Authenticating the cardholder directly with their Issuing Bank during e-commerce checkouts to reduce online CNP fraud.",
      "Allowing merchants to store unencrypted CVV2 codes permanently for one-click shopping."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "3-D Secure ('Three-Domain Secure': Acquirer/Merchant domain, Interoperability/Brand Directory Server domain, and Issuer Access Control Server domain) enables real-time risk-based and step-up cardholder authentication with the Issuer during online card-not-present purchases.",
    "tip": "3-D Secure = '3 Domains' for online CNP cardholder authentication: (1) Acquirer/Merchant (3DSS), (2) Payment Brand (Directory Server), (3) Issuer (Access Control Server / ACS)!",
    "v4_ref": "PCI Essentials: Card-Not-Present Authentication & 3-D Secure",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "3-D Secure Liability Shift",
      "CNP Authentication"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Card-Not-Present Authentication & 3-D Secure",
    "whyCorrect": "3-D Secure ('Three-Domain Secure': Acquirer/Merchant domain, Interoperability/Brand Directory Server domain, and Issuer Access Control Server domain) enables real-time risk-based and step-up cardholder authentication with the Issuer during online card-not-present purchases.",
    "optionReasons": [
      "Countertop PIN pads are card-present POI devices governed by PCI PTS/PIN, not e-commerce 3-D Secure.",
      "3DS messages run *over* HTTPS/TLS; 3DS never replaces TLS transport encryption.",
      "Correct: 3DS authenticates e-commerce cardholders with their Issuer across the three domains (Acquirer, Brand Directory Server, Issuer ACS) to combat online CNP fraud.",
      "No protocol ever permits merchants to store CVV2 post-authorisation."
    ],
    "memoryTip": "3-D Secure = '3 Domains' for online CNP cardholder authentication: (1) Acquirer/Merchant (3DSS), (2) Payment Brand (Directory Server), (3) Issuer (Access Control Server / ACS)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 638
  },
  {
    "id": 81,
    "question": "How does a 'Payment Gateway' function for an e-commerce or retail merchant during transaction authorisation?",
    "options": [
      "It acts as the digital front-door bridge that securely captures and routes encrypted transaction authorisation requests from the merchant's website/POS to the acquiring processor and returns the response.",
      "It extends consumer credit lines and mails embossed plastic cards to retail shoppers.",
      "It sets global PCI DSS password length and audit-log retention rules every three years.",
      "It provides statutory deposit insurance on consumer current accounts."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "A Payment Gateway is the technical Service Provider interface (analogous to a virtual/cloud POS connector) that securely accepts transaction messages from merchant checkouts and routes them to the acquiring processor/payment networks—making every Payment Gateway a PCI DSS Service Provider!",
    "tip": "Payment Gateway = Technical front-end router connecting merchant websites/POS to acquiring processors (classified as a Service Provider under PCI DSS).",
    "v4_ref": "PCI Essentials: Payment Gateways and Processors",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Payment Gateway vs Processor",
      "Transaction Routing"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Payment Gateways and Processors",
    "whyCorrect": "A Payment Gateway is the technical Service Provider interface (analogous to a virtual/cloud POS connector) that securely accepts transaction messages from merchant checkouts and routes them to the acquiring processor/payment networks—making every Payment Gateway a PCI DSS Service Provider!",
    "optionReasons": [
      "Correct: A Payment Gateway securely transmits authorisation/capture messages between merchant checkouts and acquiring processors (and is a PCI DSS Service Provider).",
      "Extending consumer credit and issuing cards is the role of an Issuing Bank.",
      "Publishing PCI DSS standards every lifecycle is the role of the PCI SSC.",
      "Government deposit-insurance agencies insure bank deposits, not payment gateways."
    ],
    "memoryTip": "Payment Gateway = Technical front-end router connecting merchant websites/POS to acquiring processors (classified as a Service Provider under PCI DSS).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 640
  },
  {
    "id": 82,
    "question": "When a shopper pays via Apple Pay or Google Pay contactless tap at a store terminal, the mobile wallet transmits a 'Device Primary Account Number' (DPAN / EMVCo Payment Token) and dynamic cryptogram rather than the plastic card's printed FPAN. From the merchant's PCI DSS perspective, how must that transmitted DPAN be treated inside the merchant's POS network?",
    "options": [
      "As public non-financial text that can be logged in plaintext across public web servers because it differs from the plastic card number.",
      "Because a DPAN functions as an active 16-digit payment account number routed across authorization/clearing rails, the merchant's POS environment remains in PCI DSS scope.",
      "Accepting Apple Pay automatically converts every unsegmented store computer into an SAQ A environment.",
      "Mobile wallet taps bypass the Acquirer and Issuer completely by settling peer-to-peer over Bluetooth."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Great real-world exam nuance! While Issuer/Token Service Provider (TSP) EMVCo payment tokens (DPANs) limit fraud usefulness via dynamic cryptograms and domain restrictions, a DPAN traverses standard ISO 8583 payment rails like a PAN AND every contactless terminal accepting Apple/Google Pay simultaneously accepts physical contactless plastic cards transmitting real FPANs—so accepting mobile wallets NEVER removes a merchant's POS environment from PCI DSS scope!",
    "tip": "Accepting Apple Pay / Google Pay NFC taps does NOT descope your POS—your contactless readers still process routable payment numbers and physical plastic cards!",
    "v4_ref": "PCI Essentials: Contactless & Mobile Wallet Tokenisation (EMVCo Payment Tokens)",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Contactless NFC / Tap",
      "Mobile Wallets (DPAN)"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI Essentials: Contactless & Mobile Wallet Tokenisation (EMVCo Payment Tokens)",
    "whyCorrect": "Great real-world exam nuance! While Issuer/Token Service Provider (TSP) EMVCo payment tokens (DPANs) limit fraud usefulness via dynamic cryptograms and domain restrictions, a DPAN traverses standard ISO 8583 payment rails like a PAN AND every contactless terminal accepting Apple/Google Pay simultaneously accepts physical contactless plastic cards transmitting real FPANs—so accepting mobile wallets NEVER removes a merchant's POS environment from PCI DSS scope!",
    "optionReasons": [
      "DPANs are active routable payment credentials processed alongside live plastic FPANs and must never be dumped to public logs.",
      "Correct: Contactless POS terminals handle both mobile-wallet DPANs and physical plastic FPANs over standard payment rails, keeping the POS environment fully subject to PCI DSS.",
      "SAQ A applies strictly to card-not-present fully outsourced channels, never in-store NFC terminals.",
      "Apple Pay and Google Pay taps route through the merchant's Acquirer, Brand Network, TSP, and Issuer just like standard card authorisations."
    ],
    "memoryTip": "Accepting Apple Pay / Google Pay NFC taps does NOT descope your POS—your contactless readers still process routable payment numbers and physical plastic cards!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 641
  },
  {
    "id": 83,
    "question": "Why is the Acquiring Bank (rather than the Issuing Bank or the PCI SSC) the primary entity pressing a merchant to submit its annual Attestation of Compliance (AOC) or SAQ?",
    "options": [
      "Because the Acquiring Bank keeps 100% of all PCI SSC PCIP exam registration fees.",
      "Because Issuing Banks are legally forbidden from knowing that PCI DSS exists.",
      "Because the Acquiring Bank holds the direct commercial contract with the merchant AND bears direct financial/compliance liability to the Payment Brands if its boarded merchants suffer breaches or remain non-compliant.",
      "Because Acquirers own the copyright to the PCI DSS v4.0.1 document."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "In the payment chain, the Acquirer holds the direct contractual relationship (merchant agreement) with the merchant—and under Payment Brand operating rules, Payment Brands fine and hold the Acquirer accountable for the compliance of the Acquirer's merchant portfolio! Consequently, Acquirers contractually require merchants to validate PCI DSS compliance and pass along brand fines/restrictions when merchants fail to comply.",
    "tip": "Follow the contract chain: Payment Brands hold Acquirers liable -> Acquirers hold the Merchant Agreement -> Merchant reports PCI compliance (AOC/SAQ/ROC) to its Acquirer!",
    "v4_ref": "PCI Essentials: Acquirer Compliance Enforcement",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Acquirer Risk & Liability",
      "Why Acquirers Enforce PCI"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Acquirer Compliance Enforcement",
    "whyCorrect": "In the payment chain, the Acquirer holds the direct contractual relationship (merchant agreement) with the merchant—and under Payment Brand operating rules, Payment Brands fine and hold the Acquirer accountable for the compliance of the Acquirer's merchant portfolio! Consequently, Acquirers contractually require merchants to validate PCI DSS compliance and pass along brand fines/restrictions when merchants fail to comply.",
    "optionReasons": [
      "PCI SSC collects exam/training fees independently to fund standards development.",
      "Issuing banks themselves must comply with PCI DSS where applicable and care deeply about fraud losses on compromised cards, even though they lack a direct contract with the merchant.",
      "Correct: Payment brands enforce compliance upon Acquirers, and Acquirers hold the direct merchant contract—making Acquirers the primary enforcers of merchant PCI validation.",
      "PCI SSC owns the copyright to PCI DSS."
    ],
    "memoryTip": "Follow the contract chain: Payment Brands hold Acquirers liable -> Acquirers hold the Merchant Agreement -> Merchant reports PCI compliance (AOC/SAQ/ROC) to its Acquirer!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 642
  },
  {
    "id": 84,
    "question": "During an e-commerce checkout, the merchant collects the customer's billing street numbers and postcode for an Address Verification Service (AVS) check alongside the PAN and CVV2. How is the customer's billing postcode classified under PCI DSS?",
    "options": [
      "As Sensitive Authentication Data (SAD) that must be purged immediately upon authorisation.",
      "As Full Track Data prohibited from appearing on customer shipping labels.",
      "As an equivalent substitute for the Primary Account Number requiring Requirement 3.5.1 HMAC hashing.",
      "Neither CHD nor SAD under the PCI DSS Account Data table."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Be precise with the four CHD elements (PAN, Cardholder Name, Expiration Date, Service Code) and three SAD elements (Full Track Data, Card Verification Code, PIN/PIN Block). A customer's billing address, postcode (used for AVS), email address, or phone number is NOT CHD and NOT SAD under PCI DSS (though still personal data under privacy laws such as GDPR).",
    "tip": "Don't get tricked on AVS! Billing address / postcode used for AVS is NEITHER CHD nor SAD (only PAN, Name, Expiry, Service Code = CHD; only Full Track, CVV, PIN/PIN Block = SAD!).",
    "v4_ref": "PCI Essentials: Address Verification Service (AVS) & Account Data Table",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Address Verification Service",
      "AVS Classification"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Address Verification Service (AVS) & Account Data Table",
    "whyCorrect": "Be precise with the four CHD elements (PAN, Cardholder Name, Expiration Date, Service Code) and three SAD elements (Full Track Data, Card Verification Code, PIN/PIN Block). A customer's billing address, postcode (used for AVS), email address, or phone number is NOT CHD and NOT SAD under PCI DSS (though still personal data under privacy laws such as GDPR).",
    "optionReasons": [
      "AVS billing postcodes are used to reduce CNP fraud, but they are NOT one of the three SAD elements—merchants routinely keep billing/shipping addresses on invoices!",
      "Shipping addresses are obviously permitted on shipping labels and are unrelated to magnetic track data.",
      "Only PAN requires Requirement 3.5.1 unreadable transformation.",
      "Correct: Billing addresses and postcodes are neither CHD nor SAD in PCI DSS Table 2 (otherwise merchants could never print shipping labels or retain tax invoices!)."
    ],
    "memoryTip": "Don't get tricked on AVS! Billing address / postcode used for AVS is NEITHER CHD nor SAD (only PAN, Name, Expiry, Service Code = CHD; only Full Track, CVV, PIN/PIN Block = SAD!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 643
  },
  {
    "id": 85,
    "question": "An online retailer obtains a £120 'authorisation' when a customer places an order on Monday, then performs 'capture / clearing' on Wednesday when the parcel actually ships. When must the customer's 3-digit CVV2 be deleted?",
    "options": [
      "Immediately upon completion of Monday's authorisation response—CVV2 must NEVER be retained while waiting two days to ship and capture/settle the order.",
      "On Friday, forty-eight hours after the parcel arrives at the customer's doorstep.",
      "After ninety days once the cardholder's statutory chargeback window closes.",
      "Never, provided the retailer encrypts the CVV2 using a hardware security module until Wednesday's shipment."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Classic real-world e-commerce trap! Merchants who authorise at order placement and capture/settle days later at shipment receive an authorisation code/reference token from the gateway on Monday—they do NOT need CVV2 to capture an already-authorised transaction on Wednesday! Under Requirement 3.3.1, CVV2 must be purged immediately once Monday's authorisation completes, NEVER held until shipment/settlement!",
    "tip": "Delayed shipment trap: 'Authorisation' ≠ 'Settlement'! Even if you ship & settle 3 days later, CVV2 must be deleted the second AUTHORISATION completes on Day 1!",
    "v4_ref": "PCI Essentials: Pre-Authorisation and Capture",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Authorisation Hold vs Capture",
      "Hospitality/E-Commerce"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: Pre-Authorisation and Capture",
    "whyCorrect": "Classic real-world e-commerce trap! Merchants who authorise at order placement and capture/settle days later at shipment receive an authorisation code/reference token from the gateway on Monday—they do NOT need CVV2 to capture an already-authorised transaction on Wednesday! Under Requirement 3.3.1, CVV2 must be purged immediately once Monday's authorisation completes, NEVER held until shipment/settlement!",
    "optionReasons": [
      "Correct: Authorisation finishes on Monday when the issuer returns the auth response; CVV2 must be discarded immediately and is not needed to capture/settle the authorised hold on Wednesday.",
      "Holding CVV2 until delivery violates Requirement 3.3.1 by retaining SAD days after authorisation completed.",
      "Storing CVV2 for chargeback defence is strictly forbidden.",
      "Not even HSM encryption allows keeping SAD after authorisation completes (except for card issuers under Req 3.3.3)."
    ],
    "memoryTip": "Delayed shipment trap: 'Authorisation' ≠ 'Settlement'! Even if you ship & settle 3 days later, CVV2 must be deleted the second AUTHORISATION completes on Day 1!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 644
  },
  {
    "id": 86,
    "question": "A retailer processes 4 million Visa transactions in its physical shops and 2.5 million Visa transactions on its e-commerce website each year (6.5 million Visa transactions total). How do payment brands typically calculate transaction volume when assigning Merchant Level 1?",
    "options": [
      "Each payment channel is counted separately, keeping the retailer at Level 2 in both channels.",
      "Transaction volume for a given payment brand is aggregated across ALL acceptance channels of that merchant entity.",
      "Only declined or disputed transactions count toward the six-million-transaction threshold.",
      "E-commerce transactions are divided by ten when hosted behind a content delivery network."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under Visa and Mastercard merchant level definitions, annual transaction volume for that brand is aggregated across ALL payment channels (in-store + e-commerce + MOTO) for the merchant entity—so 4M + 2.5M = 6.5M Visa transactions exceeds the >6,000,000 annual threshold, classifying the retailer as a Level 1 Merchant.",
    "tip": "Level 1 Thresholds to remember: Merchant Level 1 = >6,000,000 transactions/year per brand across ALL channels combined (or any breached/brand-designated merchant). Service Provider Level 1 = >300,000 transactions/year per brand!",
    "v4_ref": "Payment Brand Merchant Compliance Levels",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Merchant Level Tiers",
      "Aggregate Brand Volume"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "Payment Brand Merchant Compliance Levels",
    "whyCorrect": "Under Visa and Mastercard merchant level definitions, annual transaction volume for that brand is aggregated across ALL payment channels (in-store + e-commerce + MOTO) for the merchant entity—so 4M + 2.5M = 6.5M Visa transactions exceeds the >6,000,000 annual threshold, classifying the retailer as a Level 1 Merchant.",
    "optionReasons": [
      "Payment brands aggregate all acceptance channels for their brand rather than letting merchants split channels to stay below 6 million.",
      "Correct: Aggregating 4M retail + 2.5M e-commerce = 6.5M annual Visa transactions (>6M threshold), placing the merchant in Level 1.",
      "Total processed brand transactions (not just declines) determine merchant tier thresholds.",
      "There is no CDN divisor in payment brand volume calculations."
    ],
    "memoryTip": "Level 1 Thresholds to remember: Merchant Level 1 = >6,000,000 transactions/year per brand across ALL channels combined (or any breached/brand-designated merchant). Service Provider Level 1 = >300,000 transactions/year per brand!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 645
  },
  {
    "id": 87,
    "question": "In payment processing, what is an 'encrypted PIN block'?",
    "options": [
      "A physical plastic privacy shield mounted around the numeric keypad of an ATM or retail PIN pad.",
      "An account lockout timer triggered under Requirement 8.3.4 after ten wrong employee logins.",
      "A formatted cryptographic data block encrypted inside a PTS-approved EPP/POI keypad immediately upon entry—classified as SAD.",
      "A firewall access-control rule blocking TCP port 443 traffic from untrusted wireless subnets."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "When a cardholder enters their PIN on a PTS-approved keypad, the PIN is formatted into an ISO 9564 PIN block and encrypted inside the tamper-resistant hardware before leaving the keypad. Crucially, under PCI DSS Table 2, BOTH a plaintext PIN AND an encrypted PIN block are classified as Sensitive Authentication Data (SAD) and must NEVER be stored post-authorisation (except by issuers with legitimate issuing need under Req 3.3.3)!",
    "tip": "Even an ENCRYPTED PIN Block is classified as SAD—merchants and acquirers/gateways must NEVER retain encrypted PIN blocks after authorisation completes!",
    "v4_ref": "PCI Essentials & PCI PIN Security Standard",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "PIN vs PIN Block",
      "ISO PIN Block"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials & PCI PIN Security Standard",
    "whyCorrect": "When a cardholder enters their PIN on a PTS-approved keypad, the PIN is formatted into an ISO 9564 PIN block and encrypted inside the tamper-resistant hardware before leaving the keypad. Crucially, under PCI DSS Table 2, BOTH a plaintext PIN AND an encrypted PIN block are classified as Sensitive Authentication Data (SAD) and must NEVER be stored post-authorisation (except by issuers with legitimate issuing need under Req 3.3.3)!",
    "optionReasons": [
      "A physical keypad hood is a privacy shield against shoulder-surfing, not a cryptographic PIN block.",
      "User account lockout after 10 failed attempts is Requirement 8.3.4 workforce/system authentication, not cardholder PIN blocks.",
      "Correct: A PIN block is the formatted cryptographic structure encapsulating a cardholder's PIN during financial transit—and even in encrypted PIN-block form, it is SAD and cannot be stored post-authorisation!",
      "Firewall port blocks are Network Security Controls under Requirement 1."
    ],
    "memoryTip": "Even an ENCRYPTED PIN Block is classified as SAD—merchants and acquirers/gateways must NEVER retain encrypted PIN blocks after authorisation completes!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 646
  },
  {
    "id": 88,
    "question": "A junior developer writes a script that validates the final digit of a 16-digit input using the Luhn (Mod 10) formula and claims: 'Passing Luhn proves the card is genuinely active and has funds.' What does passing the Luhn check ACTUALLY verify?",
    "options": [
      "That the issuing bank has placed a real-time £1 authorisation hold on the cardholder's account.",
      "That the three-digit CVV2 matches the cryptographic DES/AES key stored on the issuer's HSM.",
      "Only that the digit string satisfies a basic mathematical checksum catching accidental single-digit typos or transpositions—it proves neither card existence, validity, nor available funds.",
      "That the card number has been rendered unreadable in compliance with Requirement 3.5.1."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "The Luhn (Mod 10) algorithm is a public arithmetic checksum invented in 1954 solely to catch accidental human typing errors (like swapping two adjacent digits). Anyone can generate millions of Luhn-valid 16-digit numbers offline—only a real-time authorisation with the Issuer confirms an active account and funds (and remember: ANY Luhn-valid real PAN found on disk is in scope!).",
    "tip": "Luhn (Mod 10) = public typo-check math on the final digit of a PAN (zero security, zero proof of funds!).",
    "v4_ref": "PCI Essentials: ISO/IEC 7812 Luhn Mod-10 Check",
    "examCategory": "PCI Essentials",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Luhn Check Digit Myth",
      "Not Cryptographic"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI Essentials: ISO/IEC 7812 Luhn Mod-10 Check",
    "whyCorrect": "The Luhn (Mod 10) algorithm is a public arithmetic checksum invented in 1954 solely to catch accidental human typing errors (like swapping two adjacent digits). Anyone can generate millions of Luhn-valid 16-digit numbers offline—only a real-time authorisation with the Issuer confirms an active account and funds (and remember: ANY Luhn-valid real PAN found on disk is in scope!).",
    "optionReasons": [
      "Luhn runs completely offline with basic arithmetic and contacts zero banks.",
      "Luhn uses only the PAN digits themselves and knows nothing about CVV2 or HSM keys.",
      "Correct: Luhn (Mod 10) only detects accidental data-entry typos/transpositions; it provides zero cryptographic security or issuer account verification.",
      "Luhn does not hide or encrypt any PAN digits."
    ],
    "memoryTip": "Luhn (Mod 10) = public typo-check math on the final digit of a PAN (zero security, zero proof of funds!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 650
  },
  {
    "question": "Under the official PCI SSC PCIP Qualification Requirements, what retake policy applies if a candidate does not pass the closed-book PCIP examination (75 questions, 90 minutes, 75% pass mark) on their first attempt?",
    "options": [
      "The candidate is permanently barred from the PCIP programme and must obtain QSA Company sponsorship instead",
      "The candidate may retake the PCIP exam within 365 days of their initial exam attempt by paying the applicable exam retake fee",
      "The candidate receives unlimited free retakes every 24 hours for three years with no retake fee",
      "The candidate may self-certify passing status by submitting 10 extra Continuing Professional Education (CPE) hours in place of retaking the Pearson VUE exam"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Per the PCI SSC PCIP Qualification Requirements, candidates who do not pass the computer-based Pearson VUE exam on their first attempt may retake the exam within 365 days of the initial attempt upon paying the designated exam retake fee. If unsuccessful on the second attempt—or if 365 days elapse—the candidate must re-register and pay the full initial programme/training fee.",
    "tip": "PCIP Exam & Retake Rule: 75 Qs · 90 mins · 75% pass · Retake allowed within 365 days of 1st attempt (+ retake fee); >365d or 2nd fail = full programme fee.",
    "v4_ref": "PCI SSC PCIP Qualification Requirements — Examination & Retake Policy",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC PCIP Qualification Requirements — Examination & Retake Policy",
    "whyCorrect": "Per the PCI SSC PCIP Qualification Requirements, candidates who do not pass the computer-based Pearson VUE exam on their first attempt may retake the exam within 365 days of the initial attempt upon paying the designated exam retake fee. If unsuccessful on the second attempt—or if 365 days elapse—the candidate must re-register and pay the full initial programme/training fee.",
    "optionReasons": [
      "Incorrect: Failing an attempt never permanently bars a candidate or requires QSA sponsorship.",
      "Correct: Per the PCI SSC PCIP Qualification Requirements, candidates who do not pass the computer-based Pearson VUE exam on their first attempt may retake the exam within 365 days of the initial attempt upon paying the designated exam retake fee. If unsuccessful on the second attempt—or if 365 days elapse—the candidate must re-register and pay the full initial programme/training fee.",
      "Incorrect: Retakes are neither free nor unlimited; each retake carries an exam retake fee within the 365-day window.",
      "Incorrect: CPE hours maintain an active PCIP credential—they can never substitute for passing the closed-book qualification exam."
    ],
    "memoryTip": "PCIP Exam & Retake Rule: 75 Qs · 90 mins · 75% pass · Retake allowed within 365 days of 1st attempt (+ retake fee); >365d or 2nd fail = full programme fee.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 89
  },
  {
    "question": "A PCIP holder forgets to submit their 3-year requalification application and CPE hours before their qualification expiration date. Under PCI SSC PCIP Program rules, what happens to their public Directory listing the day after expiration, and how long is the renewal grace period?",
    "options": [
      "Their name stays live on the public List of PCIPs for 6 months while they complete a 180-day penalty CPE plan",
      "Immediate removal from the public List of PCIPs the day after expiry, with a strict 14-day grace period before full requalification is required",
      "The PCIP credential never expires once passed, so no renewal, annual fee, or Directory removal ever occurs",
      "Their current employer can pay a waiver fee any time within 2 years to restore the expired PCIP without CPEs or re-testing"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Two strict dates in the PCIP Qualification Requirements catch candidates out: (1) the day immediately following expiration, a lapsed PCIP's name is removed from the searchable public 'List of PCIPs' on the PCI SSC website (and PCIP logo/title use must stop); and (2) PCI SSC grants only a strict 14-day post-expiration grace period to satisfy maintenance and complete renewal—beyond 14 days expired, maintenance renewal is closed and you must re-apply and retake the exam.",
    "tip": "PCIP Expiry Trap: Removed from public List of PCIPs the VERY NEXT DAY after expiry + strict 14-DAY grace period to renew (after 14 days = retake from scratch!).",
    "v4_ref": "PCI SSC PCIP Qualification Requirements — Renewal, Public Directory & 14-Day Grace Period",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC PCIP Qualification Requirements — Renewal, Public Directory & 14-Day Grace Period",
    "whyCorrect": "Two strict dates in the PCIP Qualification Requirements catch candidates out: (1) the day immediately following expiration, a lapsed PCIP's name is removed from the searchable public 'List of PCIPs' on the PCI SSC website (and PCIP logo/title use must stop); and (2) PCI SSC grants only a strict 14-day post-expiration grace period to satisfy maintenance and complete renewal—beyond 14 days expired, maintenance renewal is closed and you must re-apply and retake the exam.",
    "optionReasons": [
      "Incorrect: There is no 6-month Directory buffer; Directory removal happens the day after expiration and the grace window is strictly 14 days.",
      "Correct: Two strict dates in the PCIP Qualification Requirements catch candidates out: (1) the day immediately following expiration, a lapsed PCIP's name is removed from the searchable public 'List of PCIPs' on the PCI SSC website (and PCIP logo/title use must stop); and (2) PCI SSC grants only a strict 14-day post-expiration grace period to satisfy maintenance and complete renewal—beyond 14 days expired, maintenance renewal is closed and you must re-apply and retake the exam.",
      "Incorrect: PCIP is valid for a 3-year cycle with annual maintenance fees and CPE obligations, not lifetime validity.",
      "Incorrect: Employers cannot purchase a 2-year waiver to bypass the 14-day expiration cutoff."
    ],
    "memoryTip": "PCIP Expiry Trap: Removed from public List of PCIPs the VERY NEXT DAY after expiry + strict 14-DAY grace period to renew (after 14 days = retake from scratch!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 90
  },
  {
    "question": "To maintain an active PCIP credential in good standing across its three-year qualification term without retaking the initial training from scratch each year, what ongoing requirements must the credential holder satisfy?",
    "options": [
      "Earn a minimum of 10 CPE hours per year totalling at least 30 CPE hours over the rolling 3-year cycle and pay the annual maintenance fee",
      "Earn 40 CPE hours every single year (120 CPE hours over 3 years) and obtain an annual sponsorship letter from a QSA Company",
      "Conduct at least two external third-party Reports on Compliance (ROCs) per year and submit client AOCs to the PCI SSC",
      "Pay a one-time fee at year three with zero annual minimum CPE floor—allowing 0 CPEs in Years 1 and 2 and all 30 CPEs on the final day of Year 3"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Active PCIP standing requires: (1) at least 10 qualifying CPE hours every year, (2) 30 total CPE hours over the 3-year cycle, (3) logging CPEs (permitted in 0.5-hour units) in the online PCI Portal prior to each annual qualification anniversary date while retaining supporting CPE proof for at least 12 months, and (4) paying the annual maintenance fee.",
    "tip": "PCIP Maintenance Numbers: 3-year term · 30 total CPEs · Minimum 10 CPEs EVERY year (0.5-hr units in PCI Portal before anniversary) · Annual fee · Keep CPE proof ≥12m.",
    "v4_ref": "PCI SSC CPE Maintenance Guide & PCIP Qualification Requirements",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC CPE Maintenance Guide & PCIP Qualification Requirements",
    "whyCorrect": "Active PCIP standing requires: (1) at least 10 qualifying CPE hours every year, (2) 30 total CPE hours over the 3-year cycle, (3) logging CPEs (permitted in 0.5-hour units) in the online PCI Portal prior to each annual qualification anniversary date while retaining supporting CPE proof for at least 12 months, and (4) paying the annual maintenance fee.",
    "optionReasons": [
      "Correct: Active PCIP standing requires: (1) at least 10 qualifying CPE hours every year, (2) 30 total CPE hours over the 3-year cycle, (3) logging CPEs (permitted in 0.5-hour units) in the online PCI Portal prior to each annual qualification anniversary date while retaining supporting CPE proof for at least 12 months, and (4) paying the annual maintenance fee.",
      "Incorrect: 120 CPEs over 3 years is a classic distractor borrowed from other security bodies (like CISSP)—PCIP is 30 total CPEs (min 10/year) and needs zero QSA sponsorship!",
      "Incorrect: PCIPs are never authorised to conduct or sign external third-party ROCs as QSAs.",
      "Incorrect: Logging 0 CPEs in Years 1 and 2 violates the mandatory minimum of 10 CPE hours per year."
    ],
    "memoryTip": "PCIP Maintenance Numbers: 3-year term · 30 total CPEs · Minimum 10 CPEs EVERY year (0.5-hr units in PCI Portal before anniversary) · Annual fee · Keep CPE proof ≥12m.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 91
  },
  {
    "question": "How does the PCIP qualification differ structurally from both the Qualified Security Assessor (QSA) and Internal Security Assessor (ISA) qualifications regarding employer sponsorship, portability, and target professionals?",
    "options": [
      "PCIP requires formal employer sponsorship from an acquiring bank and terminates immediately if the holder moves into a non-technical marketing or product role",
      "PCIP is an individual, portable qualification requiring NO employer sponsorship—it stays with the individual across job changes and is open to IT, security, audit, compliance, finance, product, sales, and marketing professionals",
      "PCIP and ISA are identical credentials that both automatically transfer across employers and allow signing external customer ROCs",
      "PCIP can only be held by employees of PCI SSC Participating Organisations (POs), whereas anyone can become a QSA independently without an employer"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Unlike QSA (must be employed by a certified QSA Company) and ISA (must be sponsored by an eligible merchant/service-provider/acquirer employer and ends when leaving that company), PCIP is an individual, sponsorship-free, portable credential that remains with the holder across career and employer moves.",
    "tip": "PCIP = Individual, portable, ZERO employer sponsorship needed! ISA = Employer-sponsored (ends if you leave). QSA = Employed by a QSA Company.",
    "v4_ref": "PCI SSC PCIP Qualification Requirements & PCIP FAQ — Individual Portability",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC PCIP Qualification Requirements & PCIP FAQ — Individual Portability",
    "whyCorrect": "Unlike QSA (must be employed by a certified QSA Company) and ISA (must be sponsored by an eligible merchant/service-provider/acquirer employer and ends when leaving that company), PCIP is an individual, sponsorship-free, portable credential that remains with the holder across career and employer moves.",
    "optionReasons": [
      "Incorrect: PCIP requires zero employer sponsorship and explicitly welcomes payment product, sales, marketing, finance, audit, and IT professionals.",
      "Correct: Unlike QSA (must be employed by a certified QSA Company) and ISA (must be sponsored by an eligible merchant/service-provider/acquirer employer and ends when leaving that company), PCIP is an individual, sponsorship-free, portable credential that remains with the holder across career and employer moves.",
      "Incorrect: An ISA credential terminates upon leaving the sponsoring employer, and neither PCIP nor ISA can sign external third-party customer ROCs.",
      "Incorrect: PCIP does not require Participating Organisation membership, whereas QSA strictly requires employment by a PCI SSC–qualified QSA Company."
    ],
    "memoryTip": "PCIP = Individual, portable, ZERO employer sponsorship needed! ISA = Employer-sponsored (ends if you leave). QSA = Employed by a QSA Company.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 92
  },
  {
    "question": "During an internal readiness review, a retail company's Finance Director pressures an in-house PCIP to sign off an SAQ requirement as 'In Place' even though quarterly internal vulnerability scans were skipped all year, saying: 'We will run a scan next month after we submit the AOC to our acquirer.' Under the PCI SSC Code of Professional Responsibility, what must the PCIP do?",
    "options": [
      "Mark 'In Place' as instructed by executive management, because internal employees are exempt from the PCI SSC Code of Professional Responsibility",
      "Refuse to falsify or misrepresent compliance status, advise accurately that an unmet control at assessment close is 'Not in Place', and uphold honesty, integrity, and due care",
      "Mark 'In Place with Customised Approach' on the SAQ so the missing internal scans are waived legally",
      "Report the employer directly to the PCI SSC Fines Division so the Council can freeze the retailer's merchant bank account"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Every PCIP candidate and active holder is bound by the PCI SSC Code of Professional Responsibility (honesty, professional competence, due care, confidentiality, conflict disclosure, and accurate representation of PCI standards). Yielding to pressure to falsify compliance records violates the Code and exposes the PCIP to disciplinary action by the PCI SSC (Written Warning, Suspension, or Revocation of the PCIP qualification).",
    "tip": "Code of Professional Responsibility: Never bow to pressure to falsify 'In Place'! Breaching ethics risks Written Warning, Suspension, or Revocation by PCI SSC.",
    "v4_ref": "PCI SSC Code of Professional Responsibility & PCIP Qualification Requirements",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC Code of Professional Responsibility & PCIP Qualification Requirements",
    "whyCorrect": "Every PCIP candidate and active holder is bound by the PCI SSC Code of Professional Responsibility (honesty, professional competence, due care, confidentiality, conflict disclosure, and accurate representation of PCI standards). Yielding to pressure to falsify compliance records violates the Code and exposes the PCIP to disciplinary action by the PCI SSC (Written Warning, Suspension, or Revocation of the PCIP qualification).",
    "optionReasons": [
      "Incorrect: All PCIPs—including internal employees—must adhere strictly to the PCI SSC Code of Professional Responsibility.",
      "Correct: Every PCIP candidate and active holder is bound by the PCI SSC Code of Professional Responsibility (honesty, professional competence, due care, confidentiality, conflict disclosure, and accurate representation of PCI standards). Yielding to pressure to falsify compliance records violates the Code and exposes the PCIP to disciplinary action by the PCI SSC (Written Warning, Suspension, or Revocation of the PCIP qualification).",
      "Incorrect: The Customised Approach is banned on all SAQs and never waives skipped testing.",
      "Incorrect: The PCI SSC has no 'Fines Division' and never freezes bank accounts or fines merchants."
    ],
    "memoryTip": "Code of Professional Responsibility: Never bow to pressure to falsify 'In Place'! Breaching ethics risks Written Warning, Suspension, or Revocation by PCI SSC.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 93
  },
  {
    "question": "Which statement correctly describes how an active PCIP holder and their employer may reference the PCIP designation and logo in marketing materials, CVs, and client proposals?",
    "options": [
      "The individual may display 'PCIP' and the official PCIP logo adjacent to their personal name while active in good standing, but the employer may NEVER market the company itself as 'PCI SSC Certified' or offer external QSA ROC sign-offs based on employing a PCIP",
      "Any company employing at least one active PCIP may display 'PCI SSC Certified Assessor Firm' on its corporate website homepage",
      "PCIPs are prohibited from putting 'PCIP' on LinkedIn, CVs, or business cards unless approved in writing by their acquiring bank",
      "A lapsed PCIP may continue using the PCIP logo on email signatures for up to 12 months after expiration while studying to requalify"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under PCI SSC trademark and PCIP marketing guidelines, the PCIP designation and logo belong strictly to the active individual in good standing (for use next to their own name on business cards, LinkedIn, CVs, and bios). An employer cannot claim corporate PCI certification or QSA assessment authority simply because staff hold PCIP credentials, and logo/title usage must cease immediately upon lapse, suspension, or revocation.",
    "tip": "PCIP Logo Rule: Allowed next to YOUR personal name while active in good standing ONLY — never implies your employer company is 'PCI Certified' or a QSA firm!",
    "v4_ref": "PCI SSC PCIP Qualification Requirements — Directory, Trademark & Marketing Guidelines",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCIP Welcome"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI SSC PCIP Qualification Requirements — Directory, Trademark & Marketing Guidelines",
    "whyCorrect": "Under PCI SSC trademark and PCIP marketing guidelines, the PCIP designation and logo belong strictly to the active individual in good standing (for use next to their own name on business cards, LinkedIn, CVs, and bios). An employer cannot claim corporate PCI certification or QSA assessment authority simply because staff hold PCIP credentials, and logo/title usage must cease immediately upon lapse, suspension, or revocation.",
    "optionReasons": [
      "Correct: Under PCI SSC trademark and PCIP marketing guidelines, the PCIP designation and logo belong strictly to the active individual in good standing (for use next to their own name on business cards, LinkedIn, CVs, and bios). An employer cannot claim corporate PCI certification or QSA assessment authority simply because staff hold PCIP credentials, and logo/title usage must cease immediately upon lapse, suspension, or revocation.",
      "Incorrect: Employing a PCIP never makes a company a 'PCI SSC Certified Assessor Firm' (which requires QSA Company qualification).",
      "Incorrect: Active PCIPs in good standing are explicitly permitted to use 'PCIP' and the PCIP logo next to their own name.",
      "Incorrect: Use of the PCIP title and logo must stop immediately upon expiration, suspension, or revocation—there is zero 12-month marketing grace period."
    ],
    "memoryTip": "PCIP Logo Rule: Allowed next to YOUR personal name while active in good standing ONLY — never implies your employer company is 'PCI Certified' or a QSA firm!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "id": 94
  },
  {
    "id": 95,
    "question": "What three disciplinary actions may the PCI Security Standards Council impose against an assessor for Code of Professional Responsibility violations?",
    "options": [
      "Formal Censure, Mandatory Re-certification, and Civil Litigation",
      "Written Warning, Temporary Suspension, and Credential Revocation",
      "Professional Probation, Monetary Penalty, and Terminal Barring",
      "Compliance Audit, Administrative Reprimand, and License Forfeiture"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI SSC Code of Professional Responsibility outlines three formal disciplinary actions that may be imposed against certified professionals (such as QSAs, ISAs, and PCIPs): 1. Warning, 2. Suspension, and 3. Revocation of credentials.",
    "tip": "The three formal actions are Warning, Suspension, and Revocation. PCI SSC cannot impose criminal penalties or civil lawsuits directly.",
    "v4_ref": "PCI SSC Code of Professional Responsibility",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Code of Professional Responsibility",
      "Disciplinary Actions",
      "PCI SSC Ethics"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Code of Professional Responsibility",
    "whyCorrect": "When a certified professional such as a QSA, ISA, or PCIP breaches the PCI SSC Code of Professional Responsibility, the Council may impose one of three formal sanctions: Warning, Suspension, or Revocation of the credential.",
    "optionReasons": [
      "The PCI SSC does not impose civil litigation as one of its three formal Code of Professional Responsibility disciplinary sanctions.",
      "Correct: Under the PCI SSC Code of Professional Responsibility, the Council may issue a Written Warning, impose a Temporary Suspension, or enact Credential Revocation.",
      "The PCI SSC does not impose monetary fines or terminal barring on individual certified professionals under its ethics sanctions.",
      "Licence forfeiture and administrative reprimand are not the three designated PCI SSC Code of Professional Responsibility sanctions."
    ],
    "memoryTip": "PCI SSC discipline follows a three-step ladder: Warning, Suspension, and Revocation.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 8
  },
  {
    "id": 96,
    "question": "Which five global payment card brands founded the Payment Card Industry Security Standards Council (PCI SSC) in September 2006 as its Founding Members?",
    "options": [
      "American Express, Diners Club, Western Union, Klarna, and Alipay.",
      "Visa, Mastercard, PayPal, Stripe, and Apple Pay.",
      "Visa, Mastercard, SWIFT, Worldpay, and the European Central Bank.",
      "Visa, Mastercard, American Express, Discover, and JCB International."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI Security Standards Council was founded in 2006 by five global payment brands—American Express, Discover Financial Services, JCB International, Mastercard, and Visa Inc. (with UnionPay International later joining the Council's governance structure as a Strategic Member).",
    "tip": "5 PCI SSC Founding Brands (2006): Visa, Mastercard, American Express, Discover, and JCB (with UnionPay later joining as a Strategic Member)!",
    "v4_ref": "PCI SSC Overview & Governance Charter",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "PCI SSC Founding Members",
      "Governance"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Overview & Governance Charter",
    "whyCorrect": "The PCI Security Standards Council was founded in 2006 by five global payment brands—American Express, Discover Financial Services, JCB International, Mastercard, and Visa Inc. (with UnionPay International later joining the Council's governance structure as a Strategic Member).",
    "optionReasons": [
      "Western Union, Klarna, and Alipay are remittance/BNPL/wallet platforms rather than Founding PCI SSC payment card brands.",
      "PayPal, Stripe, and Apple are payment processors/wallets or Participating Organisations, not Founding payment-brand schemes of the PCI SSC.",
      "SWIFT is an interbank messaging cooperative, Worldpay is an acquirer/processor, and the ECB is a central bank regulator.",
      "Correct: Visa, Mastercard, American Express, Discover, and JCB International are the five Founding Members of the PCI SSC."
    ],
    "memoryTip": "5 PCI SSC Founding Brands (2006): Visa, Mastercard, American Express, Discover, and JCB (with UnionPay later joining as a Strategic Member)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 611
  },
  {
    "id": 97,
    "question": "How can merchants, banks, processors, hardware/software vendors, and hospitality or retail associations formally contribute feedback to draft PCI standards and propose Special Interest Groups (SIGs)?",
    "options": [
      "By joining the PCI SSC as Participating Organisations (POs), allowing them to review draft standards via Request for Comments (RFC) periods, attend Community Meetings, and participate in Special Interest Groups.",
      "By purchasing voting equity shares in the PCI Security Standards Council on the New York Stock Exchange.",
      "By certifying at least fifty percent of their internal software developers as Payment Card Industry Professionals.",
      "By petitioning national central banks to issue mandatory legislative amendments to the PCI DSS."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI SSC Participating Organization (PO) programme allows merchants, banks, service providers, vendors, and industry associations worldwide to participate in standard development feedback (Request for Comments / RFC periods), nominate and join Special Interest Groups (SIGs) that produce guidance supplements, and engage on the Global Executive Assessor Roundtable / Board of Advisors.",
    "tip": "Participating Organisations (POs) + Special Interest Groups (SIGs) + Request for Comments (RFC) = how the industry community shapes PCI SSC standards and guidance!",
    "v4_ref": "PCI SSC Participating Organization Program Guide",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Participating Organisations",
      "SIGs"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Participating Organization Program Guide",
    "whyCorrect": "The PCI SSC Participating Organization (PO) programme allows merchants, banks, service providers, vendors, and industry associations worldwide to participate in standard development feedback (Request for Comments / RFC periods), nominate and join Special Interest Groups (SIGs) that produce guidance supplements, and engage on the Global Executive Assessor Roundtable / Board of Advisors.",
    "optionReasons": [
      "Correct: Participating Organisations (POs) provide community input via RFC periods, Board of Advisors elections, Community Meetings, and Special Interest Groups (SIGs).",
      "The PCI SSC is an independent industry standards body, not a publicly traded stock corporation.",
      "PCIP is an individual professional knowledge credential and does not confer organisational RFC or SIG governance rights.",
      "PCI SSC standards are private industry standards developed collaboratively with the payment community, not central-bank statutes."
    ],
    "memoryTip": "Participating Organisations (POs) + Special Interest Groups (SIGs) + Request for Comments (RFC) = how the industry community shapes PCI SSC standards and guidance!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 612
  },
  {
    "id": 98,
    "question": "When a PCI SSC Special Interest Group (SIG)—such as a cloud, tokenisation, or scoping SIG—publishes an official Information Supplement or Guidance Document in the PCI SSC Document Library, what is its compliance authority?",
    "options": [
      "It legally supersedes and replaces numbered requirements inside PCI DSS v4.0.1 effective thirty days after publication.",
      "It provides helpful supplemental guidance, clarifications, and examples, but NEVER supersedes, replaces, or extends mandatory requirements in any PCI SSC standard.",
      "It creates new mandatory audit failure criteria enforceable exclusively against Participating Organisations.",
      "It automatically exempts small Level 4 merchants from completing Self-Assessment Questionnaires."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Every PCI SSC Information Supplement and SIG guidance paper explicitly states on its cover page that the guidance is supplemental only and does NOT supersede, replace, or extend the requirements within any PCI SSC standard (such as PCI DSS).",
    "tip": "Golden PCI SSC Document Rule: Information Supplements, SIG papers, and FAQs clarify—they NEVER supersede, replace, or add requirements to PCI DSS!",
    "v4_ref": "PCI SSC Special Interest Groups (SIG) Charter",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Special Interest Groups",
      "Guidance vs Standards"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI SSC Special Interest Groups (SIG) Charter",
    "whyCorrect": "Every PCI SSC Information Supplement and SIG guidance paper explicitly states on its cover page that the guidance is supplemental only and does NOT supersede, replace, or extend the requirements within any PCI SSC standard (such as PCI DSS).",
    "optionReasons": [
      "Information supplements never supersede or modify official PCI DSS requirements.",
      "Correct: SIG papers, FAQs, and Information Supplements clarify how to apply PCI standards in specific contexts, without ever superseding or adding new mandatory requirements to PCI DSS.",
      "Participating Organisations face the exact same PCI DSS standard as non-POs; SIG guidance creates no special enforcement tier.",
      "Guidance papers never grant SAQ exemptions."
    ],
    "memoryTip": "Golden PCI SSC Document Rule: Information Supplements, SIG papers, and FAQs clarify—they NEVER supersede, replace, or add requirements to PCI DSS!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 613
  },
  {
    "id": 99,
    "question": "After passing the PCIP exam, Jordan updates her LinkedIn profile and company sales pitch to state: 'Because I am a PCI SSC–certified PCIP, I can officially audit our external clients and issue PCI SSC–endorsed compliance certificates.' Which rule does this statement violate?",
    "options": [
      "Only the LinkedIn rule, because PCIPs are prohibited from mentioning their credential on public resumes.",
      "No rule is violated, provided Jordan's employer pays the annual PCIP maintenance fee on her behalf.",
      "The PCI SSC PCIP Qualification Requirements and Code of Professional Responsibility: PCIP is an individual knowledge credential—not an assessor licence to conduct external QSA audits, sign third-party ROCs, or claim PCI SSC endorsement of client compliance.",
      "Only trademark colour formatting, because any PCIP may issue third-party compliance certificates using plain text."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under the PCI SSC PCIP Qualification Requirements and Code of Professional Responsibility, PCIPs may truthfully state their individual PCIP qualification, but must NEVER misrepresent the credential as authorising third-party QSA assessments, signing ROCs as a QSA, or issuing 'PCI SSC–endorsed compliance certificates' (noting too that not even QSAs issue 'PCI SSC certificates'—compliance is attested via AOCs submitted to acquirers/brands!).",
    "tip": "PCIPs may display their individual credential on CVs/LinkedIn, NEVER claim to be a QSA, sign external ROCs, or claim 'PCI SSC endorsement/certification' of an entity!",
    "v4_ref": "PCI SSC PCIP Qualification Requirements & Trademark Guidelines",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "PCIP Marketing Rules",
      "Logo & Title Usage"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI SSC PCIP Qualification Requirements & Trademark Guidelines",
    "whyCorrect": "Under the PCI SSC PCIP Qualification Requirements and Code of Professional Responsibility, PCIPs may truthfully state their individual PCIP qualification, but must NEVER misrepresent the credential as authorising third-party QSA assessments, signing ROCs as a QSA, or issuing 'PCI SSC–endorsed compliance certificates' (noting too that not even QSAs issue 'PCI SSC certificates'—compliance is attested via AOCs submitted to acquirers/brands!).",
    "optionReasons": [
      "PCIPs ARE permitted to list their active PCIP credential truthfully on CVs, business cards, and LinkedIn in accordance with PCI SSC branding rules.",
      "Employer fee payment never transforms an individual PCIP knowledge credential into a QSA Company licence.",
      "Correct: Claiming authority to audit external clients or issue 'PCI SSC–endorsed compliance certificates' misrepresents the PCIP credential and breaches the Code of Professional Responsibility.",
      "No individual PCIP—and not even the PCI SSC itself—issues 'PCI SSC compliance certificates' to merchants."
    ],
    "memoryTip": "PCIPs may display their individual credential on CVs/LinkedIn, NEVER claim to be a QSA, sign external ROCs, or claim 'PCI SSC endorsement/certification' of an entity!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 614
  },
  {
    "id": 100,
    "question": "How does the Associate Qualified Security Assessor (AQSA) role relate to the PCIP qualification and the full Qualified Security Assessor (QSA) credential?",
    "options": [
      "AQSA is an independent lifetime credential that allows freelance consultants to sign Level 1 ROCs without working for a QSA Company.",
      "AQSA is the legacy title for Internal Security Assessor that was retired when PCI DSS v4.0 launched.",
      "AQSA is an acquiring-bank compliance officer badge used solely to levy monthly fines against Level 4 merchants.",
      "Holding an active PCIP supports entry into the QSA Company–sponsored AQSA pathway, where an AQSA performs assessment work under the supervision/mentorship of a full QSA before qualifying as a QSA."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI SSC Associate QSA (AQSA) programme provides a structured mentorship pathway inside a QSA Company for professionals who hold foundational PCI knowledge (such as PCIP) but do not yet meet the full multi-year audit experience required of a lead QSA—allowing AQSAs to participate in assessments under the oversight of a qualified QSA while building experience toward full QSA status.",
    "tip": "PCI SSC Assessor Ladder: PCIP (portable individual foundation) -> AQSA (QSA Company–sponsored associate working under a QSA) -> QSA (independent ROC lead assessor at a QSA Company).",
    "v4_ref": "PCI SSC QSA & AQSA Program Guides",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "AQSA vs QSA vs PCIP",
      "Credential Pathway"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC QSA & AQSA Program Guides",
    "whyCorrect": "The PCI SSC Associate QSA (AQSA) programme provides a structured mentorship pathway inside a QSA Company for professionals who hold foundational PCI knowledge (such as PCIP) but do not yet meet the full multi-year audit experience required of a lead QSA—allowing AQSAs to participate in assessments under the oversight of a qualified QSA while building experience toward full QSA status.",
    "optionReasons": [
      "Both AQSAs and QSAs must be employed and sponsored by a PCI SSC–qualified QSA Company, and AQSAs cannot independently sign off ROCs alone.",
      "Both AQSA and ISA remain active, distinct PCI SSC programmes today.",
      "Acquiring banks manage brand compliance; AQSA is a PCI SSC assessor-pathway credential.",
      "Correct: AQSA is a QSA Company–sponsored associate assessor role working under full QSA supervision on the pathway toward full QSA qualification (with PCIP serving as a key foundational stepping stone)."
    ],
    "memoryTip": "PCI SSC Assessor Ladder: PCIP (portable individual foundation) -> AQSA (QSA Company–sponsored associate working under a QSA) -> QSA (independent ROC lead assessor at a QSA Company).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 615
  },
  {
    "id": 101,
    "question": "A chain of independent restaurants hires an external POS technician to install, configure, and secure remote access on its commercial point-of-sale software across twelve sites. Which PCI SSC–qualified professional role is specifically trained for secure POS installation and integration?",
    "options": [
      "A Qualified Integrator and Reseller (QIR), trained by the PCI SSC in secure installation, configuration, and remote-access management of payment applications/terminals.",
      "A Payment Card Industry Forensic Investigator (PFI), contracted solely for routine POS software upgrades.",
      "An Approved Scanning Vendor (ASV) automated port-scanning appliance.",
      "A Qualified PIN Assessor (QPA), who exclusively installs retail restaurant cash drawers."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Historically, many small-merchant breaches stemmed from third-party POS resellers leaving default remote-support passwords (like VNC/TeamViewer with shared credentials) wide open across hundreds of shops. To address this threat, the PCI SSC created the Qualified Integrator and Reseller (QIR) programme to train and list integrators who securely install, harden, and maintain POS software/terminals (producing a QIR Implementation Statement).",
    "tip": "Small-merchant POS remote-access breaches -> why PCI SSC created QIR (Qualified Integrator and Reseller) for secure POS installation & remote-access setup!",
    "v4_ref": "PCI SSC Qualified Integrator and Reseller (QIR) Program Guide",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "QIR Programme",
      "Qualified Integrator and Reseller"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Qualified Integrator and Reseller (QIR) Program Guide",
    "whyCorrect": "Historically, many small-merchant breaches stemmed from third-party POS resellers leaving default remote-support passwords (like VNC/TeamViewer with shared credentials) wide open across hundreds of shops. To address this threat, the PCI SSC created the Qualified Integrator and Reseller (QIR) programme to train and list integrators who securely install, harden, and maintain POS software/terminals (producing a QIR Implementation Statement).",
    "optionReasons": [
      "Correct: QIRs are trained and listed by the PCI SSC specifically to perform secure installation, hardening, and remote-support configuration of POS payment systems.",
      "PFIs conduct forensic breach investigations after suspected account data compromises, not routine POS installations.",
      "ASVs perform quarterly external IP vulnerability scans under Requirement 11.3.2.",
      "QPAs assess organisations against the PCI PIN Security Standard rather than installing restaurant POS tills."
    ],
    "memoryTip": "Small-merchant POS remote-access breaches -> why PCI SSC created QIR (Qualified Integrator and Reseller) for secure POS installation & remote-access setup!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 616
  },
  {
    "id": 102,
    "question": "When a merchant suffers a confirmed e-commerce card skimming breach affecting thousands of cardholders, why do payment card brands typically mandate engaging a PCI Forensic Investigator (PFI) rather than letting the merchant's regular IT contractor investigate alone?",
    "options": [
      "Because PFIs hold statutory police arrest powers across all Visa and Mastercard member countries.",
      "Because PFIs are independent, conflict-free digital forensics companies accredited by the PCI SSC to investigate payment compromises, determine root cause and window of exposure, and report findings objectively to payment brands and acquirers.",
      "Because PFIs automatically reimburse the merchant for any non-compliance fines imposed by acquiring banks.",
      "Because PFIs take permanent operational ownership of the merchant's e-commerce web servers after a breach."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "PFI (PCI Forensic Investigator) companies are specialist forensic firms qualified by the PCI SSC—strictly independent of the breached entity (for example, a QSA company that just signed the breached entity's compliant ROC faces strict conflict-of-interest rules against acting as the PFI on that breach!)—tasked with objectively establishing whether, when, and how account data was compromised.",
    "tip": "PFI = PCI SSC–accredited independent forensic firm brought in after a suspected/confirmed card breach (and strict conflict-of-interest rules prevent auditing your own work!).",
    "v4_ref": "PCI SSC PFI Program Guide",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "PFI Programme",
      "Forensic Investigator"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC PFI Program Guide",
    "whyCorrect": "PFI (PCI Forensic Investigator) companies are specialist forensic firms qualified by the PCI SSC—strictly independent of the breached entity (for example, a QSA company that just signed the breached entity's compliant ROC faces strict conflict-of-interest rules against acting as the PFI on that breach!)—tasked with objectively establishing whether, when, and how account data was compromised.",
    "optionReasons": [
      "PFIs are private accredited digital forensics firms, not government police agencies.",
      "Correct: PFIs provide independent, PCI SSC–accredited forensic investigation into card data breaches to determine exposure scope, timeline, and root cause for brands and acquirers.",
      "PFIs are paid forensic investigators and never indemnify or reimburse brand fines.",
      "PFIs investigate and issue official PFI reports; the merchant remains responsible for operating and remediating its own infrastructure."
    ],
    "memoryTip": "PFI = PCI SSC–accredited independent forensic firm brought in after a suspected/confirmed card breach (and strict conflict-of-interest rules prevent auditing your own work!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 617
  },
  {
    "id": 103,
    "question": "Where does the PCI Security Standards Council publish the official, authoritative lists of Validated P2PE Solutions, Approved Scanning Vendors, Qualified Security Assessors, Validated Payment Software (SSF), and PTS-Approved Devices?",
    "options": [
      "Exclusively inside private encrypted portals accessible only to Level 1 acquiring banks.",
      "Inside annual paper directories mailed solely to Founding Member payment brand headquarters.",
      "Publicly on the official PCI Security Standards Council website under its Assessors & Solutions listings and Document Library.",
      "Within national government cyber-security gazettes maintained by local data-protection regulators."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "The PCI SSC maintains free, publicly searchable global listings on `pcisecuritystandards.org` so any merchant, service provider, or acquirer can verify whether a QSA, ASV, QIR, PFI, PTS device, P2PE solution, or SSF software product is genuinely qualified/listed and currently in good standing.",
    "tip": "Always verify vendor claims directly on `pcisecuritystandards.org` public listings (Assessors & Solutions + Document Library + FAQ database)!",
    "v4_ref": "PCI SSC Website & Document Library Overview",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "PCI SSC Portal & Document Library",
      "Authoritative Source"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Website & Document Library Overview",
    "whyCorrect": "The PCI SSC maintains free, publicly searchable global listings on `pcisecuritystandards.org` so any merchant, service provider, or acquirer can verify whether a QSA, ASV, QIR, PFI, PTS device, P2PE solution, or SSF software product is genuinely qualified/listed and currently in good standing.",
    "optionReasons": [
      "PCI SSC listings and standards in the Document Library are publicly accessible so merchants and service providers can verify vendors directly.",
      "Listings are updated continuously online on the PCI SSC website, not via private paper directories.",
      "Correct: Official lists of qualified assessors (QSA, ASV, PFI, QIR) and validated solutions/devices (PTS, P2PE, SSF, 3DS, MPoC) are published publicly on `pcisecuritystandards.org`.",
      "Government data-protection regulators do not maintain PCI SSC product or assessor registries."
    ],
    "memoryTip": "Always verify vendor claims directly on `pcisecuritystandards.org` public listings (Assessors & Solutions + Document Library + FAQ database)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 618
  },
  {
    "id": 104,
    "question": "A PCIP leaves Company X to join a direct competitor, Company Y. To impress her new director on day one, she shares copies of Company X's confidential network segmentation diagrams and internal Targeted Risk Analysis templates containing proprietary architecture details. How does the PCI SSC Code of Professional Responsibility view this?",
    "options": [
      "Permitted, because the PCIP credential belongs to the individual rather than Company X.",
      "Outside PCI SSC jurisdiction, because ethical confidentiality rules apply only to external QSA company directors.",
      "Permitted after ninety days, matching the PCI DSS inactive-account and CCTV retention period.",
      "A serious breach of the PCI SSC Code of Professional Responsibility, which requires protecting confidential information obtained during professional duties unless authorised or legally compelled."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "While the PCIP credential itself is portable when changing employers, the PCI SSC Code of Professional Responsibility strictly binds ALL PCI SSC–qualified professionals (including PCIPs!) to safeguard confidential and proprietary information obtained in the course of professional duties and never disclose or misuse it without proper authorisation or legal obligation. Violations subject the individual to Written Warning, Suspension, or Revocation.",
    "tip": "Your PCIP credential travels with you to a new employer—your previous employer's confidential CDE diagrams and workpapers NEVER do!",
    "v4_ref": "PCI SSC Code of Professional Responsibility",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Code of Professional Responsibility",
      "Confidentiality"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI SSC Code of Professional Responsibility",
    "whyCorrect": "While the PCIP credential itself is portable when changing employers, the PCI SSC Code of Professional Responsibility strictly binds ALL PCI SSC–qualified professionals (including PCIPs!) to safeguard confidential and proprietary information obtained in the course of professional duties and never disclose or misuse it without proper authorisation or legal obligation. Violations subject the individual to Written Warning, Suspension, or Revocation.",
    "optionReasons": [
      "Credential portability means you keep your PCIP qualification at your new job—NOT that you can take your former employer's confidential security diagrams!",
      "Every PCIP signs and must uphold the PCI SSC Code of Professional Responsibility every year.",
      "Confidentiality duties do not expire after 90 days.",
      "Correct: Disclosing a former employer's confidential CDE architecture breaches the PCI SSC Code of Professional Responsibility and exposes the PCIP to disciplinary revocation."
    ],
    "memoryTip": "Your PCIP credential travels with you to a new employer—your previous employer's confidential CDE diagrams and workpapers NEVER do!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 619
  },
  {
    "id": 105,
    "question": "What happens to an employee's Internal Security Assessor (ISA) qualification if that employee resigns from their sponsoring merchant or service-provider employer?",
    "options": [
      "The ISA qualification remains personally active for three years just like the PCIP credential.",
      "The ISA qualification is tied strictly to the sponsoring company and terminates immediately when employment with that sponsor ends.",
      "The former ISA automatically becomes an independent freelance QSA permitted to sign external ROCs.",
      "The former employer may transfer the departed employee's ISA certificate number to an untrained intern."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Unlike PCIP (which is an individual, portable 3-year credential), the ISA credential is employer-sponsored and valid only while employed by that specific sponsoring company (and requires annual re-qualification training!). Leaving the sponsoring company immediately deactivates the ISA status.",
    "tip": "Portability contrast: PCIP = Portable individual 3-year credential; ISA = Employer-sponsored annual credential (stops if you leave that company!).",
    "v4_ref": "PCI SSC Internal Security Assessor (ISA) Program Guide",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "ISA Qualification",
      "Sponsoring Employer"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Internal Security Assessor (ISA) Program Guide",
    "whyCorrect": "Unlike PCIP (which is an individual, portable 3-year credential), the ISA credential is employer-sponsored and valid only while employed by that specific sponsoring company (and requires annual re-qualification training!). Leaving the sponsoring company immediately deactivates the ISA status.",
    "optionReasons": [
      "Portability across employers is a defining feature of PCIP, NOT ISA.",
      "Correct: ISA is company-sponsored; leaving the sponsoring organisation immediately terminates active ISA status.",
      "Becoming a QSA requires employment and sponsorship by a qualified QSA Company plus QSA training/exams.",
      "PCI SSC individual assessor qualifications are non-transferable to untrained staff."
    ],
    "memoryTip": "Portability contrast: PCIP = Portable individual 3-year credential; ISA = Employer-sponsored annual credential (stops if you leave that company!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 621
  },
  {
    "id": 106,
    "question": "During a pre-assessment gap review, a QSA personally configures and writes the firewall rulesets and Web Application Firewall policies for a Level 1 merchant. Can that same individual QSA subsequently assess and sign off Requirement 1 and Requirement 6.4.2 in the merchant's official Report on Compliance?",
    "options": [
      "Yes, because the QSA already understands the firewall architecture intimately and saves audit hours.",
      "Yes, provided the merchant's Chief Information Security Officer initials the firewall change ticket.",
      "No, QSA independence rules strictly prohibit an assessor from auditing security controls that they personally designed, implemented, or managed.",
      "No, unless the QSA downgrades the Level 1 merchant's Report on Compliance to an unsigned SAQ A."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under the PCI SSC QSA Qualification Requirements and Code of Professional Responsibility, strict assessor independence and objectivity are mandatory: an individual assessor must NEVER assess controls they designed, configured, implemented, or manage (if the same QSA Company provided Separate consulting, strict organisational separation and a different independent QSA must conduct the assessment with full disclosure).",
    "tip": "Golden Independence Rule: You can NEVER audit/assess a PCI control that you personally designed, configured, or operate!",
    "v4_ref": "PCI SSC QSA Qualification Requirements & Code of Professional Responsibility",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "QSA Independence",
      "Remediation Separation"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI SSC QSA Qualification Requirements & Code of Professional Responsibility",
    "whyCorrect": "Under the PCI SSC QSA Qualification Requirements and Code of Professional Responsibility, strict assessor independence and objectivity are mandatory: an individual assessor must NEVER assess controls they designed, configured, implemented, or manage (if the same QSA Company provided Separate consulting, strict organisational separation and a different independent QSA must conduct the assessment with full disclosure).",
    "optionReasons": [
      "Auditing one's own technical implementation is a classic self-review conflict of interest forbidden by PCI SSC.",
      "Customer executive sign-off does not cure an assessor conflict of interest.",
      "Correct: Assessors are barred from assessing controls they designed, built, or operate; independent validation requires separation from implementation.",
      "Level 1 merchants mandated to submit a ROC cannot substitute SAQ A to bypass QSA independence rules."
    ],
    "memoryTip": "Golden Independence Rule: You can NEVER audit/assess a PCI control that you personally designed, configured, or operate!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 622
  },
  {
    "id": 107,
    "question": "What is the role of the PCI SSC 'Board of Advisors' within the Council's governance structure?",
    "options": [
      "To represent Participating Organisations across global sectors, advising PCI SSC leadership on market challenges and standard practicality.",
      "To adjudicate criminal prosecutions and impose multi-million-pound breach fines on retailers.",
      "To approve or decline high-value consumer credit card transactions above ten thousand pounds.",
      "To perform quarterly Approved Scanning Vendor port sweeps across Participating Organisation networks."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Elected and appointed from Participating Organisations across industries and regions, the PCI SSC Board of Advisors ensures real-world merchant, banking, vendor, and processor perspectives guide the Council's strategic priorities and standards evolution.",
    "tip": "Board of Advisors = Industry representatives from Participating Organisations advising PCI SSC leadership on real-world payment security needs.",
    "v4_ref": "PCI SSC Board of Advisors Charter",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Board of Advisors",
      "Community Input"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Board of Advisors Charter",
    "whyCorrect": "Elected and appointed from Participating Organisations across industries and regions, the PCI SSC Board of Advisors ensures real-world merchant, banking, vendor, and processor perspectives guide the Council's strategic priorities and standards evolution.",
    "optionReasons": [
      "Correct: The Board of Advisors represents Participating Organisations globally to provide cross-industry counsel to PCI SSC leadership.",
      "Neither the PCI SSC nor its Board of Advisors prosecutes breaches or levies fines.",
      "Transaction authorisations are approved solely by card issuers.",
      "ASV companies—not the Board of Advisors—perform quarterly external vulnerability scans."
    ],
    "memoryTip": "Board of Advisors = Industry representatives from Participating Organisations advising PCI SSC leadership on real-world payment security needs.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 624
  },
  {
    "id": 108,
    "question": "What is the function of the PCI SSC Assessor Quality Assurance (QA) team?",
    "options": [
      "To audit and review QSA/ASV/PFI assessment reports and workpapers, ensuring assessors follow PCI SSC methodologies consistently and placing substandard assessors into remediation, suspension, or revocation.",
      "To fine merchants directly whenever an Approved Scanning Vendor detects an open TCP port.",
      "To act as the primary 24/7 incident-response SOC for small Level 4 retail shops worldwide.",
      "To set Visa and Mastercard interchange fees for compliant versus non-compliant merchants."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "While the PCI SSC never fines merchants, the PCI SSC DOES actively police its own qualified assessors! The PCI SSC Assessor Quality Assurance (QA) programme audits QSA ROCs and workpapers (which QSA companies must retain for at least 3 years) and enforces assessor quality through coaching, remediation points, suspension, or revocation.",
    "tip": "Subtle governance distinction: PCI SSC does NOT police/fine merchants, BUT PCI SSC DOES police/audit its own qualified assessors (QSA/ASV/PFI) via its Quality Assurance (QA) programme!",
    "v4_ref": "PCI SSC QSA Qualification Requirements (Quality Assurance)",
    "examCategory": "PCIP Welcome",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "PCI SSC Quality Assurance",
      "QSA QA Reviews"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI SSC QSA Qualification Requirements (Quality Assurance)",
    "whyCorrect": "While the PCI SSC never fines merchants, the PCI SSC DOES actively police its own qualified assessors! The PCI SSC Assessor Quality Assurance (QA) programme audits QSA ROCs and workpapers (which QSA companies must retain for at least 3 years) and enforces assessor quality through coaching, remediation points, suspension, or revocation.",
    "optionReasons": [
      "Correct: PCI SSC's Assessor Quality Assurance programme reviews assessor workpapers and reports to enforce high, consistent audit standards across QSAs, ASVs, and PFIs.",
      "PCI SSC never fines merchants; brands and acquirers handle merchant compliance enforcement.",
      "Each assessed entity is responsible for its own incident response plan under Requirement 12.10.",
      "Interchange fees are commercial card-network rates completely outside PCI SSC's remit."
    ],
    "memoryTip": "Subtle governance distinction: PCI SSC does NOT police/fine merchants, BUT PCI SSC DOES police/audit its own qualified assessors (QSA/ASV/PFI) via its Quality Assurance (QA) programme!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 628
  },
  {
    "id": 109,
    "question": "A network engineer configures the CDE firewall to strictly filter INBOUND connections from the Internet, while setting OUTBOUND rules from CDE servers to `Permit Any -> Any` so servers can download OS updates freely. Does this comply with PCI DSS Requirement 1?",
    "options": [
      "Yes, PCI DSS Requirement 1 regulates only inbound traffic entering the CDE from untrusted networks.",
      "Yes, provided outbound connections use TCP ports higher than 1024.",
      "No—Requirements 1.3.2 and 1.4.2 mandate restricting BOTH inbound AND outbound traffic from the CDE strictly to authorised, business-necessary destinations/ports, denying all other outbound traffic by default.",
      "No, because CDE servers are prohibited from ever initiating outbound connections even to payment processors."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 1 & 2: Network & Hardening",
    "explanation": "Classic firewall mistake! If malware compromises a CDE server and outbound traffic is `Any -> Any`, the malware can effortlessly exfiltrate stolen PANs or open a reverse command-and-control shell to an attacker's server! Requirements 1.3.2 and 1.4.2 require restricting outbound CDE traffic strictly to authorised, necessary communications and denying everything else by default.",
    "tip": "Firewall trap: Requirement 1 restricts BOTH **Inbound (1.3.1)** AND **Outbound (1.3.2)** CDE traffic (stops malware reverse-shells & card exfiltration!).",
    "v4_ref": "PCI DSS v4.0.1 Requirements 1.3.2 & 1.4.2",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 1 & 2: Network & Hardening",
      "Req 1.4.2 & 1.3.2",
      "Outbound CDE Traffic Filtering"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Requirements 1.3.2 & 1.4.2",
    "whyCorrect": "Classic firewall mistake! If malware compromises a CDE server and outbound traffic is `Any -> Any`, the malware can effortlessly exfiltrate stolen PANs or open a reverse command-and-control shell to an attacker's server! Requirements 1.3.2 and 1.4.2 require restricting outbound CDE traffic strictly to authorised, necessary communications and denying everything else by default.",
    "optionReasons": [
      "Requirement 1 restricts BOTH inbound (1.3.1 / 1.4.1) AND outbound (1.3.2 / 1.4.2) CDE traffic!",
      "High TCP ports offer zero protection against reverse shells or data exfiltration.",
      "Correct: Outbound traffic from the CDE must be restricted strictly to necessary, authorised destinations/protocols, with all other outbound traffic denied by default.",
      "Authorised, explicitly scoped outbound connections (such as to specific payment processor IPs on TLS 443) ARE permitted when documented and restricted."
    ],
    "memoryTip": "Firewall trap: Requirement 1 restricts BOTH **Inbound (1.3.1)** AND **Outbound (1.3.2)** CDE traffic (stops malware reverse-shells & card exfiltration!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 694
  },
  {
    "id": 110,
    "question": "Which of the following implementations is recognized under PCI DSS guidance as an effective strategy to reduce CDE scope?",
    "options": [
      "Implementing a PCI-validated Point-to-Point Encryption (P2PE) solution to reduce merchant system touchpoints.",
      "Transferring all unencrypted cardholder databases to external cloud backup storage drives on a daily schedule.",
      "Disabling firewall stateful inspection logs for internal subnets to decrease logged network traffic volume.",
      "Transitioning from multi-factor authentication to static twenty-character administrative passwords in the CDE."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "PCI DSS Scoping & Network Segmentation",
    "explanation": "Deploying a PCI SSC-listed, validated Point-to-Point Encryption (P2PE) solution significantly reduces merchant CDE scope because the card data is encrypted directly at the secure hardware interaction device and cannot be decrypted within the merchant environment.",
    "tip": "Scope reduction strategies include: eliminating storage, tokenization, P2PE solutions, and robust network segmentation.",
    "v4_ref": "PCI DSS v4.0.1 Scope Reduction Guidance",
    "examCategory": "Requirements",
    "secondaryTags": [
      "PCI DSS Scoping & Network Segmentation",
      "Scope Reduction",
      "P2PE",
      "CDE Scope"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Section 4 (Scope Reduction / P2PE Guidance)",
    "whyCorrect": "A PCI-validated Point-to-Point Encryption (P2PE) solution is a recognised scope-reduction mechanism because account data is encrypted inside a validated POI hardware device and remains unreadable throughout the merchant's environment. Fewer merchant systems can access cleartext card data, lowering compliance scope and risk.",
    "optionReasons": [
      "Correct: Deploying a PCI-validated P2PE solution encrypts card data at the POI device so it cannot be decrypted by the merchant, substantially reducing CDE scope.",
      "Storing unencrypted cardholder databases in external cloud backups violates Requirement 3.5 and expands CDE scope rather than reducing it.",
      "Disabling firewall logging breaches Requirement 10 monitoring controls and offers no scope reduction benefit.",
      "Changing authentication methods within the CDE does not remove account data from those systems or reduce compliance scope."
    ],
    "memoryTip": "Reduce scope by eliminating card data, segmenting networks, or adopting tokenisation and PCI-validated P2PE.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 15
  },
  {
    "id": 111,
    "question": "Under Requirement 1.4.4, what restriction applies to direct public internet access into databases storing cardholder data?",
    "options": [
      "Direct access is allowed if database administrators connect through cryptographically secure TLS.",
      "Direct access is permitted provided multi-factor authentication is enforced at the network edge.",
      "Direct public access is strictly prohibited; all requests must traverse intermediate DMZ tiers.",
      "Direct access is authorized solely during scheduled off-peak database maintenance windows."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 1 & 2: Network & Configurations",
    "explanation": "Requirement 1.4.4 states that direct public internet routes to system components storing cardholder data are completely forbidden. Intermediary application tiers or proxies in the DMZ must handle connections.",
    "tip": "Databases storing CHD must never be directly accessible from the internet.",
    "v4_ref": "PCI DSS v4.0.1 Req 1.4.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 1 & 2: Network & Configurations",
      "Requirement 1",
      "Database Security",
      "Network Segmentation"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Req 1.4.4",
    "whyCorrect": "Databases and other system components storing cardholder data must be isolated from untrusted networks such as the public Internet. Under PCI DSS v4.0.1 Requirement 1.4.4 (not Requirement 1.4.4, which covers wireless-to-CDE isolation), all public-facing requests must terminate in an intermediary tier such as a DMZ proxy or web server.",
    "optionReasons": [
      "Even with TLS encryption, direct public internet access to databases storing cardholder data is strictly prohibited.",
      "Multi-factor authentication at the network edge does not permit direct internet routes into cardholder data databases.",
      "Correct: Direct public access to systems storing cardholder data is strictly prohibited; traffic must pass through intermediate DMZ or application tiers.",
      "Scheduled maintenance windows never create an exception allowing direct public internet access to databases storing cardholder data."
    ],
    "memoryTip": "System components storing cardholder data must never be directly accessible from untrusted networks (Req 1.4.4).",
    "reviewFlag": true,
    "reviewReason": "The question stem cites Requirement 1.3.3, which in PCI DSS v4.0.1 requires NSCs between wireless networks and the CDE; prohibiting direct access from untrusted networks to system components storing cardholder data is Requirement 1.4.4.",
    "legacyId": 207
  },
  {
    "id": 112,
    "question": "Under Requirement 2.2.4, what action must an entity take regarding system services, daemons, and unnecessary utilities?",
    "options": [
      "Remove or disable all unnecessary services, protocols, daemons, and scripts across in-scope system components.",
      "Configure automated system monitoring alerts to notify administrators whenever any background daemon is executed.",
      "Isolate all non-essential operating system services into separate virtualized containers on production hosts.",
      "Require executive management approval before allowing standard operating system utilities to start on boot."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 1 & 2: Network & Configurations",
    "explanation": "Requirement 2.2.4 mandates enabling only necessary services, protocols, daemons, and functions, and removing or disabling all unneeded services to minimize the attack surface.",
    "tip": "Only necessary services and functions must be enabled; all unneeded daemons and scripts must be removed or disabled.",
    "v4_ref": "PCI DSS v4.0.1 Req 2.2.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 1 & 2: Network & Configurations",
      "Requirement 2",
      "System Hardening",
      "Configuration Standards"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 2.2.4",
    "whyCorrect": "To minimise the attack surface on in-scope system components, only services, protocols, daemons, and functions required for the system's intended role may be enabled, and all unnecessary functionality must be removed or disabled. Note that in PCI DSS v4.0.1, this control is Requirement 2.2.4 (consolidated from v3.2.1 Requirements 2.2.2 and 2.2.5), whereas v4.0.1 Requirement 2.2.4 addresses vendor default accounts.",
    "optionReasons": [
      "Correct: PCI DSS requires enabling only necessary services, protocols, daemons, and functions, while removing or disabling all unnecessary services and scripts across in-scope system components.",
      "Simply alerting administrators when unnecessary background daemons execute does not reduce the attack surface as required by system hardening controls.",
      "Isolating unnecessary services into virtual containers is not an acceptable alternative to disabling or removing unneeded services on in-scope systems.",
      "Executive approval is not a valid substitute for removing or disabling unnecessary operating system services and utilities."
    ],
    "memoryTip": "Harden systems by enabling only what is needed and removing or disabling every unnecessary service and daemon (Req 2.2.4 in v4.0.1).",
    "reviewFlag": true,
    "reviewReason": "Outdated v3.2.1 clause reference in question stem: enabling only necessary services, protocols, and daemons and removing unnecessary functionality moved to Requirement 2.2.4 in PCI DSS v4.0.1 (Requirement 2.2.2 in v4.0.1 covers vendor default accounts).",
    "legacyId": 291
  },
  {
    "id": 113,
    "question": "Under Requirement 3.6.1.2 & 3.7.3, how must cryptographic keys used for cardholder data protection be securely stored?",
    "options": [
      "Within encrypted database tables using identical algorithms and symmetric keys as the protected account data.",
      "On dedicated external USB flash drives locked inside the corporate security office fire-resistant safe box.",
      "Inside configuration files protected with standard operating system read-only permissions for root users.",
      "In secure cryptographic devices or encrypted with a key-encrypting key at least as strong as the data key."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 3 & 4: Data Protection & Encryption",
    "explanation": "Requirement 3.6.1.2 & 3.7.3 states that cryptographic keys must be stored in secure cryptographic devices (HSMs) or encrypted with a key-encrypting key (KEK) of equal or greater strength.",
    "tip": "Store keys in secure cryptographic devices or encrypt them with a key-encrypting key of equal or greater strength.",
    "v4_ref": "PCI DSS v4.0.1 Reqs 3.6.1.2 & 3.7.3",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 3 & 4: Data Protection & Encryption",
      "Requirement 3",
      "Key Management",
      "Cryptographic Keys"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Reqs 3.6.1.2 & 3.7.3",
    "whyCorrect": "To prevent unauthorised disclosure or misuse, secret and private keys protecting stored account data must be stored inside a secure cryptographic device (such as an HSM), encrypted with a separately stored key-encrypting key at least as strong as the data-encrypting key, or maintained as at least two full-length key components. In PCI DSS v4.0.1, this rule is Requirement 3.6.1.2 (while Requirement 3.6.1.2 & 3.7.3 covers storing keys in the fewest possible locations).",
    "optionReasons": [
      "Storing cryptographic keys encrypted with the same key and algorithm as the protected data compromises both the keys and the account data together.",
      "Saving cryptographic keys in cleartext on USB flash drives in a safe does not satisfy PCI DSS key-storage requirements unless split into full-length key components or encrypted with a stronger key-encrypting key.",
      "Storing keys inside configuration files protected only by operating system read-only permissions leaves them exposed in plaintext to privileged users or attackers.",
      "Correct: Cryptographic keys used to protect stored account data must be stored within a secure cryptographic device (such as an HSM), encrypted with a key-encrypting key at least as strong as the data key and stored separately, or split into at least two full-length key components."
    ],
    "memoryTip": "Store secret and private keys in a secure cryptographic device (like an HSM) or encrypted under a stronger key-encrypting key (Req 3.6.1.2).",
    "reviewFlag": true,
    "reviewReason": "Incorrect clause number in question stem: storing cryptographic keys in a secure cryptographic device or encrypted with a key-encrypting key is Requirement 3.6.1.2 in PCI DSS v4.0.1, whereas Requirement 3.6.1.4 requires storing cryptographic keys in the fewest possible locations.",
    "legacyId": 294
  },
  {
    "id": 114,
    "question": "An enterprise enables Microsoft BitLocker full-disk encryption on its production Windows database server hard drives and leaves the PAN column in plaintext inside SQL tables, arguing that BitLocker satisfies Requirement 3.5.1 in PCI DSS v4.0.1. Is this compliant?",
    "options": [
      "Yes, native operating-system full-disk encryption alone satisfies Requirement 3.5.1 on all servers and cloud virtual machines.",
      "Yes, provided the Windows Administrator password is at least twelve characters long and rotated every ninety days.",
      "No, under PCI DSS v4.0.1 Requirement 3.5.1.2, disk- or partition-level encryption may only be used to render PAN unreadable on removable electronic media.",
      "No, because PCI DSS prohibits full-disk encryption on database servers due to input/output latency overhead."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
    "explanation": "Huge PCI DSS v4.0.1 change! Because full-disk encryption automatically mounts and decrypts data whenever the server boots (leaving PAN readable to compromised OS/database accounts or SQL injection), Requirement 3.5.1.2 restricts relying solely on disk- or partition-level encryption to REMOVABLE electronic media—meaning non-removable server disks/databases must render PAN unreadable via file-, column-, or application-level encryption, keyed hashing, truncation, or tokenisation!",
    "tip": "Massive v4.0.1 exam point (Req 3.5.1.2): Full-disk encryption (BitLocker/LUKS) ALONE only counts for REMOVABLE media—server databases need column/file/app-level encryption, keyed hashing, truncation, or tokens!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 3.5.1.2 & 3.5.1.3",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Cardholder Data (CHD) vs Sensitive Authentication Data (SAD)",
      "Disk-Level Encryption Trap",
      "Req 3.5.1.2"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 3.5.1.2 & 3.5.1.3",
    "whyCorrect": "Huge PCI DSS v4.0.1 change! Because full-disk encryption automatically mounts and decrypts data whenever the server boots (leaving PAN readable to compromised OS/database accounts or SQL injection), Requirement 3.5.1.2 restricts relying solely on disk- or partition-level encryption to REMOVABLE electronic media—meaning non-removable server disks/databases must render PAN unreadable via file-, column-, or application-level encryption, keyed hashing, truncation, or tokenisation!",
    "optionReasons": [
      "In PCI DSS v4.0.1 (effective March 2025), disk-level encryption on non-removable server drives no longer satisfies Requirement 3.5.1 on its own.",
      "Even with strong OS passwords and MFA, mounted full-disk encryption exposes cleartext files to running processes unless decoupled and complemented per 3.5.1.2/3.5.1.3.",
      "Correct: Requirement 3.5.1.2 limits standalone disk/partition encryption to removable media (or if used on non-removable media, PAN must ALSO be rendered unreadable by another Req 3.5.1 method such as column/field encryption).",
      "PCI DSS does not forbid enabling full-disk encryption for physical theft defence; it simply states disk encryption alone does not satisfy Req 3.5.1 on non-removable server drives."
    ],
    "memoryTip": "Massive v4.0.1 exam point (Req 3.5.1.2): Full-disk encryption (BitLocker/LUKS) ALONE only counts for REMOVABLE media—server databases need column/file/app-level encryption, keyed hashing, truncation, or tokens!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 558
  },
  {
    "id": 115,
    "question": "When manual cleartext cryptographic key-management operations occur (such as loading master key components into an HSM), which two human governance controls are mandated under Requirements 3.7.6 and 3.7.8?",
    "options": [
      "A single trusted Chief Technology Officer holds the entire cleartext master key inside an encrypted USB drive.",
      "Split knowledge and dual control, PLUS formal written/electronic acknowledgment from every key custodian confirming they understand and accept their key-custodian responsibilities (3.7.8).",
      "Uploading key shares to a public source-code repository protected by twelve-character passwords.",
      "Rotating key custodians every fifteen minutes to match idle session lock timers."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 3 & 4: Data Protection & Crypto",
    "explanation": "Know both halves of manual cleartext key management: **Split Knowledge** (each custodian knows only their own partial key component, which yields zero knowledge of the final combined key) + **Dual Control** (at least two people must act together so no single person can access or use the key alone — Req 3.7.6), AND every key custodian must formally acknowledge in writing/electronically that they understand and accept their key-custodian duties (Req 3.7.8).",
    "tip": "Don't confuse the two terms! **Split Knowledge** = no single person *knows* the whole key (each holds only a separate piece). **Dual Control** = at least 2 people must *act together* to perform the key operation! (+ **Req 3.7.8** signed key-custodian acknowledgment).",
    "v4_ref": "PCI DSS v4.0.1 Requirements 3.7.6 & 3.7.8",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 3 & 4: Data Protection & Crypto",
      "Req 3.7.6 & 3.7.8",
      "Key Custodian Rules"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 3.7.6 & 3.7.8",
    "whyCorrect": "Know both halves of manual cleartext key management: **Split Knowledge** (each custodian knows only their own partial key component, which yields zero knowledge of the final combined key) + **Dual Control** (at least two people must act together so no single person can access or use the key alone — Req 3.7.6), AND every key custodian must formally acknowledge in writing/electronically that they understand and accept their key-custodian duties (Req 3.7.8).",
    "optionReasons": [
      "Letting any single person—even the CTO—possess an entire cleartext cryptographic key violates both split knowledge and dual control.",
      "Correct: Requirement 3.7.6 mandates split knowledge and dual control for manual cleartext key management, and Requirement 3.7.8 requires formal key-custodian responsibility acknowledgments.",
      "Cleartext keys or shares must never be placed in source-code repositories.",
      "15 minutes is idle screen lock (Req 8.2.8), unrelated to key custodians."
    ],
    "memoryTip": "Don't confuse the two terms! **Split Knowledge** = no single person *knows* the whole key (each holds only a separate piece). **Dual Control** = at least 2 people must *act together* to perform the key operation! (+ **Req 3.7.8** signed key-custodian acknowledgment).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 697
  },
  {
    "id": 116,
    "question": "Under PCI DSS Requirement 1.2, which documentation must an entity maintain to illustrate all connections between the CDE and other networks?",
    "options": [
      "A high-level organizational structure chart detailing administrative reporting lines for network engineers and system administrators.",
      "A comprehensive inventory of physical network cables, patch panels, and switch rack elevations located within corporate telecom closets.",
      "An accurate network diagram that identifies all connections between the cardholder data environment and other networks, including wireless.",
      "A vendor risk management registry documenting the sovereign physical headquarters locations of all hardware firewall appliance suppliers."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 1 & 2: Network Security & System Hardening",
    "explanation": "Requirement 1.2.3 requires an entity to maintain an up-to-date network diagram that identifies all connections between the CDE and other networks, including any wireless networks. Requirement 1.2.4 requires maintaining data flow diagrams showing all account data flows.",
    "tip": "Entities must maintain both network diagrams (connections/boundaries) and data flow diagrams (account data movement).",
    "v4_ref": "PCI DSS v4.0.1 Req 1.2.3 & 1.2.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 1 & 2: Network Security & System Hardening",
      "Requirement 1",
      "Network Diagrams",
      "CDE Scope"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Requirement 1.2.3",
    "whyCorrect": "Requirement 1.2.3 requires entities to maintain an accurate network diagram illustrating all connections between the CDE and external or internal networks, including any wireless networks. This sits alongside Requirement 1.2.4, which requires a data flow diagram showing how account data enters, moves through, and leaves the environment.",
    "optionReasons": [
      "An organisational chart shows reporting structures rather than network boundaries and technical connections to the CDE.",
      "A physical cable and rack inventory does not satisfy Requirement 1.2.3's requirement to map logical and network connections between the CDE and other networks.",
      "Correct: Requirement 1.2.3 mandates maintaining an accurate, up-to-date network diagram showing all connections between the CDE and other networks, including wireless networks.",
      "A vendor headquarters registry addresses supplier location details rather than network connectivity and CDE perimeter boundaries."
    ],
    "memoryTip": "Req 1.2.3 requires a network diagram of all CDE connections (including wireless); Req 1.2.4 adds the account data flow diagram.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 25
  },
  {
    "id": 117,
    "question": "To prevent midnight checkout outages or rushed deployment of weak/self-signed certificates when a public TLS certificate unexpectedly expires, what new operational control did PCI DSS v4.0.1 add in Requirement 4.2.1.1?",
    "options": [
      "Replacing all public Certificate Authority certificates with permanent 20-year self-signed certificates.",
      "Maintaining an up-to-date inventory of all entity trusted keys and certificates used to protect PAN during transmission.",
      "Disabling HTTPS certificate revocation checks across all payment gateway connections.",
      "Transmitting PANs over unencrypted HTTP port 80 whenever a TLS certificate expires."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 3 & 4: Data Protection & Crypto",
    "explanation": "Requirement 4.2.1.1 mandates maintaining an inventory of all of the entity's trusted keys and certificates used to protect PAN in transit over open, public networks so weak, compromised, or expiring certificates are proactively replaced.",
    "tip": "Inventory Trio added in v4.0.1: **Req 12.5.1** (In-scope System Component inventory) · **Req 6.3.2** (Bespoke/custom & 3rd-party Software inventory) · **Req 4.2.1.1** (Trusted TLS Keys & Certificates inventory) · **Req 6.4.3** (Payment-page Scripts inventory)!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 4.2.1.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 3 & 4: Data Protection & Crypto",
      "Req 4.2.1.1",
      "Certificate Inventory"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 4.2.1.1",
    "whyCorrect": "Requirement 4.2.1.1 mandates maintaining an inventory of all of the entity's trusted keys and certificates used to protect PAN in transit over open, public networks so weak, compromised, or expiring certificates are proactively replaced.",
    "optionReasons": [
      "Self-signed certificates fail public trust validation, and public CA TLS certificates have short validity lifespans.",
      "Correct: Requirement 4.2.1.1 requires maintaining an active inventory of all trusted keys and certificates used to protect PAN during transmission.",
      "Certificate validity verification is essential to prevent man-in-the-middle spoofing.",
      "Transmitting cleartext PAN over open, public networks is strictly forbidden under Requirement 4.2.1."
    ],
    "memoryTip": "Inventory Trio added in v4.0.1: **Req 12.5.1** (In-scope System Component inventory) · **Req 6.3.2** (Bespoke/custom & 3rd-party Software inventory) · **Req 4.2.1.1** (Trusted TLS Keys & Certificates inventory) · **Req 6.4.3** (Payment-page Scripts inventory)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 693
  },
  {
    "id": 118,
    "question": "Under Requirement 5.2.3.1, which category of systems must be periodically evaluated to confirm whether evolving malware threats necessitate deploying anti-malware software?",
    "options": [
      "Specialized platforms such as mainframe environments and Unix systems historically less targeted by malware",
      "Windows desktop operating systems deployed within corporate administrative office and marketing divisions",
      "Mobile operating systems running commercial e-commerce point-of-sale applications in retail branch stores",
      "Network perimeter firewalls and layer-3 core routers running vendor-hardened proprietary firmware images"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 5 & 6: Vulnerability & Secure Systems",
    "explanation": "Requirement 5.2.3.1 requires entities to periodically evaluate system components that are not commonly affected by malicious software (such as mainframes, AIX, Solaris, HP-UX, or custom Linux appliances) to confirm that anti-malware solutions are still not required.",
    "tip": "Systems not commonly targeted by malware (e.g. mainframes, Unix) require periodic evaluation under Req 5.2.3.1.",
    "v4_ref": "PCI DSS Req 5.2.3.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Vulnerability & Secure Systems",
      "Requirement 5",
      "Malware Protection",
      "Targeted Risk Analysis"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 5.2.3 & Requirement 5.2.3.1",
    "whyCorrect": "Under Requirement 5.2.3, system components identified as not at risk for malware (such as mainframes or specific Unix platforms) must be periodically evaluated to verify that evolving malware threats have not placed them at risk. Under Requirement 5.2.3.1, the frequency of these periodic evaluations must be justified by a Targeted Risk Analysis (TRA).",
    "optionReasons": [
      "Correct: Platforms historically considered not at risk from malware—such as mainframes and certain Unix systems—must be periodically evaluated on a TRA-defined schedule (Requirements 5.2.3 and 5.2.3.1) to confirm anti-malware remains unnecessary.",
      "Windows desktop workstations are commonly targeted by malware and therefore require active anti-malware software under Requirement 5.2.1 rather than periodic exemption evaluations.",
      "Mobile devices running POS or e-commerce applications are susceptible to malware and must be evaluated or protected directly rather than treated as exempt legacy platforms.",
      "Dedicated hardware firewalls and routers are generally secured under Requirement 1 and Requirement 2 hardening controls; Requirement 5.2.3 focuses on general-purpose OS/platforms such as mainframes or Unix hosts excluded from anti-malware deployment."
    ],
    "memoryTip": "Systems not commonly affected by malware (like mainframes or Unix) still need periodic re-evaluation under Req 5.2.3/5.2.3.1.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 79
  },
  {
    "id": 119,
    "question": "PCI DSS v4.0.1 combats phishing through a two-layered 'defence-in-depth' pair across two different requirements. Which two requirements pair together to address phishing?",
    "options": [
      "Requirement 1.3.1 (DMZ routing) and Requirement 9.4.6 (cross-cut paper shredding).",
      "Requirement 3.4.1 (PAN receipt masking) and Requirement 10.6.1 (NTP clock synchronisation).",
      "Requirement 5.4.1 AND Requirement 12.6.3.1.",
      "Requirement 11.2.1 (quarterly rogue Wi-Fi checks) and Requirement 2.2.3 (single primary server function)."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 5 & 6: Vulnerability & Secure Systems",
    "explanation": "Great cross-requirement v4.0.1 question! PCI DSS v4.0.1 tackles phishing both technically and humanly: **Requirement 5.4.1** requires automated technical controls to detect and protect personnel against phishing attacks (cannot be satisfied by training alone!), while **Requirement 12.6.3.1** requires security awareness training at least annually covering phishing and related social-engineering threats!",
    "tip": "v4.0.1 Anti-Phishing Pair: **Req 5.4.1** = Automated *Technical* anti-phishing controls + **Req 12.6.3.1** = Annual *Human* phishing & social-engineering training (neither replaces the other!).",
    "v4_ref": "PCI DSS v4.0.1 Requirements 5.4.1 & 12.6.3.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Vulnerability & Secure Systems",
      "Req 5.4.1 vs 12.6.3.1",
      "Technical vs Training Phishing Defence"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 5.4.1 & 12.6.3.1",
    "whyCorrect": "Great cross-requirement v4.0.1 question! PCI DSS v4.0.1 tackles phishing both technically and humanly: **Requirement 5.4.1** requires automated technical controls to detect and protect personnel against phishing attacks (cannot be satisfied by training alone!), while **Requirement 12.6.3.1** requires security awareness training at least annually covering phishing and related social-engineering threats!",
    "optionReasons": [
      "DMZ routing and paper shredding do not detect phishing emails.",
      "PAN masking and NTP time sync are unrelated to phishing protection.",
      "Correct: Requirement 5.4.1 mandates automated technical anti-phishing defences, paired with Requirement 12.6.3.1 annual phishing/social-engineering awareness training.",
      "Wireless scanning and server hardening are unrelated to phishing protection."
    ],
    "memoryTip": "v4.0.1 Anti-Phishing Pair: **Req 5.4.1** = Automated *Technical* anti-phishing controls + **Req 12.6.3.1** = Annual *Human* phishing & social-engineering training (neither replaces the other!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 698
  },
  {
    "id": 120,
    "question": "Under PCI DSS Requirement 6.3.3, what is the maximum permissible timeframe to install critical security patches on in-scope systems?",
    "options": [
      "Within 14 calendar days of vendor release",
      "Within 60 calendar days of vendor release",
      "Within 90 calendar days of vendor release",
      "Within 30 calendar days of vendor release"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 5 & 6: Malware & Secure Systems",
    "explanation": "Requirement 6.3.3 requires that critical security patches (and security patches identified as high risk per Req 6.3.1) must be installed on all system components within one month (30 calendar days) of release.",
    "tip": "Critical security patches must be installed within 30 days of release. Less critical patches can follow entity policy or TRA.",
    "v4_ref": "PCI DSS v4.0.1 Req 6.3.3",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Malware & Secure Systems",
      "Requirement 6",
      "Patch Management",
      "Testing Frequencies"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 6.3.3",
    "whyCorrect": "PCI DSS Requirement 6.3.3 requires entities to install critical security patches and updates—identified through the vulnerability ranking process in Requirement 6.3.1—within one month (30 calendar days) of release. Less critical patches may follow an entity's defined risk-based schedule.",
    "optionReasons": [
      "Fourteen days is stricter than the PCI DSS baseline, which allows up to one month for critical patches.",
      "Sixty days exceeds the one-month maximum timeframe permitted under Requirement 6.3.3 for critical security patches.",
      "Ninety days is too long and leaves in-scope systems exposed well past the mandatory one-month deadline.",
      "Correct: Requirement 6.3.3 mandates that critical security patches ranked under Requirement 6.3.1 be installed within one month (30 calendar days) of vendor release."
    ],
    "memoryTip": "Critical security patches must be installed within one month (30 days) of vendor release under Req 6.3.3.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 30
  },
  {
    "id": 121,
    "question": "Under PCI DSS v4.0.1 Requirement 6.4.2, which security control is mandatory for protecting public-facing web applications against web-based attacks?",
    "options": [
      "Enforcing multi-factor authentication for all customer e-commerce account logins across web interfaces.",
      "Restricting public web traffic exclusively to registered corporate Internet Protocol address allocations.",
      "Deploying network-level stateful packet filtering firewalls between external clients and web servers.",
      "Deploying an automated technical solution (such as a WAF) continually in front of public-facing web apps."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 5 & 6: Vulnerability & Secure Systems",
    "explanation": "Under PCI DSS v4.0.1 Requirement 6.4.2 (which superseded Requirement 6.4.1 from 31 March 2025), an automated technical solution that continually detects and prevents web-based attacks—such as a Web Application Firewall (WAF)—must be deployed in front of all public-facing web applications. Manual or periodic vulnerability reviews alone are no longer an acceptable alternative.",
    "tip": "Under v4.0.1 Req 6.4.2, an automated technical solution (WAF) in front of public-facing web apps is mandatory—periodic code reviews alone no longer satisfy this control.",
    "v4_ref": "PCI DSS v4.0.1 Req 6.4.2",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Vulnerability & Secure Systems",
      "Requirement 6",
      "Web Application Security",
      "WAF"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 6.4.2",
    "whyCorrect": "Under PCI DSS v4.0.1 Requirement 6.4.2 (which superseded Requirement 6.4.1 from 31 March 2025), an automated technical solution that continually detects and prevents web-based attacks—such as a Web Application Firewall (WAF)—must be deployed in front of all public-facing web applications. Manual or periodic vulnerability reviews alone are no longer an acceptable alternative.",
    "optionReasons": [
      "Enforcing MFA for customer logins addresses user authentication rather than protecting the public-facing web application layer from web attacks such as SQL injection or cross-site scripting.",
      "Restricting traffic strictly to corporate IP addresses is incompatible with public-facing web applications serving general customers.",
      "Standard network-level stateful firewalls inspect ports and protocols rather than HTTP/application-layer payloads and cannot detect web application attacks.",
      "Correct: Requirement 6.4.2 mandates deploying an automated technical solution (such as a Web Application Firewall) in front of public-facing web applications to continually detect and prevent web-based attacks."
    ],
    "memoryTip": "Under v4.0.1 Req 6.4.2, an automated technical solution (WAF) in front of public-facing web apps is mandatory—periodic code reviews alone no longer satisfy this control.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 298
  },
  {
    "id": 122,
    "question": "What is the primary function of a Targeted Risk Analysis (TRA) under PCI DSS v4.0 Requirement 12.3.2?",
    "options": [
      "A qualitative checklist used by qualified assessors to waive mandatory technical requirements during annual assessments",
      "A financial liability calculation submitted to acquiring banks to estimate exposure under merchant operating agreements",
      "A formal risk justification used exclusively to explain why external penetration testing intervals can exceed twelve months",
      "A documented risk evaluation for requirements with entity-defined frequencies specifying assets, threats, and review cycles"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 11 & 12: Testing, Monitoring & Policy",
    "explanation": "Requirement 12.3.2 establishes the Targeted Risk Analysis (TRA) framework for requirements that permit entity-defined frequencies. The TRA documents the specific assets, threats, and risks, and justifies how frequently the security control must be performed.",
    "tip": "Requirement 12.3.2 TRA establishes and justifies the frequency for controls with entity-defined intervals.",
    "v4_ref": "PCI DSS v4.0.1 Req 12.3.2",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 11 & 12: Testing, Monitoring & Policy",
      "Requirement 12",
      "Targeted Risk Analysis",
      "Testing Frequencies"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 12.3.1 (Req 12.3.2 is the TRA for the Customised Approach)",
    "whyCorrect": "Where PCI DSS v4.0.1 allows an entity to define the frequency of a security control, a Targeted Risk Analysis (TRA) documents the assets, threats, risk factors, and justification for the chosen interval, and must be reviewed at least every 12 months. In PCI DSS v4.0.1, this frequency-justification TRA is governed by Requirement 12.3.1 (whereas Requirement 12.3.2 governs TRAs for the Customised Approach).",
    "optionReasons": [
      "A Targeted Risk Analysis is performed by the entity to justify control frequencies or customised controls, not by an assessor to waive mandatory requirements.",
      "A TRA is a security risk evaluation rather than a financial liability calculation submitted to an acquiring bank.",
      "External penetration testing has a fixed maximum interval of at least once every 12 months and after significant changes, so it does not use an entity-defined frequency.",
      "Correct: A Targeted Risk Analysis for entity-defined frequencies documents the protected assets, threats, likelihood and impact factors, and justification for how frequently a control is performed, reviewed at least every 12 months."
    ],
    "memoryTip": "Req 12.3.1 is the TRA for entity-defined frequencies; Req 12.3.2 is the TRA for the Customised Approach.",
    "reviewFlag": true,
    "reviewReason": "Incorrect v4.0.1 clause number in the question stem: the Targeted Risk Analysis (TRA) supporting requirements with entity-defined frequencies is Requirement 12.3.1, whereas Requirement 12.3.2 is the separate TRA required when using the Customised Approach.",
    "legacyId": 462
  },
  {
    "id": 123,
    "question": "Under Requirement 6.2.4, how must Cross-Site Scripting (XSS) vulnerabilities be prevented in payment web applications?",
    "options": [
      "By restricting all web application access exclusively to clients running enterprise managed browsers.",
      "By implementing Transport Layer Security (TLS 1.3) encryption across all public web transactions.",
      "By relying on client-side JavaScript validation routines without server-side parameter checking.",
      "By validating and sanitizing user inputs and contextually encoding output before browser rendering."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 5 & 6: Vulnerability & Secure Systems",
    "explanation": "Requirement 6.2.4 requires robust input validation, output encoding, and contextual sanitization to prevent Cross-Site Scripting (XSS) attacks in custom code.",
    "tip": "Prevent XSS via robust input validation/sanitization and contextual output encoding.",
    "v4_ref": "PCI DSS v4.0.1 Req 6.2.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Vulnerability & Secure Systems",
      "Requirement 6",
      "Application Security",
      "XSS Prevention"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Req 6.2.4",
    "whyCorrect": "Requirement 6.2.4 requires protecting bespoke and custom software against common attacks including Cross-Site Scripting (XSS). Validating and sanitising user inputs alongside contextually encoding outputs ensures malicious scripts cannot execute in a victim's browser.",
    "optionReasons": [
      "Restricting access to managed corporate browsers is neither practical for public payment sites nor a fix for application-level XSS flaws.",
      "TLS 1.3 encrypts data in transit but does not sanitise malicious scripts embedded inside application inputs and rendered in browsers.",
      "Client-side JavaScript validation can be easily bypassed by attackers and cannot replace server-side validation and output encoding.",
      "Correct: Preventing XSS requires server-side input validation/sanitisation combined with contextual output encoding before data is rendered in a browser."
    ],
    "memoryTip": "Prevent Cross-Site Scripting (XSS) by validating input on the server and contextually encoding output before browser rendering.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 232
  },
  {
    "id": 124,
    "question": "Requirement 7.2.4 mandates reviewing human USER accounts and privileges at least once every six months. How does PCI DSS v4.0.1 Requirement 7.2.5.1 handle reviewing access privileges assigned to automated **application and system accounts**?",
    "options": [
      "Application and system accounts never require privilege reviews once deployed into production.",
      "Application and system account privileges are reviewed exclusively by external Approved Scanning Vendors.",
      "Application and system accounts must be deleted and recreated every twenty-four hours.",
      "Access by application and system accounts must also be assigned on least privilege (7.2.5) and reviewed periodically—at the frequency defined in the entity's Requirement 12.3.1 Targeted Risk Analysis (7.2.5.1)."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Notice the clean v4.0.1 parallel between human users and service accounts in Requirement 7: Human user accounts/privileges = reviewed **at least every 6 months** (`Req 7.2.4`); Application & system accounts/privileges = least privilege (`Req 7.2.5`) + reviewed **periodically per the entity's Req 12.3.1 Targeted Risk Analysis** (`Req 7.2.5.1`)!",
    "tip": "Privilege Review Pair: Human user accounts (**Req 7.2.4**) = **every 6 months** (fixed!). Application & system accounts (**Req 7.2.5.1**) = **periodically per Req 12.3.1 TRA**!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 7.2.4, 7.2.5 & 7.2.5.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Req 7.2.5 & 7.2.5.1",
      "System & Application Account Privilege Reviews"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 7.2.4, 7.2.5 & 7.2.5.1",
    "whyCorrect": "Notice the clean v4.0.1 parallel between human users and service accounts in Requirement 7: Human user accounts/privileges = reviewed **at least every 6 months** (`Req 7.2.4`); Application & system accounts/privileges = least privilege (`Req 7.2.5`) + reviewed **periodically per the entity's Req 12.3.1 Targeted Risk Analysis** (`Req 7.2.5.1`)!",
    "optionReasons": [
      "Over-privileged service accounts (like giving a web app `sa` / `root` DB rights) are a major breach multiplier and must be periodically reviewed.",
      "ASVs run external IP vulnerability scans, not internal IAM privilege reviews.",
      "Deleting production service accounts daily is not required.",
      "Correct: Requirement 7.2.5 mandates least privilege for system/application accounts, and Requirement 7.2.5.1 requires periodic review of those accounts/privileges per the entity's Req 12.3.1 TRA."
    ],
    "memoryTip": "Privilege Review Pair: Human user accounts (**Req 7.2.4**) = **every 6 months** (fixed!). Application & system accounts (**Req 7.2.5.1**) = **periodically per Req 12.3.1 TRA**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 699
  },
  {
    "id": 125,
    "question": "Under PCI DSS v4.0 Requirement 7.2.4, how frequently must an entity review all user accounts and assigned access privileges?",
    "options": [
      "At least once every 30 calendar days",
      "At least once every 90 calendar days",
      "At least once every 12 calendar months",
      "At least once every six calendar months"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Requirement 7.2.4 requires that all user accounts and related access privileges be reviewed at least once every six months to confirm that privileges remain appropriate based on job function.",
    "tip": "User account and access privilege reviews must take place at least semi-annually (every 6 months).",
    "v4_ref": "PCI DSS v4.0.1 Req 7.2.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Requirement 7",
      "Access Reviews",
      "Testing Frequencies"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 7.2.4",
    "whyCorrect": "Under Requirement 7.2.4, organisations must review all user accounts and their assigned access privileges at least once every six months. This regular check ensures that employees, contractors, and vendors have not accumulated unnecessary permissions as their roles change.",
    "optionReasons": [
      "PCI DSS does not require a full formal user account and access privilege review every 30 days.",
      "Ninety days is the threshold for disabling or removing inactive user accounts under Requirement 8.2.6, not the interval for access privilege reviews.",
      "Annual reviews are insufficient under Requirement 7.2.4, which requires access privileges to be reviewed twice a year.",
      "Correct: Requirement 7.2.4 mandates that all user accounts and related access privileges, including third-party and vendor accounts, are reviewed at least once every six months."
    ],
    "memoryTip": "User account and privilege reviews under Req 7.2.4 happen twice a year: at least every six months.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 34
  },
  {
    "id": 126,
    "question": "Under Requirement 8.2.7, how must accounts provisioned for third-party vendors and remote service providers be managed?",
    "options": [
      "Enabled only for the specific duration needed for services, and disabled immediately when access is finished.",
      "Permanently enabled with static credentials provided that the vendor signs an annual confidentiality agreement.",
      "Assigned shared administrative passwords that are rotated every 90 days by the internal security operations team.",
      "Configured to bypass multi-factor authentication if vendor connections originate from dedicated corporate VPNs."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Requirement 8.2.7 requires that vendor remote access accounts are enabled only during the time period needed for a specific task and disabled immediately when not in active use.",
    "tip": "Vendor remote access accounts must be enabled only on-demand and disabled immediately after use.",
    "v4_ref": "PCI DSS v4.0.1 Req 8.2.7",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Requirement 8",
      "Third-Party Access",
      "Remote Access"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 8.2.7",
    "whyCorrect": "Third-party vendor remote access poses elevated risk if accounts remain active continuously. Under PCI DSS v4.0.1 Requirement 8.2.7, these accounts must be enabled only for the specific time window needed, disabled immediately afterwards, and monitored while active.",
    "optionReasons": [
      "Correct: Third-party remote access accounts must be enabled only for the period required and disabled when not in use, as well as monitored during use.",
      "Leaving vendor remote accounts permanently enabled creates an ongoing attack path even if a confidentiality agreement is signed.",
      "Shared administrative credentials are prohibited except in documented exceptional cases, and rotating passwords every 90 days does not replace disabling unused vendor accounts.",
      "Bypassing multi-factor authentication is not permitted for third-party remote access, as MFA is mandatory for all remote network access into the CDE."
    ],
    "memoryTip": "Vendor remote access accounts are enabled only when needed, disabled immediately after, and monitored while active (Req 8.2.7).",
    "reviewFlag": true,
    "reviewReason": "The question stem cites Requirement 8.2.4, which covers managing additions, deletions, and modifications of user IDs and authentication factors; managing third-party remote access accounts (enabled only when needed, disabled when not in use, and monitored) shifted to Requirement 8.2.7 in PCI DSS v4.0.1.",
    "legacyId": 317
  },
  {
    "id": 127,
    "question": "Under Requirement 8.2.2, what is required if shared administrative accounts are used on legacy systems that cannot support individual user accounts?",
    "options": [
      "The legacy systems must be formally documented as compensating controls with no additional identity monitoring.",
      "Every administrative action must be uniquely attributable to an individual user via explicit secondary controls.",
      "The shared account credentials must be published in an encrypted password vault accessible by all system admins.",
      "Administrative access must be restricted to standard business operating hours without generating audit records."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Requirement 8.2.2 allows shared administrative accounts only on an exceptional basis where individual accounts are not technically feasible, provided that actions taken can be explicitly traced and attributed to an individual user.",
    "tip": "Shared administrative accounts require secondary mechanisms to trace actions back to a unique individual.",
    "v4_ref": "PCI DSS v4.0.1 Req 8.2.2",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Requirement 8",
      "Accountability",
      "Shared Accounts"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 8.2.2",
    "whyCorrect": "Group, shared, or generic IDs are prohibited unless strictly necessary on an exception basis. When an exception is justified, controls must confirm user identity before use, limit usage to one person at a time or track sessions, and ensure every action can be attributed to a specific individual.",
    "optionReasons": [
      "Exception-based shared accounts are governed by specific PCI DSS controls under Requirement 8.2.2, not simply waived without individual accountability monitoring.",
      "Correct: Where shared IDs are used on an exceptional basis, controls must ensure every action taken is attributed to a specific individual user.",
      "Storing shared passwords in a vault accessible to all administrators does not attribute individual actions to a single user unless check-out logging and identity tracking exist.",
      "Restricting access to business hours without generating audit records violates Requirement 10 logging mandates and destroys accountability."
    ],
    "memoryTip": "Shared IDs are exception-only and every action must be traceable to one specific individual (Req 8.2.2).",
    "reviewFlag": true,
    "reviewReason": "The question stem cites Requirement 8.3.7, which covers password history (preventing reuse of the last four passwords); exception-based use of group, shared, or generic IDs and attributing actions to individual users is covered under Requirement 8.2.2 in PCI DSS v4.0.1.",
    "legacyId": 318
  },
  {
    "id": 128,
    "question": "Under PCI DSS v4.0.1 Requirement 8.4.2, Multi-Factor Authentication (MFA) is required for all access into the CDE. Which TWO specific exclusions are explicitly stated in the Requirement 8.4.2 text and v4.0.1 Applicability Notes?",
    "options": [
      "Senior C-suite executives and software developers logging in from internal corporate Wi-Fi.",
      "(1) Application or system accounts performing automated functions, AND (2) user accounts on POS POI terminals that have access to only one card number at a time to facilitate a single transaction.",
      "Third-party HVAC maintenance vendors connecting via site-to-site IPsec VPNs.",
      "Database administrators accessing production SQL servers from an internal jump box."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Read Requirement 8.4.2 and its PCI DSS v4.0.1 Applicability Notes carefully! MFA is mandatory for all human workforce/admin access into the CDE (even from internal LANs/jump boxes!), EXCEPT: (1) automated application/system accounts (governed by Req 8.6), (2) cashier user logins on POS POI terminals that access only one card number at a time to facilitate a single transaction, and (3) per the June 2024 v4.0.1 update, user accounts authenticated *solely* with phishing-resistant authentication factors (such as FIDO2 hardware passkeys)!",
    "tip": "Know the Req 8.4.2 MFA Exceptions cold: (1) Automated system/app accounts, (2) Store cashier logins on POI terminals accessing only 1 card at a time, (3) Solely phishing-resistant (FIDO2) authentication (v4.0.1 note)!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 8.4.2 & Applicability Notes",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Req 8.4.2 Exceptions",
      "POI Terminals & Phishing-Resistant Auth"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 8.4.2 & Applicability Notes",
    "whyCorrect": "Read Requirement 8.4.2 and its PCI DSS v4.0.1 Applicability Notes carefully! MFA is mandatory for all human workforce/admin access into the CDE (even from internal LANs/jump boxes!), EXCEPT: (1) automated application/system accounts (governed by Req 8.6), (2) cashier user logins on POS POI terminals that access only one card number at a time to facilitate a single transaction, and (3) per the June 2024 v4.0.1 update, user accounts authenticated *solely* with phishing-resistant authentication factors (such as FIDO2 hardware passkeys)!",
    "optionReasons": [
      "Executives and developers entering the CDE must always use MFA.",
      "Correct: Requirement 8.4.2 excludes automated system/app accounts, single-transaction POS POI terminal cashier logins, and (added in v4.0.1) accounts authenticated solely via phishing-resistant factors.",
      "Third-party vendors require MFA for both remote access (8.4.3) and CDE access (8.4.2).",
      "DBAs entering the CDE require MFA—Note that MFA at the VPN PLUS MFA into the CDE are two separate rules unless single MFA step transitions directly into the CDE per 8.4 guidance!"
    ],
    "memoryTip": "Know the Req 8.4.2 MFA Exceptions cold: (1) Automated system/app accounts, (2) Store cashier logins on POI terminals accessing only 1 card at a time, (3) Solely phishing-resistant (FIDO2) authentication (v4.0.1 note)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 685
  },
  {
    "id": 129,
    "question": "In PCI DSS v4.0.1, an organisation enforces Multi-Factor Authentication (MFA) on all employee logins into its CDE jump servers and internal workstations. Must those employees STILL be forced to change their 12-character passwords every 90 days under Requirement 8.3.9?",
    "options": [
      "Yes, every human user password in PCI DSS v4.0.1 must still rotate every 90 days even when MFA is active.",
      "Yes, unless passwords are at least twenty-four characters long.",
      "No—in PCI DSS v4.0.1, Requirement 8.3.9 requires 90-day password changes ONLY for user access where passwords/passphrases are the SOLE authentication factor, NOT where MFA is used.",
      "No, because PCI DSS v4.0.1 abolished password changes even when passwords are the only authentication factor."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Huge PCI DSS v4.0.1 modernisation aligned with NIST/NCSC guidance! Forced 90-day password rotation is NO LONGER required when Multi-Factor Authentication (MFA) protects the account! Requirement 8.3.9 applies ONLY to in-scope user accounts (outside the CDE, since all CDE access requires MFA under 8.4.2!) that rely on a password/passphrase as their *only* authentication factor—offering either 90-day rotation OR continuous dynamic real-time access-posture evaluation.",
    "tip": "Huge v4.0.1 shift (Req 8.3.9): MFA active -> NO mandatory 90-day password rotation (only change on suspected compromise)! Password is the ONLY factor -> rotate every 90 days OR use dynamic posture evaluation!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 8.3.9",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Req 8.3.9 Password Rotation",
      "MFA vs Single-Factor"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 8.3.9",
    "whyCorrect": "Huge PCI DSS v4.0.1 modernisation aligned with NIST/NCSC guidance! Forced 90-day password rotation is NO LONGER required when Multi-Factor Authentication (MFA) protects the account! Requirement 8.3.9 applies ONLY to in-scope user accounts (outside the CDE, since all CDE access requires MFA under 8.4.2!) that rely on a password/passphrase as their *only* authentication factor—offering either 90-day rotation OR continuous dynamic real-time access-posture evaluation.",
    "optionReasons": [
      "90-day rotation for all users was the old v3.2.1 rule; v4.0.1 removed forced 90-day rotation wherever MFA is in place!",
      "12 characters (Req 8.3.6) + MFA (Req 8.4.2) removes forced 90-day rotation without needing 24 characters.",
      "Correct: Requirement 8.3.9 applies strictly when passwords/passphrases are the *only* authentication factor for user access (and offers dynamic posture analysis as an alternative to 90-day rotation).",
      "Single-factor password accounts (where MFA does not apply) must still rotate every 90 days or use dynamic posture analysis under Req 8.3.9."
    ],
    "memoryTip": "Huge v4.0.1 shift (Req 8.3.9): MFA active -> NO mandatory 90-day password rotation (only change on suspected compromise)! Password is the ONLY factor -> rotate every 90 days OR use dynamic posture evaluation!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 686
  },
  {
    "id": 130,
    "question": "Under PCI DSS v4.0.1 Requirements 8.6.1–8.6.3, what three strict rules govern **application and system accounts** (service accounts) that can be used for interactive login?",
    "options": [
      "Prevent interactive login except approved attributed exceptions, ban hard-coded script secrets, and rotate credentials per TRA and on compromise.",
      "They may be shared freely by developers, hard-coded inside GitHub scripts, and never rotated.",
      "They must authenticate using fingerprint readers every fifteen minutes during nightly batch jobs.",
      "They must use seven-character passwords rotated every thirty days."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 7 & 8: Access Control & Authentication",
    "explanation": "Service/application accounts capable of interactive login are prime attacker targets! PCI DSS v4.0.1 Requirement 8.6 locks them down via three pillars: 8.6.1 restricts interactive login strictly to exceptional, time-bounded, individually attributed circumstances; 8.6.2 forbids hard-coding cleartext passwords in scripts/code; and 8.6.3 requires periodic credential rotation per the entity's Requirement 12.3.1 Targeted Risk Analysis!",
    "tip": "Req 8.6 Service Account Triad: **8.6.1** (no routine interactive human login!) · **8.6.2** (NEVER hard-code passwords in scripts/code!) · **8.6.3** (rotate passwords per Req 12.3.1 TRA!).",
    "v4_ref": "PCI DSS v4.0.1 Requirements 8.6.1, 8.6.2 & 8.6.3",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 7 & 8: Access Control & Authentication",
      "Req 8.6.1–8.6.3",
      "Application & System Accounts"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 8.6.1, 8.6.2 & 8.6.3",
    "whyCorrect": "Service/application accounts capable of interactive login are prime attacker targets! PCI DSS v4.0.1 Requirement 8.6 locks them down via three pillars: 8.6.1 restricts interactive login strictly to exceptional, time-bounded, individually attributed circumstances; 8.6.2 forbids hard-coding cleartext passwords in scripts/code; and 8.6.3 requires periodic credential rotation per the entity's Requirement 12.3.1 Targeted Risk Analysis!",
    "optionReasons": [
      "Correct: Requirements 8.6.1–8.6.3 restrict/attribute exceptional interactive use, ban hard-coded script passwords, and require TRA-driven periodic credential rotation.",
      "Hard-coding credentials and unattributed shared logins directly violate 8.6.1 and 8.6.2.",
      "Automated batch accounts cannot present human fingerprints (which is why 8.4.2 excludes automated system accounts from human MFA while 8.6 secures them).",
      "Seven-character passwords are obsolete, and 8.6.3 uses TRA-based rotation rather than a fixed 30-day timer."
    ],
    "memoryTip": "Req 8.6 Service Account Triad: **8.6.1** (no routine interactive human login!) · **8.6.2** (NEVER hard-code passwords in scripts/code!) · **8.6.3** (rotate passwords per Req 12.3.1 TRA!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 692
  },
  {
    "id": 131,
    "question": "Under PCI DSS Requirement 9.5.1, what controls must entities deploy to safeguard Point of Interaction (POI) terminals from physical tampering?",
    "options": [
      "Replace all deployed point-of-interaction payment terminals every twelve months regardless of hardware condition or physical security.",
      "Maintain an up-to-date POI inventory, perform periodic physical inspections for tampering or substitution, and train staff to spot anomalies.",
      "Mandate that point-of-interaction devices be permanently hardwired to analog telephone lines without logical local network connections.",
      "Restrict terminal inspections exclusively to annual on-site assessment reviews performed by certified Qualified Security Assessors."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 9 & 10: Physical & Logging",
    "explanation": "Requirement 9.5.1 requires maintaining an up-to-date POI device inventory (make, model, location, serial number), conducting periodic physical inspections of devices to detect tampering or substitution, and training staff to identify suspicious behavior and report anomalies.",
    "tip": "POI security requires inventorying devices, inspecting them periodically for skimmers/tampering, and training cashiers/staff.",
    "v4_ref": "PCI DSS v4.0.1 Req 9.5.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 9 & 10: Physical & Logging",
      "Requirement 9",
      "POI Security",
      "Physical Security"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Req 9.5.1",
    "whyCorrect": "Attackers often try to attach skimmers or swap out point-of-interaction payment terminals to steal card data. Requirement 9.5.1 combats this by requiring an up-to-date inventory of devices, periodic physical surface inspections for tampering or substitution, and staff training to recognise suspicious behaviour.",
    "optionReasons": [
      "PCI DSS does not require replacing POI terminals every 12 months; approved devices only need replacing when compromised, damaged, or outside their security lifecycle.",
      "Correct: Requirement 9.5.1 mandates maintaining an accurate POI device inventory, periodically inspecting devices for tampering or substitution, and training staff to spot suspicious behaviour and tampering.",
      "Modern POI terminals commonly connect over IP or cellular networks rather than analogue telephone lines; hardwiring to phone lines is not a PCI DSS mandate.",
      "Physical inspections of POI terminals must be conducted periodically by the entity itself (based on a targeted risk analysis), not left only to an annual QSA assessment."
    ],
    "memoryTip": "Protect POI devices with the three pillars of Req 9.5.1: inventory, inspect, and train.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 40
  },
  {
    "id": 132,
    "question": "Under PCI DSS v4.0.1 Requirement 9.4.5.1, how frequently must an organisation conduct a physical inventory of all media storing cardholder data (such as backup tapes, portable drives, or archived paper boxes) against its media inventory logs?",
    "options": [
      "At least once every seven days alongside File Integrity Monitoring.",
      "At least once every 36 months prior to tape retirement.",
      "Only after a courier reports a missing shipment crate.",
      "At least once every 12 months (annually)."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 9 & 10: Physical & Logging",
    "explanation": "Under Requirements 9.4.5 and 9.4.5.1, inventory logs of all electronic and physical media containing cardholder data must be maintained, and formal media inventories must be conducted **at least once every 12 months** to detect missing or stolen backup media.",
    "tip": "Req 9.4.5.1: Physical/electronic CHD media inventory = **at least once every 12 months**!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 9.4.5 & 9.4.5.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 9 & 10: Physical & Logging",
      "Req 9.4.5 & 9.4.5.1",
      "Annual Media Inventory"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Requirements 9.4.5 & 9.4.5.1",
    "whyCorrect": "Under Requirements 9.4.5 and 9.4.5.1, inventory logs of all electronic and physical media containing cardholder data must be maintained, and formal media inventories must be conducted **at least once every 12 months** to detect missing or stolen backup media.",
    "optionReasons": [
      "Weekly is the FIM cadence (11.5.2); physical CHD media inventory is at least every 12 months (9.4.5.1).",
      "Waiting three years violates the mandatory 12-month media inventory frequency.",
      "Annual inventories exist proactively to detect unrecorded media loss.",
      "Correct: Requirement 9.4.5.1 mandates conducting media inventories of stored CHD media at least once every 12 months."
    ],
    "memoryTip": "Req 9.4.5.1: Physical/electronic CHD media inventory = **at least once every 12 months**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 695
  },
  {
    "id": 133,
    "question": "Under PCI DSS v4.0.1 Requirement 10.4, WHICH system components require **automated DAILY** audit log reviews, and how often are ALL OTHER in-scope system components' logs reviewed?",
    "options": [
      "Only domain controllers require weekly manual log checks; other servers never require log review.",
      "Every single laptop in the company requires manual human eyeball reading of raw syslog lines every morning.",
      "Daily automated log reviews are mandatory for: (a) all CDE system components, and (b) all systems performing security functions; logs of ALL OTHER in-scope non-CDE components are reviewed periodically at a frequency defined in the entity's Req 12.3.1 Targeted Risk Analysis (10.4.2.1).",
      "Daily log reviews apply only to Level 1 Service Providers, while merchants review logs once a year."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 9 & 10: Physical & Logging",
    "explanation": "Crystal-clear Requirement 10.4 split: (1) All CDE components + all security-function servers (firewalls/NSCs, IDS/IPS, AAA/AD, FIM) MUST undergo **automated daily** audit log reviews (`10.4.1` & `10.4.1.1`—manual eye-balling alone is no longer allowed!); (2) All other in-scope components (e.g. non-security connected-to systems outside the CDE) undergo **periodic** log reviews at an interval justified by a Requirement 12.3.1 Targeted Risk Analysis (`10.4.2` & `10.4.2.1`).",
    "tip": "Req 10.4 split: CDE + Security Systems = **Automated DAILY** review (10.4.1.1). Other in-scope systems = **Periodic per TRA** (10.4.2.1)!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 10.4.1, 10.4.1.1 & 10.4.2.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 9 & 10: Physical & Logging",
      "Req 10.4.1.1 vs 10.4.2.1",
      "Automated Daily vs Periodic TRA Log Reviews"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 10.4.1, 10.4.1.1 & 10.4.2.1",
    "whyCorrect": "Crystal-clear Requirement 10.4 split: (1) All CDE components + all security-function servers (firewalls/NSCs, IDS/IPS, AAA/AD, FIM) MUST undergo **automated daily** audit log reviews (`10.4.1` & `10.4.1.1`—manual eye-balling alone is no longer allowed!); (2) All other in-scope components (e.g. non-security connected-to systems outside the CDE) undergo **periodic** log reviews at an interval justified by a Requirement 12.3.1 Targeted Risk Analysis (`10.4.2` & `10.4.2.1`).",
    "optionReasons": [
      "Daily automated log reviews cover all CDE and security-function systems, not weekly manual DC checks.",
      "Requirement 10.4.1.1 explicitly mandates *automated mechanisms* (e.g. SIEM/log analytics) because manual human reading of millions of daily log lines is ineffective.",
      "Correct: CDE systems + security-function systems = Automated DAILY log review (10.4.1 / 10.4.1.1); all other in-scope systems = Periodic review per Req 12.3.1 TRA (10.4.2.1).",
      "Requirement 10.4.1.1 automated daily log review applies to ALL entities (merchants and service providers alike)."
    ],
    "memoryTip": "Req 10.4 split: CDE + Security Systems = **Automated DAILY** review (10.4.1.1). Other in-scope systems = **Periodic per TRA** (10.4.2.1)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 690
  },
  {
    "id": 134,
    "question": "Under PCI DSS Requirement 10.2.1, which of the following events is explicitly required to be recorded within automated audit logs?",
    "options": [
      "All individual logical access to cardholder data and all actions taken by individuals with administrative privileges",
      "Routine operating system CPU clock cycle fluctuations and non-privileged file system defragmentation schedules",
      "Standard end-user desktop screen saver activations occurring during normal authorized corporate business hours",
      "Outbound network ping requests generated by internal workstations browsing publicly available vendor web portals"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 9 & 10: Physical & Logging",
    "explanation": "Requirement 10.2.1 mandates recording audit logs for: all individual access to cardholder data, all actions taken by individuals with administrative/root privileges, access to audit trails, invalid logical access attempts, use of identification/authentication mechanisms, and stopping/starting of audit logs.",
    "tip": "Key logged events: user access to CHD, root/admin actions, failed logins, log access, and audit log daemon start/stop.",
    "v4_ref": "PCI DSS v4.0.1 Req 10.2.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 9 & 10: Physical & Logging",
      "Requirement 10",
      "Audit Logs",
      "Event Logging"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Req 10.2.1",
    "whyCorrect": "Requirement 10.2.1 specifies the core security events that automated audit logs must capture so that any suspicious activity can be traced to an individual. Among the most critical logged events are every individual user's access to cardholder data and all actions performed by anyone with root or administrative privileges.",
    "optionReasons": [
      "Correct: Requirement 10.2.1 explicitly requires automated audit logs to record all individual user access to cardholder data and all actions taken by users with root or administrative privileges.",
      "Hardware CPU clock fluctuations and routine non-privileged disk defragmentation are operational telemetry rather than security audit events required under Requirement 10.2.1.",
      "End-user desktop screen saver activations on corporate workstations are not security-relevant CDE audit events mandated by Requirement 10.2.1.",
      "General outbound ping traffic from non-CDE corporate workstations browsing public websites is outside the audit logging scope of Requirement 10.2.1."
    ],
    "memoryTip": "Req 10.2.1 logs who touched CHD, what admins did, failed logins, and log access or changes.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 43
  },
  {
    "id": 135,
    "question": "Under PCI DSS Requirement 10.7.1 & 10.7.3, how must a service provider respond upon detecting the failure of any critical security control?",
    "options": [
      "Record the failure in annual audit logs and notify acquiring processors during the next scheduled attestation cycle",
      "Reboot affected host servers and suspend external merchant transaction processing until the next scheduled maintenance",
      "Promptly alert personnel, initiate response procedures, address the root cause, and restore security control functions",
      "Decommission the failing security control device and deploy an interim compensating control worksheet within 30 days"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Req 9 & 10: Physical & Logging",
    "explanation": "Requirement 10.7.1 & 10.7.3 (applicable to Service Providers) requires prompt detection, alerting, and response to failures of critical security control systems (firewalls, IDS/IPS, FIM, AV, audit logging), followed by root-cause remediation and immediate restoration.",
    "tip": "Service providers must promptly detect, alert on, and restore failed critical security controls (Requirement 10.7.1 & 10.7.3).",
    "v4_ref": "PCI DSS v4.0.1 Reqs 10.7.1 & 10.7.3",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 9 & 10: Physical & Logging",
      "Requirement 10",
      "Service Providers",
      "Security Control Failures"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 10.7.1 & 10.7.3 (Service Providers)",
    "whyCorrect": "Under PCI DSS v4.0.1 Requirements 10.7.1–10.7.3, failures of critical security controls (such as firewalls, IDS/IPS, FIM, anti-malware, and audit logging) must trigger prompt alerts and immediate response actions to restore security functions, document the duration, and remediate the root cause.",
    "optionReasons": [
      "Waiting until an annual audit cycle or attestation leaves critical security controls broken and exposes the CDE to ongoing compromise.",
      "Simply rebooting servers and halting processing does not investigate the root cause or properly restore failed security control functions.",
      "Correct: Upon detecting a critical security control failure, personnel must be promptly alerted, response procedures executed, the root cause addressed, and security functions restored.",
      "Deploying a Compensating Control Worksheet within 30 days is inappropriate for an operational control failure that requires immediate restoration."
    ],
    "memoryTip": "Critical security control failures require prompt alerting, root-cause remediation, documentation, and restoration.",
    "reviewFlag": true,
    "reviewReason": "The question stem cites Requirement 10.7.2 for service providers, whereas in PCI DSS v4.0.1 Requirement 10.7.1 covers detecting/alerting failures for service providers, Requirement 10.7.2 extends that detection/alerting rule to all entities, and the specific response actions (root cause analysis and restoration) are specified in Requirement 10.7.3.",
    "legacyId": 443
  },
  {
    "id": 136,
    "question": "What major enhancement did PCI DSS v4.0.1 Requirement 11.3.1.2 add to quarterly internal vulnerability scans?",
    "options": [
      "Internal vulnerability scans must be performed via AUTHENTICATED scanning rather than superficial unauthenticated network port probes.",
      "Internal vulnerability scans must now be executed exclusively by an external PCI SSC Approved Scanning Vendor.",
      "Internal vulnerability scans only need to run once every three years if automated patching is active.",
      "Internal vulnerability scans must fail automatically whenever any informational CVSS 1.0 banner is detected."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 11 & 12: Testing, Monitoring & Policy",
    "explanation": "Unauthenticated network scans miss missing local OS patches, vulnerable libraries, and registry misconfigurations behind closed ports. PCI DSS v4.0.1 Requirement 11.3.1.2 mandates that internal vulnerability scans be performed via **authenticated scanning** with sufficient privileges (while documenting and managing any specialized appliances that cannot accept scan credentials)!",
    "tip": "Internal vs External Vuln Scan comparison in v4.0.1: External (11.3.2) = Quarterly by PCI SSC **ASV** (pass = no CVSS >= 4.0). Internal (11.3.1 / 11.3.1.2) = Quarterly **Authenticated** scans by qualified independent staff!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 11.3.1.2",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 11 & 12: Testing, Monitoring & Policy",
      "Req 11.3.1.2",
      "Authenticated Internal Vulnerability Scans"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 11.3.1.2",
    "whyCorrect": "Unauthenticated network scans miss missing local OS patches, vulnerable libraries, and registry misconfigurations behind closed ports. PCI DSS v4.0.1 Requirement 11.3.1.2 mandates that internal vulnerability scans be performed via **authenticated scanning** with sufficient privileges (while documenting and managing any specialized appliances that cannot accept scan credentials)!",
    "optionReasons": [
      "Correct: Requirement 11.3.1.2 mandates authenticated internal vulnerability scanning so host-level vulnerabilities and missing patches are accurately detected.",
      "External scans require an ASV (11.3.2); internal scans (11.3.1) may still be performed by qualified, organisationally independent internal staff or an external party.",
      "Internal vulnerability scans remain mandatory at least every three months and after significant changes.",
      "CVSS >= 4.0 is the external ASV threshold; internal scans remediate high-risk/critical vulnerabilities per Req 6.3.1 (and others per TRA under 11.3.1.1)."
    ],
    "memoryTip": "Internal vs External Vuln Scan comparison in v4.0.1: External (11.3.2) = Quarterly by PCI SSC **ASV** (pass = no CVSS >= 4.0). Internal (11.3.1 / 11.3.1.2) = Quarterly **Authenticated** scans by qualified independent staff!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 688
  },
  {
    "id": 137,
    "question": "Under PCI DSS v4.0.1 Requirement 11.6.1, how frequently must the change- and tamper-detection mechanism on e-commerce payment pages evaluate HTTP headers and script contents as received by the consumer's browser?",
    "options": [
      "Once every twelve months during the scheduled application penetration test.",
      "Once every six months alongside the Requirement 1.2.7 firewall ruleset review.",
      "Only after an acquiring bank reports fraudulent transactions tied to the merchant's store.",
      "At least once every seven days (weekly), OR periodically at a custom frequency evaluated and justified in a documented Requirement 12.3.1 Targeted Risk Analysis."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 5 & 6: Vulnerability & Secure Systems",
    "explanation": "Read the exact frequency wording of Requirement 11.6.1: the tamper-detection mechanism must be configured to evaluate the received HTTP headers and payment pages **at least once every seven days OR periodically (at the frequency defined in the entity's targeted risk analysis, which is performed according to all elements specified in Requirement 12.3.1)**!",
    "tip": "Notice the subtle difference between the two 'weekly' checks: **Req 11.5.2 (FIM)** = at least once weekly (fixed minimum!); **Req 11.6.1 (Payment-page tamper/HTTP headers)** = at least weekly OR at the frequency justified in your **Req 12.3.1 TRA**!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 6.4.3 & 11.6.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 5 & 6: Vulnerability & Secure Systems",
      "Req 6.4.3 vs 11.6.1 Frequency",
      "Weekly Payment Page Tamper Check"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 6.4.3 & 11.6.1",
    "whyCorrect": "Read the exact frequency wording of Requirement 11.6.1: the tamper-detection mechanism must be configured to evaluate the received HTTP headers and payment pages **at least once every seven days OR periodically (at the frequency defined in the entity's targeted risk analysis, which is performed according to all elements specified in Requirement 12.3.1)**!",
    "optionReasons": [
      "Annual checking would allow a Magecart skimmer to steal thousands of cards undetected for 364 days.",
      "Six months is the NSC ruleset (1.2.7) and user-access review (7.2.4) cadence, not Req 11.6.1.",
      "Waiting for bank fraud reports is reactive breach discovery, not proactive tamper detection.",
      "Correct: Requirement 11.6.1 mandates running the payment-page tamper/header detection check at least weekly (every 7 days), OR at an alternative frequency justified via a documented Req 12.3.1 TRA."
    ],
    "memoryTip": "Notice the subtle difference between the two 'weekly' checks: **Req 11.5.2 (FIM)** = at least once weekly (fixed minimum!); **Req 11.6.1 (Payment-page tamper/HTTP headers)** = at least weekly OR at the frequency justified in your **Req 12.3.1 TRA**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 691
  },
  {
    "id": 138,
    "question": "PCI DSS v4.0.1 added Requirements 12.3.3 and 12.3.4 requiring annual proactive technology governance reviews. What two areas must be reviewed at least once every 12 months under these clauses?",
    "options": [
      "Employee holiday balances and office stationery supplier contracts.",
      "(1) Cryptographic cipher suites and protocols in use, AND (2) hardware and software technologies in use.",
      "Social media marketing impressions and website search-engine rankings.",
      "Physical car-park barrier paintwork and cafeteria point-of-sale menus."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Req 11 & 12: Testing, Monitoring & Policy",
    "explanation": "To stop organisations being caught off-guard by deprecated protocols (like SHA-1/TLS 1.0) or unsupported End-of-Life OSs (like Windows Server 2012 after EOS), Requirement 12.3.3 mandates an annual documented review of all cryptographic cipher suites/protocols in use, and Requirement 12.3.4 mandates an annual review of hardware and software technologies to verify vendor security support and plan migration before End-of-Life!",
    "tip": "Two new v4.0.1 annual horizon-scanning duties: **Req 12.3.3** = Annual cryptographic cipher/protocol review; **Req 12.3.4** = Annual hardware/software End-of-Life (EOL) vendor-support review!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 12.3.3 & 12.3.4",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 11 & 12: Testing, Monitoring & Policy",
      "Req 12.3.3 & 12.3.4",
      "Annual Crypto & Hardware/Software Review"
    ],
    "studyGroups": [
      "PCI DSS Requirements"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirements 12.3.3 & 12.3.4",
    "whyCorrect": "To stop organisations being caught off-guard by deprecated protocols (like SHA-1/TLS 1.0) or unsupported End-of-Life OSs (like Windows Server 2012 after EOS), Requirement 12.3.3 mandates an annual documented review of all cryptographic cipher suites/protocols in use, and Requirement 12.3.4 mandates an annual review of hardware and software technologies to verify vendor security support and plan migration before End-of-Life!",
    "optionReasons": [
      "HR leave and stationery have no relation to PCI DSS Requirement 12.3.",
      "Correct: Requirement 12.3.3 mandates annual review of cryptographic cipher suites/protocols, and Requirement 12.3.4 mandates annual review of hardware/software vendor support & End-of-Life plans.",
      "Marketing metrics are outside PCI DSS.",
      "Facilities cosmetics are outside PCI DSS."
    ],
    "memoryTip": "Two new v4.0.1 annual horizon-scanning duties: **Req 12.3.3** = Annual cryptographic cipher/protocol review; **Req 12.3.4** = Annual hardware/software End-of-Life (EOL) vendor-support review!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 689
  },
  {
    "id": 139,
    "question": "During a routine file-share scan, a merchant's DLP tool discovers an exported `.csv` spreadsheet containing 400 unencrypted customer PANs sitting on an out-of-scope HR marketing file server. Under PCI DSS v4.0.1 Requirement 12.10.7, which specific set of incident response actions must be initiated?",
    "options": [
      "Simply rename the `.csv` file extension to `.bak` and review it during next year's annual scope confirmation.",
      "Wait ninety days to see whether an external attacker downloads the spreadsheet before deleting it.",
      "Automatically expand the permanent CDE boundary to include all HR employee laptops without deleting the leaked file.",
      "Initiate documented Req 12.10.7 incident response procedures: determine retrieval/secure deletion, check whether SAD was stored alongside the PANs, trace where the data came from and how it leaked there, and remediate the process gap."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Req 11 & 12: Testing, Monitoring & Policy",
    "explanation": "Requirement 12.10.7 (new in v4.0/v4.0.1) mandates dedicated incident-response procedures triggered whenever stored PAN is discovered anywhere it is NOT expected outside the CDE: (1) securely delete, retrieve, or migrate it into the defined CDE; (2) check whether Sensitive Authentication Data (SAD) was stored with the PAN; (3) determine how and from where it ended up there; and (4) remediate the data leak or process gap!",
    "tip": "Memorise the 4 steps of **Req 12.10.7** (Unexpected PAN found outside CDE): (1) Securely delete/migrate to CDE, (2) Check if SAD is with it, (3) Trace origin/how it got there, (4) Fix the leak/process gap!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 12.10.7",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 11 & 12: Testing, Monitoring & Policy",
      "Req 12.10.7",
      "Unexpected Stored PAN Outside CDE"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirement 12.10.7",
    "whyCorrect": "Requirement 12.10.7 (new in v4.0/v4.0.1) mandates dedicated incident-response procedures triggered whenever stored PAN is discovered anywhere it is NOT expected outside the CDE: (1) securely delete, retrieve, or migrate it into the defined CDE; (2) check whether Sensitive Authentication Data (SAD) was stored with the PAN; (3) determine how and from where it ended up there; and (4) remediate the data leak or process gap!",
    "optionReasons": [
      "Renaming a file leaves cleartext PANs exposed outside the CDE in violation of Req 3.5.1 and 12.10.7.",
      "Waiting 90 days leaves cleartext account data exposed to compromise.",
      "Unless the business genuinely intends that HR server to store CHD permanently inside the hardened CDE, secure forensic deletion and gap remediation prevent unwanted scope sprawl.",
      "Correct: Requirement 12.10.7 mandates immediate incident-response steps covering secure deletion/migration, checking for co-located SAD, root-cause tracing, and closing the leak path."
    ],
    "memoryTip": "Memorise the 4 steps of **Req 12.10.7** (Unexpected PAN found outside CDE): (1) Securely delete/migrate to CDE, (2) Check if SAD is with it, (3) Trace origin/how it got there, (4) Fix the leak/process gap!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 687
  },
  {
    "id": 140,
    "question": "An exam question asks which PCI DSS requirement obligates a **Service Provider** being assessed to provide written acknowledgment TO ITS CUSTOMERS confirming the service provider is responsible for the security of account data it possesses—versus the requirement obligating a **Customer/Merchant** to maintain that written agreement WITH ITS TPSPs. Which requirement numbers apply to each side?",
    "options": [
      "Requirement 12.8 applies to the Customer/Entity managing its TPSPs, whereas Requirement 12.9 obligates the assessed Service Provider to provide that written acknowledgment to its customers.",
      "Both sides are assessed under Requirement 12.1.1.",
      "Requirement 12.9 applies solely to brick-and-mortar merchants, whereas Requirement 12.8 applies solely to banks.",
      "Requirement 3.3.1 governs written TPSP contracts for merchants, and Appendix A2 governs contracts for service providers."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Req 11 & 12: Testing, Monitoring & Policy",
    "explanation": "One of the most famous Req 12 mirror-image traps on the PCIP exam! **Requirement 12.8** (`12.8.1–12.8.5`) is tested when assessing the **Customer/Entity** that outsources to TPSPs (list of TPSPs, written agreements, pre-engagement due diligence, annual compliance monitoring, responsibility matrix). **Requirement 12.9** (`12.9.1–12.9.2`, an Additional Requirement for Service Providers Only!) is the mirror side tested when assessing the **Service Provider itself**—requiring the TPSP to provide written acknowledgment to customers (12.9.1) and support customers' compliance information requests (12.9.2)!",
    "tip": "Classic Req 12 Mirror Trap: **Req 12.8** = You managing YOUR vendors (TPSPs). **Req 12.9** (Service Providers Only!) = A Service Provider giving written security acknowledgment & compliance info to ITS customers!",
    "v4_ref": "PCI DSS v4.0.1 Requirements 12.8.2 & 12.9.1",
    "examCategory": "Requirements",
    "secondaryTags": [
      "Req 11 & 12: Testing, Monitoring & Policy",
      "Req 12.8 vs 12.9",
      "Customer vs Service Provider View"
    ],
    "studyGroups": [
      "PCI DSS Requirements",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Requirements 12.8.2 & 12.9.1",
    "whyCorrect": "One of the most famous Req 12 mirror-image traps on the PCIP exam! **Requirement 12.8** (`12.8.1–12.8.5`) is tested when assessing the **Customer/Entity** that outsources to TPSPs (list of TPSPs, written agreements, pre-engagement due diligence, annual compliance monitoring, responsibility matrix). **Requirement 12.9** (`12.9.1–12.9.2`, an Additional Requirement for Service Providers Only!) is the mirror side tested when assessing the **Service Provider itself**—requiring the TPSP to provide written acknowledgment to customers (12.9.1) and support customers' compliance information requests (12.9.2)!",
    "optionReasons": [
      "Correct: Requirement 12.8 governs an entity managing its upstream TPSPs, whereas Requirement 12.9 governs a Service Provider's duties toward its downstream customers!",
      "Requirement 12.1.1 covers the overarching information security policy, not TPSP contractual mirror clauses.",
      "This reverses the actual direction: 12.8 applies to any entity using TPSPs, while 12.9 applies exclusively to Service Providers.",
      "3.3.1 is SAD non-retention and Appendix A2 is card-present POS SSL/early TLS."
    ],
    "memoryTip": "Classic Req 12 Mirror Trap: **Req 12.8** = You managing YOUR vendors (TPSPs). **Req 12.9** (Service Providers Only!) = A Service Provider giving written security acknowledgment & compliance info to ITS customers!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 700
  },
  {
    "id": 141,
    "question": "Within the PCI PTS (PIN Transaction Security) POI standard, what does the 'SRED' (Secure Reading and Exchange of Data) evaluation module specifically certify on a payment terminal?",
    "options": [
      "That the terminal's thermal receipt printer uses recyclable paper rolls.",
      "That the terminal can store unencrypted CVV2 codes for offline batch processing.",
      "That the merchant's store broadband router runs an automated Web Application Firewall.",
      "That the POI device encrypts account data at the physical point of capture inside tamper-responsive hardware before it leaves the reader—a mandatory hardware prerequisite for any PCI-validated P2PE solution."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "High-yield PCI PTS term! Within PCI PTS POI approvals, 'SRED' (Secure Reading and Exchange of Data) certifies that the terminal hardware securely reads magnetic-stripe/EMV/contactless/keyed account data and immediately encrypts it inside the tamper-resistant boundary—making PTS POI with SRED a mandatory building block of every PCI-validated P2PE solution!",
    "tip": "Acronym to know for PCI Standard Overview: SRED = 'Secure Reading and Exchange of Data' (the PCI PTS POI module required for P2PE terminals to encrypt card data right inside the reader head/keypad!).",
    "v4_ref": "PCI PTS POI Modular Security Requirements (SRED)",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI PTS POI",
      "SRED Module"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI PTS POI Modular Security Requirements (SRED)",
    "whyCorrect": "High-yield PCI PTS term! Within PCI PTS POI approvals, 'SRED' (Secure Reading and Exchange of Data) certifies that the terminal hardware securely reads magnetic-stripe/EMV/contactless/keyed account data and immediately encrypts it inside the tamper-resistant boundary—making PTS POI with SRED a mandatory building block of every PCI-validated P2PE solution!",
    "optionReasons": [
      "Thermal paper specs have nothing to do with PCI PTS security modules.",
      "No PCI standard permits post-authorisation CVV2 storage.",
      "WAFs protect public web servers under PCI DSS Req 6.4.2, not hardware POI readers.",
      "Correct: SRED certifies immediate point-of-interaction encryption of captured account data inside PTS tamper-protected hardware (required for all PCI-validated P2PE terminals)."
    ],
    "memoryTip": "Acronym to know for PCI Standard Overview: SRED = 'Secure Reading and Exchange of Data' (the PCI PTS POI module required for P2PE terminals to encrypt card data right inside the reader head/keypad!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 651
  },
  {
    "id": 142,
    "question": "How does the newer PCI Mobile Payments on COTS (MPoC) standard relate to the earlier PCI SPoC (Software-based PIN Entry on COTS) and PCI CPoC (Contactless Payments on COTS) standards?",
    "options": [
      "MPoC consolidates SPoC and CPoC into one modular standard supporting contactless tap, software PIN entry, and SDK/back-end validation on COTS devices.",
      "MPoC is an airline loyalty standard unrelated to mobile smartphones or tablets.",
      "MPoC abolishes back-end attestation monitoring so consumer phones need zero anti-tamper checks.",
      "MPoC applies exclusively to ruggedised dedicated hardware ATMs cemented inside bank branches."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Previously, SPoC required an external hardware SCRP card reader paired with COTS glass PIN entry, while CPoC allowed tap-on-phone NFC *without* PIN entry on COTS. PCI MPoC unified and superseded those models—supporting BOTH contactless NFC tap AND software PIN entry directly on commercial smartphones/tablets (backed by active back-end attestation & monitoring services), plus modular certification of MPoC Software/SDKs and Services!",
    "tip": "Mobile Standards Evolution: SPoC (external reader + phone PIN) + CPoC (phone NFC tap, no PIN) ==> unified into **MPoC** (NFC tap + PIN on COTS smartphones/tablets + modular SDKs)!",
    "v4_ref": "PCI Mobile Payments on COTS (MPoC) Standard",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI MPoC",
      "Replacing CPoC & SPoC"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI Mobile Payments on COTS (MPoC) Standard",
    "whyCorrect": "Previously, SPoC required an external hardware SCRP card reader paired with COTS glass PIN entry, while CPoC allowed tap-on-phone NFC *without* PIN entry on COTS. PCI MPoC unified and superseded those models—supporting BOTH contactless NFC tap AND software PIN entry directly on commercial smartphones/tablets (backed by active back-end attestation & monitoring services), plus modular certification of MPoC Software/SDKs and Services!",
    "optionReasons": [
      "Correct: MPoC unifies and advances SPoC and CPoC, supporting both NFC contactless tap AND PIN entry on COTS mobile phones/tablets via a modular security architecture.",
      "MPoC stands for Mobile Payments on Commercial Off-The-Shelf (COTS) devices such as smartphones and tablets.",
      "MPoC relies heavily on continuous back-end attestation, integrity monitoring, and cryptographic protection because COTS phones lack PTS hardware tamper meshes.",
      "ATMs use PCI PTS physical Encrypting PIN Pads (EPPs), which are the exact opposite of COTS smartphones."
    ],
    "memoryTip": "Mobile Standards Evolution: SPoC (external reader + phone PIN) + CPoC (phone NFC tap, no PIN) ==> unified into **MPoC** (NFC tap + PIN on COTS smartphones/tablets + modular SDKs)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 652
  },
  {
    "id": 143,
    "question": "To whom does the PCI Software Security Framework (SSF)—comprising the Secure Software Standard and Secure SLC Standard—directly apply, and how does it interact with a merchant's PCI DSS compliance?",
    "options": [
      "Every retail merchant must certify its Microsoft Word macros under PCI SSF before signing SAQ B.",
      "PCI SSF applies to payment software VENDORS selling/distributing commercial payment software eligible for PCI SSC listing; bespoke software developed internally by a merchant for its own sole use is assessed under PCI DSS Requirement 6 instead.",
      "PCI SSF applies exclusively to bare-metal network Ethernet cables inside cloud data centres.",
      "Using an SSF-listed payment application automatically grants any merchant a three-year waiver from PCI DSS."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Exact same architectural split as legacy PA-DSS: PCI SSF evaluates commercial payment software VENDORS (Secure SLC certifies the vendor's secure engineering lifecycle; Secure Software certifies the commercial payment software product). Custom/bespoke software written in-house by a merchant for its own internal use is NOT eligible for SSF listing and is tested directly under PCI DSS Requirement 6.2—and buying SSF-listed software never exempts a merchant from configuring and operating its environment per PCI DSS!",
    "tip": "Commercial off-the-shelf payment software sold to others -> **PCI SSF** (replaced PA-DSS). In-house custom/bespoke software used only by your own company -> **PCI DSS Req 6.2**!",
    "v4_ref": "PCI Software Security Framework (SSF) — Secure Software & Secure SLC",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI SSF",
      "Who PCI SSF Applies To"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI Software Security Framework (SSF) — Secure Software & Secure SLC",
    "whyCorrect": "Exact same architectural split as legacy PA-DSS: PCI SSF evaluates commercial payment software VENDORS (Secure SLC certifies the vendor's secure engineering lifecycle; Secure Software certifies the commercial payment software product). Custom/bespoke software written in-house by a merchant for its own internal use is NOT eligible for SSF listing and is tested directly under PCI DSS Requirement 6.2—and buying SSF-listed software never exempts a merchant from configuring and operating its environment per PCI DSS!",
    "optionReasons": [
      "Office productivity documents are not payment applications, and merchants are not commercial software vendors.",
      "Correct: PCI SSF certifies commercial third-party payment software vendors/products, while merchant-built bespoke code falls under PCI DSS Req 6—and SSF software still must be deployed securely under PCI DSS.",
      "SSF covers payment software and vendor lifecycles, not physical cabling.",
      "SSF-listed software eases compliance, but improper merchant deployment (like default passwords or flat networks) still fails PCI DSS!"
    ],
    "memoryTip": "Commercial off-the-shelf payment software sold to others -> **PCI SSF** (replaced PA-DSS). In-house custom/bespoke software used only by your own company -> **PCI DSS Req 6.2**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 653
  },
  {
    "id": 144,
    "question": "Which PCI SSC standard specifically addresses 'Token Service Providers' (TSPs) that issue and manage EMVCo payment tokens (such as mobile-wallet DPANs and network tokens) and maintain the token vault mapping payment tokens to real PANs?",
    "options": [
      "ISO 9001 Warehouse Quality Management.",
      "PCI SAQ B Analogue Dial-Out Guidelines.",
      "PCI PTS Unattended Payment Terminal (UPT) Mechanical Shroud Standard.",
      "PCI Token Service Provider (TSP) Security Requirements."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Distinct from local merchant single-use/acquirer tokens, the PCI Token Service Provider (TSP) Security Requirements establish supplemental security controls for entities generating, provisioning, and operating EMVCo-aligned Payment Token vaults across payment ecosystems.",
    "tip": "EMVCo Payment Token vaults & mobile-wallet DPAN issuers = **PCI Token Service Provider (TSP) Security Requirements**.",
    "v4_ref": "PCI Token Service Provider (TSP) Security Requirements",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI TSP",
      "Token Service Providers"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI Token Service Provider (TSP) Security Requirements",
    "whyCorrect": "Distinct from local merchant single-use/acquirer tokens, the PCI Token Service Provider (TSP) Security Requirements establish supplemental security controls for entities generating, provisioning, and operating EMVCo-aligned Payment Token vaults across payment ecosystems.",
    "optionReasons": [
      "ISO 9001 is general quality management outside PCI SSC.",
      "SAQ B is for analogue dial-up merchants.",
      "UPTs are unattended hardware terminals like petrol pumps or parking kiosks under PCI PTS.",
      "Correct: The PCI Token Service Provider (TSP) Security Requirements govern entities operating payment token vaults and provisioning EMVCo payment tokens."
    ],
    "memoryTip": "EMVCo Payment Token vaults & mobile-wallet DPAN issuers = **PCI Token Service Provider (TSP) Security Requirements**.",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 655
  },
  {
    "id": 145,
    "question": "Which three core server roles are specifically assessed under the PCI 3-D Secure (3DS) Core Security Standard (and NOT ordinary merchant brochure websites)?",
    "options": [
      "Domain Name System (DNS), Network Time Protocol (NTP), and Dynamic Host Configuration Protocol (DHCP).",
      "3DS Server (3DSS), 3DS Directory Server (DS), and 3DS Access Control Server (ACS).",
      "Standalone Dial-Out Terminals, Knuckle-Buster Imprinters, and Paper Safe Cabinets.",
      "Static Application Security Scanners, File Integrity Monitors, and Anti-Phishing Gateways."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "The PCI 3DS Core Security Standard applies specifically to environments operating the three core EMV 3-D Secure infrastructure components: the **3DS Server (3DSS)** (merchant/gateway side), the **Directory Server (DS)** (payment brand domain), and the **Access Control Server (ACS)** (issuer domain)—not ordinary merchants simply embedding a 3DS provider's service!",
    "tip": "PCI 3DS Standard scope = ONLY the 3 core 3DS engines: **3DSS** (Acquirer/PSP side), **DS** (Directory Server — Brand side), and **ACS** (Access Control Server — Issuer side)!",
    "v4_ref": "PCI 3DS Core Security Standard",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI 3DS Core Security Standard",
      "In-Scope 3DS Components"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI 3DS Core Security Standard",
    "whyCorrect": "The PCI 3DS Core Security Standard applies specifically to environments operating the three core EMV 3-D Secure infrastructure components: the **3DS Server (3DSS)** (merchant/gateway side), the **Directory Server (DS)** (payment brand domain), and the **Access Control Server (ACS)** (issuer domain)—not ordinary merchants simply embedding a 3DS provider's service!",
    "optionReasons": [
      "DNS, NTP, and DHCP are standard IP infrastructure protocols, not 3DS servers.",
      "Correct: The PCI 3DS Core Security Standard covers entities operating a 3DS Server (3DSS), Directory Server (DS), and/or Access Control Server (ACS).",
      "Imprinters and dial-out terminals are card-present SAQ B environments.",
      "SAST, FIM, and anti-phishing tools are general security controls."
    ],
    "memoryTip": "PCI 3DS Standard scope = ONLY the 3 core 3DS engines: **3DSS** (Acquirer/PSP side), **DS** (Directory Server — Brand side), and **ACS** (Access Control Server — Issuer side)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 657
  },
  {
    "id": 146,
    "question": "A PCI-validated P2PE solution spans multiple strict security domains—from the PTS-approved POI device (with SRED) and device management/key injection (KIF) through to the secure Decryption Environment (HSM). Who gets assessed by a QSA (P2PE) to place the P2PE solution on the PCI SSC list?",
    "options": [
      "Every small café merchant buying five terminals must hire its own QSA (P2PE) to list the hardware.",
      "The merchant's local internet service provider supplying fibre broadband to the café.",
      "The P2PE Solution Provider, producing a P2PE Report on Validation (ROV) / P2PE AOC AND publishing the P2PE Instruction Manual (PIM) for merchants.",
      "The cardholder's smartphone manufacturer via cellular carrier roaming agreements."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Under the PCI P2PE Standard, the P2PE Solution Provider (alongside any modular P2PE Component Providers, e.g. Encryption Management, Application, or Decryption Component Providers) undergoes a rigorous assessment by a QSA (P2PE) to get listed on the PCI SSC website and publish its P2PE Instruction Manual (PIM)—allowing downstream merchants using that listed solution to self-assess using the short SAQ P2PE!",
    "tip": "P2PE Ecosystem: **QSA (P2PE)** assesses the **P2PE Solution Provider** -> listed on PCI SSC website + **PIM** published -> **Merchant** follows PIM & enjoys **SAQ P2PE** scope reduction!",
    "v4_ref": "PCI Point-to-Point Encryption (P2PE) Standard",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI P2PE Domains",
      "P2PE Architecture"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI Point-to-Point Encryption (P2PE) Standard",
    "whyCorrect": "Under the PCI P2PE Standard, the P2PE Solution Provider (alongside any modular P2PE Component Providers, e.g. Encryption Management, Application, or Decryption Component Providers) undergoes a rigorous assessment by a QSA (P2PE) to get listed on the PCI SSC website and publish its P2PE Instruction Manual (PIM)—allowing downstream merchants using that listed solution to self-assess using the short SAQ P2PE!",
    "optionReasons": [
      "Merchants simply consume a PCI-listed P2PE solution and follow its PIM to qualify for SAQ P2PE; merchants do not certify the P2PE solution.",
      "ISPs merely carry already-encrypted ciphertext packets and do not validate P2PE solutions.",
      "Correct: P2PE Solution/Component Providers are assessed by a QSA (P2PE) for PCI SSC listing and publish the PIM that merchants follow.",
      "Smartphone makers do not certify merchant hardware P2PE solutions."
    ],
    "memoryTip": "P2PE Ecosystem: **QSA (P2PE)** assesses the **P2PE Solution Provider** -> listed on PCI SSC website + **PIM** published -> **Merchant** follows PIM & enjoys **SAQ P2PE** scope reduction!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 658
  },
  {
    "id": 147,
    "question": "Which transactions and environments fall under the **PCI PIN Security Requirements**—and what is an important scope boundary regarding PIN entry?",
    "options": [
      "PCI PIN certifies anti-phishing DMARC records on corporate Microsoft Exchange mail servers.",
      "PCI PIN governs employee twelve-character Windows Active Directory login passwords inside corporate offices.",
      "PCI PIN applies only to card-not-present CVV2 codes typed onto e-commerce shopping websites.",
      "PCI PIN covers secure management, processing, and transmission of personal identification number (PIN) data during online and offline payment card transactions at ATMs and POS terminals, NOT merchant web-portal user login passwords."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "The PCI PIN Security Requirements govern acquiring institutions, processors, switches, and Key Injection Facilities (KIFs) managing cardholder PIN encryption, key blocks, translation, and transmission across ATM and attended/unattended POS transactions (assessed by a Qualified PIN Assessor, or QPA)—completely distinct from workforce passwords (PCI DSS Req 8) or printed CVV2!",
    "tip": "PCI PIN Standard (assessed by a **QPA**) = Cardholder ATM & POS PIN processing, PIN key blocks, and Key Injection Facilities (KIFs).",
    "v4_ref": "PCI PIN Security Requirements",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PCI PIN Security",
      "Scope of PCI PIN"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI PIN Security Requirements",
    "whyCorrect": "The PCI PIN Security Requirements govern acquiring institutions, processors, switches, and Key Injection Facilities (KIFs) managing cardholder PIN encryption, key blocks, translation, and transmission across ATM and attended/unattended POS transactions (assessed by a Qualified PIN Assessor, or QPA)—completely distinct from workforce passwords (PCI DSS Req 8) or printed CVV2!",
    "optionReasons": [
      "Anti-phishing controls belong to PCI DSS Requirement 5.4.1.",
      "Workforce and administrator passwords fall under PCI DSS Requirement 8, never PCI PIN.",
      "CVV2 is a printed card-not-present verification code, not a cardholder PIN.",
      "Correct: PCI PIN governs cryptographic management, key injection, and transmission of cardholder PINs across ATM and POS transactions."
    ],
    "memoryTip": "PCI PIN Standard (assessed by a **QPA**) = Cardholder ATM & POS PIN processing, PIN key blocks, and Key Injection Facilities (KIFs).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 659
  },
  {
    "id": 148,
    "question": "A retailer deployed standalone PTS-approved POI terminals three years ago while the model's PCI PTS approval was active. This month, that model's PCI PTS approval expiration date passed on the PCI SSC website (it was NOT revoked for a security flaw—its approval listing simply reached routine expiry). Does PCI DSS force the retailer to rip out all working terminals immediately overnight?",
    "options": [
      "No—PCI PTS approval expiry prohibits vendors/acquirers from selling/deploying NEW units for new deployments under brand rules.",
      "Yes, every PTS terminal becomes non-compliant at midnight on its PTS listing expiry date and must be powered off immediately.",
      "Yes, unless the retailer re-Flashes the terminal firmware using an unverified open-source operating system.",
      "No, because PCI PTS approvals never have expiration dates on the PCI SSC website."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Classic PCI SSC FAQ tested on PCIP exams! PCI PTS device approvals DO carry expiration dates guiding manufacturers and payment-brand new-purchase/sunset mandates. However, PCI DSS itself does not automatically declare an already-deployed merchant terminal non-compliant overnight merely because its PTS approval date expired—though merchants must follow their acquirer's/payment brands' terminal sunset deadlines (and any validated P2PE solution's device lifecycle rules)!",
    "tip": "Classic PCI SSC FAQ: Expired PTS listing ≠ instant PCI DSS audit failure on already-installed terminals—check payment brand / acquirer sunset policies (and P2PE PIM status)!",
    "v4_ref": "PCI PTS Device Expiry FAQ & PCI DSS Guidance",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "PTS Device Expiry Trap",
      "Merchant Existing Expired PTS"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI PTS Device Expiry FAQ & PCI DSS Guidance",
    "whyCorrect": "Classic PCI SSC FAQ tested on PCIP exams! PCI PTS device approvals DO carry expiration dates guiding manufacturers and payment-brand new-purchase/sunset mandates. However, PCI DSS itself does not automatically declare an already-deployed merchant terminal non-compliant overnight merely because its PTS approval date expired—though merchants must follow their acquirer's/payment brands' terminal sunset deadlines (and any validated P2PE solution's device lifecycle rules)!",
    "optionReasons": [
      "Correct: Per official PCI SSC FAQs, PTS approval expiry governs vendor sales/new deployments and brand sunset timelines rather than automatically failing an existing merchant's PCI DSS assessment overnight—always check acquirer/brand sunset dates!",
      "Routine PTS listing expiry does not automatically trigger instant midnight PCI DSS non-compliance for already-deployed merchant devices (unless mandated by a payment brand sunset rule or P2PE revocation).",
      "Flashing unauthorised firmware onto a PTS device destroys its cryptographic integrity and violates PCI rules.",
      "Every PCI PTS device approval on the PCI SSC website has a published expiration date."
    ],
    "memoryTip": "Classic PCI SSC FAQ: Expired PTS listing ≠ instant PCI DSS audit failure on already-installed terminals—check payment brand / acquirer sunset policies (and P2PE PIM status)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 660
  },
  {
    "id": 149,
    "question": "A security vendor emails a merchant claiming: 'Our next-generation Cloud Firewall and Endpoint Antivirus Agent are officially PCI DSS Certified and Listed by the PCI Security Standards Council!' How should a PCIP evaluate that claim?",
    "options": [
      "Accept it immediately and mark Requirements 1 and 5 In Place without further configuration checks.",
      "Verify whether the antivirus agent holds a Qualified PIN Assessor badge.",
      "Reject the claim — the PCI SSC never certifies or lists general firewalls, operating systems, SIEMs, or antivirus products.",
      "Forward the vendor brochure to the acquiring bank as a substitute for an AOC."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "Favourite PCIP exam trap! General infrastructure tools (firewalls, cloud providers, OSs, databases, SIEMs, WAFs, antivirus software) are NEVER 'PCI DSS certified' as products by the PCI SSC (though a cloud/managed *service provider* may have a PCI DSS AOC for its *hosted service*, hardware/software appliances like firewalls and AV are never certified by PCI SSC—compliance depends on how the entity configures and operates them!).",
    "tip": "Huge Exam Trap: There is NO such thing as a 'PCI SSC–certified firewall, OS, SIEM, or antivirus'! PCI SSC only lists payment-specific devices/solutions (PTS, P2PE, SSF, MPoC, 3DS).",
    "v4_ref": "PCI SSC Programs Overview",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "What PCI SSC Does NOT Certify",
      "Firewalls & Antivirus Trap"
    ],
    "studyGroups": [
      "PCI Fundamentals",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC Programs Overview",
    "whyCorrect": "Favourite PCIP exam trap! General infrastructure tools (firewalls, cloud providers, OSs, databases, SIEMs, WAFs, antivirus software) are NEVER 'PCI DSS certified' as products by the PCI SSC (though a cloud/managed *service provider* may have a PCI DSS AOC for its *hosted service*, hardware/software appliances like firewalls and AV are never certified by PCI SSC—compliance depends on how the entity configures and operates them!).",
    "optionReasons": [
      "No product purchase ever makes a requirement automatically In Place without proper configuration, patching, and review.",
      "QPAs are human PIN assessors, not antivirus software badges.",
      "Correct: PCI SSC never certifies general firewalls, antivirus tools, WAFs, or OSs; only specific payment categories (PTS POI/HSM, P2PE, SSF payment apps, MPoC, 3DS) have PCI SSC product listings.",
      "Vendor marketing brochures never substitute for an AOC."
    ],
    "memoryTip": "Huge Exam Trap: There is NO such thing as a 'PCI SSC–certified firewall, OS, SIEM, or antivirus'! PCI SSC only lists payment-specific devices/solutions (PTS, P2PE, SSF, MPoC, 3DS).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 662
  },
  {
    "id": 150,
    "question": "In PCI PTS, PIN, and P2PE payment terminals, why is the 'DUKPT' (Derived Unique Key Per Transaction) key-management scheme so widely used?",
    "options": [
      "It reuses a single static master AES key across ten thousand retail stores so terminals never need key injection.",
      "It allows merchants to decrypt P2PE card numbers locally on store Windows PCs.",
      "It compresses 16-digit PANs into 4-digit store loyalty numbers without needing a token vault.",
      "It derives a brand-new, non-reversible cryptographic key for every single card transaction—so even if a single transaction key were ever compromised, neither past nor future transactions can be decrypted."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "Other PCI Standards (P2PE, PTS, SSF, PIN)",
    "explanation": "DUKPT (Derived Unique Key Per Transaction, defined in ANSI X9.24) injects an Initial PIN/Data Encryption Key (IPEK) inside a secure Key Injection Facility (KIF) derived from a Base Derivation Key (BDK) held only in the processor's HSM, allowing the terminal to generate a unique one-time key per swipe/tap with forward and backward secrecy!",
    "tip": "DUKPT = **Derived Unique Key Per Transaction** (every swipe/tap gets its own unique key inside the PTS terminal; only the external HSM holds the Base Derivation Key).",
    "v4_ref": "PCI PTS / P2PE / PIN Glossary (DUKPT)",
    "examCategory": "PCI Standard Overview",
    "secondaryTags": [
      "Other PCI Standards (P2PE, PTS, SSF, PIN)",
      "DUKPT",
      "Derived Unique Key Per Transaction"
    ],
    "studyGroups": [
      "PCI Fundamentals"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI PTS / P2PE / PIN Glossary (DUKPT)",
    "whyCorrect": "DUKPT (Derived Unique Key Per Transaction, defined in ANSI X9.24) injects an Initial PIN/Data Encryption Key (IPEK) inside a secure Key Injection Facility (KIF) derived from a Base Derivation Key (BDK) held only in the processor's HSM, allowing the terminal to generate a unique one-time key per swipe/tap with forward and backward secrecy!",
    "optionReasons": [
      "Sharing one static symmetric key across thousands of terminals would cause catastrophic fleet-wide compromise if one terminal were breached.",
      "In P2PE, merchants NEVER hold the BDK or decrypt card data locally.",
      "DUKPT is a symmetric transaction key-derivation scheme, not tokenisation.",
      "Correct: DUKPT generates a unique cryptographic key for every single transaction so compromising one key cannot expose past, future, or other terminals' transactions."
    ],
    "memoryTip": "DUKPT = **Derived Unique Key Per Transaction** (every swipe/tap gets its own unique key inside the PTS terminal; only the external HSM holds the Base Derivation Key).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 663
  },
  {
    "id": 151,
    "question": "PCI DSS v4.0/v4.0.1 introduced a crucial fifth assessment finding in the Report on Compliance (ROC): **'In Place with Remediation'** (alongside *In Place*, *Not Applicable*, *Not Tested*, and *Not in Place*). When does a QSA select 'In Place with Remediation'?",
    "options": [
      "When a control is still broken at the end of the audit, but the CFO promises to fix it within six months after signing a Compliant AOC.",
      "When a requirement was NOT in place at an earlier point during the assessment, AND before the ROC is finalised the entity fully fixed the control, addressed why it failed, and implemented BAU improvements preventing recurrence.",
      "Whenever an organisation uses an Appendix C Compensating Control for a legacy mainframe constraint.",
      "Whenever an organisation uses the Customised Approach under Appendix D and E."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Major PCI DSS v4.0.1 Reporting Fundamentals addition! Previously in v3.2.1, if a control lapsed briefly and was fixed before ROC sign-off, assessors simply marked 'In Place', hiding BAU breakdowns. In v4.0.1, **'In Place with Remediation'** transparently records items that failed at some point during the assessment window, PROVIDED the entity fully remediated the control, fixed the root-cause process gap, and demonstrated ongoing effectiveness BEFORE the assessment concludes (allowing a Compliant AOC while giving brands/acquirers visibility into BAU maturity!). If it is STILL unfixed at assessment end, it MUST be marked **'Not in Place'**!",
    "tip": "Know the 5 v4.0.1 ROC Findings: **In Place**, **In Place with Remediation** (was broken, 100% fixed + root-cause BAU fixed BEFORE ROC sign-off!), **Not Applicable**, **Not Tested**, **Not in Place**!",
    "v4_ref": "PCI DSS v4.0.1 ROC Template Instructions (Assessment Findings)",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "In Place with Remediation",
      "New v4.0 ROC Finding"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 ROC Template Instructions (Assessment Findings)",
    "whyCorrect": "Major PCI DSS v4.0.1 Reporting Fundamentals addition! Previously in v3.2.1, if a control lapsed briefly and was fixed before ROC sign-off, assessors simply marked 'In Place', hiding BAU breakdowns. In v4.0.1, **'In Place with Remediation'** transparently records items that failed at some point during the assessment window, PROVIDED the entity fully remediated the control, fixed the root-cause process gap, and demonstrated ongoing effectiveness BEFORE the assessment concludes (allowing a Compliant AOC while giving brands/acquirers visibility into BAU maturity!). If it is STILL unfixed at assessment end, it MUST be marked **'Not in Place'**!",
    "optionReasons": [
      "Future promises for unfixed controls must ALWAYS be marked 'Not in Place' (Non-Compliant AOC with Part 4 Action Plan), never 'In Place with Remediation'!",
      "Correct: 'In Place with Remediation' is used when a gap found during the assessment was completely remediated—including root-cause BAU process fixes and assessor verification—prior to finalising the ROC.",
      "Compensating controls are documented under 'In Place' with the Compensating Control checkbox/Appendix C worksheet.",
      "Customised Approach controls are marked 'In Place' with the Customised Approach indicator/Appendix E documentation."
    ],
    "memoryTip": "Know the 5 v4.0.1 ROC Findings: **In Place**, **In Place with Remediation** (was broken, 100% fixed + root-cause BAU fixed BEFORE ROC sign-off!), **Not Applicable**, **Not Tested**, **Not in Place**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 669
  },
  {
    "id": 152,
    "question": "In a PCI DSS v4.0.1 Report on Compliance (ROC), what is the critical difference between marking a requirement **'Not Applicable'** versus marking it **'Not Tested'**?",
    "options": [
      "They are interchangeable synonyms that both allow signing a 'Compliant' full-assessment AOC.",
      "'Not Tested' is used whenever the QSA runs out of travel budget on Friday afternoon and still signs a full 'Compliant' AOC.",
      "'Not Applicable' means the underlying technology/process genuinely does not exist in scope, whereas 'Not Tested' means an applicable requirement was deliberately excluded.",
      "'Not Applicable' is restricted solely to SAQs, while 'Not Tested' is used for paperless digital environments in ROCs."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Classic Reporting Fundamentals exam trap! **Not Applicable (N/A)** means the requirement cannot apply (e.g. no wireless exists and 11.2.1 confirmed it, or no custom code exists for 6.2) and is verified by the assessor—compatible with a full **Compliant** AOC. **Not Tested** means the requirement might apply, but was excluded from assessment scope (e.g. a modular/partial service-provider assessment of only physical hosting)—a ROC containing *any* 'Not Tested' finding can NEVER attest full entity-wide PCI DSS 'Compliant' status without marking Partial Assessment!",
    "tip": "'Not Applicable' = technology/data truly doesn't exist (verified -> Full Compliant AOC possible). 'Not Tested' = excluded in a Partial Assessment ONLY (NEVER yields a full unrestricted Compliant AOC!).",
    "v4_ref": "PCI DSS v4.0.1 ROC Template Instructions ('Not Tested' vs 'Not Applicable')",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Not Tested vs Not Applicable",
      "Partial Assessment Trap"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 ROC Template Instructions ('Not Tested' vs 'Not Applicable')",
    "whyCorrect": "Classic Reporting Fundamentals exam trap! **Not Applicable (N/A)** means the requirement cannot apply (e.g. no wireless exists and 11.2.1 confirmed it, or no custom code exists for 6.2) and is verified by the assessor—compatible with a full **Compliant** AOC. **Not Tested** means the requirement might apply, but was excluded from assessment scope (e.g. a modular/partial service-provider assessment of only physical hosting)—a ROC containing *any* 'Not Tested' finding can NEVER attest full entity-wide PCI DSS 'Compliant' status without marking Partial Assessment!",
    "optionReasons": [
      "They are fundamentally different: 'Not Applicable' permits a full Compliant AOC, whereas 'Not Tested' applies only to Partial Assessments.",
      "Assessors may never skip applicable requirements in a full PCI DSS assessment due to time or budget.",
      "Correct: 'Not Applicable' reflects verified absence of the subject technology/activity, whereas 'Not Tested' indicates excluded scope in a Partial Assessment and cannot yield an unrestricted full Compliant AOC.",
      "Both 'Not Applicable' and 'Not Tested' exist in the ROC template with strict distinct meanings."
    ],
    "memoryTip": "'Not Applicable' = technology/data truly doesn't exist (verified -> Full Compliant AOC possible). 'Not Tested' = excluded in a Partial Assessment ONLY (NEVER yields a full unrestricted Compliant AOC!).",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 670
  },
  {
    "id": 153,
    "question": "In Part 3 of the official PCI DSS v4.0.1 Attestation of Compliance (AOC), what are the three formal overall validation outcome checkboxes?",
    "options": [
      "Gold Compliant, Silver Developing, and Bronze Remediating.",
      "Pass (85%+), Marginal Pass (75%–84%), and Fail (<75%).",
      "Approved by PCI SSC, Conditionally Approved, and Revoked.",
      "Compliant, Non-Compliant, and Compliant with Legal Exception."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "PCI DSS compliance is NOT a percentage pass mark! Every applicable requirement must be satisfied (100%). On Part 3 of the v4.0.1 AOC, the exact three validation outcomes are: (1) **Compliant** (all requirements in place / N/A), (2) **Non-Compliant** (one or more requirements Not in Place, with Part 4 Action Plan), and (3) **Compliant with Legal Exception** (all requirements met except where an explicit statutory/legal prohibition prevents compliance, formally documented).",
    "tip": "3 AOC Part 3 Checkboxes: (1) **Compliant**, (2) **Non-Compliant**, (3) **Compliant with Legal Exception**. (Zero percentage grades—99% of requirements met = Non-Compliant!)",
    "v4_ref": "PCI DSS v4.0.1 Attestation of Compliance (Part 3: PCI DSS Validation)",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "AOC Compliance Statuses",
      "3 AOC Outcomes"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Attestation of Compliance (Part 3: PCI DSS Validation)",
    "whyCorrect": "PCI DSS compliance is NOT a percentage pass mark! Every applicable requirement must be satisfied (100%). On Part 3 of the v4.0.1 AOC, the exact three validation outcomes are: (1) **Compliant** (all requirements in place / N/A), (2) **Non-Compliant** (one or more requirements Not in Place, with Part 4 Action Plan), and (3) **Compliant with Legal Exception** (all requirements met except where an explicit statutory/legal prohibition prevents compliance, formally documented).",
    "optionReasons": [
      "There are no medal tiers in PCI DSS compliance.",
      "Unlike the PCIP exam, a PCI DSS assessment has no '75% or 85% pass mark'—missing even 1 applicable requirement = Non-Compliant!",
      "PCI SSC never approves or signs entity AOCs.",
      "Correct: The three Part 3 AOC validation outcomes are Compliant, Non-Compliant, and Compliant with Legal Exception."
    ],
    "memoryTip": "3 AOC Part 3 Checkboxes: (1) **Compliant**, (2) **Non-Compliant**, (3) **Compliant with Legal Exception**. (Zero percentage grades—99% of requirements met = Non-Compliant!)",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 671
  },
  {
    "id": 154,
    "question": "During an annual ROC assessment of 200 identically hardened Linux web servers managed by automated configuration management (Ansible), the QSA uses representative sampling. Which two strict rules govern PCI DSS assessment sampling?",
    "options": [
      "Sampling is permitted ONLY when standardized, centrally enforced Business-as-Usual processes keep the population homogeneous, AND the assessor must independently select a fresh representative sample every single year (greater than one.",
      "The QSA may reuse the exact same sample list of ten server hostnames every year for five years, and may also sample custom firewall rulesets that differ per store.",
      "The assessed merchant's IT director selects which servers the QSA is allowed to inspect so busy hosts are skipped.",
      "Sampling is permitted only during SAQ A self-assessments and strictly forbidden in QSA Reports on Compliance."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Under PCI DSS Sampling guidance: (1) Sampling is optional and allowed ONLY where standardized BAU configuration/management processes apply uniformly across a population (if controls are ad-hoc/manual per server, the assessor must test ALL items or a much larger sample); (2) The sample must be independently selected by the ASSESSOR (never hand-picked by the client!), represent all system types/OS versions/locations, exceed 1 where populations >1, and be newly selected every assessment year; and (3) Every PCI DSS requirement is still tested—you sample *system components/records*, NEVER skip *requirements*!",
    "tip": "3 Sampling Rules: (1) You can sample *components/events*, NEVER skip *requirements*; (2) Requires standardised BAU processes across the population; (3) Assessor picks a NEW sample every year!",
    "v4_ref": "PCI DSS v4.0.1 ROC Template Instructions (Sampling)",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Sampling Rules",
      "Annual Re-Selection & Sample Size"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 ROC Template Instructions (Sampling)",
    "whyCorrect": "Under PCI DSS Sampling guidance: (1) Sampling is optional and allowed ONLY where standardized BAU configuration/management processes apply uniformly across a population (if controls are ad-hoc/manual per server, the assessor must test ALL items or a much larger sample); (2) The sample must be independently selected by the ASSESSOR (never hand-picked by the client!), represent all system types/OS versions/locations, exceed 1 where populations >1, and be newly selected every assessment year; and (3) Every PCI DSS requirement is still tested—you sample *system components/records*, NEVER skip *requirements*!",
    "optionReasons": [
      "Correct: Representative sampling requires verified standardized BAU processes across the population and fresh, assessor-selected representative samples each year.",
      "Assessors must select a new sample every assessment and cannot treat heterogeneous manual configs as a uniform population.",
      "Letting the assessed entity cherry-pick the audit sample invalidates assessment objectivity.",
      "Sampling is extensively documented in the ROC Reporting Template Instructions for QSA/ISA assessments."
    ],
    "memoryTip": "3 Sampling Rules: (1) You can sample *components/events*, NEVER skip *requirements*; (2) Requires standardised BAU processes across the population; (3) Assessor picks a NEW sample every year!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 672
  },
  {
    "id": 155,
    "question": "While testing a representative sample of 15 retail store servers out of 150 identically managed stores, a QSA discovers that 2 of the 15 sampled servers are missing critical 45-day-old OS security patches (Req 6.3.3). Can the QSA simply swap those 2 servers out for 2 different clean servers and mark Req 6.3.3 'In Place'?",
    "options": [
      "Yes, as long as more than eighty-five percent of the sampled servers had patches installed on time.",
      "No — the entity must investigate root cause across all 150 servers, remediate every affected host and BAU gap, and re-verify.",
      "Yes, assessors are permitted up to three 'free sample re-draws' per requirement.",
      "No, the QSA must immediately report the merchant to law enforcement before completing testing."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "You can NEVER cherry-pick around a failed sample item! Because sampling relies on the assumption that a uniform BAU process governs the whole population, a failure in the sample proves the BAU process has a gap—requiring root-cause investigation and remediation across the broader population (not just patching the 2 sampled boxes!).",
    "tip": "Sample Failure Rule: Never swap out a failed sample box and never fix ONLY the 2 sampled boxes—you must fix the root-cause BAU gap across the whole population!",
    "v4_ref": "PCI DSS v4.0.1 ROC Template Instructions (Sampling)",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "Sampling Failure Rule",
      "Finding in a Sample"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 ROC Template Instructions (Sampling)",
    "whyCorrect": "You can NEVER cherry-pick around a failed sample item! Because sampling relies on the assumption that a uniform BAU process governs the whole population, a failure in the sample proves the BAU process has a gap—requiring root-cause investigation and remediation across the broader population (not just patching the 2 sampled boxes!).",
    "optionReasons": [
      "There is no '85% sample pass rate' in PCI DSS; a sample failure invalidates assuming the rest of the population is compliant.",
      "Correct: A failure in a sample signals a BAU process breakdown requiring population-wide investigation/remediation and re-verification (leading to 'In Place with Remediation' if resolved before ROC completion, or 'Not in Place').",
      "Re-drawing samples to hide non-compliant systems is a severe QSA QA violation.",
      "Patching delays are compliance findings, not criminal police referrals."
    ],
    "memoryTip": "Sample Failure Rule: Never swap out a failed sample box and never fix ONLY the 2 sampled boxes—you must fix the root-cause BAU gap across the whole population!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 673
  },
  {
    "id": 156,
    "question": "Throughout PCI DSS v4.0.1 Testing Procedures in a Report on Compliance, every assessor verification step is structured around which three active evidence-gathering verbs?",
    "options": [
      "Estimate, Assume, and Attest.",
      "Penetrate, Exploit, and Quarantine.",
      "Examine, Observe, and Interview.",
      "Encrypt, Tokenise, and Truncate."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "PCI DSS testing procedures consistently combine three evidence methodologies—**Examine** (policies, configurations, diagrams, logs, scan reports), **Observe** (live system settings, physical server-room locks, operational activities), and **Interview** (responsible staff)—and relying solely on verbal staff statements without corroborating technical/documentary evidence when 'Examine/Observe' is specified is strictly insufficient!",
    "tip": "The 3 ROC Testing Verbs: **Examine** (configs/docs/logs) · **Observe** (live processes/systems/facilities) · **Interview** (staff)!",
    "v4_ref": "PCI DSS v4.0.1 Testing Procedures (Examine, Observe, Interview)",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "ROC Evidence Types",
      "Examine, Observe, Interview"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI DSS v4.0.1 Testing Procedures (Examine, Observe, Interview)",
    "whyCorrect": "PCI DSS testing procedures consistently combine three evidence methodologies—**Examine** (policies, configurations, diagrams, logs, scan reports), **Observe** (live system settings, physical server-room locks, operational activities), and **Interview** (responsible staff)—and relying solely on verbal staff statements without corroborating technical/documentary evidence when 'Examine/Observe' is specified is strictly insufficient!",
    "optionReasons": [
      "Assessors must never assume or estimate compliance without objective evidence.",
      "Those are attack/containment terms, not the three ROC testing methodologies.",
      "Correct: Examine, Observe, and Interview are the three official PCI DSS testing-procedure evidence methods.",
      "Those are Requirement 3.5.1 PAN-protection methods."
    ],
    "memoryTip": "The 3 ROC Testing Verbs: **Examine** (configs/docs/logs) · **Observe** (live processes/systems/facilities) · **Interview** (staff)!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 674
  },
  {
    "id": 157,
    "question": "How long must a Qualified Security Assessor (QSA) Company securely retain all assessment workpapers, evidence, notes, and final Reports on Compliance following completion of a PCI DSS assessment?",
    "options": [
      "At least 90 calendar days, matching the physical CCTV retention timeframe.",
      "Zero days; workpapers must be shredded the afternoon the AOC is signed to reduce data liability.",
      "At least 12 months total with 3 months immediately available, matching Requirement 10.5.1.",
      "At least 3 years (36 months), to support PCI SSC Quality Assurance audits or payment-brand inquiries."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "Don't confuse Requirement 10.5.1 (entity audit log retention = 12 months / 3 months online) or PCIP CPE proof retention (12 months) with **QSA Company assessment workpaper retention**, which is **at least 3 years** under the QSA Qualification Requirements!",
    "tip": "Retention Numbers Comparison: CCTV/Visitor logs = **3 months (90d)** · Entity audit logs = **12 months (3m immediate)** · PCIP CPE proof = **12 months** · QSA Assessment Workpapers = **3 years**!",
    "v4_ref": "PCI SSC QSA Qualification Requirements",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "QSA Workpaper Retention",
      "3-Year Rule"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Foundation",
    "pciReference": "PCI SSC QSA Qualification Requirements",
    "whyCorrect": "Don't confuse Requirement 10.5.1 (entity audit log retention = 12 months / 3 months online) or PCIP CPE proof retention (12 months) with **QSA Company assessment workpaper retention**, which is **at least 3 years** under the QSA Qualification Requirements!",
    "optionReasons": [
      "90 days is physical CCTV/visitor log retention (Req 9), not QSA workpaper retention.",
      "Destroying workpapers immediately violates the QSA Company Agreement and triggers QA sanctions.",
      "12 months / 3 months online is entity system audit-log retention (Req 10.5.1), whereas QSA workpapers are retained for 3 years.",
      "Correct: QSA Companies must securely retain all ROC evidence and assessment workpapers for a minimum of 3 years."
    ],
    "memoryTip": "Retention Numbers Comparison: CCTV/Visitor logs = **3 months (90d)** · Entity audit logs = **12 months (3m immediate)** · PCIP CPE proof = **12 months** · QSA Assessment Workpapers = **3 years**!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 675
  },
  {
    "id": 158,
    "question": "When a merchant performs its annual Requirement 12.8.4 compliance check on a cloud hosting Third-Party Service Provider (TPSP), which official document does the TPSP normally provide to prove its validated PCI DSS status and in-scope services (without exposing confidential internal IP tables and vulnerabilities)?",
    "options": [
      "Its signed Service Provider AOC (verifying Part 2 covered services, PCI DSS version, and date) plus a Req 12.8.5 responsibility matrix.",
      "Its full 500-page unredacted Report on Compliance containing internal firewall rules and network diagrams.",
      "A verbal phone assurance from the TPSP's regional account manager.",
      "The individual PCIP exam score report of the TPSP's helpdesk engineer."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "category": "SAQs & Assessment Validation",
    "explanation": "A full ROC contains sensitive internal security architecture details and is normally shared only with the entity's acquirer/payment brands. For customer due diligence under Requirement 12.8.4, TPSPs provide their signed **Service Provider AOC**—and a diligent PCIP always checks **AOC Part 2** to ensure the specific service consumed by the merchant was actually included in the TPSP's assessed scope (not a different product line!) and that the assessment is current within the past 12 months!",
    "tip": "When checking a TPSP's AOC (Req 12.8.4), don't just glance at the signature—check **AOC Part 2** to confirm the EXACT service you buy from them was actually in their assessed scope!",
    "v4_ref": "PCI DSS v4.0.1 Requirement 12.8.4 & Reporting Guidance",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "SAQs & Assessment Validation",
      "ROC vs AOC Sharing",
      "What Customers Receive from a TPSP"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "PCI DSS v4.0.1 Requirement 12.8.4 & Reporting Guidance",
    "whyCorrect": "A full ROC contains sensitive internal security architecture details and is normally shared only with the entity's acquirer/payment brands. For customer due diligence under Requirement 12.8.4, TPSPs provide their signed **Service Provider AOC**—and a diligent PCIP always checks **AOC Part 2** to ensure the specific service consumed by the merchant was actually included in the TPSP's assessed scope (not a different product line!) and that the assessment is current within the past 12 months!",
    "optionReasons": [
      "Correct: Customers verify a TPSP's signed Service Provider AOC (confirming Part 2 assessed services, date, and Part 3 compliance status) alongside the shared Responsibility Matrix.",
      "TPSPs rarely distribute unredacted 500-page ROCs to customers because ROCs expose confidential internal network details.",
      "Verbal sales assurances provide zero audit evidence under Requirement 12.8.4.",
      "An employee's PCIP badge never attests organisational compliance."
    ],
    "memoryTip": "When checking a TPSP's AOC (Req 12.8.4), don't just glance at the signature—check **AOC Part 2** to confirm the EXACT service you buy from them was actually in their assessed scope!",
    "reviewFlag": false,
    "reviewReason": "",
    "isOriginalPractice": true,
    "legacyId": 676
  },
  {
    "id": 159,
    "question": "If an entity operating as a Level 3 merchant suffers an account data compromise, how is their validation level affected?",
    "options": [
      "Their compliance validation requirements remain unchanged at Level 3 until the end of the calendar year.",
      "The merchant is automatically downgraded to Level 4 and must submit an updated Self-Assessment form.",
      "The merchant is permanently prohibited by payment brands from accepting credit and debit card payments.",
      "The merchant may be reclassified as a Level 1 entity by payment brands, requiring an on-site ROC audit."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "category": "PCI DSS Foundations & Roles",
    "explanation": "Under card brand operating rules, any merchant that suffers a data breach compromising cardholder data can be escalated to Level 1, requiring an annual on-site assessment and ROC conducted by a QSA.",
    "tip": "A breached merchant can be escalated to Level 1, requiring an annual on-site ROC assessment.",
    "v4_ref": "Payment Brand Operating Regulations",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "PCI DSS Foundations & Roles",
      "Merchant Levels",
      "Breach Escalation",
      "ROC & AOC"
    ],
    "studyGroups": [
      "Compliance Reporting",
      "Exam Scenarios"
    ],
    "isScenario": true,
    "difficulty": "Intermediate",
    "pciReference": "Payment Brand Operating Regulations / PCI DSS Validation Requirements",
    "whyCorrect": "When a merchant experiences an account data compromise, payment brands can reclassify the entity as a Level 1 merchant regardless of its transaction volume. As a Level 1 merchant, it is typically required to undergo an annual on-site assessment resulting in a Report on Compliance (ROC) conducted by a Qualified Security Assessor (QSA).",
    "optionReasons": [
      "A breached merchant cannot assume it will remain at Level 3; payment brands have authority to escalate its compliance level immediately following a compromise.",
      "Payment brands do not downgrade a breached merchant to a less stringent tier; an account data compromise triggers heightened, not reduced, validation scrutiny.",
      "An account data breach does not automatically result in a permanent ban from card acceptance, provided the merchant completes required remediation and validation.",
      "Correct: Under payment brand operating rules, a Level 3 merchant that suffers an account data compromise can be escalated to Level 1, requiring an annual on-site assessment and Report on Compliance (ROC) by a QSA."
    ],
    "memoryTip": "Any merchant that suffers an account data breach can be escalated straight to Level 1 and face an annual QSA ROC audit.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 282
  },
  {
    "id": 160,
    "question": "Under Appendix A3 (DESV), how often must designated entities perform penetration testing on segmentation controls?",
    "options": [
      "Annually and after any major network upgrade or corporate reorganization.",
      "Once every three years as part of an enterprise security maturity review.",
      "At least once every six months and following any change to segmentation.",
      "Monthly for external perimeters and quarterly for internal boundaries."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "category": "Scope & Segmentation",
    "explanation": "Requirement A3.3.1 mandates that designated entities test segmentation controls at least once every six months (semi-annually) and after any change to segmentation controls or methods.",
    "tip": "Under DESV, segmentation control penetration testing is required at least semi-annually (every 6 months).",
    "v4_ref": "PCI DSS Req A3.3.1",
    "examCategory": "Reporting Fundamentals",
    "secondaryTags": [
      "Scope & Segmentation",
      "DESV (Appendix A3)",
      "Penetration Testing"
    ],
    "studyGroups": [
      "Compliance Reporting"
    ],
    "isScenario": false,
    "difficulty": "Exam-Level",
    "pciReference": "PCI DSS v4.0.1 Appendix A3 (Req A3.3.1)",
    "whyCorrect": "PCI DSS v4.0.1 Requirement A3.3.1 requires designated entities to validate the effectiveness of network segmentation controls through penetration testing at least once every six months and after any change to segmentation controls or methods. This is twice as frequent as the standard annual segmentation testing required for non-DESV service providers.",
    "optionReasons": [
      "Annual segmentation penetration testing applies to standard service providers and merchants, whereas DESV entities must test more frequently.",
      "A three-year testing interval fails even standard annual PCI DSS penetration testing rules and violates DESV.",
      "Correct: Under Requirement A3.3.1, designated entities must perform penetration testing on segmentation controls at least every six months and after any change to segmentation.",
      "Monthly external perimeter testing and quarterly internal testing is not the DESV schedule for segmentation validation."
    ],
    "memoryTip": "Under DESV, segmentation penetration testing doubles in frequency—at least every 6 months and after any change.",
    "reviewFlag": false,
    "reviewReason": "",
    "legacyId": 269
  }
];
if (typeof window !== 'undefined') { window.PCIP_QUESTIONS = PCIP_QUESTIONS; }
