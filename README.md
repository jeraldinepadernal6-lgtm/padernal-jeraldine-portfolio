# Jeraldine A. Padernal — JSON-Driven Personal Portfolio

**Program:** Bachelor of Science in Information Technology (BSIT)  
**Institution:** Caraga State University, Main Campus
**Course:** IT 110 — Final Project

- **GitHub repository:** https://github.com/jeraldinepadernal6-lgtm/padernal-jeraldine-portfolio
- **Live website:** https://jeraldinepadernal6-lgtm.github.io/padernal-jeraldine-portfolio/

## Project description

This personal portfolio presents my profile, background, skills, education, selected projects, and contact information. Its content is stored in `data/portfolio.json`. Vanilla JavaScript retrieves the JSON file with `fetch()`, parses the response, and dynamically creates the page content.

The portfolio includes web development projects and UI/UX design work. **Figma is one of the primary design and prototyping tools used for the UI/UX and graphic design projects.** Coding technologies are listed separately where applicable.

## Technologies used for this portfolio

- HTML5
- CSS3
- Vanilla JavaScript
- JSON
- Git and GitHub
- GitHub Pages

## Features

1. JSON-driven portfolio content.
2. Loading feedback and a readable error message if JSON loading fails.
3. Dark/light theme toggle.
4. Responsive mobile navigation.
5. Project category filtering.
6. Project search.
7. Back-to-top button.
8. Responsive desktop, tablet, and mobile layout.

## Folder structure

```text
Padernal_Jeraldine_CSFV1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── unimerch.jpg
    ├── sim-ns.jpg
    ├── chipotle-redesign.jpg
    ├── jp-careconnect.jpg
    ├── campus-task-study-tracker.jpg
    └── campus-event-poster-series.jpg
```

## Projects included

1. UniMerch.
2. SIM-NS — Step-Up Increment Monitoring and Notification System.
3. Chipotle Redesign.
4. JP CareConnect — Telehealth Portal.
5. Campus Task & Study Tracker.
6. Product Poster Series.

The Student Records Viewer and CRUD API project has been removed from the portfolio.

## Run locally

Use a local web server because browsers may block `fetch()` when `index.html` is opened directly as a file.

**VS Code Live Server**
1. Open this folder in VS Code.
2. Start Live Server from `index.html`.
3. Open the local URL provided by Live Server.

**Python**
1. Open a terminal in this folder.
2. Run `python -m http.server 8000`.
3. Visit `http://localhost:8000`.

## How the JSON-driven website works

1. `index.html` provides semantic sections and content placeholders.
2. `js/script.js` calls `fetch('data/portfolio.json')`.
3. JavaScript checks `response.ok` before parsing.
4. `response.json()` converts the response into a JavaScript object.
5. JavaScript loops through the data and creates elements in the DOM.
6. `css/style.css` controls layout, colors, typography, and responsive behavior.

**JSON stores the content → JavaScript fetches and renders it → CSS styles the page.**

## Add a project

Open `data/portfolio.json` and add an object to the `projects` array. Include a title, description, image path, technologies array, and link. Put the image in the `images` folder. The project card is generated automatically; the HTML template and rendering function do not need to be edited.

## GitHub Pages deployment

1. Push the complete folder contents to the public GitHub repository.
2. Keep `index.html` at the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Test the published website, image paths, JSON loading, links, mobile layout, and browser console.

## Final submission checklist

- [ ] Public GitHub repository works.
- [ ] GitHub Pages website is published.
- [ ] All six project images and the profile image load.
- [ ] Desktop and mobile screenshots are captured from the deployed website.
- [ ] No broken links or console errors remain.
- [ ] Demonstrate adding a project through `portfolio.json` without editing the rendering code.

## Acknowledgments

Project visuals are based on the supplied project screenshots and design assets. UI/UX design and prototyping work is credited to Figma. AI assistance was used for drafting and code review; the author is responsible for testing, customizing, and understanding the submitted work.
