import { useMemo } from 'react'
import { Panel, Readout, CopyButton } from '../../components/ToolUI'

function parseUA(ua) {
  let browser = 'Unknown', browserVersion = ''
  const browserPatterns = [
    ['Edge', /Edg(?:e|A|iOS)?\/([\d.]+)/],
    ['Opera', /(?:OPR|Opera)\/([\d.]+)/],
    ['Chrome', /Chrome\/([\d.]+)/],
    ['Firefox', /Firefox\/([\d.]+)/],
    ['Safari', /Version\/([\d.]+).*Safari/],
    ['Internet Explorer', /(?:MSIE |rv:)([\d.]+)/],
  ]
  for (const [name, re] of browserPatterns) {
    const m = ua.match(re)
    if (m) { browser = name; browserVersion = m[1]; break }
  }

  let os = 'Unknown'
  if (/Windows NT 10/.test(ua)) os = 'Windows 10/11'
  else if (/Windows NT 6\.3/.test(ua)) os = 'Windows 8.1'
  else if (/Windows NT 6\.1/.test(ua)) os = 'Windows 7'
  else if (/Windows/.test(ua)) os = 'Windows'
  else if (/Mac OS X ([\d_]+)/.test(ua)) os = `macOS ${ua.match(/Mac OS X ([\d_]+)/)[1].replace(/_/g, '.')}`
  else if (/Android ([\d.]+)/.test(ua)) os = `Android ${ua.match(/Android ([\d.]+)/)[1]}`
  else if (/iPhone OS ([\d_]+)/.test(ua)) os = `iOS ${ua.match(/iPhone OS ([\d_]+)/)[1].replace(/_/g, '.')}`
  else if (/Linux/.test(ua)) os = 'Linux'

  let device = 'Desktop'
  if (/iPad/.test(ua)) device = 'Tablet (iPad)'
  else if (/Tablet|PlayBook/.test(ua)) device = 'Tablet'
  else if (/Mobi|Android.*Mobile|iPhone/.test(ua)) device = 'Mobile'

  const engine = /Gecko\/|Firefox\//.test(ua) && /Gecko\//.test(ua) ? 'Gecko' : /AppleWebKit/.test(ua) ? 'WebKit/Blink' : 'Unknown'

  return { browser, browserVersion, os, device, engine }
}

export default function UserAgentParser() {
  const ua = navigator.userAgent
  const parsed = useMemo(() => parseUA(ua), [ua])

  return (
    <div className="space-y-4">
      <Panel label="Raw navigator.userAgent">
        <div className="flex items-start justify-between gap-3">
          <div className="break-all font-mono text-xs text-[var(--text-hi)]">{ua}</div>
          <CopyButton value={ua} />
        </div>
      </Panel>

      <Panel label="Parsed">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Readout label="Browser" value={`${parsed.browser} ${parsed.browserVersion}`.trim()} mono={false} />
          <Readout label="OS" value={parsed.os} mono={false} />
          <Readout label="Device" value={parsed.device} mono={false} />
          <Readout label="Engine" value={parsed.engine} mono={false} />
        </div>
      </Panel>

      <Panel label="Other browser signals">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Readout label="Platform" value={navigator.platform || 'n/a'} mono={false} />
          <Readout label="Language" value={navigator.language} mono={false} />
          <Readout label="Cookies enabled" value={navigator.cookieEnabled ? 'Yes' : 'No'} mono={false} />
          <Readout label="Screen" value={`${window.screen.width} × ${window.screen.height}`} />
          <Readout label="Viewport" value={`${window.innerWidth} × ${window.innerHeight}`} />
          <Readout label="CPU cores" value={navigator.hardwareConcurrency || 'n/a'} />
        </div>
      </Panel>
    </div>
  )
}
