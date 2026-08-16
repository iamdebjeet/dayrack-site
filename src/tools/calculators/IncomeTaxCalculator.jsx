import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

// New tax regime slabs, FY 2025-26 / AY 2026-27 (as per Budget 2025).
// Hardcoded — verify against the latest CBDT notification before relying on this.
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
const REBATE_LIMIT = 1200000 // Sec 87A: nil tax if taxable income <= ₹12,00,000

function computeSlabs(taxable) {
  const rows = []
  let prev = 0
  let total = 0
  for (const { upto, rate } of SLABS) {
    if (taxable <= prev) break
    const cap = Math.min(taxable, upto)
    const slabAmount = cap - prev
    const tax = slabAmount * (rate / 100)
    rows.push({ range: `${prev.toLocaleString('en-IN')} – ${upto === Infinity ? '∞' : upto.toLocaleString('en-IN')}`, rate, amount: slabAmount, tax })
    total += tax
    prev = upto
  }
  return { rows, total }
}

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(1500000)
  const [useStandardDeduction, setUseStandardDeduction] = useState(true)

  const { taxable, rows, tax, cess, finalTax } = useMemo(() => {
    const gross = Number(income) || 0
    const taxableIncome = Math.max(0, gross - (useStandardDeduction ? STANDARD_DEDUCTION : 0))
    const { rows, total } = computeSlabs(taxableIncome)
    const rebated = taxableIncome <= REBATE_LIMIT ? 0 : total
    const cessAmt = rebated * 0.04
    return { taxable: taxableIncome, rows, tax: rebated, cess: cessAmt, finalTax: rebated + cessAmt }
  }, [income, useStandardDeduction])

  return (
    <div className="space-y-4">
      <Panel label="Assessment Year 2026-27 · New Tax Regime (default regime)">
        <p className="text-xs text-[var(--text-dim)]">
          Slab rates are hardcoded for FY 2025-26 as per Budget 2025. Confirm against the
          latest Income Tax Department notification before filing.
        </p>
      </Panel>

      <Panel label="Annual gross income (₹)">
        <Input type="number" value={income} onChange={(e) => setIncome(e.target.value)} />
        <label className="mt-3 flex items-center gap-2 text-sm text-[var(--text-mid)]">
          <input type="checkbox" checked={useStandardDeduction} onChange={(e) => setUseStandardDeduction(e.target.checked)} />
          Apply standard deduction (₹{STANDARD_DEDUCTION.toLocaleString('en-IN')}, salaried individuals)
        </label>
      </Panel>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Readout label="Taxable income" value={`₹${taxable.toLocaleString('en-IN')}`} />
        <Readout label="Tax (rebate applied)" value={`₹${tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Health & Edu Cess (4%)" value={`₹${cess.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
        <Readout label="Total tax payable" value={`₹${finalTax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} />
      </div>

      <Panel label="Slab-wise breakdown">
        <div className="overflow-x-auto">
          <table className="w-full font-mono text-xs">
            <thead>
              <tr className="text-left text-[var(--text-dim)]">
                <th className="pb-2 pr-4">Slab (₹)</th>
                <th className="pb-2 pr-4">Rate</th>
                <th className="pb-2 pr-4">Amount in slab</th>
                <th className="pb-2">Tax</th>
              </tr>
            </thead>
            <tbody className="text-[var(--text-hi)]">
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-[var(--line-soft)]">
                  <td className="py-2 pr-4">{r.range}</td>
                  <td className="py-2 pr-4">{r.rate}%</td>
                  <td className="py-2 pr-4">{r.amount.toLocaleString('en-IN')}</td>
                  <td className="py-2">{r.tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {taxable <= REBATE_LIMIT && (
          <p className="mt-3 text-xs text-[var(--ok)]">Section 87A rebate applies — taxable income is at or below ₹12,00,000, so tax payable is nil.</p>
        )}
      </Panel>
    </div>
  )
}
