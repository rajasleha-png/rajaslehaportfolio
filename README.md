# Raja Sleha Portfolio (`SLEHA.`)

Personal portfolio for **Raja Sleha** — Front-End Developer & Digital Marketing / SEO Analyst (`B.E. Computer Science and Engineering, 2023–2027`).

## Pages

- `/` — **Home**: Profile portrait, letter-by-letter typewriter greeting, degree & role highlights.
- `/experience` — **Experience**: Fixy Ads profile & SEO Analyst tenure (`2024 – June 2026`), timeline, B.E. CSE (`2023–2027`) education, and filterable skills.
- `/client-work` — **Client Work**: Live website showcase (`goatturf.co.in`, `exploreitihaas.com`) and SEO client projects (`koothaninfotech.com`, `symphonybalispa.com`) with category filtering.
- `/contact` — **Contact**: Direct contact links, role-based **View / Download Resume** (PDF), and contact form wired to `/api/contact`.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and add your Gmail App Password:
   ```env
   CONTACT_TO_EMAIL=rajasleha@gmail.com
   SMTP_USER=rajasleha@gmail.com
   GMAIL_APP_PASSWORD=your_16_char_gmail_app_password
   ```
3. Start the local backend API server and frontend dev server in two terminals:
   ```bash
   npm run dev:api
   npm run dev
   ```

## Deploying to Vercel via GitHub

1. Push this repository to GitHub (`.gitignore` excludes `node_modules/`, `dist/`, and `.env`).
2. Import the GitHub repository in **Vercel** (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. In Vercel **Project Settings → Environment Variables**, add:
   - `CONTACT_TO_EMAIL` = `rajasleha@gmail.com`
   - `SMTP_USER` = `rajasleha@gmail.com`
   - `GMAIL_APP_PASSWORD` = *(16-character Google App Password generated under Google Account → Security → 2-Step Verification → App passwords)*
4. Deploy! Vercel automatically builds the React app from `dist/` and deploys `api/contact.js` as a Serverless Function at `/api/contact`, while `vercel.json` handles React Router SPA routes.
