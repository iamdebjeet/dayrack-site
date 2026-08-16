import { useState, useMemo } from 'react'
import { Panel, TextArea, Select, CopyButton, Button } from '../../components/ToolUI'

function escapeXml(url) {
  return url.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

export default function SitemapGenerator() {
  const [urls, setUrls] = useState('https://example.com/\nhttps://example.com/about\nhttps://example.com/contact')
  const [changefreq, setChangefreq] = useState('weekly')
  const [priority, setPriority] = useState('0.8')

  const list = useMemo(() => urls.split('\n').map((u) => u.trim()).filter(Boolean), [urls])

  const xml = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    const entries = list.map((url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`
  }, [list, changefreq, priority])

  const download = () => {
    const blob = new Blob([xml], { type: 'application/xml' })
    const link = document.createElement('a')
    link.download = 'sitemap.xml'
    link.href = URL.createObjectURL(blob)
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="URLs (one per line)">
        <TextArea rows={8} value={urls} onChange={(e) => setUrls(e.target.value)} />
      </Panel>

      <Panel label="Defaults for every URL">
        <div className="flex flex-wrap gap-3">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Change frequency</div>
            <Select value={changefreq} onChange={(e) => setChangefreq(e.target.value)} className="w-40">
              {['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].map((f) => <option key={f} value={f}>{f}</option>)}
            </Select>
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Priority</div>
            <Select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-28">
              {['1.0', '0.8', '0.6', '0.5', '0.3', '0.1'].map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
          </div>
        </div>
      </Panel>

      <Panel label={`sitemap.xml · ${list.length} URL${list.length !== 1 ? 's' : ''}`}>
        <TextArea rows={12} value={xml} readOnly />
        <div className="mt-3 flex gap-2">
          <CopyButton value={xml} />
          <Button variant="ghost" onClick={download}>Download sitemap.xml</Button>
        </div>
      </Panel>
    </div>
  )
}
