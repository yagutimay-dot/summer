# 2つの「詳しく見る」リンク統一 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップページにある2つの「詳しく見る」を、どちらも同じ夏季休業案内ページ `#/summer-notice` へ遷移するリンクにする。

**Architecture:** 左下カードのリンク先のないMotion buttonをMotion anchorへ置換し、上部リンクと同じhash URLを設定する。既存のhashルーターをそのまま使用し、表示、レイアウト、アニメーション、メール関連コードには変更を加えない。

**Tech Stack:** React、TypeScript、Motion for React、Vite、Vitest、Testing Library、GitHub Pages Actions

## Global Constraints

- 2つの「詳しく見る」はどちらも `href="#/summer-notice"` を持つリンクにする。
- 左下カードの `motion.button` を `motion.a` に変更し、`type="button"` は削除する。
- className、アイコン、アニメーション、配置、表示文言は変更しない。
- 新しいタブを開かず、現在のタブ内で既存hashルーティングを使用する。
- 動画、他の日本語文言、`public/email/`、`email/`、Outlook関連を変更しない。
- TDDでテストを先に変更し、実装前のREDを確認する。

---

### Task 1: 左下の「詳しく見る」を同じ案内リンクに変更

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/BottomLeftCard.tsx`

**Interfaces:**
- Consumes: `routeFromHash('#/summer-notice')` と、上部リンクが使用している `href="#/summer-notice"`。
- Produces: アクセシブル名が「詳しく見る」で、同じ `#/summer-notice` を参照する2つのリンク。

- [ ] **Step 1: 2つのリンクを要求する失敗テストを書く**

`src/App.test.tsx` の `renders the complete hero content` で、既存の単一リンクとbuttonの検証を次へ置換する。

```tsx
const detailLinks = screen.getAllByRole('link', { name: '詳しく見る' })

expect(detailLinks).toHaveLength(2)
for (const link of detailLinks) {
  expect(link).toHaveAttribute('href', '#/summer-notice')
}
expect(screen.queryByRole('button', { name: '詳しく見る' })).not.toBeInTheDocument()
```

`summer notice routing` のリンク遷移テストを次のパラメーター化テストへ変更する。

```tsx
it.each([0, 1])('opens the notice page through details link %s', async (linkIndex) => {
  render(<App />)

  const detailLinks = screen.getAllByRole('link', { name: '詳しく見る' })
  fireEvent.click(detailLinks[linkIndex])

  await waitFor(() => {
    expect(window.location.hash).toBe('#/summer-notice')
  })

  expect(await screen.findByText('株式会社デジタルキアロ')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
    'href',
    '#/',
  )
})
```

未知hashのテストでは、単一リンク取得を次へ変更する。

```tsx
expect(screen.getAllByRole('link', { name: '詳しく見る' })).toHaveLength(2)
```

- [ ] **Step 2: REDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: 「詳しく見る」リンクが1件しかないため、`toHaveLength(2)` がFAILする。

- [ ] **Step 3: 左下buttonをリンクへ置換する**

`src/components/BottomLeftCard.tsx` の操作要素だけを次へ変更する。

```tsx
<motion.a
  href="#/summer-notice"
  className="flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 hover:bg-white/90 transition-colors self-start group"
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  <div className="bg-[rgba(30,50,90,0.1)] p-1 rounded-full flex items-center justify-center">
    <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.9)]" aria-hidden="true" />
  </div>
  <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">詳しく見る</span>
</motion.a>
```

カード外枠、数値、休業期間、アイコン、className、Motion設定は変更しない。

- [ ] **Step 4: GREENと回帰検証を行う**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
npm.cmd test
npm.cmd run build
git diff --check
```

Expected: 対象テスト、全テスト、本番ビルドが成功し、`git diff --check` は出力なし。

- [ ] **Step 5: 変更範囲を確認する**

Run:

```powershell
git diff --name-only HEAD
git diff -- src/App.test.tsx src/components/BottomLeftCard.tsx
```

Expected: 変更は指定2ファイルだけで、テスト期待値と左下の操作要素以外に差分がない。

- [ ] **Step 6: コミットする**

```powershell
git add src/App.test.tsx src/components/BottomLeftCard.tsx
git commit -m "fix: link both details actions"
```

---

### Task 2: レビュー・公開・実環境確認

**Files:**
- Verify: `src/App.test.tsx`
- Verify: `src/components/BottomLeftCard.tsx`
- Verify live: `https://yagutimay-dot.github.io/summer/`

**Interfaces:**
- Consumes: Task 1で作成した2つの `#/summer-notice` リンク。
- Produces: どちらの「詳しく見る」からも同じ夏季休業案内を開ける公開トップページ。

- [ ] **Step 1: 公開前の完全検証を再実行する**

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git status --short --branch
```

Expected: 全テストとビルドが成功し、差分チェックは出力なし、作業ツリーはclean。

- [ ] **Step 2: 最終コードレビューを行う**

設計書 `docs/superpowers/specs/2026-07-21-shared-details-links-design.md` と実装差分を比較し、2リンクのhref、現在タブ内遷移、外観・Motion設定・他ファイル非変更、テストの有効性を確認する。CriticalまたはImportantがあれば修正後に再レビューする。

- [ ] **Step 3: mainをGitHubへpushする**

```powershell
git push origin main
```

Expected: `main -> main` が成功する。

- [ ] **Step 4: GitHub Pagesデプロイを確認する**

最新の `Deploy to GitHub Pages` workflow runについて、対象SHA、`status=completed`、`conclusion=success` を確認する。

- [ ] **Step 5: 公開ページの2リンクを確認する**

`https://yagutimay-dot.github.io/summer/` をブラウザで開き、アクセシブル名が「詳しく見る」のリンクが2件あり、両方の `href` が `#/summer-notice` であることを確認する。各リンクを別々にクリックし、どちらも次のURLと案内内容を開くことを確認する。

```text
https://yagutimay-dot.github.io/summer/#/summer-notice
株式会社デジタルキアロ
トップページへ戻る
```

---
