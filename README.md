# Shamil V K · Portfolio

Personal portfolio of Shamil V K: UI/UX designer, web designer and front-end developer. Co-founder of Zenorix.

The site is a "notebook meets design handoff" style: dot-grid paper, washi tape, handwritten notes and Figma-style cursors.

## Stack

- React + Vite
- Tailwind CSS v4
- React Router (case-study pages at `/work/:slug`)
- Deployed on Vercel (`vercel.json` routes every path to the app)

## Run locally

```bash
npm install
npm run dev
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |
| `npm run cv` | Rebuild `public/Shamil-VK-CV.pdf` from `cv/cv.html`, with the live site as the portfolio link (needs Google Chrome) |

Live site: https://shan-portfolio-iota.vercel.app. To point the CV at a different address: `PORTFOLIO_URL=https://your-domain npm run cv`

## Editing content

All content lives in `src/data/`, so most updates don't touch components:

| File | Contents |
| --- | --- |
| `projects.js` | Projects and case studies (sections are built from simple blocks: paragraphs, lists, cards, galleries…) |
| `about.js` | Bio, portrait and skills |
| `experience.js` | Work history and education |
| `contact.js` | Email, phone, links and CV path |

Screenshots live in `public/work/`. Projects with a `caseStudy` appear in the "Case studies" group; the rest appear under "more from the sketchbook".

## Project structure

```
src/
  components/      Sections (Hero, SelectedWork, About, Experience, Contact…) and UI pieces
  components/ui/   Tape, annotations, project frames, placeholders
  pages/           Home, CaseStudy, NotFound
  data/            All site content
public/            Images, CV, share image
cv/                CV source (HTML) and the script that prints it to PDF
```
