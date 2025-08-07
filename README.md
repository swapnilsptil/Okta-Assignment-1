# Okta Email Settings Page

This project implements a pixel-perfect, accessible, and responsive user account email settings page in React, matching the provided mock design.

## Tech Stack

- Vite + React + TypeScript
- Material UI (MUI) for components
- Tailwind CSS for utility-first styling
- clsx for conditional classNames

## Features

- List of user emails with status badges (Primary, Verified, Unverified)
- Menu for managing/removing emails
- Email settings: select primary and backup email, privacy toggle
- Responsive and accessible design
- Clean, reusable component structure

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open in browser

Visit [http://localhost:5173](http://localhost:5173) to view the app.

## Project Structure

- `src/App.tsx`: Main page and UI logic
- `src/index.css`: Tailwind CSS imports
- `tailwind.config.js`, `postcss.config.js`: Tailwind/PostCSS config

## Customization

- Update the `emails` array in `App.tsx` to change the email list.
- Adjust Tailwind or MUI theme as needed for branding.

## Accessibility & Responsiveness

- Uses semantic HTML, ARIA roles, and keyboard-accessible controls.
- Layout adapts to various screen sizes.

---

For any questions, see the code comments or reach out to the project maintainer.
