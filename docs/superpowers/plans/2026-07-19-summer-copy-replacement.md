# Summer Copy Replacement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the approved hero copy with Japanese text while preserving the existing layout, video, components, and animation behavior.

**Architecture:** Keep copy in its existing owning components. Update the render contract first, then make the smallest text-only component changes, using explicit `<br />` elements for the approved three-line description.

**Tech Stack:** React, TypeScript, Vitest, Testing Library

## Global Constraints

- Heading: `暑中お見舞い申し上げます`.
- Badge: `デジタル　キアロ`, preserving the full-width space.
- Description lines must remain exactly as approved.
- Navbar action: `詳しく見る`.
- Do not alter the video, menu labels, lower cards, component structure, classes, or motion values unless browser verification proves text overflow.

---

### Task 1: Replace and verify the hero copy

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/HeroBadge.tsx`
- Modify: `src/components/Navbar.tsx`

**Interfaces:**
- Consumes: the existing no-prop presentation components.
- Produces: the same component interfaces with approved Japanese visible copy.

- [ ] **Step 1: Update the render test first**

Replace the old English expectations in `src/App.test.tsx` with:

```tsx
expect(screen.getByRole('heading', { name: '暑中お見舞い申し上げます' })).toBeInTheDocument()
expect(screen.getByText('デジタル　キアロ')).toBeInTheDocument()
expect(screen.getByText('平素は格別のご高配を賜り、厚く御礼申し上げます。')).toBeInTheDocument()
expect(screen.getByText('誠に勝手ながら、弊社の夏季休業につきまして')).toBeInTheDocument()
expect(screen.getByText('ご案内を差し上げたくご連絡させていただきました。')).toBeInTheDocument()
expect(screen.getByRole('button', { name: '詳しく見る' })).toBeInTheDocument()
```

- [ ] **Step 2: Verify the new contract fails against the English implementation**

Run: `npm test`

Expected: the content test fails because the Japanese heading is absent; the video test remains passing.

- [ ] **Step 3: Replace only the approved text**

In `src/components/Hero.tsx`, replace the heading and render the description as:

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

In `src/components/HeroBadge.tsx`, replace `Fluid Staking` with `デジタル　キアロ`.

In `src/components/Navbar.tsx`, replace `Book Demo` with `詳しく見る`.

- [ ] **Step 4: Run automated verification**

Run: `npm test`

Expected: 2 tests pass.

Run: `npm run build`

Expected: TypeScript and Vite complete successfully.

- [ ] **Step 5: Verify desktop and mobile rendering**

Reload `http://127.0.0.1:5173/` at the normal viewport and at 390 × 844. Confirm the title, badge, three description lines, and action label are visible with no horizontal overflow, clipping, or overlap with the lower cards.

- [ ] **Step 6: Commit when Git is available**

```powershell
git add src/App.test.tsx src/components/Hero.tsx src/components/HeroBadge.tsx src/components/Navbar.tsx
git commit -m "feat: add Japanese summer greeting copy"
```

Expected: one focused copy-replacement commit. Skip this step because the current workspace is not a Git repository.
