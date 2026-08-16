import { useState, useMemo } from 'react'
import { Panel, Input, TextArea, Select, CopyButton } from '../../components/ToolUI'

const LICENSES = ['MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'Unlicense', 'None']

export default function ReadmeGenerator() {
  const [name, setName] = useState('My Project')
  const [description, setDescription] = useState('A short description of what this project does.')
  const [install, setInstall] = useState('npm install\nnpm run dev')
  const [usage, setUsage] = useState('npm start')
  const [license, setLicense] = useState('MIT')

  const markdown = useMemo(() => {
    const parts = [
      `# ${name}`,
      '',
      description,
      '',
      '## Installation',
      '',
      '```bash',
      install,
      '```',
      '',
      '## Usage',
      '',
      '```bash',
      usage,
      '```',
    ]
    if (license !== 'None') {
      parts.push('', '## License', '', `This project is licensed under the ${license} license.`)
    }
    return parts.join('\n')
  }, [name, description, install, usage, license])

  return (
    <div className="space-y-4">
      <Panel label="Project details">
        <div className="space-y-3">
          <Input placeholder="Project name" value={name} onChange={(e) => setName(e.target.value)} />
          <TextArea rows={2} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
      </Panel>

      <Panel label="Installation steps">
        <TextArea rows={3} value={install} onChange={(e) => setInstall(e.target.value)} />
      </Panel>

      <Panel label="Usage">
        <TextArea rows={3} value={usage} onChange={(e) => setUsage(e.target.value)} />
      </Panel>

      <Panel label="License">
        <Select value={license} onChange={(e) => setLicense(e.target.value)} className="w-48">
          {LICENSES.map((l) => <option key={l} value={l}>{l}</option>)}
        </Select>
      </Panel>

      <Panel label="README.md">
        <TextArea rows={16} value={markdown} readOnly />
        <div className="mt-3">
          <CopyButton value={markdown} />
        </div>
      </Panel>
    </div>
  )
}
