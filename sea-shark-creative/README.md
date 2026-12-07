# SEA SHARK CREATIVE – Website

React + Vite + Tailwind CSS + Lucide + Framer Motion.

## Where to edit things
- **All text, numbers, links, contact details:** `src/data/content.js`
- **Logo:** `public/logo.png` (replace the file, keep the same name)
- **Colours / fonts:** `tailwind.config.js`

## 1. Run locally
1. Install Node.js (LTS) from https://nodejs.org
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
## 2. Preview on your laptop
Open the address shown in the terminal (usually http://localhost:5173). Edits save and refresh automatically. Press `Ctrl + C` to stop.

Test the production version with `npm run build` then `npm run preview`.

## 3. Save to GitHub
1. Create a free account at https://github.com and click **New repository** (name: `sea-shark-creative`, leave it empty).
2. In the project folder run:
   ```
   git init
   git add .
   git commit -m "First version of website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/sea-shark-creative.git
   git push -u origin main
   ```

## 4–6. Deploy on Vercel and get your URL
1. Go to https://vercel.com and sign up with **Continue with GitHub**.
2. Click **Add New → Project** and import `sea-shark-creative`.
3. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.
4. After about a minute you get a public link like `https://sea-shark-creative.vercel.app`. Find it again any time on your Vercel dashboard.

## 7. Update the website later
Change the code, then run:
```
git add .
git commit -m "Describe your change"
git push
```
Vercel redeploys automatically within a minute.
