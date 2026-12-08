export interface ServiceStage {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface PracticeArea {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  deliverables: string[];
  applicableTo: string[];
  statutoryFocus: string;
  engagementStages: ServiceStage[];
  faqs: ServiceFaq[];
}

export interface RegionalHub {
  id: 'bathinda' | 'delhi-ncr' | 'chandigarh';
  city: string;
  regionLabel: string;
  coverageSummary: string;
  keyIndustries: string[];
  practiceFocus: string;
  coordinationPhone: string;
}

export type InsightCategory = 'Income Tax' | 'GST' | 'Compliance';

export interface InsightArticle {
  id: string;
  category: InsightCategory;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  referenceCode: string;
  keyPoints: string[];
  bodyParagraphs: string[];
  actionChecklist: string[];
}

/**
 * Centralized firm configuration for cabansal.in.
 * Set `useCustomDomainEmail` to `true` once MX/DNS records for cabansal.in are active.
 */
const USE_CUSTOM_DOMAIN_EMAIL = false;

export const FIRM_CONFIG = {
  firmName: 'BANSAL B & CO.',
  subtitle: 'Chartered Accountants',
  domain: 'cabansal.in',
  principal: {
    name: 'CA Bhushpinder Bansal',
    designation: 'Proprietor & Principal Partner',
    qualification: 'Chartered Accountant (ICAI)',
    overview:
      'Leading BANSAL B & CO. with a focus on statutory rigour, direct and indirect tax representation, and structured financial governance for closely held enterprises, family-owned businesses, and growth-stage corporates across North India.',
  },
  phones: [
    { label: 'Primary Desk', display: '+91 62842 24772', href: 'tel:+916284224772' },
    { label: 'Advisory Desk', display: '+91 80105 88276', href: 'tel:+918010588276' },
  ],
  email: USE_CUSTOM_DOMAIN_EMAIL
    ? 'contact@cabansal.in'
    : 'audits.bansalbco@gmail.com',
  upcomingDomainEmail: 'contact@cabansal.in',
  hubsList: ['Bathinda', 'Delhi NCR', 'Chandigarh'] as const,
  cardAssetPath: '/assets/aistudio/image_3baf7d7f.png',
  icaiDisclaimer:
    'In accordance with the guidelines of the Institute of Chartered Accountants of India (ICAI), the contents of this website are strictly informational and are not intended as solicitation or advertisement of professional services.',
  officeHours: 'Monday – Saturday · 10:00 AM to 6:30 PM IST',
} as const;

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'audit-assurance',
    slug: 'audit-assurance',
    index: '01',
    title: 'Audit & Assurance',
    shortTitle: 'Audit & Assurance',
    summary:
      'Statutory audits, tax audits under Section 44AB, internal control reviews, and bank concurrent assignments conducted with structured working-paper discipline.',
    overview:
      'Our assurance practice approaches every engagement through risk-based audit planning, independent verification of financial assertions, and clear reporting to boards, proprietors, and audit committees in strict alignment with Standards on Auditing (SAs).',
    deliverables: [
      'Statutory Audits under the Companies Act, 2013 and applicable laws',
      'Income Tax Audits under Section 44AB (Forms 3CA/3CB & 3CD)',
      'Internal, Operational & Risk-Based Control Audits',
      'Bank Concurrent, Revenue & Stock Inspection Audits',
      'Certification under FEMA, GST, and Statutory Grant Frameworks',
    ],
    applicableTo: [
      'Private & Public Limited Companies',
      'LLPs & Partnership Firms',
      'Scheduled Commercial Banks & NBFCs',
      'Trusts, Societies & Section 8 Entities',
    ],
    statutoryFocus: 'Companies Act, 2013 · Income-tax Act, 1961 · ICAI Standards on Auditing',
    engagementStages: [
      {
        step: '01',
        title: 'Scoping & Risk Assessment',
        detail:
          'Review prior financial statements, accounting policies, internal controls, and statutory applicability to establish an audit plan.',
      },
      {
        step: '02',
        title: 'Substantive Testing & Reconciliations',
        detail:
          'Verify general ledgers, bank trails, GST/TDS filings, fixed assets, and third-party confirmations against supporting vouchers.',
      },
      {
        step: '03',
        title: 'Partner Review & Statutory Sign-Off',
        detail:
          'Partner-level review of working papers, Form 3CD/CARO disclosures, and issuance of independent audit reports with management notes.',
      },
    ],
    faqs: [
      {
        question: 'When is a Tax Audit under Section 44AB mandatory?',
        answer:
          'Tax audit applicability depends on business turnover, professional gross receipts, and presumptive taxation criteria under Section 44AB of the Income-tax Act, 1961. Our team reviews entity books prior to year-end to confirm exact thresholds and Form 3CD requirements.',
      },
      {
        question: 'Do you coordinate remote and on-site audit verification across hubs?',
        answer:
          'Yes. Field verification and physical inventory checks are coordinated across Bathinda, Delhi NCR, and Chandigarh while digital ledger reconciliations run centrally.',
      },
    ],
  },
  {
    id: 'direct-tax',
    slug: 'direct-tax',
    index: '02',
    title: 'Direct Tax & Assessment Support',
    shortTitle: 'Direct Tax & Litigation',
    summary:
      'End-to-end corporate and individual tax compliance, statutory filings, advance tax planning, and structured representation before assessment and appellate authorities.',
    overview:
      'Navigating faceless assessments and evolving direct tax provisions requires factual precision and timely documentation. We assist clients from routine return filings and TDS governance to drafting submissions for scrutiny notices and appellate proceedings.',
    deliverables: [
      'Corporate, Firm & Individual Income Tax Return Filings',
      'Faceless Assessment & Reassessment (Section 143(3) / 148) Submissions',
      'Appellate Representation Support before CIT(A) & ITAT',
      'Quarterly TDS / TCS Filings, Form 15CA/15CB & Lower Deduction Certificates',
      'Advance Tax Projections & Capital Gains Compliance Planning',
    ],
    applicableTo: [
      'Manufacturing & Trading Enterprises',
      'Resident & Non-Resident Individuals',
      'Closely Held Groups & Family Offices',
      'Professional Practices & Consultants',
    ],
    statutoryFocus: 'Income-tax Act, 1961 · Faceless Assessment Scheme · DTAA Compliance',
    engagementStages: [
      {
        step: '01',
        title: 'Tax Profile & AIS / 26AS Reconciliation',
        detail:
          'Cross-check books of account against Form 26AS, AIS, TIS, and prior-year carry-forward schedules before filing or notice response.',
      },
      {
        step: '02',
        title: 'Submission Drafting & Evidence Indexing',
        detail:
          'Compile structured factual replies, bank trail schedules, and judicial precedents mapped point-by-point to departmental queries.',
      },
      {
        step: '03',
        title: 'Portal Filing & Appellate Follow-Through',
        detail:
          'Upload verified annexures on the e-Proceedings portal, coordinate video hearings where required, and manage post-order rectifications.',
      },
    ],
    faqs: [
      {
        question: 'How do you handle faceless scrutiny notices under Section 142(1) or 143(2)?',
        answer:
          'We prepare an indexed digital paper-book matching audited financials, bank trails, and party confirmations directly to each query in the notice, ensuring concise and verifiable portal submissions.',
      },
      {
        question: 'Can you assist with Form 15CA/15CB certifications for foreign remittances?',
        answer:
          'Yes. We evaluate DTAA applicability, withholding obligations under Section 195, and issue Form 15CB certificates alongside Form 15CA coordination.',
      },
    ],
  },
  {
    id: 'gst-indirect-tax',
    slug: 'gst-indirect-tax',
    index: '03',
    title: 'GST & Indirect Taxes',
    shortTitle: 'GST & Indirect Tax',
    summary:
      'Multi-state GST registrations, monthly return reconciliations, input tax credit governance, annual GSTR-9/9C reviews, and departmental notice responses.',
    overview:
      'With real-time invoice matching and automated GST portal analytics, indirect tax compliance demands monthly discipline. We structure periodic GSTR-2B reconciliations, HSN classifications, and defend input tax credit positions with documentary audit trails.',
    deliverables: [
      'New GST Registrations, Amendments & Export LUT Filings',
      'Monthly & Quarterly Compliance (GSTR-1, GSTR-3B, CMP-08)',
      'GSTR-2B vs Books Input Tax Credit (ITC) Reconciliation',
      'Annual Return (GSTR-9) & Reconciliation Statement (GSTR-9C) Review',
      'Replies to DRC-01 / ASMT-10 Notices, Refund Claims & Advisory',
    ],
    applicableTo: [
      'Multi-State Traders & Distributors',
      'E-Commerce & D2C Businesses',
      'Exporters & Zero-Rated Service Providers',
      'Works Contractors & Real Estate Entities',
    ],
    statutoryFocus: 'CGST / SGST / IGST Acts · E-Invoicing & E-Way Bill Governance',
    engagementStages: [
      {
        step: '01',
        title: 'IMS & GSTR-2B Monthly Cut-Off',
        detail:
          'Reconcile purchase registers against supplier GSTR-1 filings and Invoice Management System (IMS) actions before monthly return filing.',
      },
      {
        step: '02',
        title: 'Liability, RCM & HSN Validation',
        detail:
          'Verify outward tax rates, Reverse Charge Mechanism liabilities, credit notes, and e-way bill consistency across GSTINs.',
      },
      {
        step: '03',
        title: 'Annual GSTR-9/9C & Notice Defence',
        detail:
          'Bridge annual audited financials with GST turnover and draft technical replies for ASMT-10, DRC-01, or refund scrutiny.',
      },
    ],
    faqs: [
      {
        question: 'How do you manage ITC mismatches flagged in ASMT-10 or DRC-01 notices?',
        answer:
          'We isolate invoice-level differences between books, GSTR-2B, and GSTR-3B, verify supplier filing compliance under Rule 37A, and compile documentary proof of receipt and payment.',
      },
      {
        question: 'Do you support businesses registered across multiple states?',
        answer:
          'Yes. We manage consolidated multi-GSTIN calendars across Punjab, Delhi NCR, Haryana, Chandigarh, and interstate branches.',
      },
    ],
  },
  {
    id: 'accounting-mis',
    slug: 'accounting-mis',
    index: '04',
    title: 'Accounting, Payroll & MIS',
    shortTitle: 'Accounting & Virtual CFO',
    summary:
      'Structured bookkeeping, Ind AS and AS financial statement compilation, periodic MIS packs, cash-flow tracking, and statutory payroll compliance.',
    overview:
      'Accurate financial records form the foundation for bank credit, investor due diligence, and statutory readiness. Our team maintains structured general ledgers, monthly closing calendars, and actionable management reports tailored to promoter decision-making.',
    deliverables: [
      'Monthly Bookkeeping, Ledger Scrutiny & Trial Balance Finalisation',
      'Schedule III Financial Statement Preparation (AS / Ind AS)',
      'Monthly MIS Dashboards, Margin Analysis & Cash-Flow Forecasting',
      'End-to-End Payroll Computation, TDS on Salary, PF & ESI Filings',
      'Fixed Asset Register (FAR) & Physical Inventory Reconciliation',
    ],
    applicableTo: [
      'Growing SMEs & MSMEs',
      'Startups & Technology Ventures',
      'Agri-Business & Cold-Chain Operators',
      'Subsidiaries Requiring Monthly Reporting',
    ],
    statutoryFocus: 'Schedule III · Accounting Standards (AS / Ind AS) · Labour Codes',
    engagementStages: [
      {
        step: '01',
        title: 'Chart of Accounts & Close Calendar',
        detail:
          'Standardise accounting heads, cost centres, and monthly voucher cut-offs aligned with statutory audit requirements.',
      },
      {
        step: '02',
        title: 'Monthly Book Closure & Payroll Run',
        detail:
          'Complete bank reconciliations, vendor ageing, payroll TDS/PF/ESI computations, and GST/TDS tie-outs every month.',
      },
      {
        step: '03',
        title: 'Executive MIS & Financial Reporting',
        detail:
          'Deliver monthly profitability, working-capital, and cash-flow packs alongside Schedule III year-end financial statements.',
      },
    ],
    faqs: [
      {
        question: 'Can you work with our existing accounting software such as Tally or Zoho Books?',
        answer:
          'Yes. Our teams work directly within TallyPrime, Zoho Books, Busy, and custom ERP exports to ensure zero disruption to daily billing.',
      },
      {
        question: 'What is included in a monthly MIS package?',
        answer:
          'Typical MIS packs cover monthly P&L vs budget, receivable/payable ageing, inventory turnover, bank-limit utilisation, and upcoming statutory cash-outflow schedules.',
      },
    ],
  },
  {
    id: 'regulatory-secretarial',
    slug: 'regulatory-secretarial',
    index: '05',
    title: 'Regulatory & Secretarial Support',
    shortTitle: 'Corporate & ROC',
    summary:
      'Entity incorporation, annual ROC/MCA filings, statutory registers, charge management, and MSME/Startup India registration compliance.',
    overview:
      'Timely corporate governance prevents avoidable additional fees and director disqualifications. We coordinate entity structuring, MCA annual filings, board documentation, and periodic regulatory updates across companies and LLPs.',
    deliverables: [
      'Incorporation of Private Limited Companies, LLPs & Section 8 Entities',
      'Annual ROC Filings (AOC-4, MGT-7, MGT-7A, Form 8 & Form 11)',
      'Director KYC (DIR-3 KYC), Appointments, Resignations & Share Transfers',
      'Creation & Satisfaction of Bank Charges (CHG-1 / CHG-4)',
      'Udyam MSME, DPIIT Startup India & IEC Registrations',
    ],
    applicableTo: [
      'New Founders & Entity Incorporations',
      'Private Companies & LLPs',
      'Borrowers Registering Bank Security',
      'Export-Import License Applicants',
    ],
    statutoryFocus: 'Companies Act, 2013 · LLP Act, 2008 · MCA V3 Portal Compliance',
    engagementStages: [
      {
        step: '01',
        title: 'Entity Structuring & Charter Drafting',
        detail:
          'Evaluate Private Limited, LLP, or Partnership structures and draft Memorandum, Articles, or LLP Agreements tailored to promoter terms.',
      },
      {
        step: '02',
        title: 'Event-Based & Annual MCA Filings',
        detail:
          'Prepare board minutes, AGM resolutions, share certificates, charge forms, and annual AOC-4 / MGT-7 / Form 8 submissions.',
      },
      {
        step: '03',
        title: 'Statutory Register & KYC Maintenance',
        detail:
          'Keep director KYC, DPT-3 disclosures, and statutory registers continuously reconciled with audited accounts.',
      },
    ],
    faqs: [
      {
        question: 'How long does Private Limited Company or LLP incorporation typically take?',
        answer:
          'Subject to MCA name approval and complete promoter KYC/DSC readiness, SPICe+ / FiLLiP filings are normally processed within 7 to 12 working days.',
      },
      {
        question: 'Do you assist with delayed ROC filings and charge registrations?',
        answer:
          'Yes. We audit historical MCA records, compute applicable additional fees, and regularise pending annual returns, DIR-3 KYC, or bank charge filings.',
      },
    ],
  },
  {
    id: 'advisory-structuring',
    slug: 'advisory-structuring',
    index: '06',
    title: 'Advisory & Structuring',
    shortTitle: 'Advisory & Structuring',
    summary:
      'Business entity structuring, CMA data and project reports for institutional credit, financial due diligence, and working-capital health assessments.',
    overview:
      'Critical financial transitions—expanding capacity, raising term loans, inducting partners, or reorganising family holdings—require clear financial modelling and regulatory foresight. We prepare bank-ready documentation and structured advisory notes.',
    deliverables: [
      'Project Reports & CMA Data Preparation for Bank Term & Working Capital Loans',
      'Entity Conversion & Capital Structuring Advisory (Proprietorship to LLP/Pvt Ltd)',
      'Financial & Tax Due Diligence for Acquisitions or Partner Induction',
      'Working Capital Cycle & Debt-Service Coverage Diagnostics',
      'Business Valuation Support & Succession Planning Frameworks',
    ],
    applicableTo: [
      'Expanding Industrial & Agro Units',
      'Businesses Seeking Institutional Credit',
      'Joint Ventures & Partner Buy-Ins',
      'Promoter Groups Planning Governance',
    ],
    statutoryFocus: 'Financial Modelling · Credit Appraisal Norms · Corporate Structuring',
    engagementStages: [
      {
        step: '01',
        title: 'Financial Diagnostics & Assumption Review',
        detail:
          'Analyse historical balance sheets, unit economics, capacity utilisation, and tax implications of proposed business changes.',
      },
      {
        step: '02',
        title: 'CMA / Project Modelling & Structuring',
        detail:
          'Build multi-year projected financial statements, DSCR/MPBF ratios, and regulatory roadmaps for lenders or stakeholders.',
      },
      {
        step: '03',
        title: 'Bank Appraisal & Implementation Support',
        detail:
          'Address credit-appraisal queries, coordinate due diligence data rooms, and execute structural transitions.',
      },
    ],
    faqs: [
      {
        question: 'Do you prepare CMA data and TEV/Project Reports for bank renewals and term loans?',
        answer:
          'Yes. We prepare comprehensive CMA data packages, projected cash flows, and sensitivity analyses aligned with scheduled commercial bank credit appraisal formats.',
      },
      {
        question: 'Can a proprietorship or partnership be converted into a Private Limited Company or LLP?',
        answer:
          'Yes. We evaluate capital gains neutrality under Section 47, GST transfer rules, and MCA conversion procedures before executing the transition.',
      },
    ],
  },
];

export const APPROACH_PILLARS = [
  {
    index: '01',
    title: 'Partner-Led Oversight',
    description:
      'Every audit, assessment submission, and advisory note undergoes direct review by CA Bhushpinder Bansal before release.',
  },
  {
    index: '02',
    title: 'Documentary Rigour',
    description:
      'Working papers, reconciliations, and statutory replies are structured to withstand departmental scrutiny and lender review.',
  },
  {
    index: '03',
    title: 'Statutory Timeliness',
    description:
      'Proactive compliance calendars across Income Tax, GST, TDS, and MCA prevent avoidable late fees and interest exposure.',
  },
  {
    index: '04',
    title: 'Client Confidentiality',
    description:
      'Strict adherence to ICAI ethical standards and disciplined handling of sensitive financial, commercial, and promoter records.',
  },
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'bathinda',
    city: 'Bathinda',
    regionLabel: 'Malwa Region & Southern Punjab',
    coverageSummary:
      'Serving established industrial enterprises, agro-processing units, cotton and grain traders, cold-storage operators, healthcare institutions, and family-owned businesses across Bathinda and neighbouring Malwa districts.',
    keyIndustries: [
      'Agro-Processing & Cotton Mills',
      'Wholesale Distribution & Trading',
      'Real Estate & Infrastructure',
      'Healthcare & Educational Trusts',
    ],
    practiceFocus:
      'Statutory & Tax Audits, CMA Credit Proposals, GST Reconciliation, and Income Tax Assessment Representation.',
    coordinationPhone: '+91 62842 24772',
  },
  {
    id: 'delhi-ncr',
    city: 'Delhi NCR',
    regionLabel: 'New Delhi · Gurugram · Noida',
    coverageSummary:
      'Supporting corporate entities, multi-state service providers, technology ventures, and trading groups across Delhi NCR with structured assurance, complex GST governance, and appellate coordination.',
    keyIndustries: [
      'Corporate & Multi-State Services',
      'E-Commerce & D2C Brands',
      'Startups & Technology Ventures',
      'Import-Export & Logistics',
    ],
    practiceFocus:
      'Virtual CFO & Schedule III Reporting, Multi-State GST Compliance, Appellate Briefings, and ROC Governance.',
    coordinationPhone: '+91 80105 88276',
  },
  {
    id: 'chandigarh',
    city: 'Chandigarh',
    regionLabel: 'Tricity · Mohali · Panchkula',
    coverageSummary:
      'Advising corporate groups, MSMEs, manufacturing plants across Baddi-Mohali-Panchkula corridors, and high-net-worth individuals requiring integrated direct tax, secretarial, and advisory oversight.',
    keyIndustries: [
      'Pharmaceuticals & Light Manufacturing',
      'IT & Knowledge Services (Mohali/IT Park)',
      'Hospitality & Retail Enterprises',
      'Promoter & Family Wealth Structuring',
    ],
    practiceFocus:
      'Internal & Management Audits, Entity Structuring, High-Value Tax Advisory, and Statutory Certifications.',
    coordinationPhone: '+91 62842 24772',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'it-43bh-msme-checklist',
    category: 'Income Tax',
    date: 'December 2026',
    readTime: '4 min read',
    referenceCode: 'IT-2026-04',
    title: 'Section 43B(h) Micro & Small Enterprise Payment Compliance Review',
    excerpt:
      'Practical year-end vendor ageing checks and Udyam verification protocols to prevent disallowance of trade payables under Section 43B(h).',
    keyPoints: [
      'Verify Udyam registration status (Micro or Small only; Medium enterprises are excluded from Section 43B(h)).',
      'Track credit periods strictly: maximum 15 days without written agreement, or up to 45 days with written agreement.',
      'Reconcile vendor balances before March 31 to ensure tax deductibility in the relevant financial year.',
    ],
    bodyParagraphs: [
      'Section 43B(h) of the Income-tax Act, 1961 links income tax deductibility directly to timely settlement of dues owed to registered Micro and Small enterprises. Unlike general trade creditors, unpaid balances exceeding the statutory timeline prescribed under Section 15 of the MSMED Act, 2006 are disallowed in the year of accrual and allowed only in the year of actual payment.',
      'For businesses with high vendor turnover across manufacturing, trading, and contracting, waiting until tax audit finalisation creates avoidable tax additions. A structured quarterly vendor master audit ensures Udyam certificates are verified at onboarding and payment schedules align with documented credit terms.',
    ],
    actionChecklist: [
      'Obtain and archive Udyam Registration Certificates from all active trade suppliers.',
      'Tag Micro and Small vendors separately from Medium or Trader classifications in the ERP/accounting ledger.',
      'Audit written supplier agreements to confirm credit terms do not exceed 45 days.',
      'Clear overdue Micro/Small invoices prior to March 31 to avoid disallowance under Clause 22/26 of Form 3CD.',
    ],
  },
  {
    id: 'gst-ims-2b-reconciliation',
    category: 'GST',
    date: 'November 2026',
    readTime: '5 min read',
    referenceCode: 'GST-2026-11',
    title: 'Monthly GSTR-2B & Invoice Management System (IMS) Reconciliation Discipline',
    excerpt:
      'Establishing a structured monthly cut-off workflow for accepting, rejecting, or keeping supplier invoices pending to protect eligible Input Tax Credit.',
    keyPoints: [
      'Review IMS dashboard actions prior to GSTR-2B generation on the 14th of every month.',
      'Cross-verify physical receipt of goods/services (Section 16(2)(b)) before accepting credit.',
      'Monitor Rule 37A compliance where suppliers have filed GSTR-1 but defaulted on GSTR-3B.',
    ],
    bodyParagraphs: [
      'Automated GST scrutiny notices (ASMT-10 and DRC-01A) frequently originate from mismatches between Input Tax Credit availed in GSTR-3B and credit auto-drafted in GSTR-2B. With the Invoice Management System (IMS), recipients have direct control over invoice acceptance, rejection, or retention before GSTR-2B crystallises.',
      'Treating IMS purely as a year-end exercise introduces reconciliation backlogs and credit-note reversal risks. Implementing a pre-14th monthly cut-off review between accounts payable teams and tax advisors establishes a clean, audit-ready ITC trail.',
    ],
    actionChecklist: [
      'Complete purchase register entry and supplier follow-ups by the 10th of the following month.',
      'Match supplier credit notes carefully—reversals must align with actual ITC availed.',
      'Track 180-day vendor payment timelines under Rule 37 to compute timely interest/reversals.',
      'Maintain e-way bill and transporter GR documentation for every high-value inward supply.',
    ],
  },
  {
    id: 'compliance-roc-annual-governance',
    category: 'Compliance',
    date: 'October 2026',
    readTime: '4 min read',
    referenceCode: 'MCA-2026-09',
    title: 'Annual MCA / ROC & Statutory Register Readiness for Private Companies & LLPs',
    excerpt:
      'Consolidating AGM timelines, AOC-4, MGT-7/7A, Form 8, DIR-3 KYC, and DPT-3 filings into an integrated corporate calendar.',
    keyPoints: [
      'Confirm DIR-3 KYC completion for all DIN holders before September 30 to avoid DIN deactivation.',
      'Align statutory audit signing dates with AGM notice periods and AOC-4 / MGT-7 filing windows.',
      'Review related-party transactions (RPTs) and unsecured loans for DPT-3 disclosure accuracy.',
    ],
    bodyParagraphs: [
      'Private limited companies and LLPs face per-day additional fee structures under the MCA V3 regime with no upper ceiling on delayed annual filings. Beyond statutory penalties, non-compliant MCA status can stall bank credit renewals, tender participation, and equity infusions.',
      'A unified compliance calendar links statutory audit sign-off with board minutes, AGM resolutions, AOC-4 financial statement filings, and MGT-7/7A annual returns—ensuring seamless consistency between tax audit disclosures and MCA records.',
    ],
    actionChecklist: [
      'Verify active Digital Signature Certificates (DSCs) of authorised directors well before due dates.',
      'Reconcile related-party loan balances in audited financials with Form DPT-3 disclosures.',
      'Update statutory registers (Members, Directors, Share Transfers, Charges) following every board event.',
      'Confirm LLP Form 11 (May 30) and Form 8 (October 30) filings independently of Income Tax deadlines.',
    ],
  },
  {
    id: 'it-faceless-assessment-documentation',
    category: 'Income Tax',
    date: 'October 2026',
    readTime: '6 min read',
    referenceCode: 'IT-2026-08',
    title: 'Preparing Documentary Submissions for Faceless Assessment Proceedings',
    excerpt:
      'Structuring chronological evidence bundles, bank trail reconciliations, and legal grounds for notices under Sections 142(1) and 143(2).',
    keyPoints: [
      'Address every specific query point-by-point with indexed annexures within portal file-size limits.',
      'Substantiate unsecured loans and share capital with identity, creditworthiness, and banking trail.',
      'Request video conferencing hearings under prescribed SOPs whenever complex facts require oral explanation.',
    ],
    bodyParagraphs: [
      'Under the Faceless Assessment framework, written clarity is decisive because the assessing unit relies entirely on the digital record uploaded to the e-Proceedings portal. Disorganised annexures or unlabelled bank statements frequently lead to avoidable additions in draft show-cause notices.',
      'Effective representation starts with building an indexed paper-book: a concise covering submission summarising facts, reconciled schedules matching audited financials, and numbered documentary exhibits mapped directly to each query in the notice.',
    ],
    actionChecklist: [
      'Audit notice timelines immediately upon receipt and plan adjournment requests only where genuinely required.',
      'Reconcile Form 26AS, AIS, and TIS figures against audited books prior to drafting replies.',
      'Attach signed party confirmations, PAN copies, and ITR acknowledgements for loan/creditor verifications.',
      'Preserve portal acknowledgement receipts and screenshots for every uploaded submission.',
    ],
  },
  {
    id: 'gst-annual-9-9c-audit-trail',
    category: 'GST',
    date: 'September 2026',
    readTime: '5 min read',
    referenceCode: 'GST-2026-07',
    title: 'GSTR-9 & GSTR-9C Annual Reconciliation: Key Pre-Filing Checks',
    excerpt:
      'Bridging turnover differences between audited financial statements and GST returns, Table 8A/8C ITC matching, and HSN summary validation.',
    keyPoints: [
      'Reconcile total turnover across GSTR-1, GSTR-3B, and audited Profit & Loss Account including other income.',
      'Separate prior-year adjustments claimed or reversed in the subsequent April–November window.',
      'Validate mandatory HSN-wise summary reporting for outward and inward supplies.',
    ],
    bodyParagraphs: [
      'GSTR-9 and GSTR-9C serve as the consolidated statutory bridge between a business’s audited books of account and its twelve monthly GST filings. Discrepancies in Table 5 (unbilled revenue, advances, credit notes) or Table 8 (ITC per GSTR-2B vs books) are prime triggers for post-filing scrutiny.',
      'Conducting a structured 12-month GSTR-1 vs GSTR-3B vs Books reconciliation before November ensures any inadvertent omissions or excess claims are quantified, disclosed, and settled cleanly via DRC-03 where applicable.',
    ],
    actionChecklist: [
      'Reconcile branch-wise / GSTIN-wise turnover with consolidated audited Schedule III revenue.',
      'Review exempt, nil-rated, and non-GST supplies (e.g., interest income, asset sales) for Table 5 reporting.',
      'Cross-check Reverse Charge Mechanism (RCM) liability paid vs eligible ITC claimed.',
      'Archive working sheets linking every GSTR-9C adjustment line item to underlying ledger accounts.',
    ],
  },
  {
    id: 'compliance-tds-quarterly-governance',
    category: 'Compliance',
    date: 'August 2026',
    readTime: '4 min read',
    referenceCode: 'TDS-2026-05',
    title: 'Quarterly TDS / TCS Governance & Preventing Section 40(a)(ia) Disallowances',
    excerpt:
      'Aligning expense booking cut-offs with Sections 194C, 194J, 194H, 194Q, and 206C(1H) to avoid interest, late fees, and audit qualifications.',
    keyPoints: [
      'Distinguish carefully between Section 194C (contracts) and Section 194J (professional/technical fees).',
      'Monitor threshold triggers under Section 194Q (purchase of goods exceeding ₹50 lakh per vendor).',
      'Verify Section 206AB specified-person status and valid PAN linkages to prevent 20% higher deduction rates.',
    ],
    bodyParagraphs: [
      'Tax Deduction at Source (TDS) defaults carry cascading consequences: 1% or 1.5% monthly interest under Section 201(1A), ₹200/day late filing fees under Section 234E, and a 30% expenditure disallowance under Section 40(a)(ia) on resident payments where tax was not deducted or deposited within due dates.',
      'Integrating TDS section mapping directly into monthly voucher scrutiny—particularly for year-end expense provisions—eliminates last-minute Form 26Q/27Q revisions and protects expense deductibility during tax audit.',
    ],
    actionChecklist: [
      'Deposit deducted TDS by the 7th of the following month (April 30 for March provisions).',
      'Check applicability of Section 194Q on high-value raw material and merchandise suppliers.',
      'Reconcile TRACES defaults dashboard quarterly and file correction statements promptly.',
      'Issue Form 16 / 16A certificates directly from TRACES within statutory deadlines.',
    ],
  },
];
