# Outlook Video Email Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep the current summer greeting page unchanged while adding a Japanese email landing page, a video-capable Outlook email, and a safe Outlook template-generation workflow.

**Architecture:** Add the email landing page as static content under `public/email/`, so Vite copies it to `/summer/email/` without changing the React application at `/summer/`. Build the email body as a separate table-based HTML document with an HTML5 video and Outlook-safe linked poster fallback. Generate the poster reproducibly from the existing MP4 and generate the local `.oft` file through an explicit PowerShell script that never sends mail.

**Tech Stack:** Vite 8, Vitest 4, static HTML and inline CSS, HTML5 video, Node.js 24, `ffmpeg-static`, PowerShell Outlook COM automation, GitHub Pages Actions

## Global Constraints

- Do not modify the current page at `https://yagutimay-dot.github.io/summer/` or its existing English content.
- Add the Japanese email landing page at `https://yagutimay-dot.github.io/summer/email/`.
- Preserve the existing video, dates, numbers, Japanese copy, and `#/summer-notice` route.
- Translate only these labels in the email page and email body: `Ecosystem` → `ご挨拶`, `Economics` → `夏季休業`, `Developers` → `営業再開`, `Governance` → `会社案内`, `Active Yielders` → `夏季休業期間`, `Join Discord` → `詳しく見る`, `Documentation` → `夏季休業のご案内`, `Library` → `お知らせ`.
- Keep `5.2K` unchanged.
- Use `https://yagutimay-dot.github.io/summer/` for the existing page and `https://yagutimay-dot.github.io/summer/email/` for all email detail links.
- Do not include an email address, phone number, recipient, JavaScript, iframe, or form in the email content.
- Set the Outlook template subject to `暑中お見舞い・夏季休業のご案内` and keep To, CC, and BCC empty.

---

## File Structure

- `public/email/index.html`: standalone Japanese email landing page; Vite copies it to `dist/email/index.html`.
- `public/email/assets/summer-greeting-poster.png`: fallback still frame generated from the existing MP4.
- `email/outlook-summer-greeting.html`: email-safe HTML body with HTML5 video and Outlook fallback.
- `email/README.md`: instructions for generating, opening, checking, and sending the Outlook template.
- `scripts/extract-email-poster.mjs`: reproducible video-frame extraction using `ffmpeg-static`.
- `scripts/create-outlook-template.ps1`: creates an unsent `.oft` file through Outlook COM.
- `src/email-page.test.ts`: contract tests for the new landing page and preservation of the existing page.
- `src/outlook-email.test.ts`: contract tests for email HTML, media, copy, and privacy constraints.
- `src/outlook-template.test.ts`: safety tests for the Outlook template generator.
- `.gitignore`: ignores locally generated `.oft` files.
- `package.json`, `package-lock.json`: add the reproducible poster-generation dependency and script.

---

### Task 1: Add the Separate Japanese Email Landing Page

**Files:**
- Create: `src/email-page.test.ts`
- Create: `public/email/index.html`
- Verify unchanged: `src/App.test.tsx`

**Interfaces:**
- Consumes: `/summer/videos/暑中見舞.mp4` and the approved Japanese copy.
- Produces: static route `/summer/email/` and poster URL `/summer/email/assets/summer-greeting-poster.png` for Task 2.

- [ ] **Step 1: Write the failing landing-page contract test**

Create `src/email-page.test.ts`:

```ts
// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const emailPagePath = `${process.cwd()}/public/email/index.html`

describe('email landing page', () => {
  it('adds a separate Japanese page without changing the current React page', () => {
    const html = readFileSync(emailPagePath, 'utf8')

    for (const text of [
      'ご挨拶',
      '夏季休業',
      '営業再開',
      '会社案内',
      '夏季休業期間',
      '詳しく見る',
      '夏季休業のご案内',
      'お知らせ',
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

    expect(html).toContain('src="/summer/videos/暑中見舞.mp4"')
    expect(html).toContain('poster="/summer/email/assets/summer-greeting-poster.png"')
    expect(html).toContain('2026年8月11日（火）〜8月16日（日）')
    expect(html).toContain('2026年8月17日（月）')
    expect(html).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
    expect(html).not.toMatch(/080-3700-4910|03-5806-4161/)
  })
})
```

- [ ] **Step 2: Run the new test and verify RED**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts
```

Expected: FAIL because `public/email/index.html` does not exist.

- [ ] **Step 3: Create the standalone email landing page**

Create `public/email/index.html` with a complete static document. Use the existing MP4 and the poster path that Task 2 will generate. Include all approved Japanese labels, `5.2K`, the greeting copy, closure dates, response notice, and a link back to `https://yagutimay-dot.github.io/summer/`. Use responsive CSS inside the file; do not import React, JavaScript, or the current components.

Required document skeleton:

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>暑中お見舞い・夏季休業のご案内</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; background: #f0f0f0; color: #263244; font-family: "Yu Gothic", "Hiragino Kaku Gothic ProN", sans-serif; }
      .shell { min-height: 100vh; padding: 20px; display: grid; place-items: center; }
      .hero { position: relative; width: min(100%, 1280px); min-height: calc(100vh - 40px); overflow: hidden; border-radius: 44px; }
      .hero video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .veil { position: absolute; inset: 0; background: rgba(244,247,251,.68); }
      .content { position: relative; min-height: calc(100vh - 40px); padding: 32px; display: flex; flex-direction: column; }
      .nav { display: flex; justify-content: center; gap: 28px; font-size: 14px; }
      .intro { margin: 9vh auto 0; max-width: 760px; text-align: center; }
      h1 { margin: 12px 0; color: #5e6470; font-size: clamp(40px, 7vw, 78px); font-weight: 400; line-height: 1.08; }
      .copy { line-height: 2; }
      .notice { margin: 36px auto 0; width: min(100%, 720px); padding: 26px; border: 1px solid rgba(255,255,255,.8); border-radius: 28px; background: rgba(255,255,255,.82); }
      .dates { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
      .footer { margin-top: auto; display: flex; justify-content: space-between; align-items: end; gap: 20px; }
      .metric, .docs { padding: 18px 22px; border-radius: 26px; background: rgba(255,255,255,.55); }
      .button { display: inline-block; margin-top: 10px; padding: 10px 18px; border-radius: 999px; background: #334a70; color: #fff; text-decoration: none; }
      @media (max-width: 720px) { .nav { display: none; } .dates { grid-template-columns: 1fr; } .footer { align-items: stretch; flex-direction: column; } }
    </style>
  </head>
  <body>
    <main class="shell">
      <section class="hero">
        <video src="/summer/videos/暑中見舞.mp4" poster="/summer/email/assets/summer-greeting-poster.png" autoplay muted loop playsinline controls></video>
        <div class="veil"></div>
        <div class="content">
          <nav class="nav" aria-label="ご案内"><span>ご挨拶</span><span>夏季休業</span><span>営業再開</span><span>会社案内</span></nav>
          <div class="intro">
            <p>株式会社デジタルキアロ</p>
            <h1>暑中お見舞い申し上げます</h1>
            <p class="copy">平素は格別のご高配を賜り、厚く御礼申し上げます。<br />誠に勝手ながら、弊社の夏季休業につきまして<br />ご案内を差し上げたくご連絡させていただきました。</p>
          </div>
          <section class="notice">
            <h2>夏季休業のご案内</h2>
            <div class="dates"><p><strong>休業期間</strong><br />2026年8月11日（火）〜8月16日（日）</p><p><strong>営業再開</strong><br />2026年8月17日（月）</p></div>
            <p>夏季休業中にいただいたご連絡、お問い合わせにつきましては、<br />夏季休業期間後に対応させていただきます。<br />ご迷惑をおかけいたしますが、ご了承くださいますようお願い申し上げます。</p>
          </section>
          <div class="footer"><div class="metric"><strong>5.2K</strong><br />夏季休業期間<br /><a class="button" href="https://yagutimay-dot.github.io/summer/email/">詳しく見る</a></div><div class="docs"><strong>夏季休業のご案内</strong><br />お知らせ<br /><a class="button" href="https://yagutimay-dot.github.io/summer/">現在のページへ戻る</a></div></div>
        </div>
      </section>
    </main>
  </body>
</html>
```

- [ ] **Step 4: Run the focused and preservation tests**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts src/App.test.tsx
```

Expected: both test files PASS. `src/App.test.tsx` must continue to find all existing English labels, proving the current React page is unchanged.

- [ ] **Step 5: Build and confirm the static route**

Run:

```powershell
npm.cmd run build
Test-Path dist\email\index.html
Select-String -Path dist\email\index.html -Pattern '夏季休業期間','/summer/videos/暑中見舞.mp4'
```

Expected: build exits 0, `Test-Path` returns `True`, and both patterns are found.

- [ ] **Step 6: Commit Task 1**

```powershell
git add src/email-page.test.ts public/email/index.html
git commit -m "feat: add Japanese email landing page"
```

---

### Task 2: Generate the Video Poster and Build the Email HTML

**Files:**
- Create: `scripts/extract-email-poster.mjs`
- Create: `public/email/assets/summer-greeting-poster.png`
- Create: `email/outlook-summer-greeting.html`
- Create: `src/outlook-email.test.ts`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: `public/videos/暑中見舞.mp4`, `/summer/email/`, and the approved Japanese copy.
- Produces: public poster URL `https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png` and email body file consumed by Task 3.

- [ ] **Step 1: Write the failing Outlook email contract test**

Create `src/outlook-email.test.ts`:

```ts
// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const emailPath = `${process.cwd()}/email/outlook-summer-greeting.html`
const posterPath = `${process.cwd()}/public/email/assets/summer-greeting-poster.png`

describe('Outlook summer greeting email', () => {
  it('uses video with a linked poster fallback and approved Japanese copy', () => {
    const html = readFileSync(emailPath, 'utf8')

    expect(html).toContain('<video')
    expect(html).toContain('https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4')
    expect(html).toContain('https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png')
    expect(html).toContain('href="https://yagutimay-dot.github.io/summer/email/"')
    expect(html).toContain('暑中お見舞い申し上げます')
    expect(html).toContain('夏季休業期間')
    expect(html).toContain('2026年8月11日（火）〜8月16日（日）')
    expect(html).toContain('2026年8月17日（月）')
    expect(html).toContain('<!--[if mso]>')
    expect(html).toContain('5.2K')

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
})
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
npm.cmd test -- src/outlook-email.test.ts
```

Expected: FAIL because the email HTML and poster do not exist.

- [ ] **Step 3: Add reproducible poster generation**

Run:

```powershell
npm.cmd install --save-dev ffmpeg-static
```

Add this script entry to `package.json`:

```json
"poster": "node scripts/extract-email-poster.mjs"
```

Create `scripts/extract-email-poster.mjs`:

```js
import { mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import ffmpegPath from 'ffmpeg-static'

const input = fileURLToPath(new URL('../public/videos/暑中見舞.mp4', import.meta.url))
const outputDirectory = fileURLToPath(new URL('../public/email/assets/', import.meta.url))
const output = fileURLToPath(
  new URL('../public/email/assets/summer-greeting-poster.png', import.meta.url),
)

if (!ffmpegPath) {
  throw new Error('ffmpeg-static did not provide an executable path')
}

mkdirSync(outputDirectory, { recursive: true })

const result = spawnSync(
  ffmpegPath,
  ['-y', '-ss', '00:00:01.000', '-i', input, '-frames:v', '1', '-vf', 'scale=1280:-2', output],
  { stdio: 'inherit' },
)

if (result.status !== 0) {
  throw new Error(`Poster extraction failed with status ${result.status}`)
}
```

Run:

```powershell
npm.cmd run poster
Get-Item public\email\assets\summer-greeting-poster.png | Select-Object Length
```

Expected: extraction exits 0 and the PNG is larger than 10,000 bytes.

- [ ] **Step 4: Create the Outlook-safe email HTML**

Create `email/outlook-summer-greeting.html` exactly as this complete UTF-8 document:

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>暑中お見舞い・夏季休業のご案内</title>
  </head>
  <body style="margin:0;padding:0;background:#f0f0f0;color:#263244;font-family:'Yu Gothic','Hiragino Kaku Gothic ProN',Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f0f0f0;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:#ffffff;border-radius:28px;">
            <tr>
              <td style="padding:20px 20px 12px;text-align:center;font-size:13px;color:#3b4960;">ご挨拶　｜　夏季休業　｜　営業再開　｜　会社案内</td>
            </tr>
            <tr>
              <td align="center" style="padding:8px 20px;">
                <!--[if mso]>
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td>
                  <a href="https://yagutimay-dot.github.io/summer/email/">
                    <img src="https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png" width="600" alt="暑中お見舞い動画を再生" style="display:block;width:100%;max-width:600px;border:0;border-radius:24px;" />
                  </a>
                </td></tr></table>
                <![endif]-->
                <!--[if !mso]><!-->
                <video width="600" autoplay muted loop playsinline controls poster="https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png" style="display:block;width:100%;max-width:600px;border-radius:24px;">
                  <source src="https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4" type="video/mp4" />
                  <a href="https://yagutimay-dot.github.io/summer/email/">
                    <img src="https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png" width="600" alt="暑中お見舞い動画を再生" style="display:block;width:100%;max-width:600px;border:0;border-radius:24px;" />
                  </a>
                </video>
                <!--<![endif]-->
              </td>
            </tr>
            <tr>
              <td style="padding:0 34px 28px;">
                <p style="margin:24px 0 8px;text-align:center;font-size:13px;letter-spacing:.18em;color:#3b4960;">株式会社デジタルキアロ</p>
                <h1 style="margin:0;text-align:center;font-size:38px;line-height:1.3;font-weight:400;color:#5e6470;">暑中お見舞い申し上げます</h1>
                <p style="margin:20px 0;text-align:center;font-size:15px;line-height:2;color:#5e6470;">平素は格別のご高配を賜り、厚く御礼申し上げます。<br />誠に勝手ながら、弊社の夏季休業につきまして<br />ご案内を差し上げたくご連絡させていただきました。</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f7fa;border-radius:22px;">
                  <tr><td style="padding:24px;">
                    <h2 style="margin:0 0 14px;font-size:20px;color:#263b57;">夏季休業のご案内</h2>
                    <p style="margin:0 0 12px;line-height:1.8;"><strong>休業期間</strong><br />2026年8月11日（火）〜8月16日（日）</p>
                    <p style="margin:0;line-height:1.8;"><strong>営業再開</strong><br />2026年8月17日（月）</p>
                  </td></tr>
                </table>
                <p style="margin:20px 0;text-align:center;line-height:1.9;">夏季休業中にいただいたご連絡、お問い合わせにつきましては、<br />夏季休業期間後に対応させていただきます。<br />ご迷惑をおかけいたしますが、ご了承くださいますようお願い申し上げます。</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                  <td style="padding:16px;background:#f5f7fa;border-radius:18px;"><strong style="font-size:24px;">5.2K</strong><br /><span style="font-size:12px;color:#5e6470;">夏季休業期間</span></td>
                  <td width="16"></td>
                  <td style="padding:16px;background:#f5f7fa;border-radius:18px;"><strong>夏季休業のご案内</strong><br /><span style="font-size:12px;color:#5e6470;">お知らせ</span></td>
                </tr></table>
                <p style="margin:24px 0 0;text-align:center;"><a href="https://yagutimay-dot.github.io/summer/email/" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#334a70;color:#ffffff;text-decoration:none;">詳しく見る</a></p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
```

- [ ] **Step 5: Run the email tests and production build**

Run:

```powershell
npm.cmd test -- src/outlook-email.test.ts src/email-page.test.ts
npm.cmd run build
Test-Path dist\email\assets\summer-greeting-poster.png
```

Expected: both test files PASS, build exits 0, and `Test-Path` returns `True`.

- [ ] **Step 6: Commit Task 2**

```powershell
git add package.json package-lock.json scripts/extract-email-poster.mjs public/email/assets/summer-greeting-poster.png email/outlook-summer-greeting.html src/outlook-email.test.ts
git commit -m "feat: add Outlook video email assets"
```

---

### Task 3: Add the Safe Outlook Template Generator and Instructions

**Files:**
- Create: `scripts/create-outlook-template.ps1`
- Create: `src/outlook-template.test.ts`
- Create: `email/README.md`
- Modify: `.gitignore`
- Generate locally: `email/outlook-summer-greeting.oft`

**Interfaces:**
- Consumes: absolute path to `email/outlook-summer-greeting.html` from Task 2.
- Produces: unsent `email/outlook-summer-greeting.oft` with subject set and all recipient fields empty.

- [ ] **Step 1: Write the failing template-safety test**

Create `src/outlook-template.test.ts`:

```ts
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
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
npm.cmd test -- src/outlook-template.test.ts
```

Expected: FAIL because the PowerShell script does not exist.

- [ ] **Step 3: Create the Outlook template generator**

Create `scripts/create-outlook-template.ps1`:

```powershell
param(
  [string]$HtmlPath = (Join-Path $PSScriptRoot '..\email\outlook-summer-greeting.html'),
  [string]$OutputPath = (Join-Path $PSScriptRoot '..\email\outlook-summer-greeting.oft')
)

$resolvedHtml = (Resolve-Path -LiteralPath $HtmlPath).Path
$resolvedOutput = [System.IO.Path]::GetFullPath($OutputPath)
$html = Get-Content -LiteralPath $resolvedHtml -Raw -Encoding UTF8

$outlook = New-Object -ComObject Outlook.Application
$mail = $outlook.CreateItem(0)
$mail.Subject = '暑中お見舞い・夏季休業のご案内'
$mail.To = ''
$mail.CC = ''
$mail.BCC = ''
$mail.HTMLBody = $html
$mail.SaveAs($resolvedOutput, 2)

[void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($mail)
[void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($outlook)

Write-Output $resolvedOutput
```

- [ ] **Step 4: Add local artifact protection and operator instructions**

Append to `.gitignore`:

```gitignore
email/*.oft
```

Create `email/README.md` with these exact operational points:

```markdown
# Outlookでの確認と送信

1. `powershell -ExecutionPolicy Bypass -File scripts/create-outlook-template.ps1` を実行します。
2. 作成された `email/outlook-summer-greeting.oft` をダブルクリックします。
3. 宛先、CC、BCCが空欄であることを確認します。
4. 件名が「暑中お見舞い・夏季休業のご案内」であることを確認します。
5. クラシック版Outlookでは動画の代わりに静止画が表示されます。静止画をクリックし、`https://yagutimay-dot.github.io/summer/email/` が開くことを確認します。
6. 宛先を入力し、自分宛てにテスト送信します。
7. 受信メールで本文、静止画、日付、詳細リンクを確認してから本番宛先へ送信します。

動画対応メールソフトではHTML5動画が表示されます。クラシック版Outlookや動画非対応メールソフトでは静止画が表示されます。宛先リストはテンプレートに保存しません。
```

- [ ] **Step 5: Run the safety tests**

Run:

```powershell
npm.cmd test -- src/outlook-template.test.ts src/outlook-email.test.ts
git check-ignore email\example.oft
```

Expected: both test files PASS and `git check-ignore` prints `email/example.oft`.

- [ ] **Step 6: Generate the local Outlook template**

Run only on the Windows desktop with classic Outlook installed:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\create-outlook-template.ps1
Get-Item email\outlook-summer-greeting.oft | Select-Object FullName,Length
```

Expected: the `.oft` file exists and has a non-zero length. Do not enter a recipient and do not send mail during generation.

- [ ] **Step 7: Commit Task 3**

```powershell
git add .gitignore scripts/create-outlook-template.ps1 src/outlook-template.test.ts email/README.md
git commit -m "feat: add safe Outlook template workflow"
```

---

### Task 4: Final Review, Deployment, and Live Verification

**Files:**
- Verify: all files changed in Tasks 1–3
- Verify local artifact: `email/outlook-summer-greeting.oft`
- Verify deployment: `.github/workflows/deploy-pages.yml`

**Interfaces:**
- Consumes: committed landing page, poster, email HTML, and template generator.
- Produces: live email page and a verified local Outlook template; no additional code interface.

- [ ] **Step 1: Run the complete verification suite**

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git status --short --branch
```

Expected: all tests PASS, build exits 0, `git diff --check` prints nothing, and the worktree is clean except for the ignored local `.oft` file.

- [ ] **Step 2: Verify the current page preservation contract**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: the existing hero test still finds `Ecosystem`, `Economics`, `Developers`, `Governance`, `Active Yielders`, `Join Discord`, `Documentation`, and `Library`.

- [ ] **Step 3: Request final code review**

Use `superpowers:requesting-code-review` and review the full implementation diff against the commit immediately before Task 1. Required review focus: current page preservation, email-client safety, recipient privacy, media fallbacks, reproducible assets, PowerShell no-send guarantee, and GitHub Pages paths.

- [ ] **Step 4: Integrate and push the approved branch**

Use `superpowers:finishing-a-development-branch`. Select local merge to `main`, rerun the complete test suite on merged `main`, then push `main` to `origin`.

- [ ] **Step 5: Verify GitHub Pages deployment**

Open the latest `Deploy to GitHub Pages` workflow run and verify both `build` and `deploy` succeed. Then verify:

```text
https://yagutimay-dot.github.io/summer/        → existing page, existing English labels unchanged
https://yagutimay-dot.github.io/summer/email/  → Japanese email landing page
https://yagutimay-dot.github.io/summer/email/assets/summer-greeting-poster.png → HTTP 200 image
https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4 → playable MP4
```

- [ ] **Step 6: Verify the live email page in a browser**

Confirm the email page shows the Japanese labels, `5.2K`, approved dates and messages, video or poster, and no email address or phone number. Confirm the existing root page still shows its original English labels.

- [ ] **Step 7: Hand off the Outlook file without sending**

Provide the absolute local path to `email/outlook-summer-greeting.oft`, the public email-page URL, and the instructions in `email/README.md`. Do not populate recipients or send the email.
