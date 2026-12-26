# Jack P. DeMarinis - Portfolio

Space-themed, single-page portfolio for showcasing education, skills, projects, and experience. Built as a lightweight static site (HTML/CSS/JS) that you can open locally or deploy anywhere (e.g., GitHub Pages).

## Features
- Responsive layout with fixed navbar and smooth scrolling
- Typewriter hero tagline and circular headshot
- Timeline-style experience section
- Project cards (AI/RAG focus plus capstone)
- Skills grouped by Languages, ML/AI, Systems & Deployment, and Tools & Design
- Downloadable CV button

## Project structure
```
index.html                   # Page content
Jack_DeMarinis_Resume.pdf    # Public resume (kept at the root so its URL stays stable)
CPR - Hayward Industries.pdf # Copy of the capstone report, kept so old links work
CNAME                        # Custom domain for GitHub Pages
static/
  css/style.css              # Theme and layout
  js/main.js                 # Typewriter, scroll reveal, experience timeline
  images/                    # Headshot, favicon, backgrounds
  documents/                 # Project reports linked from the page
prototypes/                  # Alternate homepage designs (not linked from the site)
resume/                      # LaTeX source and build script for the resume
```

## Run locally
- Quick view: double-click `index.html` to open in your browser.
- Local server (optional):
  - macOS/Linux: `python3 -m http.server 5173` then open http://localhost:5173
  - Node (alternative): `npx serve .` then open the printed URL

## Customize
- Content: edit `index.html`
  - About, Education, Skills, Experience, Projects, Honors, Contact
  - Typewriter text: update the `text` constant in `static/js/main.js`
- Headshot: replace `static/images/headshot.webp` (keep the same filename for the hero image)
- Resume download: replace `Jack_DeMarinis_Resume.pdf` (filename is referenced by the Download button)
- Styles (colors/spacing/typography/effects): edit `static/css/style.css`

## Deploy (GitHub Pages)
1. Push this folder to a GitHub repository.
2. In the repo, go to Settings -> Pages.
3. Source: "Deploy from a branch", select `main` and `/ (root)`.
4. Save and wait for the site to build; the URL will appear at the top of the Pages settings.

Other hosts like Netlify or Vercel also work: connect the repo and deploy as a static site.

## License
Personal portfolio. If you reuse the design, please attribute and replace content with your own.
