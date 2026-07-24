// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const rootHtmlPath = `${process.cwd()}/index.html`

describe('root HTML shell', () => {
  it('uses the approved 2026 Japanese document title', () => {
    const html = readFileSync(rootHtmlPath, 'utf8')

    expect(html).toContain('<title>2026 — 夏季休暇のお知らせ</title>')
    expect(html).not.toContain('<title>2026 — 暑中お見舞い</title>')
    expect(html).not.toContain('<title>RIVR')
  })
})
