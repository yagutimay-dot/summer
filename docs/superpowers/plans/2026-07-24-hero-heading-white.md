# トップページ見出し白色化 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップページの見出し「夏季休暇のお知らせ」だけを純白 `#FFFFFF` へ変更する。

**Architecture:** 既存の `Hero` コンポーネント構造を維持し、見出しのTailwind文字色クラスだけを置換する。既存のTesting Libraryテストへ色クラスの契約を先に追加し、REDからGREENを確認する。

**Tech Stack:** React 19、TypeScript、Tailwind CSS、Vite、Vitest、Testing Library、Motion

## Global Constraints

- 変更対象はトップページの見出し「夏季休暇のお知らせ」だけとする。
- 見出し色は `text-white`（`#FFFFFF`）へ変更する。
- 旧文字色クラス `text-[#5E6470]` を見出しから削除する。
- 文字影、透明度、背景、縁取りを追加しない。
- 見出しの文字サイズ、太さ、余白、アニメーションを維持する。
- 案内ページ、他の文字、動画、バッジ、ナビゲーション、カード、リンク、公開メール、Outlook版を変更しない。
- 未追跡の `public/videos/暑中見舞-11.mp4` は変更、移動、追加、コミットしない。

---

### Task 1: Hero見出しを純白へ変更

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: `Hero` が表示する見出し「夏季休暇のお知らせ」
- Produces: 既存レイアウトとアニメーションを維持した純白の見出し

- [ ] **Step 1: 見出し色を検証する失敗テストを書く**

`src/App.test.tsx` の `renders the complete hero content` にある見出し検証を次へ置き換える。

```tsx
const heroHeading = screen.getByRole('heading', { name: '夏季休暇のお知らせ' })

expect(heroHeading).toBeInTheDocument()
expect(heroHeading).toHaveClass('text-white')
expect(heroHeading).not.toHaveClass('text-[#5E6470]')
```

同じテスト内の文章不在、2つの「詳しく見る」リンク、ナビゲーション、カードに関する検証は維持する。

- [ ] **Step 2: 対象テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: 見出しが `text-white` を持たず、旧文字色クラスを持つため対象テストが失敗する。

- [ ] **Step 3: 見出しの文字色クラスだけを置換する**

`src/components/Hero.tsx` の見出しクラスを次へ変更する。

```tsx
className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-white mb-2 tracking-tight leading-[1.05]"
```

`initial`、`animate`、`transition`、見出し文字列、周辺要素は変更しない。

- [ ] **Step 4: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: 対象ファイルの全5テストが成功する。

- [ ] **Step 5: 全体検証を実行する**

Run:

```powershell
npm.cmd test -- --run
npm.cmd run build
git diff --check
```

Expected: 全25テスト成功、Vite本番ビルド成功、空白エラーなし。

- [ ] **Step 6: 変更範囲を確認する**

Run:

```powershell
git status --short
git diff -- src/App.test.tsx src/components/Hero.tsx
```

Expected: 対象2ファイルだけが未コミットで、見出しの色クラスと対応テスト以外に変更がない。

- [ ] **Step 7: 実装をコミットする**

```powershell
git add -- src/App.test.tsx src/components/Hero.tsx
git commit -m "style: make summer hero heading white"
```

---

### Task 2: 統合後の公開確認

**Files:**
- Verify only: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: Task 1の検証済みコミット
- Produces: GitHub Pagesで確認済みの白いトップページ見出し

- [ ] **Step 1: main統合後のテストとビルドを実行する**

Run:

```powershell
npm.cmd test -- --run --exclude '.worktrees/**'
npm.cmd run build
git diff --check
```

Expected: 全25テスト成功、本番ビルド成功、空白エラーなし。

- [ ] **Step 2: GitHub Pagesへ反映する**

```powershell
git push origin main
```

Expected: GitHub Pagesのデプロイ処理が成功する。

- [ ] **Step 3: 公開トップページを確認する**

Open: `https://yagutimay-dot.github.io/summer/`

Expected:

- 見出し「夏季休暇のお知らせ」の計算済み文字色が `rgb(255, 255, 255)` である。
- 見出しの文字、サイズ、位置、アニメーションが維持される。
- 他の文字、動画、バッジ、ナビゲーション、カード、リンクが維持される。

- [ ] **Step 4: 公開案内ページを確認する**

Open: `https://yagutimay-dot.github.io/summer/#/summer-notice`

Expected: 案内ページの見出しと本文の文字色に変更がない。
