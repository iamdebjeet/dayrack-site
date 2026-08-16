import { useState } from 'react'
import { Panel, Select, Button, Readout } from '../../components/ToolUI'

const PRESETS = {
  aadhaar: { label: 'Aadhaar', photo: { w: 200, h: 230, maxKB: 20 }, signature: { w: 140, h: 60, maxKB: 20 } },
  ssc: { label: 'SSC', photo: { w: 200, h: 230, maxKB: 50 }, signature: { w: 140, h: 60, maxKB: 20 } },
  upsc: { label: 'UPSC', photo: { w: 300, h: 400, maxKB: 100 }, signature: { w: 300, h: 100, maxKB: 40 } },
  passport: { label: 'Passport (India)', photo: { w: 413, h: 531, maxKB: 100 }, signature: null },
  pan: { label: 'PAN Card', photo: { w: 213, h: 213, maxKB: 30 }, signature: { w: 140, h: 60, maxKB: 20 } },
}

function formatBytes(n) {
  if (n < 1024) return `${n} B`
  return `${(n / 1024).toFixed(1)} KB`
}

async function compressToLimit(img, w, h, maxKB) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  const targetRatio = w / h
  const srcRatio = img.naturalWidth / img.naturalHeight
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight
  if (srcRatio > targetRatio) {
    sw = img.naturalHeight * targetRatio
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / targetRatio
    sy = (img.naturalHeight - sh) / 2
  }
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)

  const maxBytes = maxKB * 1024
  let quality = 0.92
  let blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
  while (blob.size > maxBytes && quality > 0.05) {
    quality -= 0.07
    blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
  }
  return blob
}

export default function PhotoSignatureResizer() {
  const [img, setImg] = useState(null)
  const [presetId, setPresetId] = useState('aadhaar')
  const [kind, setKind] = useState('photo')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)

  const preset = PRESETS[presetId]
  const spec = preset[kind]

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    const image = new Image()
    image.onload = () => {
      setImg(image)
      setResult(null)
    }
    image.src = url
  }

  const process = async () => {
    if (!img || !spec) return
    setBusy(true)
    try {
      const blob = await compressToLimit(img, spec.w, spec.h, spec.maxKB)
      setResult({ url: URL.createObjectURL(blob), size: blob.size })
    } finally {
      setBusy(false)
    }
  }

  const download = () => {
    if (!result) return
    const link = document.createElement('a')
    link.download = `${presetId}-${kind}.jpg`
    link.href = result.url
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="Upload photo or signature">
        <input type="file" accept="image/*" onChange={onFile} className="font-mono text-sm text-[var(--text-hi)]" />
        <p className="mt-2 text-xs text-[var(--text-dim)]">
          Dimensions and size limits below are common approximations — always check the exact
          specification on the official notification before submitting.
        </p>
      </Panel>

      <Panel label="Preset">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Form</div>
            <Select value={presetId} onChange={(e) => { setPresetId(e.target.value); setResult(null) }} className="w-44">
              {Object.entries(PRESETS).map(([id, p]) => <option key={id} value={id}>{p.label}</option>)}
            </Select>
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Type</div>
            <Select value={kind} onChange={(e) => { setKind(e.target.value); setResult(null) }} className="w-36" disabled={!preset.signature}>
              <option value="photo">Photo</option>
              {preset.signature && <option value="signature">Signature</option>}
            </Select>
          </div>
          <Button onClick={process} disabled={!img || busy}>{busy ? 'Processing...' : 'Crop & Compress'}</Button>
        </div>
        {spec && (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Readout label="Target size" value={`${spec.w} × ${spec.h} px`} />
            <Readout label="Max file size" value={`${spec.maxKB} KB`} />
          </div>
        )}
      </Panel>

      {img && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Panel label="Original">
            <img src={img.src} alt="original" className="max-h-64 w-full rounded-lg object-contain" />
          </Panel>
          <Panel label="Result">
            {result ? (
              <>
                <img src={result.url} alt="result" className="max-h-64 w-full rounded-lg border border-[var(--line)] object-contain" />
                <div className="mt-3">
                  <Readout label="Final size" value={formatBytes(result.size)} />
                </div>
                <Button variant="ghost" className="mt-3" onClick={download}>Download JPG</Button>
              </>
            ) : (
              <div className="flex h-full min-h-32 items-center justify-center text-sm text-[var(--text-dim)]">Run Crop & Compress to preview</div>
            )}
          </Panel>
        </div>
      )}
    </div>
  )
}
