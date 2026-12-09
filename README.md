# Raja Sleha Portfolio (`SLEHA.`)

Cleanly structured into **`frontend/`**, **`backend/`**, and **`.env.example`** for easy GitHub pushes and one-click Vercel deployment.

## Folder Structure

```text
├── frontend/          # React + Vite portfolio (Home, Experience, Client Work, Contact)
├── backend/           # Node.js + Nodemailer contact email handler & local dev server
├── api/               # Vercel Serverless Function entrypoint (/api/contact)
├── .env.example       # Environment variable template (copy to .env locally)
├── vercel.json        # Vercel build & SPA routing config
└── package.json       # Root workspace scripts & serverless dependencies
```

## Local Development

1. Copy `.env.example` to `.env` and add your Gmail App Password:
   ```env
   CONTACT_TO_EMAIL=rajasleha@gmail.com
   SMTP_USER=rajasleha@gmail.com
   GMAIL_APP_PASSWORD=your_16_char_gmail_app_password
   ```
2. Install dependencies:
   ```bash
   npm install
   npm --prefix frontend install
   npm --prefix backend install
   ```
3. Run frontend and backend in two terminals:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Push to GitHub & Deploy to Vercel

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Organize portfolio into frontend, backend, and env structure"
   git push -u origin main
   ```
2. Import `rajaslehaportfolio` into **Vercel** (keep Root Directory as `./` — `vercel.json` builds `frontend/` automatically).
3. Add `CONTACT_TO_EMAIL`, `SMTP_USER`, and `GMAIL_APP_PASSWORD` under Vercel **Project Settings → Environment Variables** and deploy.
