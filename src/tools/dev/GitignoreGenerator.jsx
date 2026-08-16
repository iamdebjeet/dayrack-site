import { useState, useMemo } from 'react'
import { Panel, TextArea, CopyButton, Button } from '../../components/ToolUI'

const TEMPLATES = {
  Node: `node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*
dist/
build/
.env
.env.local
coverage/`,
  Python: `__pycache__/
*.py[cod]
*.egg-info/
.eggs/
.venv/
venv/
env/
.mypy_cache/
.pytest_cache/
.tox/
dist/
build/
*.egg`,
  React: `node_modules/
build/
dist/
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
npm-debug.log*
yarn-debug.log*
yarn-error.log*`,
  'Next.js': `node_modules/
.next/
out/
build/
.env*.local
next-env.d.ts`,
  Vue: `node_modules/
dist/
.env.local
.env.*.local
npm-debug.log*
yarn-debug.log*`,
  Java: `*.class
*.jar
*.war
*.ear
target/
.gradle/
build/
out/
.mtj.tmp/
hs_err_pid*`,
  Go: `*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out
vendor/`,
  Rust: `/target/
Cargo.lock
**/*.rs.bk`,
  macOS: `.DS_Store
.AppleDouble
.LSOverride
Icon
._*
.Spotlight-V100
.Trashes`,
  Windows: `Thumbs.db
ehthumbs.db
Desktop.ini
$RECYCLE.BIN/
*.lnk`,
  VSCode: `.vscode/*
!.vscode/extensions.json
*.code-workspace`,
  IntelliJ: `.idea/
*.iml
*.iws
out/`,
}

export default function GitignoreGenerator() {
  const [selected, setSelected] = useState(['Node', 'React'])

  const toggle = (name) => {
    setSelected(selected.includes(name) ? selected.filter((n) => n !== name) : [...selected, name])
  }

  const output = useMemo(() => {
    return selected
      .map((name) => `### ${name} ###\n${TEMPLATES[name]}`)
      .join('\n\n')
  }, [selected])

  return (
    <div className="space-y-4">
      <Panel label="Select stacks to include">
        <div className="flex flex-wrap gap-2">
          {Object.keys(TEMPLATES).map((name) => (
            <button
              key={name}
              onClick={() => toggle(name)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                selected.includes(name)
                  ? 'border-[var(--signal)] bg-[var(--signal-dim)] text-[var(--signal)]'
                  : 'border-[var(--line)] text-[var(--text-mid)] hover:border-[var(--pulse)]'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <Button variant="ghost" className="mt-3" onClick={() => setSelected([])}>Clear all</Button>
      </Panel>

      <Panel label=".gitignore">
        <TextArea rows={16} value={output} readOnly />
        <div className="mt-3">
          <CopyButton value={output} />
        </div>
      </Panel>
    </div>
  )
}
