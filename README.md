# Student Management System

A responsive React web application for maintaining a small list of student records. Built as the React major project for the HTML, CSS, JavaScript and React course.

**Live demo:** https://agent-6b2688895d0da0410411a58a--std-manage-rn6s.netlify.app/<!-- replace after deploying -->
**Source code:** https://github.com/kartik11124/std-manage/tree/main  <!-- replace -->

## Overview

An administrator can add, view, update, search, filter and delete student records. Data is saved in the browser's `localStorage`, so records remain after a page refresh on the same browser. There is no backend, database or API key.

## Features

- Dashboard cards showing total, active and inactive students
- Add a student (name, email, course, status, join date) with required-field validation
- Duplicate email detection
- Edit an existing student (record loads into the form, "Save changes" updates it)
- Delete with a confirmation prompt
- Search by name or email (case-insensitive)
- Filter by All / Active / Inactive
- Empty-state message when nothing matches
- Persistence with `localStorage`
- Responsive layout for mobile, tablet and desktop

## Tools and technologies

- HTML, CSS, JavaScript (ES6+)
- React 19 with hooks (`useState`, `useEffect`, `useMemo`)
- Vite (build tool)
- Netlify (hosting)

## Setup

Requires Node.js LTS and npm.

```bash
git clone https://github.com/YOUR-USERNAME/student-management-system.git
cd student-management-system
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

Production build:

```bash
npm run build
```

The output is created in the `dist` folder (Netlify publish directory).

## Project structure

```
student-management-system/
├── index.html
├── package.json
└── src/
    ├── main.jsx   # entry point
    ├── App.jsx    # components, state and logic
    └── App.css    # styling
```

## Screenshots

Add your screenshots to a `screenshots` folder and keep these links:

| Dashboard | Add / Edit form | Search and filter |
|  !<img width="1919" height="1045" alt="Screenshot 2026-12-19 191610" src="https://github.com/user-attachments/assets/caaa47b8-f10a-4c99-95bc-e4ccfee964b1" />|<img width="1908" height="1007" alt="Screenshot 2026-12-19 191815" src="https://github.com/user-attachments/assets/ed0df187-0928-436c-a3d5-621d0cfa6a08" /> |<img width="1223" height="311" alt="Screenshot 2026-12-19 191645" src="https://github.com/user-attachments/assets/bd5a7f16-0132-4b3d-92af-20074d94e604" />|
| ![Dashboard]<img width="1919" height="1045" alt="Screenshot 2026-12-19 191610" src="https://github.com/user-attachments/assets/caaa47b8-f10a-4c99-95bc-e4ccfee964b1" />
 | ![Form]<img width="1908" height="1007" alt="Screenshot 2026-12-19 191815" src="https://github.com/user-attachments/assets/ed0df187-0928-436c-a3d5-621d0cfa6a08" />
 | ![Search]<img width="1223" height="311" alt="Screenshot 2026-12-19 191645" src="https://github.com/user-attachments/assets/bd5a7f16-0132-4b3d-92af-20074d94e604" />
 |

## Known limitations

- `localStorage` is specific to one browser and device; it is not a shared database.
- Clearing browser data removes saved records (sample data returns).
- No authentication or multi-user support.
- Validation is client-side only.
- Do not store sensitive or confidential student information.
- `crypto.randomUUID()` needs a modern browser in a secure context (https or localhost).
