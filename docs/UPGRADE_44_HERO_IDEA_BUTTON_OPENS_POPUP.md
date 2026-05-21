# Upgrade 44 — Hero Search / Idea Button Opens Popup

Scope: landing hero prompt interaction only.

What changed:
- The hero idea form no longer redirects to `factory.html` on submit.
- Clicking the hero CTA now opens the active Namaa brief/project builder popup.
- The typed idea is saved to `localStorage` as `namaa_project_idea` and prefilled into the builder project-name step when possible.
- The form action is safely neutralized to `#projectBuilderModal` so the fallback browser behavior does not leave the landing page.

Not touched:
- Dashboard
- Factory
- Gemini
- PDF
- Mobile menu
- Stage content
