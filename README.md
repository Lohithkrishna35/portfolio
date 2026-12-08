# Lohith Krishna — AI Engineer Portfolio

React + Tailwind CSS + GSAP (ScrollTrigger) portfolio with a spider-web visual style:
hanging profile photo, 3D text reveals, staggered pills and a cursor reveal on the name.

## 1. Run it on your laptop

You need **Node.js 20 or newer** (download from nodejs.org, LTS version).

```bash
cd lohith-portfolio
npm install        # first time only
npm run dev        # opens at http://localhost:5173
```

Stop it with **Ctrl + C**.

## 2. Edit your content

- All text (about, experience, projects, skills, contact) is in **`src/data.js`**.
- Your photo: save it as **`public/profile.jpg`** (square image works best). Until then your initials show.
- Your resume: replace **`public/resume.pdf`**.

## 3. Put it on GitHub and make it live (free)

1. On github.com, click **New repository**. Name it e.g. `portfolio`, keep it **Public**, don't add a README, click **Create**.
2. In VS Code terminal, inside the project folder:
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/Lohithkrishna35/portfolio.git
   git push -u origin main
   ```
3. On GitHub, open the repo → **Settings → Pages** → under **Source** choose **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy portfolio to GitHub Pages" run takes about 1 minute.
5. Your site is live at **https://lohithkrishna35.github.io/portfolio/**

Every time you `git push` a change, the site updates automatically.

Tip: if you name the repo `lohithkrishna35.github.io`, the site lives at https://lohithkrishna35.github.io/ (no /portfolio).

## Build check

```bash
npm run build     # creates the dist/ folder
npm run preview   # serves the built site at http://localhost:4173
```
