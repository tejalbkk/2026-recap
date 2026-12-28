# 2026 Recap

Answer 6 prompts. We'll print your year and tell you how barely you survived.

A static web app: no framework, database or accounts. Photos stay on the visitor's phone.

## Change things

| What | Where |
| --- | --- |
| Prompts, scores, reactions, cat captions | `const Q` in `public/app.js` |
| Loading lines | `LOAD` and `ME` in `public/app.js` |
| Colours and layout | `public/style.css` |
| First screen text | `public/index.html` |
| Pictures | `public/art`, `public/cats` (names listed in `public/assets.js`) |

## Run it

    npm start

## Deploy

Import the repo in Vercel and press Deploy. `vercel.json` has the settings.
If you add your own domain, set `SITE_URL` in Vercel so link previews use it.

## Credits

- Cat pics: "The best memes with cats" by Valentina, Figma Community, CC BY 4.0. Backgrounds and captions added.
- Font: Bodoni Moda, SIL Open Font License.
- Christmas art: supplied by the site owner.
