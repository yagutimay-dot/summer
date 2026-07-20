# GitHub Pages 常設公開 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 暑中見舞いサイトを `https://yagutimay-dot.github.io/summer/` で常設公開し、`main`へのpushで自動更新する。

**Architecture:** Viteの公開基準パスを `/summer/` に固定し、動画参照を `import.meta.env.BASE_URL` から構築する。GitHub Actionsがテストと本番ビルドを実行し、`dist`をGitHub Pages公式Actionsで公開する。

**Tech Stack:** React 19、TypeScript、Vite 8、Vitest、GitHub Actions、GitHub Pages

## Global Constraints

- 公開URLは `https://yagutimay-dot.github.io/summer/` とする。
- 公開元は `yagutimay-dot/summer` の `main` とする。
- 既存のハッシュルーティング `#/` と `#/summer-notice` を維持する。
- 動画ファイル `public/videos/暑中見舞.mp4` の内容とファイル名は変更しない。
- 新しいnpm依存関係を追加しない。
- GitHub Pagesの公開には公式Actionsを使用し、必要最小限の権限だけを付与する。
- Cloudflare Tunnelは公開処理の依存関係に含めない。

---

## File Map

- `vite.config.ts`: GitHub Pages用のVite基準パスを定義する。
- `src/components/Hero.tsx`: トップページの動画URLをVite基準パスから構築する。
- `src/components/SummerNoticePage.tsx`: 夏季休業案内ページの動画URLをVite基準パスから構築する。
- `src/App.test.tsx`: トップページ動画が `/summer/` 配下を参照することを検証する。
- `src/components/SummerNoticePage.test.tsx`: 案内ページ動画が `/summer/` 配下を参照することを検証する。
- `src/deployment.test.ts`: GitHub Pagesワークフローの公開契約を検証する。
- `.github/workflows/deploy-pages.yml`: テスト、ビルド、Pagesデプロイを自動実行する。

### Task 1: GitHub Pages配下で動画とビルド資産を解決する

**Files:**
- Modify: `vite.config.ts`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/SummerNoticePage.tsx`
- Modify: `src/App.test.tsx`
- Modify: `src/components/SummerNoticePage.test.tsx`

**Interfaces:**
- Consumes: Vite組み込み値 `import.meta.env.BASE_URL: string`
- Produces: `VIDEO_URL: string` が `/summer/videos/暑中見舞.mp4` を返すコンポーネント設定

- [ ] **Step 1: 動画URLの期待値を先に変更する**

`src/App.test.tsx` の動画テストを次の期待値へ変更する。

```tsx
expect(video).toHaveAttribute(
  'src',
  '/summer/videos/暑中見舞.mp4',
)
```

`src/components/SummerNoticePage.test.tsx` の動画テストを次の期待値へ変更する。

```tsx
expect(video).toHaveAttribute('src', '/summer/videos/暑中見舞.mp4')
```

- [ ] **Step 2: テストが意図した理由で失敗することを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/components/SummerNoticePage.test.tsx
```

Expected: 2件の動画URL検証が、実際値 `/videos/暑中見舞.mp4` と期待値 `/summer/videos/暑中見舞.mp4` の不一致でFAILする。

- [ ] **Step 3: Viteの基準パスと動画URLを最小変更する**

`vite.config.ts` を次の形にする。

```ts
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/summer/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

`src/components/Hero.tsx` と `src/components/SummerNoticePage.tsx` の定数を同じ形に変更する。

```ts
const VIDEO_URL = `${import.meta.env.BASE_URL}videos/暑中見舞.mp4`
```

- [ ] **Step 4: 対象テストと既存テストが成功することを確認する**

Run:

```powershell
npm.cmd test -- src/App.test.tsx src/components/SummerNoticePage.test.tsx
npm.cmd test
```

Expected: 対象テスト13件と全テストがPASSし、FAILが0件になる。

- [ ] **Step 5: 本番ビルドの基準パスを確認する**

Run:

```powershell
npm.cmd run build
rg -n "/summer/(assets|videos)" dist
```

Expected: ビルドがexit code 0で完了し、`dist/index.html`に `/summer/assets/`、生成JavaScriptに `/summer/videos/暑中見舞.mp4` が見つかる。

- [ ] **Step 6: 基準パス対応をコミットする**

```powershell
git add vite.config.ts src/App.test.tsx src/components/SummerNoticePage.test.tsx src/components/Hero.tsx src/components/SummerNoticePage.tsx
git commit -m "fix: support GitHub Pages base path"
```

### Task 2: GitHub Pages自動公開ワークフローを追加する

**Files:**
- Create: `src/deployment.test.ts`
- Create: `.github/workflows/deploy-pages.yml`

**Interfaces:**
- Consumes: `main`へのpush、`package-lock.json`、`npm test`、`npm run build`、`dist/`
- Produces: GitHub Pages artifactと `github-pages` environmentへのデプロイ

- [ ] **Step 1: ワークフロー契約の失敗テストを作成する**

`src/deployment.test.ts` を作成する。

```ts
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const workflowUrl = new URL('../.github/workflows/deploy-pages.yml', import.meta.url)

describe('GitHub Pages deployment', () => {
  it('builds and deploys the main branch with the official Pages actions', () => {
    const workflow = readFileSync(workflowUrl, 'utf8')

    expect(workflow).toContain('branches: [main]')
    expect(workflow).toContain('pages: write')
    expect(workflow).toContain('id-token: write')
    expect(workflow).toContain('uses: actions/checkout@v6')
    expect(workflow).toContain('uses: actions/setup-node@v6')
    expect(workflow).toContain('run: npm ci')
    expect(workflow).toContain('run: npm test')
    expect(workflow).toContain('run: npm run build')
    expect(workflow).toContain('uses: actions/configure-pages@v5')
    expect(workflow).toContain('uses: actions/upload-pages-artifact@v4')
    expect(workflow).toContain('path: ./dist')
    expect(workflow).toContain('uses: actions/deploy-pages@v4')
  })
})
```

- [ ] **Step 2: ワークフロー未作成による失敗を確認する**

Run:

```powershell
npm.cmd test -- src/deployment.test.ts
```

Expected: `.github/workflows/deploy-pages.yml` が存在しないため `ENOENT` でFAILする。

- [ ] **Step 3: 最小権限のGitHub Pagesワークフローを作成する**

`.github/workflows/deploy-pages.yml` を作成する。

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v6
      - name: Setup Node
        uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Test
        run: npm test
      - name: Build
        run: npm run build
      - name: Configure Pages
        uses: actions/configure-pages@v5
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 4: ワークフロー契約と全テストを確認する**

Run:

```powershell
npm.cmd test -- src/deployment.test.ts
npm.cmd test
```

Expected: ワークフローテスト1件を含む全テストがPASSし、FAILが0件になる。

- [ ] **Step 5: 自動公開設定をコミットする**

```powershell
git add src/deployment.test.ts .github/workflows/deploy-pages.yml
git commit -m "ci: deploy site to GitHub Pages"
```

### Task 3: 変更をレビューしてGitHub Pagesへ公開する

**Files:**
- Verify: `vite.config.ts`
- Verify: `src/components/Hero.tsx`
- Verify: `src/components/SummerNoticePage.tsx`
- Verify: `.github/workflows/deploy-pages.yml`
- Verify: `dist/`

**Interfaces:**
- Consumes: Task 1とTask 2のコミット、GitHubリポジトリ管理権限
- Produces: `https://yagutimay-dot.github.io/summer/` の常設ページ

- [ ] **Step 1: 最終テストと本番ビルドを実行する**

Run:

```powershell
npm.cmd test
npm.cmd run build
git diff --check
git status --short --branch
```

Expected: 全テストPASS、ビルド成功、`git diff --check`の出力なし、作業ツリーがcleanになる。

- [ ] **Step 2: 変更を5軸でレビューする**

確認項目:

```text
Correctness: /summer/配下でHTML、JS、CSS、動画が解決される
Readability: 基準パス処理が2コンポーネントで同じ明確な式になっている
Architecture: ルーティングや表示ロジックへ公開処理が混入していない
Security: workflow権限がcontents:read、pages:write、id-token:writeだけである
Performance: 新依存関係や追加ランタイム処理がない
```

Expected: CriticalまたはRequiredの指摘が0件。指摘がある場合はpush前に修正し、Step 1を再実行する。

- [ ] **Step 3: `main`をGitHubへ送信する**

Run:

```powershell
git push origin main
```

Expected: `yagutimay-dot/summer` の `main` がローカルHEADへ更新され、`Deploy to GitHub Pages`ワークフローが開始する。

- [ ] **Step 4: GitHub Pagesの公開元をGitHub Actionsに設定する**

ブラウザで `https://github.com/yagutimay-dot/summer/settings/pages` を開く。設定変更直前にユーザー確認を得てから、「Build and deployment」の「Source」を「GitHub Actions」に設定する。

Expected: Pages設定画面にGitHub Actionsワークフローからの公開が選択される。

- [ ] **Step 5: Actionsのデプロイ成功を確認する**

ブラウザで `https://github.com/yagutimay-dot/summer/actions/workflows/deploy-pages.yml` を開く。

Expected: 最新実行の `build` と `deploy` が両方successになり、deployment URLが `https://yagutimay-dot.github.io/summer/` を示す。

- [ ] **Step 6: 常設ページを実ブラウザで検証する**

確認URL:

```text
https://yagutimay-dot.github.io/summer/
https://yagutimay-dot.github.io/summer/#/summer-notice
```

Expected:

```text
トップページに「暑中お見舞い申し上げます」が表示される
背景動画のHTTP応答が成功し、再生要素のsrcが /summer/videos/暑中見舞.mp4 になる
「詳しく見る」から夏季休業案内へ移動できる
案内ページに2026年8月11日（火）〜8月16日（日）が表示される
連絡先情報が表示されない
Cloudflare Tunnelを使用せずにページを再読み込みできる
```

- [ ] **Step 7: GitHubとローカルの最終状態を確認する**

Run:

```powershell
git ls-remote --heads origin main
git status --short --branch
git log -3 --oneline
```

Expected: `origin/main`とローカル`main`が同じコミットを指し、作業ツリーがcleanである。
