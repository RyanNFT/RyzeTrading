# RyzeTrading — how to edit and publish

## Files
| File | What it is |
|---|---|
| `index.html` | The whole website (all pages) |
| `site.js` | **All the content you'll edit** (links, prop firms, lessons, FAQ) |
| `logo.png`, `favicon.png` | Your logo (nav/footer) and browser-tab icon |

There's no backend and no login, so it's just static files.

## 1. Add your links (top of `site.js`)
Paste each link between the quotes in the `LINKS` block:
- `trial` — Whop link for the free 7-day trial
- `monthly` — Whop checkout link for the $97 plan
- `lifetime` — Whop checkout link for the $499 plan
- `apply` — your Typeform link for 1-on-1 applications
- `broker`, `youtube`, `x`, `instagram`, `discord`

Empty links are safe: those buttons show "Link coming soon", and social icons stay hidden until you add them.

## 2. Prop firms (`FIRMS` in `site.js`)
Set each firm's discount, note, badge and paste your affiliate link in `link`. "Claim deal" copies your code and opens that link. Change your code with `PROMO_CODE`.

## 3. Lessons and videos (`LESSONS` in `site.js`)
Each lesson has:
- `video` — paste the YouTube link (or the 11-character video ID). Leave `""` until it's uploaded; the pop-up shows "Video coming soon".
- `notes` — the key notes shown on the right of the pop-up. Replace my placeholder notes with your own.
Add a new lesson by copying one block. Set your YouTube videos to **Unlisted** or **Public** (private videos won't play).

## 4. Publish
Drag this whole folder onto **app.netlify.com/drop** (or use Vercel / Cloudflare Pages). Open the site from that web address; YouTube embeds won't play if you just double-click `index.html` on your computer.
To update later, change the files and drop the folder again.

## Homepage featured video
In `site.js`, set `FEATURED_VIDEO` to your YouTube link (or the 11-character video ID). It plays in the "Start here" section on the homepage, and the "Watch on YouTube" button under it opens the video. Leave it `""` to show "Featured video coming soon".
