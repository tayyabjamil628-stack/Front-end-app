# Little Lemon Restaurant — Table Reservation App

Front-End Developer Capstone project built with **React**. This responsive web application allows customers to reserve a table at the Little Lemon restaurant in Chicago with real-time slot updates, accessible forms, client-side validation, and unit tests.

## Features
- **Responsive UX/UI:** Styled with CSS Grid and Flexbox using Little Lemon's brand palette (`#495E57`, `#F4CE14`) and typography (`Markazi Text`, `Karla`).
- **Semantic & Accessible HTML:** Built with semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), explicit `<label>` associations, and ARIA attributes (`aria-label`, `aria-required`, `aria-invalid`, `role="alert"`).
- **Form Validation & Edge-Case Handling:** Prevents past-date reservations, validates email formatting and name length, enforces guest limits (1–10), and disables submission until all required fields are valid.
- **Dynamic State Management:** Uses React's `useReducer` hook to update available reservation times based on the selected date.
- **Unit Testing:** Includes automated tests with Jest and React Testing Library covering component rendering, reducer state updates, validation errors, and form submission.

## Setup & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Front-end-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run unit tests:**
   ```bash
   npm test
   ```
