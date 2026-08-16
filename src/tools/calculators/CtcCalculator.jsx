import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

// Simplified estimate using new-regime slabs, FY 2025-26 / AY 2026-27 — for a rough
// paycheck feel, not for payroll or filing. Real CTC structures vary a lot by employer.
const SLABS = [
  { upto: 400000, rate: 0 },
  { upto: 800000, rate: 5 },
  { upto: 1200000, rate: 10 },
  { upto: 1600000, rate: 15 },
  { upto: 2000000, rate: 20 },
  { upto: 2400000, rate: 25 },
  { upto: Infinity, rate: 30 },
]
const STANDARD_DEDUCTION = 75000
const REBATE_LIMIT = 1200000

function incomeTax(taxable) {
  let prev = 0
  let total = 0
  for (const { upto, rate } of SLABS) {
    if (taxable <= prev) break
    const cap = Math.min(taxable, upto)
    total += (cap - prev) * (rate / 100)
    prev = upto
  }
  const afterRebate = taxable <= REBATE_LIMIT ? 0 : total
  return afterRebate * 1.04 // + 4% health & education cess
}

export default function CtcCalculator() {
  const [ctc, setCtc] = useState(1200000)
  const [basicPct, setBasicPct] = useState(50)
  const [proTaxYearly, setProTaxYearly] = useState(2400)

  const result = useMemo(() => {
    const c = Number(ctc) || 0
    const basic = c * (Number(basicPct) / 100)
    const employerPF = basic * 0.12
    const employeePF = basic * 0.12
    const grossAnnual = Math.max(0, c - employerPF)
    const taxableIncome = Math.max(0, grossAnnual - STANDARD_DEDUCTION)
    const tax = incomeTax(taxableIncome)
    const proTax = Number(proTaxYearly) || 0
    const netAnnual = Math.max(0, grossAnnual - employeePF - proTax - tax)
    return { basic, employerPF, employeePF, grossAnnual, taxableIncome, tax, proTax, netAnnual, monthly: netAnnual / 12 }
  }, [ctc, basicPct, proTaxYearly])

  return (
    <div className="space-y-4">
      <Panel label="Estimate only">
        <p className="text-xs text-[var(--text-dim)]">
          Assumes Basic is a percentage of CTC, 12% employee + employer PF on Basic, new-regime
          income tax, and a flat professional tax. Actual payslips vary by employer and state.
        </p>
      </Panel>

      <Panel label="Annual CTC (₹)">
        <Input type="number" value={ctc} onChange={(e) => setCtc(e.target.value)} />
      </Panel>

      <Panel label={`Basic salary: ${basicPct}% of CTC`}>
        <input type="range" min={30} max={70} value={basicPct} onChange={(e) => setBasicPct(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
      </Panel>

      <Panel label="Professional tax (₹/year)">
        <Input type="number" value={proTaxYearly} onChange={(e) => setProTaxYearly(e.target.value)} className="w-40" />
      </Panel>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Readout label="Basic salary" value={`₹${result.basic.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Employer PF" value={`₹${result.employerPF.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Employee PF" value={`₹${result.employeePF.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Gross annual" value={`₹${result.grossAnnual.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Est. income tax" value={`₹${result.tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Net annual" value={`₹${result.netAnnual.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
      </div>

      <Panel label="Estimated monthly in-hand">
        <div className="font-display text-3xl text-[var(--signal)]">₹{result.monthly.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
      </Panel>
    </div>
  )
}
