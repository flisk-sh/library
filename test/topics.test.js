// An article becomes one word of a list, or nothing (src/topics.js, docs/adr/0001).
import { expect, test } from 'bun:test';
import { articlePage } from '../src/page.js';
import { TOPICS, topicOf } from '../src/topics.js';

// What flisk-sh/analytics takes from this site (its src/topics.js). It drops every other word.
const TAKEN = ['ai', 'animals', 'art', 'books', 'buildings', 'cars', 'city', 'computers', 'films', 'food', 'games', 'history', 'machines', 'maths', 'music', 'nature', 'plants', 'science', 'sea', 'space', 'sport', 'travel', 'weather'];
const of = (title, description) => topicOf({ title, description });

test('the description says what kind of thing it is', () => {
  for (const [title, description, topic] of [['Jupiter', 'Fifth planet from the Sun', 'space'], ['Red panda', 'Species of mammal', 'animals'], ['Python (programming language)', 'General-purpose programming language', 'computers'], ['Ljubljana', 'Capital and largest city of Slovenia', 'city'], ['Warsaw', 'Capital and largest city of Poland', 'city'],
    ['PlayStation 5', 'Home video game console by Sony', 'computers'], ['Tetris', '1984 video game', 'games'], ['The Hobbit', '1937 novel by J. R. R. Tolkien', 'books'], ['Pizza', 'Italian dish', 'food'], ['Jazz', 'Music genre', 'music'], ['Tatort', 'Deutsche Fernsehserie', 'films'], ['Carbon', 'Chemical element with atomic number 6 (C)', 'science']]) expect([title, of(title, description)]).toEqual([title, topic]);
  expect(TOPICS.filter((t) => !TAKEN.includes(t))).toEqual([]);
});

test('nothing for an article about a person', () => {
  for (const [title, description] of [['Freddie Mercury', 'British singer (1946–1991)'], ['Lionel Messi', 'Argentine football player (born 1987)'], ['Queen (band)', 'British rock band'], ['Jane Doe', 'American video game designer and programmer'], ['Frida Kahlo', 'Mexican painter (1907–1954)'], ['Smith', 'Surname in English'],
    ['Angela', 'Deutsche Politikerin'], ['Someone', 'Spanish chef, dish inventor'], ['Хтось', 'український письменник, роман'], ['Mario', 'Video game character'], ['A', 'Computer scientist'], ['B', 'Painting by, 1900 – 1950']]) expect([title, of(title, description)]).toEqual([title, '']);
});

test('nothing for a sensitive subject, whether the title or the description says it', () => {
  for (const [title, description] of [['Cancer', 'Group of diseases'], ['Diabetes', 'Mammal disease'], ['Islam', 'Abrahamic religion'], ['World War II', 'Video game'], ['Nazi film', 'Film directed by somebody'], ['Porn', 'Film series'], ['Book', 'Novel by an author about suicide'], ['Cannabis casino', 'Genus of plants'], ['Suicide Forest', 'National park'], ['Church of X', 'Building in Paris']]) expect([title, of(title, description)]).toEqual([title, '']);
});

test('nothing without a description, and nothing that the list does not know', () => {
  for (const a of [undefined, {}, { title: 'Jupiter' }, { title: 'Planet', description: '' }, { title: 'X', description: 'Something else' }, { title: 'X', description: 'Moon of '.repeat(40) }]) expect(topicOf(a)).toBe('');
});

test('the page has the word and nothing else about it', () => {
  const page = (title, description) => articlePage({ lang: 'en', origin: 'https://library.flisk.si', article: { title, description, sections: [], url: 'https://en.wikipedia.org/wiki/X' } });
  expect(page('Red panda', 'Species of mammal')).toContain('<html lang="en" data-flisk-topic="animals">');
  expect(page('Freddie Mercury', 'British singer (1946–1991)')).not.toContain('data-flisk-topic');
});
