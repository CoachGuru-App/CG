# Custom Domain + Analytics (CoachGuru)

## Custom Domain on GitHub Pages
1. Pick a domain (e.g. `coachguru.app`).  
2. In your DNS provider, create these records:
   - **A** (apex) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **CNAME** for `www` → `coachguru-app.github.io.`
3. Commit a file named **CNAME** (no extension) at the repository root containing your domain (e.g. `coachguru.app`).
4. In GitHub: **Settings → Pages → Custom domain** → enter your domain and enable HTTPS.

> We included a `CNAME.sample`. Rename it to `CNAME` and replace the placeholder value when you're ready.

## Analytics (Plausible)
- Open https://plausible.io and add your site (domain).
- In `index.html` and `de/index.html`, replace `REPLACE_WITH_YOUR_DOMAIN` with your domain (e.g. `coachguru.app`).
- Push changes. That’s it.

### Optional: Umami (instead of Plausible)
If you prefer Umami, replace the Plausible tag with:
```html
<script async src="https://analytics.umami.is/script.js" data-website-id="YOUR-UMAMI-SITE-ID"></script>
```
