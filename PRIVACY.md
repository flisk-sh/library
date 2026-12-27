# Privacy

<!-- gel:privacy facts=64acab43 -->

This page says what this app stores and who it talks to. GEL wrote it from what the code does, so it only lists what the code shows. Where GEL could not read a fact, the page says so.

## What is stored

GEL found no database tables, bindings or browser storage keys in the code it can read (SQL files, `CREATE TABLE` statements, `wrangler` bindings, `localStorage`, `sessionStorage` and IndexedDB calls). This does not mean nothing is stored: what the app keeps is unread.

### Topics

The page turns the article you open into one word from a fixed list, such as "animals" or "music", or into nothing. It reads the short description that Wikipedia gives the article. When you leave the page, that word goes to analytics.flisk.si with the message about scrolling that is sent anyway. The title does not go with it. Analytics counts how many different people met a word on one day. From 5 people on, that number is public on [trends.flisk.si](https://trends.flisk.si). It is stored without your town, country, browser or the time ([its privacy page](https://github.com/flisk-sh/analytics/blob/main/PRIVACY.md)).

Nothing is sent when your browser sends Do Not Track or Global Privacy Control. An article about a person gives nothing, and neither does one about health, religion, politics, sex, violence or drugs. The list is in [src/topics.js](src/topics.js).

## Cookies

The app sets this cookie:

- `flisk_lang`: the language you chose in the menu, a two-letter code and nothing else. It is set only when you choose, is kept for a year, and all flisk.si sites read it.

## Other services

The code calls or loads these hosts:

- analytics.flisk.si
- flisk.sh (a script: flisk.sh/a.js)
- flisk.si (a script: flisk.si/assets/bar.js, flisk.si/assets/footer.js)

The typeface, Flisk Sans, loads from GitHub (raw.githubusercontent.com, with its stylesheet from flisk.si), so GitHub receives your IP address.

## Signing in

GEL found nothing here in the code it can read.

## What is public

GEL found nothing here in the code it can read.

## Contact

Questions or a request to remove your data: open an issue at https://github.com/flisk-sh/library/issues.

Last generated: 2026-12-27

<!-- gel:wrote 0431cd8e 399c5dee 54135730 0f84031c 3ec476a8 63b0c380 3baf2d24 6678c2c7 752380ae bab86649 b3b64530 d8c3c23a 780c9a20 84cb2cdf f3f89b96 834b1946 79737c4f 1d95a6cc a4262e70 -->
