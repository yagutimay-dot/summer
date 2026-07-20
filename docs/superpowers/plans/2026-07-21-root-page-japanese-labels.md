# トップページ日本語ラベル Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 公開トップページに残る8つの英語ラベルを、メール配信用ページと同じ日本語ラベルへ置換する。

**Architecture:** 既存Reactコンポーネントの表示文字列だけを直接変更する。ルーティング、スタイル、動画、アニメーション、メール配信用ページには触れず、`src/App.test.tsx` のDOM契約で日本語表示と旧英語ラベル不在を検証する。

**Tech Stack:** React、TypeScript、Vite、Vitest、Testing Library、GitHub Pages Actions

## Global Constraints

- `Ecosystem` → `ご挨拶`
- `Economics` → `夏季休業`
- `Developers` → `営業再開`
- `Governance` → `会社案内`
- `Active Yielders` → `夏季休業期間`
- `Join Discord` → `詳しく見る`
- `Documentation` → `夏季休業のご案内`
- `Library` → `お知らせ`
- レイアウト、スタイル、動画、アニメーション、リンク先、ルーティングを変更しない。
- `public/email/`、`email/`、Outlookテンプレート生成処理を変更しない。
- TDDでテストを先に変更し、実装前のREDを確認する。

---

### Task 1: トップページの8ラベルを日本語化

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/BottomLeftCard.tsx`
- Modify: `src/components/BottomRightCorner.tsx`

**Interfaces:**
- Consumes: `App` が描画する既存の `Hero` コンポーネント構成。
- Produces: トップページDOMに承認済み日本語8ラベルを表示し、旧英語8ラベルを表示しない契約。

- [ ] **Step 1: 日本語表示の失敗テストを書く**

`src/App.test.tsx` の `renders the complete hero content` を次の期待値へ変更する。

```tsx
expect(screen.getByText('夏季休業期間')).toBeInTheDocument()
expect(screen.getByText('夏季休業のご案内')).toBeInTheDocument()
expect(screen.getByText('お知らせ')).toBeInTheDocument()
expect(screen.getByRole('button', { name: '詳しく見る' })).toBeInTheDocument()

for (const label of ['ご挨拶', '夏季休業', '営業再開', '会社案内']) {
  expect(screen.getByText(label)).toBeInTheDocument()
}

for (const oldLabel of [
  'Ecosystem',
  'Economics',
  'Developers',
  'Governance',
  'Active Yielders',
  'Join Discord',
  'Documentation',
  'Library',
]) {
  expect(screen.queryByText(oldLabel)).not.toBeInTheDocument()
}
```

既存の `getByRole('link', { name: '詳しく見る' })` と `href="#/summer-notice"` の検証は残す。ボタンとリンクは同名だがroleが異なるため別々に検証できる。

- [ ] **Step 2: REDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: `夏季休業期間` などが見つからずFAILする。

- [ ] **Step 3: ナビゲーション4項目を置換する**

`src/components/Navbar.tsx` の配列を次の内容にする。

```tsx
const menuItems = [
  { label: 'ご挨拶', hasDropdown: false },
  { label: '夏季休業', hasDropdown: true },
  { label: '営業再開', hasDropdown: false },
  { label: '会社案内', hasDropdown: true },
]
```

- [ ] **Step 4: 左下カード2項目を置換する**

`src/components/BottomLeftCard.tsx` で `Active Yielders` を `夏季休業期間`、`Join Discord` を `詳しく見る` に置換する。要素、className、button属性は変更しない。

- [ ] **Step 5: 右下カード2項目を置換する**

`src/components/BottomRightCorner.tsx` で `Documentation` を `夏季休業のご案内`、`Library` を `お知らせ` に置換する。要素、className、SVG、アイコンは変更しない。

- [ ] **Step 6: GREENと回帰テストを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
npm.cmd test
npm.cmd run build
git diff --check
```

Expected: 対象テスト、全テスト、本番ビルドが成功し、`git diff --check` は出力なし。

- [ ] **Step 7: 変更範囲を確認する**

Run:

```powershell
git diff --name-only HEAD
git diff -- src/App.test.tsx src/components/Navbar.tsx src/components/BottomLeftCard.tsx src/components/BottomRightCorner.tsx
```

Expected: 変更は指定4ファイルだけで、表示文字列とテスト期待値以外の差分がない。

- [ ] **Step 8: コミットする**

```powershell
git add src/App.test.tsx src/components/Navbar.tsx src/components/BottomLeftCard.tsx src/components/BottomRightCorner.tsx
git commit -m "feat: translate root page labels"
```

---

### Task 2: mainへ公開して実環境を確認

**Files:**
- Verify: `.github/workflows/deploy-pages.yml`
- Verify: `src/App.test.tsx`
- Verify live: `https://yagutimay-dot.github.io/summer/`

**Interfaces:**
- Consumes: Task 1でコミットした日本語ラベル。
- Produces: GitHub Pages上で日本語8ラベルを表示する公開トップページ。

- [ ] **Step 1: 公開前の完全検証を再実行する**

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git status --short --branch
```

Expected: 全テストとビルドが成功し、差分チェックは出力なし、作業ツリーはclean。

- [ ] **Step 2: 最終コードレビューを行う**

設計書 `docs/superpowers/specs/2026-07-21-root-page-japanese-labels-design.md` と実装差分を比較し、日本語8項目、旧英語不在、リンク・動画・メールページ非変更を確認する。CriticalまたはImportantがあれば修正後に再レビューする。

- [ ] **Step 3: mainをGitHubへpushする**

```powershell
git push origin main
```

Expected: `main -> main` が成功する。

- [ ] **Step 4: GitHub Pagesデプロイを確認する**

最新の `Deploy to GitHub Pages` workflow runについて、対象SHA、`status=completed`、`conclusion=success` を確認する。

- [ ] **Step 5: 公開ページをブラウザ確認する**

`https://yagutimay-dot.github.io/summer/` を開き、次を確認する。

```text
ご挨拶
夏季休業
営業再開
会社案内
夏季休業期間
詳しく見る
夏季休業のご案内
お知らせ
```

旧英語8項目がないこと、動画が読み込まれること、ナビゲーション内の「詳しく見る」が `#/summer-notice` を開くことも確認する。

---
