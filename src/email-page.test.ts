// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const emailPagePath = `${process.cwd()}/public/email/index.html`

describe('email landing page', () => {
  it('adds a separate Japanese page without changing the current React page', () => {
    const html = readFileSync(emailPagePath, 'utf8')

    for (const text of [
      '縺疲肩諡ｶ',
      '螟丞ｭ｣莨第･ｭ',
      '蝟ｶ讌ｭ蜀埼幕',
      '莨夂､ｾ譯亥・',
      '螟丞ｭ｣莨第･ｭ譛滄俣',
      '隧ｳ縺励￥隕九ｋ',
      '螟丞ｭ｣莨第･ｭ縺ｮ縺疲｡亥・',
      '縺顔衍繧峨○',
      '5.2K',
    ]) {
      expect(html).toContain(text)
    }

    for (const text of [
      'Ecosystem',
      'Economics',
      'Developers',
      'Governance',
      'Active Yielders',
      'Join Discord',
      'Documentation',
      'Library',
    ]) {
      expect(html).not.toContain(text)
    }

    expect(html).toContain('src="/summer/videos/證台ｸｭ隕玖・.mp4"')
    expect(html).toContain('poster="/summer/email/assets/summer-greeting-poster.png"')
    expect(html).toContain('2026蟷ｴ8譛・1譌･・育↓・峨・譛・6譌･・域律・・')
    expect(html).toContain('2026蟷ｴ8譛・7譌･・域怦・・')
    expect(html).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
    expect(html).not.toMatch(/080-3700-4910|03-5806-4161/)
  })
})
