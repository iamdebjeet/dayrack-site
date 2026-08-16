import { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import { Panel, TextArea, Button } from '../../components/ToolUI'

export default function QrGenerator() {
  const [text, setText] = useState('https://example.com')
  const canvasRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!canvasRef.current) return
    if (!text) { setError(''); return }
    QRCode.toCanvas(canvasRef.current, text, { width: 240, margin: 1, color: { dark: '#0a0e14', light: '#eef1f6' } })
      .then(() => setError(''))
      .catch((e) => setError(e.message))
  }, [text])

  const download = () => {
    const link = document.createElement('a')
    link.download = 'qr-code.png'
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Text or link">
        <TextArea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text or a URL..." />
      </Panel>
      <Panel label="QR Code">
        <div className="flex flex-col items-center gap-4">
          <canvas ref={canvasRef} className="rounded-lg" />
          {error && <div className="font-mono text-sm text-[var(--warn)]">{error}</div>}
          <Button variant="ghost" onClick={download}>Download PNG</Button>
        </div>
      </Panel>
    </div>
  )
}
