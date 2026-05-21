# Upgrade 45 — Floating Chatbot Avatar + Scroll Button Interaction Fix

Scope: landing floating chatbot/avatar and back-to-top button only.

What changed:
- The floating Namaa avatar stays visible when the chatbot panel opens.
- The chatbot close button closes the panel reliably and leaves the avatar visible.
- While the chatbot is open, the back-to-top button is hidden/disabled to avoid overlap.
- When the chatbot closes, the back-to-top button returns to its normal behavior.

Not touched: dashboard, factory, Gemini, PDF, navbar, or stage content.
