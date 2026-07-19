# Summer Video Replacement Design

## Goal

Replace the RIVR hero background video with the user-provided `C:\Users\user\Downloads\暑中見舞.mp4` while preserving the existing layout, copy, animations, and responsive behavior.

## Asset handling

- Copy the source file to `public/videos/暑中見舞.mp4`.
- Serve it as the stable public URL `/videos/暑中見舞.mp4`.
- Keep the original file in Downloads unchanged.
- Do not process, recompress, rename, or otherwise alter the video contents.

## Code change

- Update the video URL constant in `src/components/Hero.tsx` to `/videos/暑中見舞.mp4`.
- Retain `autoPlay`, `muted`, `loop`, `playsInline`, object-fit behavior, and all existing classes.
- Update `src/App.test.tsx` so the video contract expects the new local URL.

## Verification

- Confirm the test fails before the URL change and passes afterward.
- Run the complete test suite and production build.
- Reload the existing local page and confirm the video loads, reaches a playable state, and continues to cover the hero at desktop and mobile widths.

## Out of scope

- Layout, typography, copy, navigation, card, or animation changes.
- Video editing, compression, audio playback, or hosting changes.
