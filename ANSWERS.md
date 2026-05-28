# Answers for Tip Calculator Assessment

## 1. How to run

Open `index.html` in a browser. If you prefer a local server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 2. Stack & design choices

I used vanilla HTML/CSS/JavaScript because the task is small and the core requirement is interaction quality, not framework complexity. This keeps the app lightweight and easy to inspect.

- Visual decision: I used a two-column layout with the input panel on the left and the output panel on the right, so the totals remain visible while the user updates bill, tip, and people. This is implemented in `index.html` using `.calculator-grid` and in `styles.css` with `grid-template-columns`.
- Interaction decision: The tip presets are buttons with an active state (`.tip-btn.active`) and a separate custom tip field. This makes it clear when a preset is selected and keeps custom input accessible. The active state update is handled in `script.js` via `setActiveTip()`.

## 3. Responsive & accessibility

On a 360px-wide phone, the layout stacks vertically and tip buttons wrap to fit the narrow screen. On a 1440px laptop, the app uses a wider side-by-side panel so inputs and outputs appear together.

Accessibility handled:
- Keyboard navigation works naturally through inputs and buttons.
- Focus styling on inputs and buttons ensures the current field is visible.
- Inline validation messages use `aria-live="polite"` so screen readers announce the updated error text.

One thing I knowingly skipped:
- I did not add a fully featured screen-reader-only label for the output values beyond the visible labels. I prioritized the live update behavior and clear visible text for this submission.

## 4. AI usage

I used AI to help brainstorm a clean layout and responsive grid structure. Specifically, I asked for a simple tip calculator layout with preset tip buttons and a side panel for totals. I then modified the AI suggestion by switching the output card grid to a single-column stack on mobile and by using explicit `aria-live` attributes for validation.

I also used AI to validate the text content and improve the README wording.

## 5. Honest gap

The app does not redistribute fractional cents across people; it rounds each person up to the nearest cent and shows the adjusted grand total. With another day, I would make the rounding distribution fairer by allocating the remainder across people so the final sum exactly matches the bill plus tip.
