// Written by GEL (flisk-sh/gel ADR 0041). It reads the page sources; what a route answers is for the tests beside it.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "bun:test";

// pages where a link to the site's own search, with words taken from the page, was made a form button
const PAGES = ["../src/page.js"];
const read = (file) => readFileSync(join(import.meta.dirname, file), "utf8");

test("a search for words from the page is a form button, not a link a crawler can follow", () => {
  expect(PAGES.filter((file) => !read(file).includes("function gelGo(") || !read(file).includes("${gelGo("))).toEqual([]);
});
