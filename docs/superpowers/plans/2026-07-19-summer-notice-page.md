# Summer Notice Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップページの「詳しく見る」から、挨拶文・夏季休業日程・会社情報・連絡先を掲載した専用案内ページへ移動できるようにする。

**Architecture:** 外部ルーティングライブラリは追加せず、`window.location.hash` と `hashchange` を `App` が監視してトップページと案内ページを切り替える。案内内容と背景表現は独立した `SummerNoticePage` コンポーネントへ集約し、トップページ側は `#/summer-notice` への通常リンクだけを持つ。

**Tech Stack:** React、TypeScript、Vite、Tailwind CSS、Motion、Lucide React、Vitest、Testing Library

## Global Constraints

- 案内ページのURLは `#/summer-notice` とし、外部ルーティングライブラリを追加しない。
- 背景動画は `/videos/暑中見舞.mp4` を無音・自動再生・繰り返し・インライン再生で使用する。
- 会社名は「株式会社デジタルキアロ」と表示する。
- 休業期間は「2026年8月11日（火）〜8月16日（日）」、営業再開日は「2026年8月17日（月）」と表示する。
- メールは `koseki@digital-chiaro.co.jp`、携帯電話は `080-3700-4910`、電話は `03-5806-4161` を使用する。
- メールは `mailto:`、2件の電話番号は `tel:` リンクにする。
- 未知のハッシュではトップページを表示する。
- パソコンとスマートフォンで横方向のはみ出しや要素の重なりを発生させない。

---

### Task 1: Gitで既存サイトを安全に管理する

**Files:**
- Create: `.gitignore`
- Track: `index.html`
- Track: `package.json`
- Track: `package-lock.json`
- Track: `public/videos/暑中見舞.mp4`
- Track: `src/`
- Track: `tsconfig.app.json`
- Track: `tsconfig.json`
- Track: `tsconfig.node.json`
- Track: `vite.config.ts`
- Track: `docs/superpowers/`

**Interfaces:**
- Consumes: 現在動作しているViteサイト一式
- Produces: `node_modules`、`dist`、TypeScriptビルド情報を除外した再現可能なGit管理状態

- [ ] **Step 1: 不要な生成物を除外する**

`.gitignore` を次の内容で作成する。

```gitignore
node_modules/
dist/
*.tsbuildinfo
.vite/
.DS_Store
```

- [ ] **Step 2: 既存状態のテストを実行する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npm.cmd' test
```

Expected: `Test Files 1 passed`、`Tests 2 passed`。

- [ ] **Step 3: 既存状態の本番ビルドを実行する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npm.cmd' run build
```

Expected: TypeScriptエラーがなく、Viteが `built` を表示して終了コード0になる。

- [ ] **Step 4: 管理対象を明示して既存サイトを保存する**

```powershell
git add .gitignore index.html package.json package-lock.json public src tsconfig.app.json tsconfig.json tsconfig.node.json vite.config.ts docs/superpowers
git commit -m "chore: track existing summer greeting site"
```

Expected: `node_modules/`、`dist/`、`*.tsbuildinfo` はコミットに含まれない。

---

### Task 2: 夏季休業案内ページを表示する

**Files:**
- Create: `src/components/SummerNoticePage.test.tsx`
- Create: `src/components/SummerNoticePage.tsx`

**Interfaces:**
- Consumes: 背景動画 `/videos/暑中見舞.mp4`
- Produces: 引数なしの React コンポーネント `SummerNoticePage(): JSX.Element`、トップページへの `href="#/"` リンク

- [ ] **Step 1: 案内内容とリンクの失敗するテストを書く**

`src/components/SummerNoticePage.test.tsx` を作成する。

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SummerNoticePage from './SummerNoticePage'

describe('SummerNoticePage', () => {
  it('renders the approved summer closure notice', () => {
    render(<SummerNoticePage />)

    expect(screen.getByText('株式会社デジタルキアロ')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '暑中お見舞い申し上げます' }),
    ).toBeInTheDocument()
    expect(screen.getByText('2026年8月11日（火）〜8月16日（日）')).toBeInTheDocument()
    expect(screen.getByText('2026年8月17日（月）')).toBeInTheDocument()
  })

  it('provides usable contact and return links', () => {
    render(<SummerNoticePage />)

    expect(screen.getByRole('link', { name: /koseki@digital-chiaro.co.jp/ })).toHaveAttribute(
      'href',
      'mailto:koseki@digital-chiaro.co.jp',
    )
    expect(screen.getByRole('link', { name: /080-3700-4910/ })).toHaveAttribute(
      'href',
      'tel:08037004910',
    )
    expect(screen.getByRole('link', { name: /03-5806-4161/ })).toHaveAttribute(
      'href',
      'tel:0358064161',
    )
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('uses the approved decorative background video', () => {
    const { container } = render(<SummerNoticePage />)
    const video = container.querySelector('video')

    expect(video).toHaveAttribute('src', '/videos/暑中見舞.mp4')
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveProperty('muted', true)
  })
})
```

- [ ] **Step 2: テストを実行して未実装の失敗を確認する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npx.cmd' vitest run src/components/SummerNoticePage.test.tsx
```

Expected: `Cannot find module './SummerNoticePage'` を含む失敗。

- [ ] **Step 3: 案内ページを最小実装する**

`src/components/SummerNoticePage.tsx` を作成する。

```tsx
import { ArrowLeft, CalendarDays, Mail, Phone } from 'lucide-react'
import { motion } from 'motion/react'

const VIDEO_URL = '/videos/暑中見舞.mp4'

const contacts = [
  {
    label: 'メール',
    value: 'koseki@digital-chiaro.co.jp',
    href: 'mailto:koseki@digital-chiaro.co.jp',
    icon: Mail,
  },
  {
    label: '携帯電話',
    value: '080-3700-4910',
    href: 'tel:08037004910',
    icon: Phone,
  },
  {
    label: '電話',
    value: '03-5806-4161',
    href: 'tel:0358064161',
    icon: Phone,
  },
]

export default function SummerNoticePage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e9edf3] px-4 py-6 sm:px-6 sm:py-8">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-white/45 backdrop-blur-[2px]" aria-hidden="true" />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col justify-center rounded-[2rem] border border-white/60 bg-white/50 px-5 py-8 text-[#4f5868] shadow-[0_24px_80px_rgba(40,54,80,0.16)] backdrop-blur-xl sm:min-h-[calc(100vh-4rem)] sm:px-10 sm:py-12 lg:px-16"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-4 text-center text-sm tracking-[0.18em] text-[#53647f]">
          株式会社デジタルキアロ
        </p>
        <h1 className="text-center text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
          暑中お見舞い申し上げます
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-7 sm:text-base sm:leading-8">
          平素は格別のご高配を賜り、厚く御礼申し上げます。
          <br />
          誠に勝手ながら、弊社の夏季休業につきまして
          <br />
          ご案内を差し上げたくご連絡させていただきました。
        </p>

        <div className="mx-auto mt-8 w-full max-w-2xl rounded-3xl border border-white/70 bg-white/55 p-5 sm:p-7">
          <div className="flex items-center gap-3 text-[#40516d]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-medium">夏季休業のご案内</h2>
          </div>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-wider text-[#69758a]">休業期間</dt>
              <dd className="mt-1 text-base">2026年8月11日（火）〜8月16日（日）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-[#69758a]">営業再開</dt>
              <dd className="mt-1 text-base">2026年8月17日（月）</dd>
            </div>
          </dl>
        </div>

        <div className="mx-auto mt-5 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
          {contacts.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/70 bg-white/45 p-4 transition-colors hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40516d]"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs text-[#69758a]">{label}</span>
                <span className="block break-all text-sm">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <motion.a
            href="#/"
            className="inline-flex items-center gap-2 rounded-full bg-[rgba(30,50,90,0.82)] px-6 py-3 text-sm text-white hover:bg-[rgba(30,50,90,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40516d]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            トップページへ戻る
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 4: 案内ページのテストを実行して合格を確認する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npx.cmd' vitest run src/components/SummerNoticePage.test.tsx
```

Expected: `Test Files 1 passed`、`Tests 3 passed`。

- [ ] **Step 5: 案内ページをコミットする**

```powershell
git add src/components/SummerNoticePage.tsx src/components/SummerNoticePage.test.tsx
git commit -m "feat: add summer closure notice page"
```

---

### Task 3: 「詳しく見る」と案内ページを接続する

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`
- Modify: `src/components/Navbar.tsx`

**Interfaces:**
- Consumes: `SummerNoticePage(): JSX.Element`、URLハッシュ `#/summer-notice`
- Produces: `routeFromHash(hash: string): 'home' | 'summer-notice'`、`hashchange` に追従する `App`、案内ページへの「詳しく見る」リンク

- [ ] **Step 1: 遷移動作の失敗するテストを書く**

`src/App.test.tsx` の import に `act` と `beforeEach` を追加し、既存のボタン期待値をリンクへ変更する。

```tsx
import { act, getDefaultNormalizer, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  window.history.replaceState(null, '', '/#/')
})
```

既存テスト内の「詳しく見る」の期待値を次に置き換える。

```tsx
expect(screen.getByRole('link', { name: '詳しく見る' })).toHaveAttribute(
  'href',
  '#/summer-notice',
)
```

同じファイルへ次のテストを追加する。

```tsx
describe('summer notice routing', () => {
  it('shows the notice page for the approved hash route', () => {
    render(<App />)

    act(() => {
      window.location.hash = '#/summer-notice'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(screen.getByText('株式会社デジタルキアロ')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('falls back to the home page for an unknown hash', () => {
    window.history.replaceState(null, '', '/#/unknown')
    render(<App />)

    expect(screen.getByRole('link', { name: '詳しく見る' })).toBeInTheDocument()
    expect(screen.queryByText('株式会社デジタルキアロ')).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: テストを実行して遷移未実装の失敗を確認する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npx.cmd' vitest run src/App.test.tsx
```

Expected: 「詳しく見る」が `button` のままであること、または案内ページが表示されないことで失敗する。

- [ ] **Step 3: Appにハッシュルーティングを実装する**

`src/App.tsx` を次の内容に置き換える。

```tsx
import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import SummerNoticePage from './components/SummerNoticePage'

type Route = 'home' | 'summer-notice'

export function routeFromHash(hash: string): Route {
  return hash === '#/summer-notice' ? 'summer-notice' : 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash))

  useEffect(() => {
    const handleHashChange = () => setRoute(routeFromHash(window.location.hash))
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <main className="min-h-screen bg-[#f0f0f0]">
      {route === 'summer-notice' ? <SummerNoticePage /> : <Hero />}
    </main>
  )
}
```

- [ ] **Step 4: Navbarのボタンを通常リンクへ変更する**

`src/components/Navbar.tsx` の `motion.button` を、同じ装飾とアニメーションを持つ次の `motion.a` に置き換える。

```tsx
<motion.a
  href="#/summer-notice"
  className="flex items-center bg-[rgba(30,50,90,0.8)] text-white rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-[rgba(30,50,90,1)] transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(30,50,90,1)]"
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  <div className="bg-white/20 p-1 md:p-1.5 rounded-full flex items-center justify-center">
    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white" aria-hidden="true" />
  </div>
  <span className="text-xs md:text-sm font-normal">詳しく見る</span>
</motion.a>
```

- [ ] **Step 5: 全自動テストを実行して合格を確認する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npm.cmd' test
```

Expected: `SummerNoticePage.test.tsx` の3件、`App.test.tsx` の既存2件と遷移2件がすべて合格する。

- [ ] **Step 6: 遷移機能をコミットする**

```powershell
git add src/App.tsx src/App.test.tsx src/components/Navbar.tsx
git commit -m "feat: link hero to summer notice"
```

---

### Task 4: 本番ビルドと実画面を最終確認する

**Files:**
- Verify: `src/App.tsx`
- Verify: `src/components/Navbar.tsx`
- Verify: `src/components/SummerNoticePage.tsx`

**Interfaces:**
- Consumes: 完成した `#/` と `#/summer-notice` の2画面
- Produces: 自動テスト・本番ビルド・レスポンシブ表示の検証結果

- [ ] **Step 1: 自動テストを新しいプロセスで再実行する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npm.cmd' test
```

Expected: 全テスト合格、終了コード0。

- [ ] **Step 2: 本番ビルドを実行する**

Run:

```powershell
$env:Path = 'C:\Program Files\nodejs;' + $env:Path
& 'C:\Program Files\nodejs\npm.cmd' run build
```

Expected: TypeScriptエラーがなく、Viteビルドが終了コード0で完了する。

- [ ] **Step 3: パソコン表示をブラウザで確認する**

`http://127.0.0.1:5173/#/` を開き、次を確認する。

- 「詳しく見る」が表示され、押すと `#/summer-notice` へ移動する。
- 案内ページに会社名、見出し、挨拶文、休業期間、営業再開日、3件の連絡先が表示される。
- メールと電話のリンク先が仕様どおりである。
- 「トップページへ戻る」とブラウザの戻る操作が機能する。
- 背景動画上でも文字が読みやすく、要素が重ならない。

- [ ] **Step 4: スマートフォン表示を390×844で確認する**

ブラウザの表示領域を390×844へ変更し、次を確認する。

- ページ幅とスクロール幅が390pxで一致し、横方向のはみ出しがない。
- ガラス調パネルの内容を最後まで縦スクロールできる。
- 見出し、休業情報、連絡先、戻るボタンが重ならない。
- 確認後、表示領域の一時設定を解除する。

- [ ] **Step 5: 検証で修正が発生した場合だけコミットする**

```powershell
git add src/App.tsx src/App.test.tsx src/components/Navbar.tsx src/components/SummerNoticePage.tsx src/components/SummerNoticePage.test.tsx
git commit -m "fix: refine summer notice responsiveness"
```

Expected: 修正がなければこのコミット手順は実行しない。最終的な `git status --short` で対象ファイルに未保存の変更がない。
