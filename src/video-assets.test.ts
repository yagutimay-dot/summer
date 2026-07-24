// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { createHash } from 'node:crypto'
// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const newVideoPath = `${process.cwd()}/public/videos/夏季休暇のお知らせ-8秒.mp4`
const oldVideoPath = `${process.cwd()}/public/videos/暑中見舞.mp4`

describe('public video assets', () => {
  it('keeps only the approved eight-second summer closure video', () => {
    expect(existsSync(newVideoPath)).toBe(true)
    expect(statSync(newVideoPath).size).toBe(10_659_095)

    const hash = createHash('sha256')
      .update(readFileSync(newVideoPath))
      .digest('hex')
      .toUpperCase()

    expect(hash).toBe(
      '277748BC91FF68BC6D0CC68E2602C379B4AEABEFDCCCF9B0E73A52668C1CFFE5',
    )
    expect(existsSync(oldVideoPath)).toBe(false)
  })
})
