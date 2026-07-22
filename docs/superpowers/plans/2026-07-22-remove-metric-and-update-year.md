# 5.2K削除と2026表記への変更 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップページとメール関連成果物から `5.2K` を完全に削除し、公開トップページの `RIVR` を `2026`、文書タイトルを `2026 — 暑中お見舞い` に変更する。

**Architecture:** Reactトップページは既存コンポーネントの該当テキスト要素だけを変更し、静的メールページとOutlook用メールは各HTMLの数値マークアップだけを削除する。各表示面の既存テストを先に「存在しない」契約へ更新し、静的な文書タイトルには専用の小さなHTMLテストを追加する。

**Tech Stack:** React 19、TypeScript、Vite、Vitest、Testing Library、静的HTML、GitHub Pages

## Global Constraints

- `5.2K` はReactトップページ、`public/email/`、`email/` のすべてから削除する。
- 「夏季休業期間」は3つの表示面すべてに残す。
- 画面上のワードマークは正確に `2026` とする。
- `index.html` の文書タイトルは正確に `2026 — 暑中お見舞い` とする。
- CSSで隠さず、`5.2K` のマークアップ要素そのものを削除する。
- 動画、リンク先、日付、本文、他の日本語ラベル、className、アイコン、Motion設定、依存関係は変更しない。
- 過去の設計書・計画書・テストの説明名に含まれる履歴上の `RIVR` は置換しない。

---

### Task 1: Reactトップページの数値削除と2026表記

**Files:**
- Modify: `src/App.test.tsx:10-48`
- Create: `src/index-html.test.ts`
- Modify: `src/components/BottomLeftCard.tsx:12-17`
- Modify: `src/components/Navbar.tsx:33-36`
- Modify: `index.html:7`

**Interfaces:**
- Consumes: `App` が描画する既存のホーム画面、`process.cwd()` から読み込めるルート `index.html`
- Produces: `5.2K` を含まず、ワードマーク `2026` を表示し、文書タイトルが `2026 — 暑中お見舞い` のReactトップページ

- [ ] **Step 1: React表示の失敗テストを書く**

`src/App.test.tsx` の `5.2K` の存在確認を不在確認へ変更し、ワードマークの新旧表記を確認する。

```tsx
expect(screen.queryByText('5.2K')).not.toBeInTheDocument()
expect(screen.getByText('夏季休業期間')).toBeInTheDocument()
expect(screen.getByText('2026')).toBeInTheDocument()
expect(screen.queryByText('RIVR')).not.toBeInTheDocument()
```

- [ ] **Step 2: 文書タイトルの失敗テストを書く**

`src/index-html.test.ts` を次の内容で作成する。

```ts
// @ts-ignore The app TypeScript project excludes Node types; Vitest provides this module at runtime.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

declare const process: { cwd(): string }

const rootHtmlPath = `${process.cwd()}/index.html`

describe('root HTML shell', () => {
  it('uses the approved 2026 Japanese document title', () => {
    const html = readFileSync(rootHtmlPath, 'utf8')

    expect(html).toContain('<title>2026 — 暑中お見舞い</title>')
    expect(html).not.toContain('<title>RIVR')
  })
})
```

- [ ] **Step 3: 対象テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/index-html.test.ts
```

Expected: FAIL。現在の画面に `5.2K` と `RIVR` があり、`index.html` のタイトルが `RIVR — Fluid Asset Streams` のため失敗する。

- [ ] **Step 4: React表示を最小変更する**

`src/components/BottomLeftCard.tsx` の数値用 `span` だけを削除し、「夏季休業期間」の `span` とそのラッパーは残す。

```tsx
<div className="flex flex-col">
  <span className="text-[10px] md:text-[12px] font-normal text-[rgba(30,50,90,0.6)] uppercase tracking-wider">
    夏季休業期間
  </span>
</div>
```

`src/components/Navbar.tsx` のモバイル用ワードマークを変更する。

```tsx
<div className="md:hidden">
  <span className="font-regular tracking-tighter text-xl text-[rgba(30,50,90,0.9)]">2026</span>
</div>
```

`index.html` のタイトルだけを変更する。

```html
<title>2026 — 暑中お見舞い</title>
```

- [ ] **Step 5: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/index-html.test.ts
```

Expected: PASS。トップページの既存コンテンツ・動画・2つの詳細リンクに関するテストも同時に成功する。

- [ ] **Step 6: Task 1の差分を検査する**

Run:

```powershell
git diff --check
git diff --name-only
```

Expected: whitespace errorなし。変更対象は `src/App.test.tsx`、`src/index-html.test.ts`、`src/components/BottomLeftCard.tsx`、`src/components/Navbar.tsx`、`index.html` のみ。

- [ ] **Step 7: Task 1をコミットする**

```powershell
git add src/App.test.tsx src/index-html.test.ts src/components/BottomLeftCard.tsx src/components/Navbar.tsx index.html
git commit -m "feat: remove metric and show 2026 branding"
```

---

### Task 2: メール用ページとOutlook用メールから数値を削除

**Files:**
- Modify: `src/email-page.test.ts:10-37`
- Modify: `src/outlook-email.test.ts:15-43`
- Modify: `public/email/index.html:44`
- Modify: `email/outlook-summer-greeting.html:49`

**Interfaces:**
- Consumes: 既存の静的メールページHTMLとOutlook互換HTMLメール
- Produces: `5.2K` を含まず、「夏季休業期間」と既存リンクを維持した2つのメール成果物

- [ ] **Step 1: メール用ページの失敗テストを書く**

`src/email-page.test.ts` の表示文字列配列から `'5.2K'` を削除し、配列検証の直後に不在確認を追加する。「夏季休業期間」は表示文字列配列に残す。

```ts
expect(html).not.toContain('5.2K')
expect(html).toContain('夏季休業期間')
```

- [ ] **Step 2: Outlook用メールの失敗テストを書く**

`src/outlook-email.test.ts` の `expect(html).toContain('5.2K')` を次の不在確認に変更する。既存の「夏季休業期間」の存在確認は残す。

```ts
expect(html).not.toContain('5.2K')
expect(html).toContain('夏季休業期間')
```

- [ ] **Step 3: 対象テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts src/outlook-email.test.ts
```

Expected: FAIL。両方のHTMLにまだ `5.2K` が含まれているため、不在確認が失敗する。

- [ ] **Step 4: メール用公開ページから数値マークアップを削除する**

`public/email/index.html` の `.metric` 内を、空行を残さない次の形に変更する。

```html
<div class="metric">夏季休業期間<br /><a class="button" href="https://yagutimay-dot.github.io/summer/email/">詳しく見る</a></div>
```

同じ行にある `.docs` ブロックは変更しない。

- [ ] **Step 5: Outlook用メールから数値マークアップを削除する**

`email/outlook-summer-greeting.html` の左側セルから数値用 `strong` と直後の `br` だけを削除する。

```html
<td style="padding:16px;background:#f5f7fa;border-radius:18px;"><span style="font-size:12px;color:#5e6470;">夏季休業期間</span></td>
```

右側セル、列間の余白、Outlook条件付きコメント、動画・ポスターリンクは変更しない。

- [ ] **Step 6: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/email-page.test.ts src/outlook-email.test.ts
```

Expected: PASS。`5.2K` の不在と「夏季休業期間」の存在に加え、動画、ポスター、リンク、安全性の既存検証も成功する。

- [ ] **Step 7: 全テストと本番ビルドを実行する**

Run:

```powershell
npm.cmd test
npm.cmd run build
git diff --check
```

Expected: 全テストPASS、TypeScriptとViteの本番ビルド成功、whitespace errorなし。`dist/index.html` と `dist/email/index.html` が生成される。

- [ ] **Step 8: Task 2をコミットする**

```powershell
git add src/email-page.test.ts src/outlook-email.test.ts public/email/index.html email/outlook-summer-greeting.html
git commit -m "fix: remove obsolete metric from email pages"
```

---

### Task 3: 統合前検証と公開後の実画面確認

**Files:**
- Verify only: `src/`, `index.html`, `public/email/index.html`, `email/outlook-summer-greeting.html`

**Interfaces:**
- Consumes: Task 1とTask 2のコミット済み成果物
- Produces: 統合・公開可能であることを示すテスト、ビルド、差分、ブラウザ確認結果

- [ ] **Step 1: リポジトリ全体を再検証する**

Run:

```powershell
npm.cmd test
npm.cmd run build
git diff --check HEAD~2 HEAD
git status --short --branch
```

Expected: 全テストPASS、本番ビルド成功、whitespace errorなし、作業ツリーclean。

- [ ] **Step 2: 変更範囲を確認する**

Run:

```powershell
git diff --name-only HEAD~2 HEAD
git grep -n "5.2K" HEAD -- index.html src/App.tsx src/components public/email email
git grep -n "2026 — 暑中お見舞い" HEAD -- index.html
```

Expected: 差分はTask 1とTask 2で指定した9ファイルのみ。`5.2K` の検索結果は0件。文書タイトルは `index.html` の1件。

- [ ] **Step 3: レビュー済みブランチを承認された方法で統合・公開する**

`superpowers:finishing-a-development-branch` に従い、ユーザーが選択した方法で統合する。`main` へ統合する場合は、統合後に全テストとビルドをもう一度実行し、成功後に `origin/main` へpushする。

- [ ] **Step 4: GitHub Pagesの公開成功を確認する**

対象コミットの `Deploy to GitHub Pages` ワークフローが `completed` かつ `success` になるまで確認する。

- [ ] **Step 5: 公開トップページを確認する**

[公開トップページ](https://yagutimay-dot.github.io/summer/) を再読込し、次を確認する。

- `5.2K` が表示されない。
- モバイル幅で `2026` が表示され、`RIVR` が表示されない。
- ブラウザタブ名が `2026 — 暑中お見舞い` である。
- 「夏季休業期間」が表示される。
- 2つの「詳しく見る」がどちらも `#/summer-notice` へ移動する。
- 背景動画が維持されている。

- [ ] **Step 6: 公開メール用ページを確認する**

[メール用ページ](https://yagutimay-dot.github.io/summer/email/) を再読込し、`5.2K` がなく、「夏季休業期間」、動画またはポスター、既存のリンクと案内文が維持されていることを確認する。

Task 3ではファイルを変更しないため、新しいコミットは作成しない。
