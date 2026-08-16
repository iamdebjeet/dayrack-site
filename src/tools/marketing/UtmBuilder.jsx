import { useState, useMemo } from 'react'
import { Panel, Input, CopyButton } from '../../components/ToolUI'

export default function UtmBuilder() {
  const [baseUrl, setBaseUrl] = useState('https://example.com')
  const [source, setSource] = useState('newsletter')
  const [medium, setMedium] = useState('email')
  const [campaign, setCampaign] = useState('spring_sale')
  const [term, setTerm] = useState('')
  const [content, setContent] = useState('')

  const fullUrl = useMemo(() => {
    if (!baseUrl.trim()) return ''
    let url
    try {
      url = new URL(baseUrl)
    } catch {
      return ''
    }
    const params = { utm_source: source, utm_medium: medium, utm_campaign: campaign, utm_term: term, utm_content: content }
    for (const [key, value] of Object.entries(params)) {
      if (value.trim()) url.searchParams.set(key, value.trim())
    }
    return url.toString()
  }, [baseUrl, source, medium, campaign, term, content])

  return (
    <div className="space-y-4">
      <Panel label="Base URL">
        <Input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://example.com/page" />
      </Panel>

      <Panel label="Campaign parameters">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Source</div>
            <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="google, newsletter..." />
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Medium</div>
            <Input value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="cpc, email, social..." />
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Campaign</div>
            <Input value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="spring_sale" />
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Term (optional)</div>
            <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="keyword" />
          </div>
          <div>
            <div className="mb-1 font-mono text-[10px] tracking-widest text-[var(--text-dim)] uppercase">Content (optional)</div>
            <Input value={content} onChange={(e) => setContent(e.target.value)} placeholder="banner_ad" />
          </div>
        </div>
      </Panel>

      <Panel label="Generated URL">
        {fullUrl ? (
          <div className="flex items-start justify-between gap-3">
            <div className="break-all font-mono text-sm text-[var(--text-hi)]">{fullUrl}</div>
            <CopyButton value={fullUrl} />
          </div>
        ) : (
          <p className="text-sm text-[var(--text-dim)]">Enter a valid base URL to generate the link.</p>
        )}
      </Panel>
    </div>
  )
}
