# pennedbynaomigal.com — static bundle

Everything in this folder is uploaded as is. No build step, no server.

## Structure

    index.html            single entry point (SPA)
    vercel.json           cleanUrls + rewrite of every route to index.html
    robots.txt
    sitemap.xml           the 13 URLs (EN + ES)
    router.js             resolves /hostages, /rehenes, etc.
    data.js               names, press, events  ← the only content file
    i18n.js               Spanish dictionary
    *.js                  pages (JSX transpiled in the browser)
    colors_and_type.css   tokens + @font-face
    responsive.css
    assets/               images, reels, og-image.jpg
    fonts/                Helvetica + NaomiHand

## Deploying to Vercel

1. `vercel deploy --prod` from this folder, or drag the folder onto vercel.com/new.
2. Framework preset: **Other**. Build command: empty. Output directory: `.`
3. Domains → add `pennedbynaomigal.com` and `www` (redirect to apex).
4. Nothing else: `vercel.json` already carries the rewrites and the asset/font caching.

## URLs

| Section | EN | ES |
|---|---|---|
| Home | `/` | `/` |
| Hostages | `/hostages` | `/rehenes` |
| About | `/about` | `/sobre-mi` |
| Foundation | `/foundation` | `/fundacion` |
| Appearances | `/appearances` | `/agenda` |
| Press | `/press` | `/prensa` |
| Story | `/story` | `/historia` |

Both versions of every URL always work, in either language.

## Language

One site, not two builds. `i18n.js` translates the DOM on the fly; the EN/ES
toggle in the header stores the choice and the initial language comes from the browser.

## Known limits

JSX is transpiled in the browser (Babel standalone, ~1 s on first load).
Page files use the .js extension on purpose: Vercel serves .jsx with a content
type the browser rejects when X-Content-Type-Options is on.
For real production, precompile with esbuild and serve a single `app.js`.
OG meta tags are the same on every route: Vercel returns the same
`index.html`. Per-section cards need prerendering.
