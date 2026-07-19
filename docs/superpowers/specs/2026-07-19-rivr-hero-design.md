# RIVR Hero Design

## Goal

Create a responsive, single-screen hero page for the RIVR DeFi dashboard. The result must closely follow the supplied visual specification: a full-bleed video inside a rounded container, restrained blue-gray typography, glassmorphism overlays, and a faux-cutout documentation panel.

## Project foundation

- Initialize a minimal Vite application with React and TypeScript in the currently empty workspace.
- Use Tailwind CSS v4 through `@tailwindcss/vite` and `@import "tailwindcss"`.
- Use `lucide-react` for all icons and `motion/react` for entrance and interaction animations.
- Keep the application to one route and one `main` element rendering `Hero`.

## Component structure

- `App`: owns the page-level background and renders `Hero`.
- `Hero`: owns the rounded viewport, exact background video, content layer, headline, supporting copy, and positioning of child overlays.
- `Navbar`: renders the desktop navigation, mobile RIVR wordmark, and Book Demo action.
- `HeroBadge`: renders the animated Fluid Staking glass badge.
- `BottomLeftCard`: renders the Active Yielders metric and Join Discord action.
- `BottomRightCorner`: renders the Documentation card and its two SVG intersection masks.

Each component is presentation-only and has no external state. This keeps layout responsibilities isolated while preserving the exact supplied classes.

## Responsive behavior

- The hero fills the available viewport with 12px outer spacing on mobile and 20px from the medium breakpoint.
- The video uses a 65% horizontal focal point on small screens and centers on large screens.
- Desktop navigation links are hidden below the medium breakpoint and replaced by the RIVR wordmark.
- Typography, spacing, corner radii, and card placement scale using the supplied Tailwind breakpoints.
- The Active Yielders card moves to the lower-right region on mobile so it does not collide with the documentation cutout, and returns to the lower-left on larger screens.

## Visual and motion details

- Load the specified Helvetica Regular web font and retain system sans-serif fallbacks.
- Use the exact supplied CloudFront MP4 as an autoplaying, muted, looping, inline background.
- Preserve the specified semi-transparent white surfaces and backdrop blur values.
- Animate the badge, heading, paragraph, and lower panels once on mount using the supplied opacity, scale, and translation values.
- Apply subtle hover/tap scaling only to action buttons.

## Behavior and resilience

- Buttons and menu entries are visual controls because no destinations or click behavior were supplied.
- If the external video cannot load, the rounded hero retains its translucent light background and all content remains visible.
- If the external font cannot load, the declared system sans-serif fallback preserves a similar layout.
- Motion is decorative and does not gate access to any content.

## Verification

- Run the production build to verify TypeScript, imports, and Tailwind compilation.
- Inspect the rendered page at desktop and mobile viewport sizes when a browser runtime is available.
- Confirm there is no horizontal overflow and that the lower cards do not obscure the main heading or each other.

## Out of scope

- Routing, wallet connection, live DeFi data, form submission, and real navigation destinations.
- Hosting or deployment.
- Assets or design changes beyond the supplied hero specification.
