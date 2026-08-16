import { useRef, useEffect, useState } from 'react'
import { Panel, Button } from '../../components/ToolUI'

export default function SignaturePad() {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [empty, setEmpty] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#eef1f6'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#0a0e14'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
  }, [])

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top
    return { x, y }
  }

  const start = (e) => {
    drawing.current = true
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = getPos(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }
  const move = (e) => {
    if (!drawing.current) return
    e.preventDefault()
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = getPos(e)
    ctx.lineTo(x, y)
    ctx.stroke()
    setEmpty(false)
  }
  const end = () => { drawing.current = false }

  const clear = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#eef1f6'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    setEmpty(true)
  }

  const download = () => {
    const link = document.createElement('a')
    link.download = 'signature.png'
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Draw your signature">
        <canvas
          ref={canvasRef}
          width={500}
          height={220}
          className="w-full touch-none rounded-lg border border-[var(--line)]"
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
        />
      </Panel>
      <div className="flex gap-2">
        <Button variant="ghost" onClick={clear}>Clear</Button>
        <Button onClick={download} disabled={empty}>Download PNG</Button>
      </div>
    </div>
  )
}
