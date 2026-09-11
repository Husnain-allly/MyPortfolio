# Husnain Ali — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS and shadcn/ui.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## Updating content

All content lives in `src/data/`. You never need to touch component code to add things:

| File | What it controls |
| --- | --- |
| `src/data/profile.js` | Name, roles, bio texts, CV file, location, email, phone, social links, service cards |
| `src/data/experience.js` | Experience timeline on the About page |
| `src/data/education.js` | Education section on the About page |
| `src/data/projects.js` | Projects on Home (first 6), Portfolio page, and project detail pages |
| `src/data/skills.js` | 3D skill balls and the categorized skill list on the Home page |

Each file has a copy-paste template at the top. Images go in `public/` and are
referenced as `"/file-name.png"`.

Project detail pages are created automatically at `/portfolio/<project-title>`.

## Contact form

The contact form sends email through [EmailJS](https://www.emailjs.com) (free tier).

1. Create an EmailJS account, add an email service (e.g. Gmail), and create a
   template that uses `{{name}}`, `{{email}}` and `{{message}}`.
2. Copy `.env.example` to `.env.local` and fill in the service ID, template ID and public key.
3. Add the same three variables to your hosting provider's environment settings.

## Deploying

This is a single-page app, so the host must serve `index.html` for every route
(otherwise refreshing `/about` gives a 404):

- **Vercel**: add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Netlify**: add a `public/_redirects` file containing `/*  /index.html  200`
