import { useState, useMemo } from 'react'
import { jsPDF } from 'jspdf'
import { Panel, Input, Select, Button } from '../../components/ToolUI'

let nextItemId = 1
function newItem() {
  return { id: nextItemId++, name: '', qty: 1, unit: 'pcs', price: 0, priceType: 'unit' }
}

const UNITS = ['pcs', 'kg', 'g', 'L', 'mL', 'box', 'dozen', 'm', 'pair', 'set', 'pack']

function lineAmount(item) {
  const qty = Number(item.qty) || 0
  const price = Number(item.price) || 0
  return item.priceType === 'total' ? price : qty * price
}

let nextChargeId = 1
function newCharge(label = '', type = 'percent', value = 0) {
  return { id: nextChargeId++, label, type, value }
}

const CHARGE_PRESETS = [
  { label: 'GST', type: 'percent', value: 18 },
  { label: 'CGST', type: 'percent', value: 9 },
  { label: 'SGST', type: 'percent', value: 9 },
  { label: 'Service Charge', type: 'percent', value: 10 },
]

function formatMoney(n) {
  return (Number(n) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function ReceiptMaker() {
  const [shopName, setShopName] = useState('My Shop')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [items, setItems] = useState([newItem()])
  const [charges, setCharges] = useState([])
  const [discountType, setDiscountType] = useState('percent')
  const [discountValue, setDiscountValue] = useState(0)

  const updateItem = (id, field, value) => setItems(items.map((it) => (it.id === id ? { ...it, [field]: value } : it)))
  const addItem = () => setItems([...items, newItem()])
  const removeItem = (id) => setItems(items.filter((it) => it.id !== id))

  const updateCharge = (id, field, value) => setCharges(charges.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
  const addCharge = (preset) => setCharges([...charges, newCharge(preset?.label || '', preset?.type || 'percent', preset?.value ?? 0)])
  const removeCharge = (id) => setCharges(charges.filter((c) => c.id !== id))

  const { subtotal, discountAmount, chargesComputed, total } = useMemo(() => {
    const sub = items.reduce((s, it) => s + lineAmount(it), 0)
    const rawDiscount = discountType === 'percent' ? sub * (Number(discountValue) / 100) : Number(discountValue) || 0
    const discAmt = Math.min(Math.max(rawDiscount, 0), sub)
    const discSub = sub - discAmt
    const computed = charges.map((c) => ({
      ...c,
      amount: c.type === 'percent' ? discSub * (Number(c.value) / 100) : Number(c.value) || 0,
    }))
    const chargesTotal = computed.reduce((s, c) => s + c.amount, 0)
    return { subtotal: sub, discountAmount: discAmt, chargesComputed: computed, total: discSub + chargesTotal }
  }, [items, charges, discountType, discountValue])

  const generatePdf = () => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    let y = 20

    doc.setFontSize(18)
    doc.text(shopName || 'Receipt', pageWidth / 2, y, { align: 'center' })
    y += 7
    doc.setFontSize(9)
    doc.text(`Date: ${date}`, pageWidth / 2, y, { align: 'center' })
    y += 10

    doc.setFontSize(9)
    doc.setFont(undefined, 'bold')
    doc.text('Item', 14, y)
    doc.text('Qty', 120, y, { align: 'right' })
    doc.text('Price', 155, y, { align: 'right' })
    doc.text('Amount', 196, y, { align: 'right' })
    doc.setFont(undefined, 'normal')
    y += 3
    doc.line(14, y, 196, y)
    y += 6

    items.forEach((it) => {
      doc.text(it.name || '-', 14, y)
      doc.text(`${it.qty} ${it.unit || ''}`.trim(), 120, y, { align: 'right' })
      doc.text(`${Number(it.price).toFixed(2)}${it.priceType === 'total' ? ' (total)' : `/${it.unit || 'unit'}`}`, 155, y, { align: 'right' })
      doc.text(lineAmount(it).toFixed(2), 196, y, { align: 'right' })
      y += 7
    })

    y += 2
    doc.line(120, y, 196, y)
    y += 7
    doc.text('Subtotal', 155, y, { align: 'right' })
    doc.text(subtotal.toFixed(2), 196, y, { align: 'right' })

    if (discountAmount > 0) {
      y += 6
      doc.text(`Discount${discountType === 'percent' ? ` (${discountValue}%)` : ''}`, 155, y, { align: 'right' })
      doc.text(`-${discountAmount.toFixed(2)}`, 196, y, { align: 'right' })
    }

    chargesComputed.forEach((c) => {
      y += 6
      doc.text(`${c.label || 'Charge'}${c.type === 'percent' ? ` (${c.value}%)` : ''}`, 155, y, { align: 'right' })
      doc.text(c.amount.toFixed(2), 196, y, { align: 'right' })
    })

    y += 3
    doc.line(120, y, 196, y)
    y += 7
    doc.setFont(undefined, 'bold')
    doc.setFontSize(11)
    doc.text('Total Payable', 155, y, { align: 'right' })
    doc.text(total.toFixed(2), 196, y, { align: 'right' })

    const filename = `receipt-${(shopName || 'shop').toLowerCase().replace(/\s+/g, '-') || 'shop'}-${date}.pdf`
    doc.save(filename)
  }

  return (
    <div className="space-y-4">
      <Panel label="Shop / brand name">
        <div className="flex flex-wrap gap-3">
          <Input placeholder="Shop or brand name" value={shopName} onChange={(e) => setShopName(e.target.value)} className="min-w-[12rem] flex-1" />
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-44" />
        </div>
      </Panel>

      <Panel label="Items">
        <div className="space-y-2">
          {items.map((it) => (
            <div key={it.id} className="flex flex-wrap items-center gap-2">
              <Input placeholder="Item name" value={it.name} onChange={(e) => updateItem(it.id, 'name', e.target.value)} className="min-w-[10rem] flex-1" />
              <Input type="number" placeholder="Qty" value={it.qty} onChange={(e) => updateItem(it.id, 'qty', e.target.value)} className="w-16" />
              <Select
                value={UNITS.includes(it.unit) ? it.unit : 'custom'}
                onChange={(e) => updateItem(it.id, 'unit', e.target.value === 'custom' ? '' : e.target.value)}
                className="w-24"
              >
                {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                <option value="custom">Other...</option>
              </Select>
              {!UNITS.includes(it.unit) && (
                <Input placeholder="Unit" value={it.unit} onChange={(e) => updateItem(it.id, 'unit', e.target.value)} className="w-20" />
              )}
              <Input type="number" placeholder="Price" value={it.price} onChange={(e) => updateItem(it.id, 'price', e.target.value)} className="w-24" />
              <Select value={it.priceType} onChange={(e) => updateItem(it.id, 'priceType', e.target.value)} className="w-32">
                <option value="unit">Per unit</option>
                <option value="total">Total price</option>
              </Select>
              {items.length > 1 && <button onClick={() => removeItem(it.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>}
            </div>
          ))}
          <Button variant="ghost" onClick={addItem}>+ Add item</Button>
        </div>
      </Panel>

      <Panel label="Other charges — GST, SGST, service charge, etc.">
        <div className="mb-3 flex flex-wrap gap-2">
          {CHARGE_PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => addCharge(p)}
              className="rounded-lg border border-[var(--line)] px-3 py-1.5 font-mono text-xs text-[var(--text-mid)] transition hover:border-[var(--pulse)]"
            >
              + {p.label} ({p.value}%)
            </button>
          ))}
          <button
            onClick={() => addCharge()}
            className="rounded-lg border border-[var(--line)] px-3 py-1.5 font-mono text-xs text-[var(--text-mid)] transition hover:border-[var(--pulse)]"
          >
            + Custom charge
          </button>
        </div>

        {charges.length === 0 ? (
          <p className="text-sm text-[var(--text-dim)]">No extra charges added yet.</p>
        ) : (
          <div className="space-y-2">
            {charges.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-2">
                <Input placeholder="Label" value={c.label} onChange={(e) => updateCharge(c.id, 'label', e.target.value)} className="min-w-[8rem] flex-1" />
                <Input type="number" value={c.value} onChange={(e) => updateCharge(c.id, 'value', e.target.value)} className="w-24" />
                <Select value={c.type} onChange={(e) => updateCharge(c.id, 'type', e.target.value)} className="w-28">
                  <option value="percent">%</option>
                  <option value="flat">₹ flat</option>
                </Select>
                <button onClick={() => removeCharge(c.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel label="Discount">
        <div className="flex flex-wrap items-center gap-3">
          <Input type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} className="w-28" />
          <Select value={discountType} onChange={(e) => setDiscountType(e.target.value)} className="w-32">
            <option value="percent">%</option>
            <option value="flat">₹ flat</option>
          </Select>
        </div>
      </Panel>

      <Panel label="Receipt preview">
        <div className="mx-auto max-w-sm rounded-lg border border-dashed border-[var(--line)] bg-[var(--bg-raised)] p-4 font-mono text-xs text-[var(--text-hi)]">
          <div className="text-center font-display text-base">{shopName || 'Shop name'}</div>
          <div className="text-center text-[var(--text-dim)]">{date}</div>
          <div className="my-2 border-t border-dashed border-[var(--line)]" />
          {items.map((it) => (
            <div key={it.id} className="flex justify-between gap-2">
              <span className="truncate">{it.name || '-'} x{it.qty}{it.unit}</span>
              <span className="whitespace-nowrap">{formatMoney(lineAmount(it))}</span>
            </div>
          ))}
          <div className="my-2 border-t border-dashed border-[var(--line)]" />
          <div className="flex justify-between"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-[var(--ok)]">
              <span>Discount{discountType === 'percent' ? ` (${discountValue}%)` : ''}</span>
              <span>-{formatMoney(discountAmount)}</span>
            </div>
          )}
          {chargesComputed.map((c) => (
            <div key={c.id} className="flex justify-between gap-2">
              <span className="truncate">{c.label || 'Charge'}{c.type === 'percent' ? ` (${c.value}%)` : ''}</span>
              <span className="whitespace-nowrap">{formatMoney(c.amount)}</span>
            </div>
          ))}
          <div className="my-2 border-t border-dashed border-[var(--line)]" />
          <div className="flex justify-between font-display text-sm text-[var(--signal)]">
            <span>Total Payable</span>
            <span>₹{formatMoney(total)}</span>
          </div>
        </div>
      </Panel>

      <Button onClick={generatePdf}>Download PDF</Button>
    </div>
  )
}
