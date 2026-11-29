# Frontend Mentor - Mortgage repayment calculator solution

This is a solution to the [Mortgage repayment calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Input mortgage information and see monthly repayment and total repayment amounts after submitting the form
- See form validation messages if any field is incomplete
- Complete the form only using their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

#### Desktop
![Desktop view](./screenshots/desktop.jpeg)

#### Mobile
![Mobile view](./screenshots/mobile.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/rolando2012/fm-mortgage-repayment-calculator)
- Live Site URL: [Live Demo](https://rolando2012.github.io/fm-mortgage-repayment-calculator/)

## My process

### Built with

- **Semantic HTML5:** Accessible form structure using `<fieldset>`, `<legend>`, `<output>`, and ARIA attributes (`aria-invalid`, `aria-describedby`, `aria-live="polite"`).
- **Modern CSS (BEM Methodology):**
  - CSS Custom Properties (Design Tokens) for consistent colors and typography.
  - Mobile-first workflow using CSS Grid and Flexbox.
  - Modern relational and color functions: `:focus-within`, `:has()` for state-driven styling without extra JS classes, and `color-mix()` for derived hover/card shades.
- **Vanilla JavaScript (ES6+):**
  - `FormData` API for clean form data extraction.
  - Client-side validation with early returns and event delegation for real-time error clearing.
  - `Intl.NumberFormat` (`en-GB`, GBP) for accurate currency formatting.

### What I learned

1. **State-driven CSS with ARIA attributes:** Instead of toggling multiple CSS modifier classes via JavaScript, I connected accessibility states directly to styling using `:has([aria-invalid="true"])` and `:focus-within`. When an input fails validation, its parent container and prefix/suffix unit (`£`, `years`, `%`) automatically switch to error styles.
2. **Deriving missing UI shades with `color-mix()`:** To handle hover states, active radio backgrounds, and the inner result card surface without inventing arbitrary hex codes, I used native `color-mix()` relative to the base design tokens.
3. **Keyboard-first accessibility:** Beyond visual error messages, I ensured keyboard and screen reader users get immediate feedback by moving `.focus()` to the first invalid field on submit, announcing calculated results via `aria-live="polite"`, and clearing errors dynamically as the user types using event delegation.

### Continued development

- **Input thousand-separator formatting:** Implement non-intrusive number formatting (e.g., `300,000`) on `blur`/`focus` events without interfering with numeric validation or mobile virtual keyboards.
- **Unit testing:** Write automated tests (e.g., with Vitest) for the mortgage calculation formulas and edge-case validations.

### AI Collaboration

I used an AI assistant as a **code reviewer and technical mentor** throughout the project rather than a code generator:

- **Architecture & Git Workflow:** Planned a structured, atomic commit history following *Conventional Commits* (`style`, `feat`, `refactor`, `docs`).
- **Iterative Code Reviews:** Submitted my own HTML, CSS, and JavaScript implementations at each milestone to receive feedback on semantic structure, CSS cascade/specificity, edge-case validation, and accessibility (`aria-*` attributes and focus management).
- **Engineering Trade-offs:** Evaluated UX enhancements (such as live input masking vs. native numeric inputs) to keep the codebase clean, maintainable, and bug-free.

## Author

- Frontend Mentor - [@rolando2012](https://www.frontendmentor.io/profile/rolando2012)
- Github - [@rolando2012](https://github.com/rolando2012)
- LinkedIn - [Rolando Mercado Rojas
](https://www.linkedin.com/in/rolando-mercado-rojas/)
