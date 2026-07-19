# Summer Video Replacement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the hero background with the supplied summer greeting MP4 without changing any other page behavior or styling.

**Architecture:** Copy the binary asset unchanged into Vite's public directory and reference it through a root-relative URL. Update the existing render test first so the URL change follows a red-green test cycle.

**Tech Stack:** React, TypeScript, Vite, Vitest

## Global Constraints

- Source asset: `C:\Users\user\Downloads\暑中見舞.mp4`.
- Destination asset: `public/videos/暑中見舞.mp4`.
- Browser URL: `/videos/暑中見舞.mp4`.
- Preserve `autoPlay`, `muted`, `loop`, `playsInline`, all layout classes, copy, and animations.
- Keep the Downloads source file unchanged.

---

### Task 1: Replace and verify the hero video

**Files:**
- Create: `public/videos/暑中見舞.mp4`
- Modify: `src/App.test.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: the existing `Hero` component and the supplied MP4 file.
- Produces: the same `Hero` API with its video `src` changed to `/videos/暑中見舞.mp4`.

- [ ] **Step 1: Update the test expectation first**

In `src/App.test.tsx`, replace the expected CloudFront URL with:

```tsx
expect(video).toHaveAttribute('src', '/videos/暑中見舞.mp4')
```

- [ ] **Step 2: Run the focused test and verify it fails for the old URL**

Run: `npm test`

Expected: one test fails because the video still has the CloudFront URL and the content test remains passing.

- [ ] **Step 3: Copy the source asset unchanged**

Create `public/videos` and copy `C:\Users\user\Downloads\暑中見舞.mp4` to `public/videos/暑中見舞.mp4`. Verify source and destination sizes both equal `11183182` bytes.

- [ ] **Step 4: Change only the video URL**

In `src/components/Hero.tsx`, set:

```ts
const VIDEO_URL = '/videos/暑中見舞.mp4'
```

Do not change the video element or any other component code.

- [ ] **Step 5: Run automated verification**

Run: `npm test`

Expected: 2 tests pass.

Run: `npm run build`

Expected: Vite creates `dist/videos/暑中見舞.mp4` and completes successfully.

- [ ] **Step 6: Verify the running page**

Reload `http://127.0.0.1:5173/`. Confirm the video `currentSrc` ends in `/videos/%E6%9A%91%E4%B8%AD%E8%A6%8B%E8%88%9E.mp4`, reaches a playable `readyState`, and has `muted`, `loop`, and `playsInline` enabled.

- [ ] **Step 7: Commit when Git is available**

```powershell
git add public/videos/暑中見舞.mp4 src/App.test.tsx src/components/Hero.tsx
git commit -m "feat: replace hero background video"
```

Expected: one focused asset-replacement commit. Skip this step because the current workspace is not a Git repository.
