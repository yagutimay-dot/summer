// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const workflowPath = `${process.cwd()}/.github/workflows/deploy-pages.yml`

describe('GitHub Pages deployment', () => {
  it('builds and deploys the main branch with the official Pages actions', () => {
    const workflow = readFileSync(workflowPath, 'utf8')

    expect(workflow).toContain('branches: [main]')
    expect(workflow).toContain('pages: write')
    expect(workflow).toContain('id-token: write')
    expect(workflow).toContain('uses: actions/checkout@v6')
    expect(workflow).toContain('uses: actions/setup-node@v6')
    expect(workflow).toContain('run: npm ci')
    expect(workflow).toContain('run: npm test')
    expect(workflow).toContain('run: npm run build')
    expect(workflow).toContain('uses: actions/configure-pages@v5')
    expect(workflow).toContain('uses: actions/upload-pages-artifact@v4')
    expect(workflow).toContain('path: ./dist')
    expect(workflow).toContain('uses: actions/deploy-pages@v4')
  })
})
