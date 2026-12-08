import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Calendar,
  ExternalLink,
  Landmark,
  Percent,
  Receipt,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FIRM_CONFIG,
  OFFICIAL_UTILITY_LINKS,
  STATUTORY_DUE_DATES,
} from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter } from './MotionPrimitives';

export type UtilityToolId =
  | 'tax-calculator'
  | 'emi-calculator'
  | 'gst-calculator'
  | 'due-dates'
  | 'important-links';

interface UtilitiesPageProps {
  activeTool: UtilityToolId;
  onSelectTool: (tool: UtilityToolId) => void;
  onNavigateHome: () => void;
  onBookConsultation: (service?: string) => void;
}

const UTILITY_TABS: { id: UtilityToolId; label: string; icon: typeof Calculator }[] = [
  { id: 'tax-calculator', label: 'Tax Calculator', icon: Calculator },
  { id: 'emi-calculator', label: 'EMI Calculator', icon: Landmark },
  { id: 'gst-calculator', label: 'GST Calculator', icon: Percent },
  { id: 'due-dates', label: 'Due Dates', icon: Calendar },
  { id: 'important-links', label: 'Official Links', icon: ExternalLink },
];

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));

function computeNewRegimeTax(taxableIncome: number): {
  slabTax: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
} {
  if (taxableIncome <= 0) {
    return { slabTax: 0, rebate: 0, surcharge: 0, cess: 0, totalTax: 0 };
  }

  // Revised New Tax Regime Slabs (FY 2025-26 & FY 2026-27 u/s 115BAC)
  const slabs: [number, number][] = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];

  let prevLimit = 0;
  let slabTax = 0;
  for (const [limit, rate] of slabs) {
    if (taxableIncome > prevLimit) {
      const taxableInSlab = Math.min(taxableIncome, limit) - prevLimit;
      slabTax += taxableInSlab * rate;
      prevLimit = limit;
    }
  }

  // Section 87A Rebate: Zero tax up to Rs. 12,00,000 taxable income (+ marginal relief just above 12L)
  let rebate = 0;
  let taxAfterRebate = slabTax;
  if (taxableIncome <= 1200000) {
    rebate = slabTax;
    taxAfterRebate = 0;
  } else {
    const excessIncome = taxableIncome - 1200000;
    if (slabTax > excessIncome) {
      rebate = slabTax - excessIncome;
      taxAfterRebate = excessIncome;
    }
  }

  let surchargeRate = 0;
  if (taxableIncome > 20000000) surchargeRate = 0.25;
  else if (taxableIncome > 10000000) surchargeRate = 0.15;
  else if (taxableIncome > 5000000) surchargeRate = 0.1;

  const surcharge = taxAfterRebate * surchargeRate;
  const cess = (taxAfterRebate + surcharge) * 0.04;
  return {
    slabTax,
    rebate,
    surcharge,
    cess,
    totalTax: taxAfterRebate + surcharge + cess,
  };
}

function computeOldRegimeTax(
  taxableIncome: number,
  ageGroup: 'below60' | '60to80' | 'above80'
): {
  slabTax: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
} {
  if (taxableIncome <= 0) {
    return { slabTax: 0, rebate: 0, surcharge: 0, cess: 0, totalTax: 0 };
  }

  const exemptionLimit =
    ageGroup === 'above80' ? 500000 : ageGroup === '60to80' ? 300000 : 250000;

  let slabTax = 0;
  if (taxableIncome > exemptionLimit) {
    if (ageGroup !== 'above80') {
      const fiveSlab = Math.min(taxableIncome, 500000) - exemptionLimit;
      if (fiveSlab > 0) slabTax += fiveSlab * 0.05;
    }
    if (taxableIncome > 500000) {
      const twentySlab = Math.min(taxableIncome, 1000000) - 500000;
      if (twentySlab > 0) slabTax += twentySlab * 0.2;
    }
    if (taxableIncome > 1000000) {
      slabTax += (taxableIncome - 1000000) * 0.3;
    }
  }

  const rebate = taxableIncome <= 500000 ? Math.min(slabTax, 12500) : 0;
  const taxAfterRebate = Math.max(0, slabTax - rebate);

  let surchargeRate = 0;
  if (taxableIncome > 50000000) surchargeRate = 0.37;
  else if (taxableIncome > 20000000) surchargeRate = 0.25;
  else if (taxableIncome > 10000000) surchargeRate = 0.15;
  else if (taxableIncome > 5000000) surchargeRate = 0.1;

  const surcharge = taxAfterRebate * surchargeRate;
  const cess = (taxAfterRebate + surcharge) * 0.04;
  return {
    slabTax,
    rebate,
    surcharge,
    cess,
    totalTax: taxAfterRebate + surcharge + cess,
  };
}

export function UtilitiesPage({
  activeTool,
  onSelectTool,
  onNavigateHome,
  onBookConsultation,
}: UtilitiesPageProps) {
  // 1. Income Tax Calculator State
  const [assessmentYear, setAssessmentYear] = useState<'FY 2025-26' | 'FY 2026-27'>('FY 2026-27');
  const [ageGroup, setAgeGroup] = useState<'below60' | '60to80' | 'above80'>('below60');
  const [isSalaried, setIsSalaried] = useState(true);
  const [grossIncome, setGrossIncome] = useState<number>(1500000);
  const [deduction80C, setDeduction80C] = useState<number>(150000);
  const [deduction80D, setDeduction80D] = useState<number>(25000);
  const [otherDeductions, setOtherDeductions] = useState<number>(50000);

  const taxComparison = useMemo(() => {
    const newStdDed = isSalaried ? 75000 : 0;
    const oldStdDed = isSalaried ? 50000 : 0;
    const oldChapterVIA = Math.min(150000, Math.max(0, deduction80C)) + Math.max(0, deduction80D) + Math.max(0, otherDeductions);

    const newTaxable = Math.max(0, grossIncome - newStdDed);
    const oldTaxable = Math.max(0, grossIncome - oldStdDed - oldChapterVIA);

    const newResult = computeNewRegimeTax(newTaxable);
    const oldResult = computeOldRegimeTax(oldTaxable, ageGroup);

    const diff = oldResult.totalTax - newResult.totalTax;
    return {
      newStdDed,
      oldTotalDeductions: oldStdDed + oldChapterVIA,
      newTaxable,
      oldTaxable,
      newResult,
      oldResult,
      beneficial: diff >= 0 ? 'New Regime' : 'Old Regime',
      savings: Math.abs(diff),
    };
  }, [grossIncome, isSalaried, deduction80C, deduction80D, otherDeductions, ageGroup]);

  // 2. EMI Calculator State
  const [loanAmount, setLoanAmount] = useState<number>(2500000);
  const [interestRate, setInterestRate] = useState<number>(8.75);
  const [tenureYears, setTenureYears] = useState<number>(10);
  const [showAmortization, setShowAmortization] = useState<boolean>(false);

  const emiSummary = useMemo(() => {
    const principal = Math.max(0, loanAmount);
    const months = Math.max(1, Math.round(tenureYears * 12));
    const monthlyRate = Math.max(0, interestRate) / 12 / 100;

    let emi = 0;
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - principal);
    const principalPct = totalPayment > 0 ? (principal / totalPayment) * 100 : 100;

    // Yearly schedule
    const schedule: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let balance = principal;
    for (let y = 1; y <= tenureYears; y++) {
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;
      for (let m = 0; m < 12; m++) {
        if (balance <= 0.01) break;
        const intPart = balance * monthlyRate;
        const prinPart = Math.min(balance, emi - intPart);
        yearlyInterest += intPart;
        yearlyPrincipal += prinPart;
        balance = Math.max(0, balance - prinPart);
      }
      schedule.push({
        year: y,
        principalPaid: yearlyPrincipal,
        interestPaid: yearlyInterest,
        balance,
      });
    }

    return { emi, totalInterest, totalPayment, principalPct, schedule };
  }, [loanAmount, interestRate, tenureYears]);

  // 3. GST Calculator State
  const [gstAmount, setGstAmount] = useState<number>(100000);
  const [gstRate, setGstRate] = useState<5 | 12 | 18 | 28>(18);
  const [gstMode, setGstMode] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [supplyType, setSupplyType] = useState<'intra' | 'inter'>('intra');

  const gstBreakdown = useMemo(() => {
    const input = Math.max(0, gstAmount);
    let baseValue = 0;
    let totalGst = 0;
    let grossValue = 0;

    if (gstMode === 'exclusive') {
      baseValue = input;
      totalGst = (input * gstRate) / 100;
      grossValue = baseValue + totalGst;
    } else {
      grossValue = input;
      baseValue = input / (1 + gstRate / 100);
      totalGst = grossValue - baseValue;
    }

    return {
      baseValue,
      totalGst,
      cgst: supplyType === 'intra' ? totalGst / 2 : 0,
      sgst: supplyType === 'intra' ? totalGst / 2 : 0,
      igst: supplyType === 'inter' ? totalGst : 0,
      grossValue,
    };
  }, [gstAmount, gstRate, gstMode, supplyType]);

  // 4. Due Dates Filter State
  const [dueDateFilter, setDueDateFilter] = useState<'All' | 'Income Tax & TDS' | 'GST' | 'MCA / ROC'>('All');
  const filteredDueDates =
    dueDateFilter === 'All'
      ? STATUTORY_DUE_DATES
      : STATUTORY_DUE_DATES.filter((d) => d.domain === dueDateFilter);

  return (
    <motion.div
      key="utilities-hub"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      {/* Deep Institutional Navy Banner */}
      <section className="bg-gradient-to-br from-[#0F2B4C] via-[#133863] to-[#1B4D7E] text-white border-b border-[#1E4E7F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <HeroEnter>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Home</span>
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <span className="text-[#E6B865] font-semibold">Utilities</span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
              Client Resource Desk · {FIRM_CONFIG.firmName}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Tax, EMI &amp; Statutory Compliance Utilities
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mt-4">
              Interactive financial estimators, statutory filing calendars, and direct Indian regulatory portal links for quick business and personal reference.
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Utility Switcher Bar */}
      <div className="bg-[#EEF4FA] border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Utilities navigation" className="flex items-center gap-2 overflow-x-auto py-3">
            {UTILITY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTool === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTool(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-[#0F2B4C] text-white'
                      : 'text-[#0F2B4C] hover:bg-white hover:text-[#1B4D7E]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#E6B865]' : 'text-[#1B4D7E]'}`} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Tool Workspace */}
      <section className="bg-[#F4F7FB] py-12 lg:py-16 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {/* 1. INCOME TAX CALCULATOR */}
            {activeTool === 'tax-calculator' && (
              <motion.div
                key="tax-calculator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-6 bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8 space-y-5">
                  <div className="pb-4 border-b border-slate-100">
                    <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
                      Income Tax Estimator (New vs Old Regime)
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Compare estimated tax liability under Section 115BAC New Regime and Old Regime slabs.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="tax-fy" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                        Financial Year
                      </label>
                      <select
                        id="tax-fy"
                        value={assessmentYear}
                        onChange={(e) => setAssessmentYear(e.target.value as 'FY 2025-26' | 'FY 2026-27')}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded focus:outline-none focus:border-[#0F2B4C]"
                      >
                        <option value="FY 2026-27">FY 2026–27 (AY 2027–28)</option>
                        <option value="FY 2025-26">FY 2025–26 (AY 2026–27)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="tax-age" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                        Age Category (Old Regime)
                      </label>
                      <select
                        id="tax-age"
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value as 'below60' | '60to80' | 'above80')}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded focus:outline-none focus:border-[#0F2B4C]"
                      >
                        <option value="below60">Individual (Below 60 yrs)</option>
                        <option value="60to80">Senior Citizen (60–80 yrs)</option>
                        <option value="above80">Super Senior (80+ yrs)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gross-income" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                      Gross Annual Income (₹)
                    </label>
                    <input
                      id="gross-income"
                      type="number"
                      min={0}
                      step={25000}
                      value={grossIncome}
                      onChange={(e) => setGrossIncome(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums focus:outline-none focus:border-[#0F2B4C]"
                    />
                    <input
                      type="range"
                      min={300000}
                      max={6000000}
                      step={50000}
                      aria-label="Gross Annual Income Slider"
                      value={Math.min(6000000, grossIncome)}
                      onChange={(e) => setGrossIncome(Number(e.target.value))}
                      className="w-full mt-2 accent-[#0F2B4C]"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={isSalaried}
                      onChange={(e) => setIsSalaried(e.target.checked)}
                      className="w-4 h-4 accent-[#0F2B4C] rounded"
                    />
                    <span className="text-xs font-medium text-[#0F2B4C]">
                      Salaried / Pensioner (applies ₹75,000 Std. Deduction in New Regime; ₹50,000 in Old)
                    </span>
                  </label>

                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E]">
                      Deductions Applicable Under Old Regime
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="ded-80c" className="block text-xs font-medium text-slate-600 mb-1">
                          Sec 80C (Max ₹1.5L)
                        </label>
                        <input
                          id="ded-80c"
                          type="number"
                          min={0}
                          max={150000}
                          value={deduction80C}
                          onChange={(e) => setDeduction80C(Math.min(150000, Math.max(0, Number(e.target.value) || 0)))}
                          className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded tabular-nums"
                        />
                      </div>
                      <div>
                        <label htmlFor="ded-80d" className="block text-xs font-medium text-slate-600 mb-1">
                          Sec 80D (Health)
                        </label>
                        <input
                          id="ded-80d"
                          type="number"
                          min={0}
                          value={deduction80D}
                          onChange={(e) => setDeduction80D(Math.max(0, Number(e.target.value) || 0))}
                          className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded tabular-nums"
                        />
                      </div>
                      <div>
                        <label htmlFor="ded-other" className="block text-xs font-medium text-slate-600 mb-1">
                          HRA / 24(b) / NPS
                        </label>
                        <input
                          id="ded-other"
                          type="number"
                          min={0}
                          value={otherDeductions}
                          onChange={(e) => setOtherDeductions(Math.max(0, Number(e.target.value) || 0))}
                          className="w-full px-3 py-2 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded tabular-nums"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comparison Summary Panel */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-[#0F2B4C] text-white rounded-md p-6 sm:p-8 border border-[#1E4E7F]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-1">
                      Regime Comparison Summary ({assessmentYear})
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      {taxComparison.savings === 0
                        ? 'Both Regimes Yield Equal Tax'
                        : `${taxComparison.beneficial} Saves ${formatINR(taxComparison.savings)}`}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Includes Section 87A rebate rules (up to ₹12,00,000 taxable income under New Regime) plus applicable surcharge and 4% Health &amp; Education Cess.
                    </p>
                  </div>

                  <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-[#EEF4FA] border-b border-[#D8E2EE]">
                        <tr>
                          <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#0F2B4C]">
                            Tax Component
                          </th>
                          <th className="text-right px-5 py-3.5 text-xs font-semibold text-[#0F2B4C]">
                            New Regime
                          </th>
                          <th className="text-right px-5 py-3.5 text-xs font-semibold text-[#0F2B4C]">
                            Old Regime
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 tabular-nums">
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Gross Income</td>
                          <td className="px-5 py-3 text-right font-medium text-[#0F2B4C]">{formatINR(grossIncome)}</td>
                          <td className="px-5 py-3 text-right font-medium text-[#0F2B4C]">{formatINR(grossIncome)}</td>
                        </tr>
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Exemptions &amp; Deductions</td>
                          <td className="px-5 py-3 text-right text-slate-700">{formatINR(taxComparison.newStdDed)}</td>
                          <td className="px-5 py-3 text-right text-slate-700">{formatINR(taxComparison.oldTotalDeductions)}</td>
                        </tr>
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Net Taxable Income</td>
                          <td className="px-5 py-3 text-right font-semibold text-[#0F2B4C]">{formatINR(taxComparison.newTaxable)}</td>
                          <td className="px-5 py-3 text-right font-semibold text-[#0F2B4C]">{formatINR(taxComparison.oldTaxable)}</td>
                        </tr>
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Slab Tax (Before 87A)</td>
                          <td className="px-5 py-3 text-right text-slate-700">{formatINR(taxComparison.newResult.slabTax)}</td>
                          <td className="px-5 py-3 text-right text-slate-700">{formatINR(taxComparison.oldResult.slabTax)}</td>
                        </tr>
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Less: Rebate u/s 87A</td>
                          <td className="px-5 py-3 text-right text-emerald-700">− {formatINR(taxComparison.newResult.rebate)}</td>
                          <td className="px-5 py-3 text-right text-emerald-700">− {formatINR(taxComparison.oldResult.rebate)}</td>
                        </tr>
                        <tr>
                          <td className="px-5 py-3 text-slate-600">Surcharge + 4% Cess</td>
                          <td className="px-5 py-3 text-right text-slate-700">
                            {formatINR(taxComparison.newResult.surcharge + taxComparison.newResult.cess)}
                          </td>
                          <td className="px-5 py-3 text-right text-slate-700">
                            {formatINR(taxComparison.oldResult.surcharge + taxComparison.oldResult.cess)}
                          </td>
                        </tr>
                        <tr className="bg-[#F4F7FB]">
                          <td className="px-5 py-4 font-bold text-[#0F2B4C]">Total Estimated Tax</td>
                          <td className="px-5 py-4 text-right font-bold text-[#0F2B4C] text-base">
                            {formatINR(taxComparison.newResult.totalTax)}
                          </td>
                          <td className="px-5 py-4 text-right font-bold text-[#0F2B4C] text-base">
                            {formatINR(taxComparison.oldResult.totalTax)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#D8E2EE] rounded-md p-5">
                    <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                      Indicative estimator only. Capital gains, special-rate income, and business deductions require individual assessment.
                    </p>
                    <button
                      type="button"
                      onClick={() => onBookConsultation('Direct Tax & Assessment Support')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors whitespace-nowrap"
                    >
                      <span>Consult Tax Desk</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. EMI CALCULATOR */}
            {activeTool === 'emi-calculator' && (
              <motion.div
                key="emi-calculator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-6 bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8 space-y-6">
                  <div className="pb-4 border-b border-slate-100">
                    <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
                      Loan &amp; Term Finance EMI Calculator
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Compute monthly EMI, interest outflow, and annual principal repayment for business or housing loans.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#0F2B4C] mb-1.5">
                      <label htmlFor="emi-principal">Loan Amount (₹)</label>
                      <span className="tabular-nums text-[#1B4D7E]">{formatINR(loanAmount)}</span>
                    </div>
                    <input
                      id="emi-principal"
                      type="number"
                      min={50000}
                      step={50000}
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums"
                    />
                    <input
                      type="range"
                      min={100000}
                      max={50000000}
                      step={100000}
                      aria-label="Loan Amount Slider"
                      value={Math.min(50000000, loanAmount)}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full mt-2 accent-[#0F2B4C]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#0F2B4C] mb-1.5">
                      <label htmlFor="emi-rate">Annual Interest Rate (% p.a.)</label>
                      <span className="tabular-nums text-[#1B4D7E]">{interestRate.toFixed(2)}%</span>
                    </div>
                    <input
                      id="emi-rate"
                      type="number"
                      min={1}
                      max={30}
                      step={0.1}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums"
                    />
                    <input
                      type="range"
                      min={5}
                      max={20}
                      step={0.1}
                      aria-label="Interest Rate Slider"
                      value={Math.min(20, Math.max(5, interestRate))}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full mt-2 accent-[#0F2B4C]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#0F2B4C] mb-1.5">
                      <label htmlFor="emi-tenure">Loan Tenure (Years)</label>
                      <span className="tabular-nums text-[#1B4D7E]">{tenureYears} Years ({tenureYears * 12} months)</span>
                    </div>
                    <input
                      id="emi-tenure"
                      type="number"
                      min={1}
                      max={30}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Math.min(30, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums"
                    />
                    <input
                      type="range"
                      min={1}
                      max={30}
                      step={1}
                      aria-label="Loan Tenure Slider"
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full mt-2 accent-[#0F2B4C]"
                    />
                  </div>
                </div>

                {/* EMI Results */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-[#0F2B4C] text-white rounded-md p-6 sm:p-8 border border-[#1E4E7F]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-1">
                      Estimated Monthly Installment
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums mb-6">
                      {formatINR(emiSummary.emi)} <span className="text-sm font-normal text-slate-300">/ month</span>
                    </p>

                    {/* Principal vs Interest Ratio Bar */}
                    <div className="w-full h-3 bg-[#1B4D7E] rounded-full overflow-hidden flex mb-3">
                      <div
                        className="bg-[#E6B865] h-full"
                        style={{ width: `${emiSummary.principalPct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-300 tabular-nums">
                      <span>Principal ({emiSummary.principalPct.toFixed(1)}%)</span>
                      <span>Interest ({(100 - emiSummary.principalPct).toFixed(1)}%)</span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#D8E2EE] rounded-md divide-y divide-slate-100 tabular-nums text-sm">
                    <div className="px-6 py-4 flex justify-between">
                      <span className="text-slate-600">Principal Loan Amount</span>
                      <span className="font-semibold text-[#0F2B4C]">{formatINR(loanAmount)}</span>
                    </div>
                    <div className="px-6 py-4 flex justify-between">
                      <span className="text-slate-600">Total Interest Payable</span>
                      <span className="font-semibold text-[#C8963E]">{formatINR(emiSummary.totalInterest)}</span>
                    </div>
                    <div className="px-6 py-4 flex justify-between bg-[#F4F7FB]">
                      <span className="font-bold text-[#0F2B4C]">Total Repayment (Principal + Interest)</span>
                      <span className="font-bold text-[#0F2B4C]">{formatINR(emiSummary.totalPayment)}</span>
                    </div>
                  </div>

                  {/* Expandable Year-by-Year Amortization */}
                  <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowAmortization((prev) => !prev)}
                      className="w-full px-6 py-4 flex items-center justify-between text-sm font-semibold text-[#0F2B4C] hover:bg-[#F4F7FB] transition-colors"
                    >
                      <span>Year-by-Year Repayment Schedule</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C8963E] transition-transform ${showAmortization ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {showAmortization && (
                      <div className="border-t border-[#D8E2EE] max-h-72 overflow-y-auto">
                        <table className="w-full text-xs">
                          <thead className="bg-[#EEF4FA] sticky top-0 border-b border-[#D8E2EE]">
                            <tr>
                              <th className="text-left px-4 py-2.5 font-semibold text-[#0F2B4C]">Year</th>
                              <th className="text-right px-4 py-2.5 font-semibold text-[#0F2B4C]">Principal</th>
                              <th className="text-right px-4 py-2.5 font-semibold text-[#0F2B4C]">Interest</th>
                              <th className="text-right px-4 py-2.5 font-semibold text-[#0F2B4C]">Closing Balance</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 tabular-nums">
                            {emiSummary.schedule.map((row) => (
                              <tr key={row.year}>
                                <td className="px-4 py-2.5 font-medium text-[#0F2B4C]">Year {row.year}</td>
                                <td className="px-4 py-2.5 text-right text-slate-700">{formatINR(row.principalPaid)}</td>
                                <td className="px-4 py-2.5 text-right text-slate-700">{formatINR(row.interestPaid)}</td>
                                <td className="px-4 py-2.5 text-right font-medium text-[#0F2B4C]">{formatINR(row.balance)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. GST CALCULATOR */}
            {activeTool === 'gst-calculator' && (
              <motion.div
                key="gst-calculator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-6 bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8 space-y-6">
                  <div className="pb-4 border-b border-slate-100">
                    <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
                      GST Invoice &amp; Tax Rate Calculator
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Compute Exclusive or Inclusive GST across CGST + SGST (Intra-State) or IGST (Inter-State).
                    </p>
                  </div>

                  <div>
                    <label htmlFor="gst-amount" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                      {gstMode === 'exclusive' ? 'Net Taxable Amount (₹)' : 'Total Invoice / MRP Amount (₹)'}
                    </label>
                    <input
                      id="gst-amount"
                      type="number"
                      min={0}
                      step={500}
                      value={gstAmount}
                      onChange={(e) => setGstAmount(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#0F2B4C] mb-2">
                      GST Rate Slab
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {([5, 12, 18, 28] as const).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setGstRate(rate)}
                          className={`py-2.5 text-sm font-semibold rounded border transition-colors tabular-nums ${
                            gstRate === rate
                              ? 'bg-[#0F2B4C] text-white border-[#0F2B4C]'
                              : 'bg-[#F4F7FB] text-[#0F2B4C] border-[#D8E2EE] hover:border-[#1B4D7E]'
                          }`}
                        >
                          {rate}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-xs font-semibold text-[#0F2B4C] mb-2">
                        Calculation Mode
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setGstMode('exclusive')}
                          className={`py-2 px-3 text-xs font-semibold rounded border transition-colors ${
                            gstMode === 'exclusive'
                              ? 'bg-[#0F2B4C] text-white border-[#0F2B4C]'
                              : 'bg-[#F4F7FB] text-[#0F2B4C] border-[#D8E2EE]'
                          }`}
                        >
                          Add GST (+)
                        </button>
                        <button
                          type="button"
                          onClick={() => setGstMode('inclusive')}
                          className={`py-2 px-3 text-xs font-semibold rounded border transition-colors ${
                            gstMode === 'inclusive'
                              ? 'bg-[#0F2B4C] text-white border-[#0F2B4C]'
                              : 'bg-[#F4F7FB] text-[#0F2B4C] border-[#D8E2EE]'
                          }`}
                        >
                          Inclusive (−)
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0F2B4C] mb-2">
                        Supply Jurisdiction
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSupplyType('intra')}
                          className={`py-2 px-3 text-xs font-semibold rounded border transition-colors ${
                            supplyType === 'intra'
                              ? 'bg-[#0F2B4C] text-white border-[#0F2B4C]'
                              : 'bg-[#F4F7FB] text-[#0F2B4C] border-[#D8E2EE]'
                          }`}
                        >
                          CGST + SGST
                        </button>
                        <button
                          type="button"
                          onClick={() => setSupplyType('inter')}
                          className={`py-2 px-3 text-xs font-semibold rounded border transition-colors ${
                            supplyType === 'inter'
                              ? 'bg-[#0F2B4C] text-white border-[#0F2B4C]'
                              : 'bg-[#F4F7FB] text-[#0F2B4C] border-[#D8E2EE]'
                          }`}
                        >
                          IGST
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-[#0F2B4C] text-white rounded-md p-6 sm:p-8 border border-[#1E4E7F]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
                      <Receipt className="w-4 h-4" aria-hidden="true" />
                      <span>Invoice Tax Summary ({gstRate}% GST)</span>
                    </div>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                      {formatINR(gstBreakdown.grossValue)}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Total Invoice Value · GST Component: {formatINR(gstBreakdown.totalGst)}
                    </p>
                  </div>

                  <div className="bg-white border border-[#D8E2EE] rounded-md divide-y divide-slate-100 tabular-nums text-sm">
                    <div className="px-6 py-4 flex justify-between">
                      <span className="text-slate-600">Taxable Base Value</span>
                      <span className="font-semibold text-[#0F2B4C]">{formatINR(gstBreakdown.baseValue)}</span>
                    </div>
                    {supplyType === 'intra' ? (
                      <>
                        <div className="px-6 py-4 flex justify-between">
                          <span className="text-slate-600">CGST ({gstRate / 2}%)</span>
                          <span className="font-medium text-[#0F2B4C]">{formatINR(gstBreakdown.cgst)}</span>
                        </div>
                        <div className="px-6 py-4 flex justify-between">
                          <span className="text-slate-600">SGST ({gstRate / 2}%)</span>
                          <span className="font-medium text-[#0F2B4C]">{formatINR(gstBreakdown.sgst)}</span>
                        </div>
                      </>
                    ) : (
                      <div className="px-6 py-4 flex justify-between">
                        <span className="text-slate-600">IGST ({gstRate}%)</span>
                        <span className="font-medium text-[#0F2B4C]">{formatINR(gstBreakdown.igst)}</span>
                      </div>
                    )}
                    <div className="px-6 py-4 flex justify-between bg-[#F4F7FB]">
                      <span className="font-bold text-[#0F2B4C]">Total Gross Value</span>
                      <span className="font-bold text-[#0F2B4C]">{formatINR(gstBreakdown.grossValue)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. STATUTORY DUE DATES CALENDAR */}
            {activeTool === 'due-dates' && (
              <motion.div
                key="due-dates"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
                      Statutory Compliance Due Dates Calendar
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Standard filing milestones across Income Tax, TDS, GST, and MCA / ROC frameworks.
                    </p>
                  </div>

                  <div className="inline-flex flex-wrap gap-1 p-1 bg-white border border-[#D8E2EE] rounded-md self-start">
                    {(['All', 'Income Tax & TDS', 'GST', 'MCA / ROC'] as const).map((domain) => (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => setDueDateFilter(domain)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                          dueDateFilter === domain
                            ? 'bg-[#0F2B4C] text-white'
                            : 'text-[#0F2B4C] hover:bg-[#EEF4FA]'
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-[#D8E2EE] rounded-md overflow-x-auto">
                  <table className="w-full text-sm min-w-[720px]">
                    <thead className="bg-[#0F2B4C] text-white">
                      <tr>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold">Domain</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold">Statutory Compliance</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold">Form / Challan</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold">Standard Due Date</th>
                        <th className="text-left px-5 py-3.5 text-xs font-semibold">Applicability</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredDueDates.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F4F7FB] transition-colors">
                          <td className="px-5 py-3.5 text-xs font-semibold text-[#1B4D7E] whitespace-nowrap">
                            {item.domain}
                          </td>
                          <td className="px-5 py-3.5 font-semibold text-[#0F2B4C]">
                            {item.compliance}
                          </td>
                          <td className="px-5 py-3.5 text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                            {item.form}
                          </td>
                          <td className="px-5 py-3.5 text-xs font-semibold text-[#C8963E] tabular-nums">
                            {item.dueDate}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-600">
                            {item.applicability}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* 5. IMPORTANT OFFICIAL PORTALS & RATES */}
            {activeTool === 'important-links' && (
              <motion.div
                key="important-links"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
                    Official Indian Tax, PAN, GST &amp; Regulatory Portals
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Verified government and statutory portals for e-filing, PAN application, PAN-Aadhaar linkage, GST, MCA, and RBI reference rates.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {OFFICIAL_UTILITY_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-[#D8E2EE] rounded-md p-6 hover:border-[#1B4D7E] hover:shadow-sm transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
                          <span className="text-xs font-semibold text-[#1B4D7E]">
                            {link.category}
                          </span>
                          <span className="text-xs text-slate-400 tabular-nums">
                            {link.portalName}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#0F2B4C] group-hover:text-[#1B4D7E] mb-2">
                          {link.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {link.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2B4C] group-hover:text-[#C8963E]">
                        <span>Open Official Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </motion.div>
  );
}
