import { test } from "node:test";
import assert from "node:assert/strict";
import { makeMusicLoop } from "../app/game/music.ts";

test("original music loop is deterministic, continuous and has safe headroom", () => {
  const rate = 8000;
  const clip = makeMusicLoop(rate);
  assert.equal(clip.length, Math.round(rate * 60 / 106 * 64));
  assert.deepEqual(clip, makeMusicLoop(rate));
  let peak = 0, energy = 0;
  for (const sample of clip) {
    assert.ok(Number.isFinite(sample));
    peak = Math.max(peak, Math.abs(sample));
    energy += sample * sample;
  }
  assert.ok(peak > 0.05 && peak < 1);
  assert.ok(Math.sqrt(energy / clip.length) > 0.01);
  assert.ok(Math.abs(clip[0] - clip.at(-1)) < 0.03);
});
