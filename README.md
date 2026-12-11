# SchoolOS website

Static site, no build step.

## Deploy on Vercel
1. Put these files at the root of your project (index.html next to vercel.json).
2. In Vercel: Framework preset = "Other", Build command = empty, Output directory = empty (root).
3. Deploy.

`vercel.json` turns on clean URLs, so pages load at /how-it-works, /assistants, /faq and /contact.
404.html is shown for any missing page.

Note: links use root paths (/styles.css), so open the site through Vercel (or `npx serve`), not by double-clicking the HTML files.
