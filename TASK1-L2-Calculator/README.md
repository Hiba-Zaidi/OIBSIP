# Forest Calculator

A clean, browser-based calculator built with vanilla HTML5, CSS3, and JavaScript in a forest dark-and-light-green theme.

## Features

- **Display screen:** Shows the active expression and the current input or result.
- **Numeric & decimal input:** Digits `0–9` and a `.` decimal button with duplicate-decimal protection.
- **Arithmetic operators:** Addition (`+`), subtraction (`−`), multiplication (`×`), and division (`÷`).
- **Operator chaining:** Evaluates sequential operations on the fly (e.g., `5` → `+` → `3` → `×` → `2`) without requiring a reset.
- **Clear & backspace:** `C` resets all state; `⌫` removes the last entered character.
- **Division-by-zero protection:** Displays `Cannot divide by zero` without crashing, then recovers cleanly on the next input.
- **CSS Grid layout:** Responsive 4-column button grid with a spanning `0` key and `=` key.
- **Unobtrusive events:** Uses `addEventListener` and `data-*` attributes instead of inline `onclick` handlers.

## Project Structure

```text
.
├── index.html
├── style.css
└── script.js