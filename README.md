# Thurre Somalingam - Portfolio (React + Vite)

## Folder
- `dist/`   -> READY-MADE website. Upload this folder as it is (no install needed).
- `src/`    -> React source code. All your text is in `src/data.js`.
- `public/` -> `photo.jpg` and `Thurre_Somalingam_Resume.pdf` (replace to update).

## Option 1: Deploy the ready-made site (easiest)
Netlify: go to app.netlify.com/drop and drag the `dist` folder onto the page.
GitHub Pages: create a repo `Syam12max.github.io`, upload the CONTENTS of `dist/`,
then Settings -> Pages -> Deploy from branch -> main -> / (root).

## Option 2: Edit and rebuild (needs Node.js 18+)
    npm install
    npm run dev       # local preview at http://localhost:5173
    npm run build     # regenerates dist/
After editing `src/data.js`, run `npm run build` and upload `dist/` again.

## Vercel / Netlify with Git
Import the repo. Build command: `npm run build`, output folder: `dist`.
