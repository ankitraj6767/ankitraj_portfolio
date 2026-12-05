import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/content/projects.ts";
import { articles } from "../src/content/writing/articles.ts";
import { navigation } from "../src/lib/site.ts";

test("curated cases have unique route slugs and meaningful context",()=>{
  assert.equal(projects.length,7);
  assert.equal(new Set(projects.map(p=>p.slug)).size,7);
  for(const p of projects){
    assert.match(p.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(p.description.length>35);
    assert.ok(p.tags.length>1);
  }
});
test("published journal entries are discoverable and have unique slugs",()=>{
  assert.ok(navigation.some(([,path]:readonly [string,string])=>path === "/writing"));
  assert.deepEqual(articles.map(a=>a.slug), ["inventory-reservations", "transactional-outbox"]);
  for (const article of articles) {
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(article.markdown.startsWith("## "));
    assert.doesNotMatch(article.markdown, /working draft|review gates/i);
  }
});
