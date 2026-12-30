# Privacy

<!-- gel:privacy facts=ff02150c -->

This page says what this app stores and who it talks to. GEL wrote it from what the code does, so it only lists what the code shows. Where GEL could not read a fact, the page says so.

## What is stored

Durable Object: `DAILY`. It is in use, but GEL could not read what is kept in it.

### Topics

The page turns the article you open into one word from a fixed list, such as "animals" or "music", or into nothing. It reads the short description that Wikipedia gives the article. When you leave the page, that word goes to analytics.flisk.si with the message about scrolling that is sent anyway. The title does not go with it. Analytics counts how many different people met a word on one day. From 5 people on, that number is public on [trends.flisk.si](https://trends.flisk.si). It is stored without your town, country, browser or the time ([its privacy page](https://github.com/flisk-sh/analytics/blob/main/PRIVACY.md)).

Nothing is sent when your browser sends Do Not Track or Global Privacy Control. An article about a person gives nothing, and neither does one about health, religion, politics, sex, violence or drugs. The list is in [src/topics.js](src/topics.js).

## The microphone

Press the microphone and talk, and your words are typed into the box. Nothing is sent by itself. A small frame of inference.flisk.si listens, only after you press it. It writes the words in your browser where it can, and then your voice stays on your device; the mic says so. Where it cannot, or while the model still loads, the sound goes to Flisk, which writes it down and does not keep it. Library never gets the sound.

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

Last generated: 2026-12-28

<!-- gel:wrote 0431cd8e 399c5dee 54135730 78c95f7a 3ec476a8 63b0c380 3baf2d24 6678c2c7 752380ae bab86649 b3b64530 d8c3c23a 780c9a20 84cb2cdf f3f89b96 834b1946 79737c4f 1d95a6cc b326460d -->
