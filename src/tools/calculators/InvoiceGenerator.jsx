import { useState, useMemo } from 'react'
import { jsPDF } from 'jspdf'
import { Panel, Input, TextArea, Button, Readout } from '../../components/ToolUI'

let nextId = 1
function newItem() {
  return { id: nextId++, description: '', qty: 1, rate: 0 }
}

export default function InvoiceGenerator() {
  const [invoiceNumber, setInvoiceNumber] = useState('INV-001')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [seller, setSeller] = useState({ name: '', address: '', email: '' })
  const [buyer, setBuyer] = useState({ name: '', address: '', email: '' })
  const [items, setItems] = useState([newItem()])
  const [taxPct, setTaxPct] = useState(18)

  const updateItem = (id, field, value) => setItems(items.map((it) => (it.id === id ? { ...it, [field]: value } : it)))
  const addItem = () => setItems([...items, newItem()])
  const removeItem = (id) => setItems(items.filter((it) => it.id !== id))

  const { subtotal, taxAmount, total } = useMemo(() => {
    const sub = items.reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0)
    const tax = sub * (Number(taxPct) / 100)
    return { subtotal: sub, taxAmount: tax, total: sub + tax }
  }, [items, taxPct])

  const generatePdf = () => {
    const doc = new jsPDF()
    let y = 20

    doc.setFontSize(18)
    doc.text('INVOICE', 14, y)
    doc.setFontSize(10)
    doc.text(`# ${invoiceNumber}`, 196, y, { align: 'right' })
    y += 6
    doc.text(`Date: ${date}`, 196, y, { align: 'right' })
    y += 12

    doc.setFontSize(11)
    doc.text('From', 14, y)
    doc.text('To', 110, y)
    y += 6
    doc.setFontSize(9)
    const sellerLines = [seller.name, seller.address, seller.email].filter(Boolean)
    const buyerLines = [buyer.name, buyer.address, buyer.email].filter(Boolean)
    sellerLines.forEach((line, i) => doc.text(String(line), 14, y + i * 5))
    buyerLines.forEach((line, i) => doc.text(String(line), 110, y + i * 5))
    y += Math.max(sellerLines.length, buyerLines.length) * 5 + 10

    doc.setFontSize(9)
    doc.setFont(undefined, 'bold')
    doc.text('Description', 14, y)
    doc.text('Qty', 120, y, { align: 'right' })
    doc.text('Rate', 155, y, { align: 'right' })
    doc.text('Amount', 196, y, { align: 'right' })
    doc.setFont(undefined, 'normal')
    y += 3
    doc.line(14, y, 196, y)
    y += 6

    items.forEach((it) => {
      const amount = (Number(it.qty) || 0) * (Number(it.rate) || 0)
      doc.text(it.description || '-', 14, y)
      doc.text(String(it.qty), 120, y, { align: 'right' })
      doc.text(Number(it.rate).toFixed(2), 155, y, { align: 'right' })
      doc.text(amount.toFixed(2), 196, y, { align: 'right' })
      y += 7
    })

    y += 3
    doc.line(120, y, 196, y)
    y += 7
    doc.text('Subtotal', 155, y, { align: 'right' })
    doc.text(subtotal.toFixed(2), 196, y, { align: 'right' })
    y += 6
    doc.text(`Tax (${taxPct}%)`, 155, y, { align: 'right' })
    doc.text(taxAmount.toFixed(2), 196, y, { align: 'right' })
    y += 6
    doc.setFont(undefined, 'bold')
    doc.text('Total', 155, y, { align: 'right' })
    doc.text(total.toFixed(2), 196, y, { align: 'right' })

    doc.save(`${invoiceNumber || 'invoice'}.pdf`)
  }

  return (
    <div className="space-y-4">
      <Panel label="Invoice details">
        <div className="flex flex-wrap gap-3">
          <Input placeholder="Invoice number" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-40" />
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-44" />
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Panel label="Seller (from)">
          <div className="space-y-2">
            <Input placeholder="Name / business" value={seller.name} onChange={(e) => setSeller({ ...seller, name: e.target.value })} />
            <TextArea rows={2} placeholder="Address" value={seller.address} onChange={(e) => setSeller({ ...seller, address: e.target.value })} />
            <Input placeholder="Email" value={seller.email} onChange={(e) => setSeller({ ...seller, email: e.target.value })} />
          </div>
        </Panel>
        <Panel label="Buyer (to)">
          <div className="space-y-2">
            <Input placeholder="Name / business" value={buyer.name} onChange={(e) => setBuyer({ ...buyer, name: e.target.value })} />
            <TextArea rows={2} placeholder="Address" value={buyer.address} onChange={(e) => setBuyer({ ...buyer, address: e.target.value })} />
            <Input placeholder="Email" value={buyer.email} onChange={(e) => setBuyer({ ...buyer, email: e.target.value })} />
          </div>
        </Panel>
      </div>

      <Panel label="Line items">
        <div className="space-y-2">
          {items.map((it) => (
            <div key={it.id} className="flex flex-wrap items-center gap-2">
              <Input placeholder="Description" value={it.description} onChange={(e) => updateItem(it.id, 'description', e.target.value)} className="min-w-[10rem] flex-1" />
              <Input type="number" placeholder="Qty" value={it.qty} onChange={(e) => updateItem(it.id, 'qty', e.target.value)} className="w-20" />
              <Input type="number" placeholder="Rate" value={it.rate} onChange={(e) => updateItem(it.id, 'rate', e.target.value)} className="w-28" />
              {items.length > 1 && <button onClick={() => removeItem(it.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>}
            </div>
          ))}
          <Button variant="ghost" onClick={addItem}>+ Add line item</Button>
        </div>
      </Panel>

      <Panel label={`Tax rate: ${taxPct}%`}>
        <input type="range" min={0} max={28} value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="w-full accent-[var(--signal)]" />
      </Panel>

      <div className="grid grid-cols-3 gap-3">
        <Readout label="Subtotal" value={subtotal.toFixed(2)} />
        <Readout label="Tax" value={taxAmount.toFixed(2)} />
        <Readout label="Total" value={total.toFixed(2)} />
      </div>

      <Button onClick={generatePdf}>Download PDF</Button>
    </div>
  )
}
