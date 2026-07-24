# 案内ページ季節挨拶追加・トップページ本文削除 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 案内ページの挨拶文先頭に季節の一文を追加し、トップページから指定された3行の説明文を削除する。

**Architecture:** 既存のReactコンポーネント構造とスタイルを維持し、`SummerNoticePage` の挨拶段落と `Hero` の見出し周辺だけを変更する。各変更は既存のTesting Libraryテストへ先に期待値を追加し、REDからGREENを確認する。

**Tech Stack:** React 19、TypeScript、Vite、Vitest、Testing Library、Motion

## Global Constraints

- 案内ページへ追加する文言は「盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます」と完全一致させる。
- 追加文は「平素は格別のご高配を賜り、厚く御礼申し上げます。」の直前に配置する。
- 案内ページの日付欄直下へ「緊急連絡先　古関勝　携帯：080-3700-4910」を通常の文字として追加し、`tel:` リンクにしない。
- トップページから指定された3行を段落要素ごと削除し、空要素やCSS非表示を残さない。
- トップページの見出し、動画、ナビゲーション、2つの「詳しく見る」リンク、下部カードを維持する。
- 公開メール用ページ、Outlook用HTML、Outlook作成スクリプト、日付、会社名、動画、ポスター、リンク先は変更しない。
- 未追跡の `public/videos/暑中見舞-11.mp4` は変更、移動、追加、コミットしない。

---

### Task 1: 案内ページへ季節の挨拶と緊急連絡先を追加

**Files:**
- Modify: `src/components/SummerNoticePage.test.tsx`
- Modify: `src/components/SummerNoticePage.tsx`

**Interfaces:**
- Consumes: `SummerNoticePage` の既存挨拶段落
- Produces: 既存文の直前に追加文を表示し、日付欄直下に通常テキストの緊急連絡先を表示する案内ページ

- [ ] **Step 1: 追加文、文章順序、緊急連絡先を検証する失敗テストを書く**

`src/components/SummerNoticePage.test.tsx` の `renders the approved summer closure notice` に次を追加する。

```tsx
const seasonalGreeting =
  '盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます'
const existingGreeting = '平素は格別のご高配を賜り、厚く御礼申し上げます。'

expect(screen.getByText(seasonalGreeting)).toBeInTheDocument()
expect(screen.getByText(existingGreeting)).toBeInTheDocument()
expect(document.body.textContent?.indexOf(seasonalGreeting)).toBeLessThan(
  document.body.textContent?.indexOf(existingGreeting) ?? -1,
)
expect(screen.getByText('緊急連絡先')).toBeInTheDocument()
expect(screen.getByText('古関勝　携帯：080-3700-4910')).toBeInTheDocument()
```

`renders the approved response message without contact links` を `renders the approved response message and plain-text emergency contact` に改名し、電話番号の不在を検証している次のアサーションだけを削除する。

```tsx
expect(container.textContent).not.toMatch(
  /0\d{1,4}[-‐‑‒–—―ー\s]?\d{1,4}[-‐‑‒–—―ー\s]?\d{3,4}/,
)
```

`mailto:`・`tel:` リンクの不在とメールアドレスの不在を検証する既存アサーションは維持する。

- [ ] **Step 2: テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/components/SummerNoticePage.test.tsx
```

Expected: `getByText` が追加文と緊急連絡先を見つけられず、対象テストが失敗する。

- [ ] **Step 3: 案内ページへ最小実装を追加する**

`src/components/SummerNoticePage.tsx` の既存挨拶段落先頭を次の形にする。

```tsx
<p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 sm:text-base sm:leading-8">
  盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます
  <br />
  平素は格別のご高配を賜り、厚く御礼申し上げます。
```

後続の2行と閉じタグは変更しない。

- [ ] **Step 4: 日付欄直下へ緊急連絡先を追加する**

`src/components/SummerNoticePage.tsx` の日付を表示する `</dl>` の直後へ次を追加する。

```tsx
<div className="mt-5 border-t border-[#d7deea] pt-4 text-sm text-[#3b4960] sm:flex sm:items-center sm:gap-4">
  <span className="font-medium text-[#263b57]">緊急連絡先</span>
  <span className="mt-1 block sm:mt-0">古関勝　携帯：080-3700-4910</span>
</div>
```

画面が広い場合は1行、狭い場合は自然に折り返す。`a` 要素や `tel:` URLは追加しない。

- [ ] **Step 5: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/components/SummerNoticePage.test.tsx
```

Expected: 対象ファイルの全テストが成功する。

- [ ] **Step 6: Task 1をコミットする**

```powershell
git add -- src/components/SummerNoticePage.test.tsx src/components/SummerNoticePage.tsx
git commit -m "feat: expand summer notice details"
```

---

### Task 2: トップページから説明文を削除

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: `Hero` の見出し下にある3行の説明段落
- Produces: 見出しと既存ナビゲーションを維持し、説明段落をDOMから削除したトップページ

- [ ] **Step 1: 3行の不在を検証する失敗テストを書く**

`src/App.test.tsx` の `renders the complete hero content` にある3つの `getByText` アサーションを次へ置き換える。

```tsx
for (const removedCopy of [
  '平素は格別のご高配を賜り、厚く御礼申し上げます。',
  '誠に勝手ながら、弊社の夏季休業につきまして',
  'ご案内を差し上げたくご連絡させていただきました。',
]) {
  expect(screen.queryByText(removedCopy)).not.toBeInTheDocument()
}
```

同じテスト内にある見出し、2つのリンク、動画、ナビゲーションの検証は維持する。

- [ ] **Step 2: テストを実行してREDを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: 削除対象の文章がまだDOMに存在するため、`not.toBeInTheDocument()` が失敗する。

- [ ] **Step 3: Heroから説明段落を削除する**

`src/components/Hero.tsx` から、見出し直後にある次の要素全体を削除する。

```tsx
<motion.p
  className="text-sm sm:text-base md:text-lg text-[#5E6470] opacity-80 leading-relaxed max-w-xl font-normal"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8, delay: 0.4 }}
>
  <span>平素は格別のご高配を賜り、厚く御礼申し上げます。</span>
  <br />
  <span>誠に勝手ながら、弊社の夏季休業につきまして</span>
  <br />
  <span>ご案内を差し上げたくご連絡させていただきました。</span>
</motion.p>
```

見出しと周辺コンポーネントは変更しない。

- [ ] **Step 4: 対象テストを実行してGREENを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx
```

Expected: 対象ファイルの全テストが成功する。

- [ ] **Step 5: 全体検証を実行する**

Run:

```powershell
npm.cmd test -- --run
npm.cmd run build
git diff --check
```

Expected: 全テスト成功、Vite本番ビルド成功、空白エラーなし。

- [ ] **Step 6: 変更範囲を確認する**

Run:

```powershell
git status --short
git diff -- src/App.test.tsx src/components/Hero.tsx
```

Expected: Task 2の対象2ファイルだけが未コミットで、`public/videos/暑中見舞-11.mp4` は未追跡のまま。

- [ ] **Step 7: Task 2をコミットする**

```powershell
git add -- src/App.test.tsx src/components/Hero.tsx
git commit -m "feat: simplify summer hero copy"
```

---

### Task 3: 統合後の公開確認

**Files:**
- Verify only: `src/components/SummerNoticePage.tsx`
- Verify only: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: Task 1とTask 2の検証済みコミット
- Produces: GitHub Pagesで確認済みの公開ページ

- [ ] **Step 1: main統合後のテストとビルドを実行する**

Run:

```powershell
npm.cmd test -- --run --exclude '.worktrees/**'
npm.cmd run build
git diff --check
```

Expected: 全テスト成功、本番ビルド成功、空白エラーなし。

- [ ] **Step 2: GitHub Pagesへ反映する**

```powershell
git push origin main
```

Expected: GitHub Pagesのデプロイ処理が成功する。

- [ ] **Step 3: 公開トップページを確認する**

Open: `https://yagutimay-dot.github.io/summer/`

Expected:

- 見出し「夏季休暇のお知らせ」が表示される。
- 指定された3行がDOMに存在しない。
- 「詳しく見る」リンクが2つあり、両方とも `#/summer-notice` を指す。

- [ ] **Step 4: 公開案内ページを確認する**

Open: `https://yagutimay-dot.github.io/summer/#/summer-notice`

Expected:

- 「盛夏の候、皆様におかれましては、ますますご清栄のこととお慶び申し上げます」が表示される。
- 追加文が「平素は格別のご高配を賜り、厚く御礼申し上げます。」より前に表示される。
- 日付欄直下に「緊急連絡先　古関勝　携帯：080-3700-4910」が通常の文字として表示される。
- 日付、本文、会社名、動画、再生・停止ボタン、トップページへのリンクが維持される。
