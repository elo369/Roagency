# RO Agency (Next.js)

Next.js 15 (App Router) + TypeScript. The contact form posts to `app/api/contact/route.ts`.

```bash
npm install
cp .env.example .env.local   # SMTP + email (optional for local dev)
npm run dev                  # http://localhost:3000
npm run build && npm start
```

- Services, projects, steps: `data/site.ts`
- Project screenshots: put in `public/projects/` and set `image: '/projects/x.png'`
- Hero video: `public/hero.mp4` · Logo: `public/logo-mark.png`
- Colours and styling: `app/globals.css`
- Without SMTP set, enquiries are only logged to the server console.
- Deploy on Vercel and add the env vars in project settings.
