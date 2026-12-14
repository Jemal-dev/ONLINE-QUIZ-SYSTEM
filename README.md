# Quiz Studio

A responsive, static quiz app built with semantic HTML, modern CSS, and vanilla JavaScript. It runs without a package manager or build step.

## Run locally

Open `index.html` directly, or serve this folder with any static development server (for example, VS Code Live Server).

## Project structure

```text
.
├── index.html                 # Landing page and session setup
├── pages/
│   ├── quiz.html              # Shared quiz experience
│   └── result.html            # Shared results experience
└── assets/
    ├── css/style.css          # Design system and responsive styles
    └── js/
        ├── app.js             # Page initialization and quiz behavior
        └── data/              # Subject question banks
            ├── dsa.js
            ├── adb.js
            └── coa.js
```

## Add a subject

Add a question bank to `assets/js/data/`, register its display title and file in `subjects` in `assets/js/app.js`, then add an option to the subject selector in `index.html`. Each question uses this shape:

```js
{ question: "Question text", answers: ["A", "B", "C", "D"], correctAnswer: 0 }
```

Each quiz has a 15-minute countdown, previous/next navigation, and a confirmation before submission. The results page includes an answer review showing the learner’s response and the correct answer for missed questions. Session details, responses, and the latest result are stored in browser `localStorage` on the current device. This static client-side implementation is suitable for practice, not for secure assessment or server-verified scoring.

## Checks

The project has no package manifest or build step. JavaScript can be syntax-checked with `node --check`; subject question banks contain ten questions each.
