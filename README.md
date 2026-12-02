# Personal Portfolio

A fast, responsive personal portfolio website built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no backend. Just open `index.html` or host it on GitHub Pages.

## Features

- Responsive layout for phone, tablet, and desktop
- Automatic light/dark mode (follows your system, with a manual toggle that remembers your choice)
- Accessible: semantic HTML, alt text on images, skip link, keyboard-friendly navigation, strong color contrast
- All content lives in a single data object, so there's no need to edit HTML to update it
- Zero dependencies — works by opening `index.html` directly in a browser

## Project structure

```
.
├── index.html        # Page structure (sections and layout)
├── css/
│   └── style.css     # All styling + light/dark theme
├── js/
│   └── main.js       # Your content (edit here) + rendering code
├── images/           # Your project screenshots / photos
└── README.md
```

## Editing your content

Open `js/main.js` and edit the `portfolioData` object at the top of the file. Replace any placeholder in `[SQUARE BRACKETS]` with your real information: name, tagline, about text, contact links, projects, skills, education, and activities. You do not need to touch `index.html` or `css/style.css`.

## Running locally

Double-click `index.html`, or open it in any browser. No server required.

## Deploying to GitHub Pages

1. Create a new GitHub repository and push these files to it.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then **Save**.
5. Wait a minute, then visit `https://<your-username>.github.io/<your-repo-name>/`.

All paths in this project are relative, so it works correctly on a GitHub Pages project URL.

## License

You're free to use and adapt this for your own portfolio.
