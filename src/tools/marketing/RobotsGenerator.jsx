import { useState, useMemo } from 'react'
import { Panel, Input, Select, Button, TextArea, CopyButton } from '../../components/ToolUI'

let nextId = 1
function newRule(type = 'Disallow', path = '') {
  return { id: nextId++, type, path }
}

export default function RobotsGenerator() {
  const [userAgent, setUserAgent] = useState('*')
  const [rules, setRules] = useState([newRule('Disallow', '/admin'), newRule('Allow', '/')])
  const [sitemap, setSitemap] = useState('https://example.com/sitemap.xml')

  const updateRule = (id, field, value) => setRules(rules.map((r) => (r.id === id ? { ...r, [field]: value } : r)))
  const addRule = () => setRules([...rules, newRule()])
  const removeRule = (id) => setRules(rules.filter((r) => r.id !== id))

  const output = useMemo(() => {
    const lines = [`User-agent: ${userAgent || '*'}`]
    for (const r of rules) {
      if (r.path.trim()) lines.push(`${r.type}: ${r.path.trim()}`)
    }
    if (sitemap.trim()) {
      lines.push('', `Sitemap: ${sitemap.trim()}`)
    }
    return lines.join('\n')
  }, [userAgent, rules, sitemap])

  const download = () => {
    const blob = new Blob([output], { type: 'text/plain' })
    const link = document.createElement('a')
    link.download = 'robots.txt'
    link.href = URL.createObjectURL(blob)
    link.click()
  }

  return (
    <div className="space-y-4">
      <Panel label="User-agent">
        <Input value={userAgent} onChange={(e) => setUserAgent(e.target.value)} className="w-40" placeholder="*" />
      </Panel>

      <Panel label="Rules">
        <div className="space-y-2">
          {rules.map((r) => (
            <div key={r.id} className="flex flex-wrap items-center gap-2">
              <Select value={r.type} onChange={(e) => updateRule(r.id, 'type', e.target.value)} className="w-32">
                <option value="Disallow">Disallow</option>
                <option value="Allow">Allow</option>
              </Select>
              <Input value={r.path} onChange={(e) => updateRule(r.id, 'path', e.target.value)} placeholder="/path" className="min-w-[10rem] flex-1" />
              <button onClick={() => removeRule(r.id)} className="font-mono text-xs text-[var(--warn)] hover:underline">Remove</button>
            </div>
          ))}
          <Button variant="ghost" onClick={addRule}>+ Add rule</Button>
        </div>
      </Panel>

      <Panel label="Sitemap URL (optional)">
        <Input value={sitemap} onChange={(e) => setSitemap(e.target.value)} placeholder="https://example.com/sitemap.xml" />
      </Panel>

      <Panel label="robots.txt">
        <TextArea rows={10} value={output} readOnly />
        <div className="mt-3 flex gap-2">
          <CopyButton value={output} />
          <Button variant="ghost" onClick={download}>Download robots.txt</Button>
        </div>
      </Panel>
    </div>
  )
}
