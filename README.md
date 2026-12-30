# Oasis Infobyte SIP (OIBSIP) — Final Submission

Completed Level 1 and Level 2 tasks under **OIBSIP**, covering responsive static web pages, interactive utilities, and a full-stack authentication system.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React, Vite, Tailwind CSS, Axios
- **Backend (Level 2 Auth):** Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs, cookie-parser

## Tasks Summary

| Level | Task | Folder | Summary | Status |
| :--- | :--- | :--- | :--- | :--- |
| Level 1 | Task 1 | `TASK-L1-LandingPage` | Responsive landing page | Completed |
| Level 1 | Task 2 | `TASK2-L1-PersonalPortfolio` | Personal portfolio site | Completed |
| Level 1 | Task 3 | `TASK3-L1-TempConverter` | Temperature conversion utility | Completed |
| Level 2 | Task 1 | `TASK1-L2-Calculator` | Interactive calculator | Completed |
| Level 2 | Task 2 | `TASK2-L2-TributePage` | Tribute page layout | Completed |
| Level 2 | Task 3 | `TASK3-L2-TO-DO-WEBAPP` | Task management web app | Completed |
| Level 2 | Task 4 | `TASK4-L2-LoginAuthSystem` | Airbnb-inspired auth (React + Express/MongoDB) | Completed |

## Task Highlights

### Level 1
- **Landing Page:** Hero layout, sections, and responsive styling.
- **Personal Portfolio:** Projects, skills, and contact layout.
- **Temperature Converter:** Input validation and unit conversion logic.

### Level 2
- **Calculator & Tribute Page:** UI polish, typography, and layout structure.
- **To-Do Web App:** Task creation, state updates, and persistence flow.
- **Login Auth System (`TASK4-L2-LoginAuthSystem`):** Sign up, login, logout, context state, and Express/MongoDB API routes. See [Task 4 README](./TASK4-L2-LoginAuthSystem/README.md) for setup details.

## Running Locally
- **Static tasks:** Open `index.html` in a browser or use VS Code Live Server.
- **Full-stack task (`TASK4-L2-LoginAuthSystem`):**
  1. Create your local `backend/.env` file (based on `backend/.env.example`) with `PORT`, `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`, install dependencies, and run `npm run dev`.
  2. In `frontend/`, install dependencies and run `npm run dev`.

## Notes
- The `.env` file (containing database credentials and secrets) is intentionally excluded from this repository for security purposes; use a local `.env` / `.env.example` template instead.
- Generated folders (`node_modules/`, `dist/`) are also excluded via `.gitignore`.

## Repository
- **GitHub:** https://github.com/<Hiba-Zaidi>/OIBSIP