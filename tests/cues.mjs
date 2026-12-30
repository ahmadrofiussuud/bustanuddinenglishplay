import { test } from "node:test";
import assert from "node:assert/strict";
import fixtures from "./fixtures.cjs";

test("every grade 4 picture cue renders visible offline content", () => {
  const illustrated = fixtures.filter((q) => q.grade === 4 && q.image);
  assert.ok(illustrated.length >= 30);
  for (const q of illustrated) {
    assert.ok(q.svg.includes(`data-cue="${q.image}"`), q.id);
    assert.match(q.svg, /<svg|scene-tile|stop-sign/, q.id);
    assert.match(q.svg, /aria-label="[^"]+"/, q.id);
    assert.doesNotMatch(q.svg, /url\(|<img|(?:src|href)="https?:\/\//, q.id);
  }
});

test("all sixteen grade 4 activity and place cues have distinct scenes and contextual instructions", () => {
  const scenes = fixtures.filter((q) => q.grade === 4 && q.image?.startsWith("g4-"));
  assert.equal(scenes.length, 16);
  assert.equal(new Set(scenes.map((q) => q.image)).size, 16);
  assert.equal(new Set(scenes.map((q) => q.question)).size, 16);
  for (const q of scenes) {
    assert.match(q.svg, /scene-main/);
    assert.match(q.svg, /scene-side/);
  }
});
