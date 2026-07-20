// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const workflowPath = `${process.cwd()}/.github/workflows/deploy-pages.yml`

describe('GitHub Pages deployment', () => {
  it('builds and deploys the main branch with the official Pages actions', () => {
    const workflow = readFileSync(workflowPath, 'utf8').replace(/\r\n/g, '\n')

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

  it('scopes least-privilege permissions to the build and deploy jobs', () => {
    const workflow = readFileSync(workflowPath, 'utf8').replace(/\r\n/g, '\n')
    const jobsIndex = workflow.indexOf('\njobs:')
    const buildIndex = workflow.indexOf('\n  build:', jobsIndex)
    const deployIndex = workflow.indexOf('\n  deploy:', buildIndex)

    expect(jobsIndex).toBeGreaterThan(-1)
    expect(buildIndex).toBeGreaterThan(jobsIndex)
    expect(deployIndex).toBeGreaterThan(buildIndex)

    const workflowScope = workflow.slice(0, jobsIndex)
    const buildJob = workflow.slice(buildIndex, deployIndex)
    const deployJob = workflow.slice(deployIndex)

    expect(workflowScope).not.toContain('\npermissions:')
    const buildPermissions = buildJob.match(
      /\n    permissions:\n((?:      [^\n]+\n)+)/,
    )?.[1]
    const deployPermissions = deployJob.match(
      /\n    permissions:\n((?:      [^\n]+\n)+)/,
    )?.[1]

    expect(buildPermissions).toBe('      contents: read\n      pages: read\n')
    expect(deployPermissions).toBe(
      '      pages: write\n      id-token: write\n',
    )
    expect(deployJob).toContain('\n    needs: build\n')
    expect(deployJob).toContain(
      '\n    environment:\n      name: github-pages\n',
    )
  })
})
