# 0001. An article becomes one word of a list, or nothing

Status: accepted, December 26, 2026. Follows [flisk-sh/trends ADR 0007](https://github.com/flisk-sh/trends/blob/main/docs/adr/0007-search-maps-and-library-count-one-topic-from-a-list.md), which has the reasons and the other options.

`src/topics.js` compares the short description that Wikipedia gives an article ("Species of mammal") with kinds of things. The longest phrase that fits decides, and a draw is nothing. A description with somebody's work, name or years of life is about a person, so it gives nothing. So does a title or a description with a word from the sensitive list. The title is used to refuse, never to choose.

The word is in `data-flisk-topic` on `<html>`. The tracker sends it once, in the message about scrolling that goes out anyway when the page closes, and never with Do Not Track or Global Privacy Control. So there is no new request.

## Consequences

- A mistake in the list can show a wrong general word. It cannot show which article somebody read.
- The list is made by hand, so an article without a description gives nothing. We do not count how often nothing matched.
- Analytics has the same ids and drops every other. A new word needs both, and a look at what it could say about a person.
