// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const scriptPath = `${process.cwd()}/scripts/create-outlook-template.ps1`
const readmePath = `${process.cwd()}/email/README.md`

describe('Outlook template generator', () => {
  it('creates an unsent template with blank recipient fields', () => {
    const script = readFileSync(scriptPath, 'utf8')
    const readme = readFileSync(readmePath, 'utf8')

    expect(script).toContain("$mail.Subject = '夏季休暇のお知らせ'")
    expect(script).not.toContain("$mail.Subject = '暑中お見舞い・夏季休業のご案内'")
    expect(readme).toContain('件名が「夏季休暇のお知らせ」であること')
    expect(readme).not.toContain('件名が「暑中お見舞い・夏季休業のご案内」であること')
    expect(script).toContain("$mail.To = ''")
    expect(script).toContain("$mail.CC = ''")
    expect(script).toContain("$mail.BCC = ''")
    expect(script).toContain('$mail.HTMLBody = $html')
    expect(script).toContain('$mail.SaveAs($resolvedOutput, 2)')
    expect(script).not.toMatch(/\.Send\s*\(/)
    expect(script).not.toMatch(/\.Send\b/)
  })
})
