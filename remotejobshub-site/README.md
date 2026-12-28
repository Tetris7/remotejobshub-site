# RemoteJobsHub — standalone website

Plain HTML/CSS/JS. No build step, no dependencies. Deploy the folder as-is.

## Files
- `index.html` — page structure
- `styles.css` — light/dark theme + layout
- `script.js` — search, filters, profile matching (localStorage), saved jobs, share
- `jobs.js` — **edit this to add/remove jobs and paste per-job referral links** (e.g. Turing). Platform referral links live at the top.

## Deploy (pick one, all free)

### Netlify (easiest)
1. Go to https://app.netlify.com/drop
2. Drag the unzipped `remotejobshub-site` folder onto the page.
3. Done — you get a live URL. Rename it in Site settings, or add your own domain.

### Vercel
1. https://vercel.com → Add New → Project → import/upload this folder (or push to GitHub first).
2. Framework preset: **Other**. No build command. Output directory: `.`
3. Deploy.

### GitHub Pages
1. Create a repo, upload these files to the root.
2. Repo → Settings → Pages → Source: Deploy from branch → `main` / root.
3. Live at `https://<username>.github.io/<repo>/`

## Updating jobs
Edit `jobs.js`: copy a job object, change title/platform/pay/skills, set `applyUrl` for per-job links (Turing/micro1/Mercor job-specific), or leave it out to use the platform link. Redeploy / re-upload.

## Notes
- Telegram: https://t.me/remoteaccessontg (change in `index.html` if needed)
- Profiles/saved jobs/theme are stored in each visitor's browser (localStorage) — no server or database needed.
- To collect emails later, connect the profile form to Formspree/Mailchimp or a backend.
