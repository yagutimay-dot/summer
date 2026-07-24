// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { existsSync, readFileSync, statSync } from 'node:fs'
// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { spawnSync } from 'node:child_process'
import ffmpegPath from 'ffmpeg-static'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const emailPath = `${process.cwd()}/email/outlook-summer-greeting.html`
const posterPath = `${process.cwd()}/public/email/assets/summer-greeting-poster.png`
const posterScriptPath = `${process.cwd()}/scripts/extract-email-poster.mjs`

describe('Outlook summer greeting email', () => {
  it('uses video with a linked poster fallback and approved Japanese copy', () => {
    const html = readFileSync(emailPath, 'utf8')

    expect(html).toContain('<video')
    expect(html).toContain('<title>夏季休暇のお知らせ</title>')
    expect(html).toContain(
      '<h1 style="margin:0;text-align:center;font-size:38px;line-height:1.3;font-weight:400;color:#5e6470;">夏季休暇のお知らせ</h1>',
    )
    expect(html).toContain(
      'https://yagutimay-dot.github.io/summer/videos/夏季休暇のお知らせ-8秒.mp4',
    )
    expect(html).not.toContain(
      'https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4',
    )
    expect(html).toContain('https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png')
    expect(html).toContain('href="https://yagutimay-dot.github.io/summer/email/"')
    expect(html).toContain('夏季休暇のお知らせ')
    expect(html).not.toContain('暑中お見舞い申し上げます')
    expect(html).toContain('夏季休業期間')
    expect(html).toContain('2026年8月11日（火）〜8月16日（日）')
    expect(html).toContain('2026年8月17日（月）')
    expect(html).toContain('<!--[if mso]>')
    expect(html).not.toContain('5.2K')
    expect(html).toContain('夏季休業期間')

    for (const text of [
      'ご挨拶',
      '夏季休業',
      '営業再開',
      '会社案内',
      '夏季休業期間',
      '詳しく見る',
      '夏季休業のご案内',
      'お知らせ',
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
  })

  it('excludes unsafe interactive content and contact details', () => {
    const html = readFileSync(emailPath, 'utf8')

    expect(html).not.toMatch(/<script\b/i)
    expect(html).not.toMatch(/<iframe\b/i)
    expect(html).not.toMatch(/<form\b/i)
    expect(html).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
    expect(html).not.toMatch(/080-3700-4910|03-5806-4161/)
  })

  it('includes a non-empty generated poster asset', () => {
    expect(existsSync(posterPath)).toBe(true)
    expect(statSync(posterPath).size).toBeGreaterThan(10_000)
  })

  it('reproducibly draws a visible play indicator in the poster center', () => {
    const script = readFileSync(posterScriptPath, 'utf8')

    expect(script).toContain('../public/videos/夏季休暇のお知らせ-8秒.mp4')
    expect(script).not.toContain('../public/videos/暑中見舞.mp4')
    expect(script).toContain('color=black@0.55')
    expect(script.match(/color=white/g)?.length).toBeGreaterThanOrEqual(8)

    const result = spawnSync(
      ffmpegPath,
      [
        '-v',
        'error',
        '-i',
        posterPath,
        '-vf',
        'crop=160:120:(iw-160)/2:(ih-120)/2,format=rgb24',
        '-frames:v',
        '1',
        '-f',
        'rawvideo',
        'pipe:1',
      ],
      { maxBuffer: 160 * 120 * 3 + 1024 },
    )

    expect(result.status).toBe(0)

    let whitePixelCount = 0
    for (let offset = 0; offset < result.stdout.length; offset += 3) {
      if (
        result.stdout[offset] >= 245 &&
        result.stdout[offset + 1] >= 245 &&
        result.stdout[offset + 2] >= 245
      ) {
        whitePixelCount += 1
      }
    }

    expect(whitePixelCount).toBeGreaterThan(1_500)
  })
})
