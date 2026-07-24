# 夏季休暇動画と表記の統一 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** サイトとメールの動画を8秒版へ差し替え、見出し・文書タイトル・Outlook件名を「夏季休暇のお知らせ」に統一する。

**Architecture:** 新しいMP4を別名の公開アセットとして追加し、React、静的メール、Outlookメール、ポスター生成スクリプトの参照を明示的に更新する。表示面ごとにテストを先に変更し、最後にアセット契約テストを追加して旧MP4を削除する。

**Tech Stack:** React 19、TypeScript、Vite、Vitest、Testing Library、静的HTML、PowerShell、FFmpeg、GitHub Pages

## Global Constraints

- 採用する動画は `public/videos/夏季休暇のお知らせ-8秒.mp4` とする。
- 元ファイルのサイズは正確に `10659095` bytes、SHA-256は正確に `277748BC91FF68BC6D0CC68E2602C379B4AEABEFDCCCF9B0E73A52668C1CFFE5` とする。
- Reactトップページ、React案内ページ、メール用公開ページ、Outlook用HTMLメールの見出しは正確に `夏季休暇のお知らせ` とする。
- ルート `index.html` のタイトルは正確に `2026 — 夏季休暇のお知らせ` とする。
- メール用公開ページとOutlook用HTMLメールのHTMLタイトルは正確に `夏季休暇のお知らせ` とする。
- Outlook送信用スクリプトの件名と手順書の確認用件名は正確に `夏季休暇のお知らせ` とする。
- 新動画から `public/email/assets/summer-greeting-poster.png` を再生成し、中央再生マークと出力先を維持する。
- 旧ファイル `public/videos/暑中見舞.mp4` は削除する。
- 未依頼の `public/videos/暑中見舞-11.mp4` は変更、追加、削除、コミットしない。
- 動画の自動再生、ループ、ミュート、インライン再生、コントロールの既存設定を維持する。
- 日付、本文、会社名、リンク文言、リンク先、レイアウト、className、色、アイコン、Motion設定、依存関係を変更しない。
- 過去の設計書と実装計画は変更しない。

---

### Task 1: React表示とルート文書タイトルを更新

**Files:**
- Add: `public/videos/夏季休暇のお知らせ-8秒.mp4`
- Modify: `src/App.test.tsx:13-65`
- Modify: `src/components/SummerNoticePage.test.tsx:31-118`
- Modify: `src/index-html.test.ts:9-15`
- Modify: `src/components/Hero.tsx:7-36`
- Modify: `src/components/SummerNoticePage.tsx:5-81`
- Modify: `index.html:7`

**Interfaces:**
- Consumes: `import.meta.env.BASE_URL`、ユーザー提供の8秒MP4
- Produces: 2つのReact画面で `/summer/videos/夏季休暇のお知らせ-8秒.mp4` を参照し、承認済み見出しとルートタイトルを表示する実装

- [ ] **Step 1: Reactトップページの失敗テストを書く**

`src/App.test.tsx` の見出しと動画URLの期待値を変更し、旧見出しと旧動画URLの不在も確認する。

```tsx
expect(screen.getByRole('heading', { name: '夏季休暇のお知らせ' })).toBeInTheDocument()
expect(screen.queryByRole('heading', { name: '暑中お見舞い申し上げます' })).not.toBeInTheDocument()

expect(video).toHaveAttribute(
  'src',
  '/summer/videos/夏季休暇のお知らせ-8秒.mp4',
)
expect(video).not.toHaveAttribute('src', '/summer/videos/暑中見舞.mp4')
expect(video).toHaveAttribute('autoplay')
expect(video).toHaveAttribute('loop')
expect(video).toHaveAttribute('playsinline')
expect(video).toHaveProperty('muted', true)
```

- [ ] **Step 2: React案内ページの失敗テストを書く**

`src/components/SummerNoticePage.test.tsx` の2つの見出し検索と動画URLを新表記へ変更する。

```tsx
expect(
  screen.getByRole('heading', { name: '夏季休暇のお知らせ' }),
).toBeInTheDocument()
expect(
  screen.queryByRole('heading', { name: '暑中お見舞い申し上げます' }),
).not.toBeInTheDocument()

expect(video).toHaveAttribute(
  'src',
  '/summer/videos/夏季休暇のお知らせ-8秒.mp4',
)
expect(video).not.toHaveAttribute('src', '/summer/videos/暑中見舞.mp4')
```

コントラスト検証のパネル取得も次の見出しへ変更する。

```tsx
const panel = screen.getByRole('heading', { name: '夏季休暇のお知らせ' })
  .parentElement
```

- [ ] **Step 3: ルート文書タイトルの失敗テストを書く**

`src/index-html.test.ts` のタイトル期待値を変更し、旧タイトルの不在を確認する。

```ts
expect(html).toContain('<title>2026 — 夏季休暇のお知らせ</title>')
expect(html).not.toContain('<title>2026 — 暑中お見舞い</title>')
expect(html).not.toContain('<title>RIVR')
```

- [ ] **Step 4: 対象テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/components/SummerNoticePage.test.tsx src/index-html.test.ts
```

Expected: FAIL。旧見出し、旧動画URL、旧文書タイトルが残っているため失敗する。

- [ ] **Step 5: 新しい動画を専用worktreeへコピーして検証する**

実行時の専用worktree内で次を実行する。元ファイルはメイン作業フォルダにある未追跡ファイルである。

```powershell
Copy-Item -LiteralPath 'C:\Users\user\Documents\暑中見舞ＨＰ\public\videos\夏季休暇のお知らせ-8秒.mp4' -Destination 'public\videos\夏季休暇のお知らせ-8秒.mp4'
Get-Item 'public\videos\夏季休暇のお知らせ-8秒.mp4' | Select-Object Name,Length
Get-FileHash 'public\videos\夏季休暇のお知らせ-8秒.mp4' -Algorithm SHA256
```

Expected: `Length` は `10659095`、SHA-256は `277748BC91FF68BC6D0CC68E2602C379B4AEABEFDCCCF9B0E73A52668C1CFFE5`。

- [ ] **Step 6: React実装とルートタイトルを最小変更する**

`src/components/Hero.tsx` の定数と見出しを変更する。

```tsx
const VIDEO_URL = `${import.meta.env.BASE_URL}videos/夏季休暇のお知らせ-8秒.mp4`
```

```tsx
<motion.h1
  className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-[#5E6470] mb-2 tracking-tight leading-[1.05]"
  initial={{ opacity: 0, scale: 0.98 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.2 }}
>
  夏季休暇のお知らせ
</motion.h1>
```

`src/components/SummerNoticePage.tsx` の定数と主見出しを変更する。

```tsx
const VIDEO_URL = `${import.meta.env.BASE_URL}videos/夏季休暇のお知らせ-8秒.mp4`
```

```tsx
<h1 className="text-center text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
  夏季休暇のお知らせ
</h1>
```

`index.html` のタイトルだけを変更する。

```html
<title>2026 — 夏季休暇のお知らせ</title>
```

- [ ] **Step 7: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/components/SummerNoticePage.test.tsx src/index-html.test.ts
```

Expected: PASS。既存の動画属性、再生制御、リンク、本文、コントラスト検証も成功する。

- [ ] **Step 8: Task 1の差分を検査する**

Run:

```powershell
git diff --check
git status --short
```

Expected: Task 1の7ファイルと新動画だけが変更対象で、`public/videos/暑中見舞-11.mp4` は表示されない。旧 `暑中見舞.mp4` はこのタスクではまだ削除しない。

- [ ] **Step 9: Task 1をコミットする**

```powershell
git add -- 'public/videos/夏季休暇のお知らせ-8秒.mp4' 'src/App.test.tsx' 'src/components/SummerNoticePage.test.tsx' 'src/index-html.test.ts' 'src/components/Hero.tsx' 'src/components/SummerNoticePage.tsx' 'index.html'
git commit -m "feat: update site video and summer closure heading"
```

---

### Task 2: メール、Outlook件名、ポスターを更新

**Files:**
- Modify: `src/email-page.test.ts:9-55`
- Modify: `src/outlook-email.test.ts:15-78`
- Modify: `src/outlook-template.test.ts:7-23`
- Modify: `public/email/index.html:6-36`
- Modify: `email/outlook-summer-greeting.html:6-38`
- Modify: `scripts/create-outlook-template.ps1:10`
- Modify: `email/README.md:4`
- Modify: `scripts/extract-email-poster.mjs:6`
- Regenerate: `public/email/assets/summer-greeting-poster.png`

**Interfaces:**
- Consumes: Task 1で追加した `public/videos/夏季休暇のお知らせ-8秒.mp4`
- Produces: 新動画URL、新見出し、新タイトル、新件名を使用するメール成果物と、新動画由来のポスター画像

- [ ] **Step 1: メール用公開ページの失敗テストを書く**

`src/email-page.test.ts` の承認済み文字列と動画URLを変更する。

```ts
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
expect(html).toContain('src="/summer/videos/夏季休暇のお知らせ-8秒.mp4"')
expect(html).not.toContain('src="/summer/videos/暑中見舞.mp4"')
```

- [ ] **Step 2: Outlook用HTMLメールとポスター入力の失敗テストを書く**

`src/outlook-email.test.ts` の動画URLと見出しを変更し、HTMLタイトルとポスター生成入力を追加検証する。

```ts
expect(html).toContain('<title>夏季休暇のお知らせ</title>')
expect(html).toContain(
  'https://yagutimay-dot.github.io/summer/videos/夏季休暇のお知らせ-8秒.mp4',
)
expect(html).not.toContain(
  'https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4',
)
expect(html).toContain('夏季休暇のお知らせ')
expect(html).not.toContain('暑中お見舞い申し上げます')

expect(posterScript).toContain(
  "../public/videos/夏季休暇のお知らせ-8秒.mp4",
)
expect(posterScript).not.toContain("../public/videos/暑中見舞.mp4")
```

既存のポスターサイズ、中央白色画素、動画・ポスターのフォールバック、安全性検証は残す。

- [ ] **Step 3: Outlook件名と手順書の失敗テストを書く**

`src/outlook-template.test.ts` にREADME読込を追加する。

```ts
const readmePath = `${process.cwd()}/email/README.md`
```

テスト内でスクリプトとREADMEの件名を検証する。

```ts
const readme = readFileSync(readmePath, 'utf8')

expect(script).toContain("$mail.Subject = '夏季休暇のお知らせ'")
expect(script).not.toContain(
  "$mail.Subject = '暑中お見舞い・夏季休業のご案内'",
)
expect(readme).toContain('件名が「夏季休暇のお知らせ」であること')
expect(readme).not.toContain('件名が「暑中お見舞い・夏季休業のご案内」であること')
```

- [ ] **Step 4: 対象テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts src/outlook-email.test.ts src/outlook-template.test.ts
```

Expected: FAIL。静的HTML、Outlook HTML、件名、README、ポスター入力が旧表記と旧動画URLのため失敗する。

- [ ] **Step 5: メール用公開ページを変更する**

`public/email/index.html` のタイトル、動画URL、主見出しを次の値へ変更する。

```html
<title>夏季休暇のお知らせ</title>
```

```html
<video src="/summer/videos/夏季休暇のお知らせ-8秒.mp4" poster="/summer/email/assets/summer-greeting-poster.png" autoplay muted loop playsinline controls></video>
```

```html
<h1>夏季休暇のお知らせ</h1>
```

- [ ] **Step 6: Outlook用HTMLメールを変更する**

`email/outlook-summer-greeting.html` のタイトル、`source` URL、主見出しを変更する。

```html
<title>夏季休暇のお知らせ</title>
```

```html
<source src="https://yagutimay-dot.github.io/summer/videos/夏季休暇のお知らせ-8秒.mp4" type="video/mp4" />
```

```html
<h1 style="margin:0;text-align:center;font-size:38px;line-height:1.3;font-weight:400;color:#5e6470;">夏季休暇のお知らせ</h1>
```

MSO条件付きコメント、ポスターURL、リンク先、インラインスタイルは変更しない。

- [ ] **Step 7: Outlook件名、README、ポスター生成入力を変更する**

`scripts/create-outlook-template.ps1`:

```powershell
$mail.Subject = '夏季休暇のお知らせ'
```

`email/README.md` の手順4:

```markdown
4. 件名が「夏季休暇のお知らせ」であることを確認します。
```

`scripts/extract-email-poster.mjs`:

```js
const input = fileURLToPath(
  new URL('../public/videos/夏季休暇のお知らせ-8秒.mp4', import.meta.url),
)
```

- [ ] **Step 8: 新動画からポスターを再生成する**

Run:

```powershell
npm.cmd run poster
Get-Item 'public\email\assets\summer-greeting-poster.png' | Select-Object Name,Length
```

Expected: commandはexit code 0。PNGは再生成され、`Length` は `10000` bytesより大きい。

- [ ] **Step 9: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts src/outlook-email.test.ts src/outlook-template.test.ts
```

Expected: PASS。新しい表記・URL・件名・ポスター入力と、既存のフォールバック・安全性・中央再生マーク検証が成功する。

- [ ] **Step 10: Task 2の差分を検査する**

Run:

```powershell
git diff --check
git status --short
```

Expected: Task 2の9ファイルだけが新たに変更され、`public/videos/暑中見舞-11.mp4` は表示されない。

- [ ] **Step 11: Task 2をコミットする**

```powershell
git add -- 'src/email-page.test.ts' 'src/outlook-email.test.ts' 'src/outlook-template.test.ts' 'public/email/index.html' 'email/outlook-summer-greeting.html' 'scripts/create-outlook-template.ps1' 'email/README.md' 'scripts/extract-email-poster.mjs' 'public/email/assets/summer-greeting-poster.png'
git commit -m "feat: update email video and summer closure copy"
```

---

### Task 3: 旧動画を削除してアセット契約を固定

**Files:**
- Create: `src/video-assets.test.ts`
- Delete: `public/videos/暑中見舞.mp4`

**Interfaces:**
- Consumes: Task 1で追加した正しい8秒MP4と、Task 2で更新した全参照
- Produces: 新動画のサイズ・ハッシュと旧動画不在を自動検証する最終アセット構成

- [ ] **Step 1: アセット契約の失敗テストを書く**

`src/video-assets.test.ts` を作成する。

```ts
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
```

- [ ] **Step 2: アセット契約テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/video-assets.test.ts
```

Expected: FAIL。新動画の存在・サイズ・ハッシュは成功し、旧 `暑中見舞.mp4` がまだ存在するため最後の期待値だけが失敗する。

- [ ] **Step 3: 旧動画を削除する**

```powershell
git rm -- 'public/videos/暑中見舞.mp4'
```

未依頼の `public/videos/暑中見舞-11.mp4` は操作しない。

- [ ] **Step 4: アセット契約テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/video-assets.test.ts
```

Expected: PASS。新動画の存在・サイズ・ハッシュと旧動画不在がすべて確認される。

- [ ] **Step 5: 全テスト、本番ビルド、本番参照を検証する**

Run:

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git grep -n '暑中見舞.mp4' HEAD -- index.html src/components public/email email scripts
Select-String -Path 'dist\assets\*.js','dist\email\index.html' -Pattern '夏季休暇のお知らせ-8秒.mp4'
Get-Item 'dist\videos\夏季休暇のお知らせ-8秒.mp4' | Select-Object Name,Length
Write-Output "old_dist_video_exists=$(Test-Path 'dist\videos\暑中見舞.mp4')"
```

Expected:

- 全テストPASS。
- TypeScriptとViteの本番ビルド成功。
- whitespace errorなし。
- 本番ソースに旧動画参照は0件。
- 生成JavaScriptとメール用HTMLに新動画名が見つかる。
- `dist/videos/夏季休暇のお知らせ-8秒.mp4` は `10659095` bytes。
- `old_dist_video_exists=False`。

- [ ] **Step 6: 変更範囲と未依頼ファイルを確認する**

Run:

```powershell
git diff --name-only HEAD~2
git status --short
```

Expected: 計画対象ファイルと旧動画削除だけ。メイン作業フォルダの未追跡 `public/videos/暑中見舞-11.mp4` は専用worktreeへ持ち込まれておらず、コミット対象に含まれない。

- [ ] **Step 7: Task 3をコミットする**

```powershell
git add -- 'src/video-assets.test.ts'
git commit -m "chore: remove superseded summer video"
```

---

### Task 4: 統合前検証と公開後の実画面確認

**Files:**
- Verify only: `src/`, `index.html`, `public/`, `email/`, `scripts/`

**Interfaces:**
- Consumes: Task 1からTask 3のレビュー済みコミット
- Produces: 統合・公開可能であることを示すテスト、ビルド、差分、ブラウザ確認結果

- [ ] **Step 1: ブランチ全体を再検証する**

Run:

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git status --short --branch
```

Expected: 全テストPASS、本番ビルド成功、whitespace errorなし、作業ツリーclean。

- [ ] **Step 2: 仕様を検索で再確認する**

Run:

```powershell
git grep -n '夏季休暇のお知らせ-8秒.mp4' HEAD -- src public email scripts
git grep -n '夏季休暇のお知らせ' HEAD -- src index.html public/email email scripts
git grep -n '暑中見舞.mp4' HEAD -- index.html src/components public/email email scripts
git ls-tree -r --name-only HEAD -- 'public/videos'
```

Expected:

- 新動画名がReact、メール、Outlook、ポスター生成スクリプトに存在する。
- 新見出し・タイトル・件名がすべての承認済み対象に存在する。
- 本番対象の旧動画参照は0件。
- Gitツリーには `public/videos/夏季休暇のお知らせ-8秒.mp4` があり、`public/videos/暑中見舞.mp4` と `public/videos/暑中見舞-11.mp4` はない。

- [ ] **Step 3: レビュー済みブランチを承認された方法で統合する**

`superpowers:finishing-a-development-branch` に従って統合方法を選択してもらう。`main` へ統合する場合、メイン作業フォルダに残る未追跡の新動画は、追跡済みブランチ内ファイルとSHA-256が一致することを確認してから一時バックアップへ移動する。統合後に追跡済みファイルのハッシュを再確認し、一致した場合だけバックアップを削除する。`暑中見舞-11.mp4` は移動も削除もしない。

- [ ] **Step 4: 統合後のmainを再検証して公開する**

メイン作業フォルダには他のlinked worktreeが残っているため、統合後のテストは次を使用する。

```powershell
npm.cmd test -- --run --exclude '.worktrees/**'
npm.cmd run build
git diff --check origin/main HEAD
```

Expected: main本体の全テストPASS、本番ビルド成功、whitespace errorなし。成功後に `origin/main` へpushする。

- [ ] **Step 5: GitHub Pages公開を確認する**

対象コミットの `Deploy to GitHub Pages` ワークフローが `completed` かつ `success` になるまで確認する。

- [ ] **Step 6: 公開トップページと案内ページを確認する**

[公開トップページ](https://yagutimay-dot.github.io/summer/) を再読込し、次を確認する。

- 見出しが `夏季休暇のお知らせ`。
- タブ名が `2026 — 夏季休暇のお知らせ`。
- 動画URLが `/summer/videos/夏季休暇のお知らせ-8秒.mp4`。
- 動画がミュート、自動再生、ループ、インライン再生。
- 2つの「詳しく見る」が `#/summer-notice` へ移動する。

案内ページで次を確認する。

- 見出しが `夏季休暇のお知らせ`。
- 同じ新動画URLを使用する。
- 再生・停止ボタンが動作する。
- 日付、本文、トップページへ戻るリンクが維持される。

- [ ] **Step 7: 公開メール用ページと動画ファイルを確認する**

[メール用ページ](https://yagutimay-dot.github.io/summer/email/) を再読込し、次を確認する。

- HTMLタイトルと見出しが `夏季休暇のお知らせ`。
- 動画URLが新動画。
- 新しいポスター、日付、本文、リンクが維持される。

次の公開ファイルを確認する。

- `https://yagutimay-dot.github.io/summer/videos/夏季休暇のお知らせ-8秒.mp4` はHTTP成功で再生可能。
- `https://yagutimay-dot.github.io/summer/videos/暑中見舞.mp4` は公開成果物に存在しない。

Task 4ではファイルを変更しないため、新しいコミットは作成しない。
