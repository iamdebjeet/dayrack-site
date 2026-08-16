import { useState, useMemo } from 'react'
import { Panel, Input, TextArea, CopyButton } from '../../components/ToolUI'

export default function MetaTagGenerator() {
  const [title, setTitle] = useState('My Page Title')
  const [description, setDescription] = useState('A short, compelling description of the page.')
  const [image, setImage] = useState('https://example.com/og-image.png')
  const [url, setUrl] = useState('https://example.com')
  const [siteName, setSiteName] = useState('My Site')

  const tags = useMemo(() => `<title>${title}</title>
<meta name="description" content="${description}" />

<meta property="og:type" content="website" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:image" content="${image}" />
<meta property="og:url" content="${url}" />
<meta property="og:site_name" content="${siteName}" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />
<meta name="twitter:image" content="${image}" />`, [title, description, image, url, siteName])

  return (
    <div className="space-y-4">
      <Panel label="Page details">
        <div className="space-y-3">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextArea rows={2} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <Input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
          <Input placeholder="Page URL" value={url} onChange={(e) => setUrl(e.target.value)} />
          <Input placeholder="Site name" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
        </div>
      </Panel>

      <Panel label="Share preview">
        <div className="max-w-md overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg-raised)]">
          <div className="flex h-40 items-center justify-center overflow-hidden bg-[var(--bg-panel)]">
            {image ? (
              <img src={image} alt="" className="h-full w-full object-cover" onError={(e) => { e.target.style.display = 'none' }} />
            ) : null}
          </div>
          <div className="p-3">
            <div className="truncate font-mono text-[10px] uppercase text-[var(--text-dim)]">{url}</div>
            <div className="mt-1 truncate font-display text-sm text-[var(--text-hi)]">{title}</div>
            <div className="mt-1 line-clamp-2 text-xs text-[var(--text-mid)]">{description}</div>
          </div>
        </div>
      </Panel>

      <Panel label="Meta tags">
        <TextArea rows={13} value={tags} readOnly />
        <div className="mt-3">
          <CopyButton value={tags} />
        </div>
      </Panel>
    </div>
  )
}
