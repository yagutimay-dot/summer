// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const emailPagePath = `${process.cwd()}/public/email/index.html`

describe('email landing page', () => {
  it('adds a separate Japanese page without changing the current React page', () => {
    const html = readFileSync(emailPagePath, 'utf8')

    for (const text of [
      '夏季休暇のお知らせ',
      'ご挨拶',
      '夏季休業',
      '営業再開',
      '会社案内',
      '株式会社デジタルキアロ',
      '平素は格別のご高配を賜り、厚く御礼申し上げます。',
      '誠に勝手ながら、弊社の夏季休業につきまして',
      'ご案内を差し上げたくご連絡させていただきました。',
      '夏季休業期間',
      '夏季休業のご案内',
      'お知らせ',
      '詳しく見る',
      '現在のページへ戻る',
    ]) {
      expect(html).toContain(text)
    }

    expect(html).not.toContain('暑中お見舞い申し上げます')
    expect(html).not.toContain('暑中お見舞い・夏季休業のご案内')
    expect(html).not.toContain('5.2K')
    expect(html).toContain('夏季休業期間')

    for (const text of [
      'Ecosystem',
      'Economics',
      'Developers',
      'Governance',
      'Active Yielders',
      'Join Discord',
      'Documentation',
      'Library',
      '縺疲肩諡ｶ',
      '螟丞ｭ｣莨第･ｭ',
    ]) {
      expect(html).not.toContain(text)
    }

    expect(html).toContain('<title>夏季休暇のお知らせ</title>')
    expect(html).toContain('<h1>夏季休暇のお知らせ</h1>')
    expect(html).toContain('src="/summer/videos/夏季休暇のお知らせ-8秒.mp4"')
    expect(html).not.toContain('src="/summer/videos/暑中見舞.mp4"')
    expect(html).toContain('poster="/summer/email/assets/summer-greeting-poster.png"')
    expect(html).toContain('2026年8月11日（火）〜8月16日（日）')
    expect(html).toContain('2026年8月17日（月）')
    expect(html).toContain('<span>ご挨拶</span>')
    expect(html).toContain('<strong>休業期間</strong>')
    expect(html).toContain('>詳しく見る</a>')
    expect(html).toContain('>現在のページへ戻る</a>')
    expect(html).not.toMatch(/<script\b|<iframe\b|<form\b/i)
    expect(html).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
    expect(html).not.toMatch(/080-3700-4910|03-5806-4161/)
  })

  it('keeps video controls interactive while preserving clickable links', () => {
    const html = readFileSync(emailPagePath, 'utf8')

    expect(html).toMatch(/\.veil\s*\{[^}]*pointer-events:\s*none;/s)
    expect(html).toMatch(/\.content\s*\{[^}]*pointer-events:\s*none;/s)
    expect(html).toMatch(/\.button\s*\{[^}]*pointer-events:\s*auto;/s)
  })
})
