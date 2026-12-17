# CampusGrade - Student Result Website

A responsive student results dashboard built with HTML, CSS and vanilla JavaScript. No server, dependencies or installation are required.

## Run locally

Open `index.html` in a modern web browser. Alternatively, run a local static server from this folder:

```powershell
py -m http.server 8000
```

https://aaryan9569.github.io/student-result-website/

## Features

- Add, view, search, edit and delete student mark sheets
- Calculate total (out of 300), percentage, grade and pass/fail status
- Show class average, pass count and topper
- Export all entries as CSV
- Save records in the current browser's `localStorage`
- Responsive mobile-friendly layout

## Publish with GitHub Pages

1. Push the project to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **Deploy from a branch**.
4. Select `main` and `/(root)`, then click **Save**.

GitHub Pages will publish the site and update it whenever changes are pushed to `main`. The site is available at `https://<username>.github.io/<repository-name>/`.

## Demo grading assumptions

- Maths, Python and DBMS are each out of 100
- At least 40 in every subject is required to pass
- Grades: A+ (90%+), A (80%+), B (70%+), C (60%+), D (40%+); failing any subject gives F
- These rules are for demonstration only and do not represent any specific university

## Data and privacy

Student records are saved only in the current browser's local storage. They are not uploaded or shared between visitors or devices.

## Viva concepts

HTML forms, CSS grid, JavaScript arrays and objects, DOM events, form validation, localStorage and CSV download.
