# AGENTS.md

library.flisk.si: a Cloudflare Worker (`src/index.js`). No database, no secrets, no dependencies. Search and read an encyclopedia; the content is Wikipedia's.

- Check before you push: `bun test` and `bunx wrangler@4 deploy --dry-run --outdir dist-worker` (CI runs both). Put the dry-run output outside the repo when you can.
- Run locally: `bun run dev` (port 8802, live Wikipedia with an in-memory cache). `wrangler dev` does not work under Bun.
- `wrangler deploy` is the user's call. Never run it without asking.
- Wikimedia's API etiquette (`src/wiki.js`): send the descriptive `User-Agent` (`flisk-library/1.0 (https://library.flisk.si)`, no personal e-mail), keep the Cache API in front of every call (search 1 hour, articles 6 hours, the home feed 1 hour), never make more than a couple of requests per page view, and never hammer the live API from tests or scripts. Tests use the fakes in `test/fakes.js`; do a few real `curl` calls by hand at most.
- The language is built into a host (`https://{lang}.wikipedia.org`). It must come from the allow-list `LANGS` in `src/wiki.js`; never build a host from free-form input (SSRF).
- Attribution is a legal requirement (CC BY-SA 4.0): every page that shows article text names Wikipedia as the source and links the original article, its history (authors) and the license, and says it was reformatted only. Do not add the Wikipedia logo or wordmark, and do not call the product Wikipedia. Never inject Wikipedia's HTML: render the plain-text extract and escape everything.
- The icons are delivered from flisk-sh/flisk-emoji (docs/adr/0003 there): `src/icon.js` and `src/icon-512.js` are copies, do not edit them; the 16x16 search-engine icon is read from the ico inside `src/icon.js`.
- The home (`/` without `q`) is built from ONE request per view: Wikipedia's featured-content feed `https://{lang}.wikipedia.org/api/rest_v1/feed/featured/{YYYY}/{MM}/{DD}` (`getFeed`, UTC date). `parseFeed` keeps only what the page shows (featured article, top 10 most read without special pages, 5 events, the picture if it is a small image with a file page) and the Cache API keeps that parsed result for 1 hour per language and day (an empty or 404 feed 10 minutes; a failure is never cached). Every block is optional and a failed fetch must still render the home with the search box (200, never an error page). The picture's author text and e-mail in the feed are deliberately not used: credit is the link to its file page.
- `/random?lang=` asks `https://{lang}.wikipedia.org/api/rest_v1/page/random/summary` with `redirect: 'manual'`, reads the `Location` and accepts only a REST summary URL on that language's own host (`titleFromSummaryLocation`), validates the title, and 302s to `/wiki/<Title>?lang=`; on any problem it 302s to `/?lang=`. Never cached (it must be random) and disallowed in `robots.txt`.

<!-- gel:principles:start -->
## Flisk principles

These hold for every Flisk repository. This repository's own documents win where they differ.

- Before you change what a person sees, or decide what to build: [product principles](https://github.com/flisk-sh/.github/blob/main/docs/PRODUCT.md) and [design principles](https://github.com/flisk-sh/.github/blob/main/docs/DESIGN.md).
- Before you add or change what a person can do on a product: [a program can do it too](https://github.com/flisk-sh/.github/blob/main/docs/PRODUCT.md#a-program-can-use-it-too), through one main way in (a script tag or SDK, an HTTP API, or MCP, chosen by who uses it), or with a written reason why not.
- Before you add or judge a security measure: the [threat model](https://github.com/flisk-sh/.github/blob/main/docs/SECURITY.md). It says what we accept, too.
- Before you name a thing, in code or on a page: the [shared glossary](https://github.com/flisk-sh/.github/blob/main/docs/GLOSSARY.md). One thing has one word in every repository, and here the shared word wins over a repository's own.
- Before you open a pull request: run `/code-review` on the change and check the result in the running product ([why](https://github.com/flisk-sh/.github/blob/main/docs/adr/0009-claude-reviews-and-the-merge-job-approves.md)).
- A pull request that fixes a bug names the kind of mistake and what keeps it away, each on a line of its own in its description: `Mistake: list-read-one-page` and `Keeps: rule unread-page`. The second time a kind is seen, a test of one case is not enough ([why](https://github.com/flisk-sh/gel/blob/main/docs/adr/0105-a-fix-says-what-keeps-its-mistake-away.md)).
- A pull request that waits for the owner stays a draft and says for what, on a line of its own in its description: `Waits for: the owner, to say if it goes live`. Without that line it counts as forgotten after three hours ([why](https://github.com/flisk-sh/gel/blob/main/docs/adr/0057-a-draft-that-waits-for-the-owner-is-told-from-a-forgotten-one.md)).

GEL writes this block. Change it [in flisk-sh/gel](https://github.com/flisk-sh/gel/blob/main/lib/batch/principles.mjs).
<!-- gel:principles:end -->
