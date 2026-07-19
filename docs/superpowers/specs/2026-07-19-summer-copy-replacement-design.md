# Summer Copy Replacement Design

## Goal

Replace four pieces of English hero copy with the approved Japanese summer greeting copy while preserving the current video, layout structure, animation behavior, and lower cards.

## Copy mapping

- Hero heading: `Fluid Asset Streams` → `暑中お見舞い申し上げます`
- Hero badge: `Fluid Staking` → `デジタル　キアロ`
- Hero description: replace the existing DeFi sentence with the following three lines:

```text
平素は格別のご高配を賜り、厚く御礼申し上げます。
誠に勝手ながら、弊社の夏季休業につきまして
ご案内を差し上げたくご連絡させていただきました。
```

- Navbar action: `Book Demo` → `詳しく見る`

The full-width space between `デジタル` and `キアロ` must be preserved exactly.

## Presentation

- Preserve the description's three intentional line breaks using JSX text and `<br />` elements.
- Keep existing responsive font sizes, colors, motion values, and maximum widths unless the Japanese text visibly overflows.
- Allow normal Japanese wrapping within each line on narrow screens.
- Do not alter navigation menu labels, lower cards, video, or button behavior.

## Verification

- Update the render test first to expect the new Japanese heading, badge, description fragments, and action label.
- Confirm the new test fails against the English implementation before changing production code.
- Run the full test suite and production build after replacement.
- Reload the local page and inspect desktop and mobile widths for overflow, clipping, and text/card overlap.

## Out of scope

- Rewriting the supplied Japanese copy.
- Changing menu labels, lower-card copy, video, layout structure, or animations.
