# Upgrade 7 — Namaa Avatar Integration in Factory & Dashboard

Status: Done.

## Scope

This upgrade integrates the official Namaa 3D avatar PNG in places where the UI previously showed a placeholder letter or weak visual mark.

## Changes

- Added a reusable React component: `dashboard-react/src/components/NamaaAvatar.jsx`.
- Replaced the dashboard logo placeholder letter `N/ن` inside empty brand/logo slots with the official Namaa avatar.
- Added Namaa avatar visual marks inside dashboard project snapshot and founder review card.
- Added premium avatar aura/glow CSS with reduced-motion support.
- Polished the Factory center avatar glow and orbit effect while keeping it lightweight.

## Rules

- Avatar is used only where it adds credibility or replaces a weak placeholder.
- Do not use the avatar randomly in every card.
- Keep all avatar animation lightweight and CSS-based.
- Keep the same official file: `assets/img/namaaavatar-official.png`.

## Not changed

- No Gemini integration.
- No PDF work.
- No final stage content.
- No flow changes.
