import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/content/projects.ts";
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
test("unapproved journal content is not linked",()=>{
  assert.ok(!navigation.some(([,path]:readonly [string,string])=>path === "/writing"));
});
