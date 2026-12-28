# To-Do Web App — Personal Productivity Dashboard

A coffee-themed **To-Do Web App** web app built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for creating, searching, tracking, and persisting daily goals.

## Features

- **Add & delete goals:** Modal form to add new goals with title, category (`Coding`, `Project`, `Career`, `Study`, `Personal`), priority (`High`, `Medium`, `Low`), and target time, plus row actions to toggle completion or delete goals.
- **Progress sliders:** Adjust each goal's completion percentage from `0%` to `100%` (reaching `100%` automatically marks it completed).
- **Live search & filtering:** Filter goals in real time by title, category, or priority.
- **Dashboard statistics:** Automatic counts for completed goals, total goals, today's score (`%`), and daily streak tracking.
- **Local persistence:** Saves goals and streak data in `localStorage` (`coffee_daily_goals_v1`) with XSS-safe text escaping.
- **Coffee-themed UI:** Espresso, mocha, caramel, and latte color palette with responsive horizontal scrolling for the goal table.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css`)
- **Vanilla JavaScript** (`script.js`)
- **Remix Icon** (`ri-search-line`, `ri-add-line`)

## Project Structure

```text
To-Do-WebApp/
├── index.html
├── style.css
├── script.js
└── README.md