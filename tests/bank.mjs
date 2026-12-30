import { test } from "node:test";
import assert from "node:assert/strict";
import {
  select,
  topics,
  levels,
  general,
  bank,
} from "../app/data/questions.ts";
import { queue } from "../app/lib/engine.ts";
test("unique ids", () =>
  assert.equal(new Set(bank.map((q) => q.id)).size, bank.length));
topics.forEach((list, i) =>
  [...list, general].forEach((topic) =>
    levels.forEach((l) =>
      test(topic + l + i, () => {
        const pool = select(i + 1, topic, l);
        const count = i === 3 ? 20 : 8;
        assert.equal(pool.length, topic === general ? count * 2 : count);
        const a = queue(pool),
          b = queue(pool);
        for (const draw of [a, b]) {
          const round = pool.map(() => draw());
          assert.equal(new Set(round.map((q) => q.id)).size, pool.length);
          assert.notEqual(round.at(-1).id, draw().id);
          for (const q of round) {
            assert.equal(new Set(q.options).size, i ? 4 : 3);
            assert.ok(q.options.includes(q.correctAnswer));
            assert.ok(q.explanation.trim().length > 30);
            assert.equal(q.grade, i + 1);
            assert.equal(q.phase, i >= 2 ? "B" : "A");
            assert.equal(q.difficulty, l);
          }
        }
      }),
    ),
  ),
);
test("grade 4 has 120 distinct prompts and answer contexts", () => {
  const added = bank.filter((q) => q.grade === 4);
  assert.equal(added.length, 120);
  assert.equal(new Set(added.map((q) => `${q.question}|${q.image}|${q.correctAnswer}`)).size, 120);
});
