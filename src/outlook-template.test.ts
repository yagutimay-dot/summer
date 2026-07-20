// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const scriptPath = `${process.cwd()}/scripts/create-outlook-template.ps1`

describe('Outlook template generator', () => {
  it('creates an unsent template with blank recipient fields', () => {
    const script = readFileSync(scriptPath, 'utf8')

    expect(script).toContain("$mail.Subject = '暑中お見舞い・夏季休業のご案内'")
    expect(script).toContain("$mail.To = ''")
    expect(script).toContain("$mail.CC = ''")
    expect(script).toContain("$mail.BCC = ''")
    expect(script).toContain('$mail.HTMLBody = $html')
    expect(script).toContain('$mail.SaveAs($resolvedOutput, 2)')
    expect(script).not.toMatch(/\.Send\s*\(/)
    expect(script).not.toMatch(/\.Send\b/)
  })
})
