import { test } from "node:test";
import assert from "node:assert/strict";
import { createRace, winner, accuracy } from "../app/game/race.ts";
import { select } from "../app/data/questions.ts";
import { queue } from "../app/lib/engine.ts";
for (const boat of [true, false]) {
  const name = boat ? "perahu" : "karung";
  function setup() {
    const draw = [0, 1].map(() =>
      queue(select(1, "Numbers and Colors", "Easy")),
    );
    return createRace(
      {
        boat,
        draw,
        initial: draw.map((d) => d()),
        minutes: 5,
        names: ["A", "B"],
      },
      0,
    );
  }
  function hit(r, t, i, right = true) {
    const q = r.snapshot(t).teams[i].question;
    return r.answer(
      t,
      i,
      q.id,
      right ? q.correctAnswer : q.options.find((o) => o !== q.correctAnswer),
    );
  }
  test(name + " countdown, cooldown, pause, timeout", () => {
    const r = setup();
    assert.deepEqual(
      [0, 1000, 2000].map((n) => r.snapshot(n).count),
      [3, 2, 1],
    );
    assert.equal(hit(r, 2999, 0), undefined);
    assert.equal(hit(r, 3000, 0, false), false);
    assert.equal(hit(r, 3000, 1), true);
    assert.equal(hit(r, 3000, 1), undefined);
    r.pause(3100);
    assert.equal(hit(r, 20000, 0), undefined);
    assert.equal(r.snapshot(20000).seconds, 300);
    r.resume(20100);
    assert.equal(hit(r, 20649, 0), undefined);
    assert.equal(hit(r, 20650, 0), true);
    assert.equal(accuracy(r.snapshot(20650).teams[0]), 50);
    assert.equal(hit(r, 320000, 1), undefined);
    assert.equal(r.snapshot(320000).phase, "FINISHED");
    assert.equal(winner(r.snapshot(320000).teams), -1);
  });
  for (const first of [0, 1])
    for (const delay of [0, 149, 150, 151]) {
      test(name + " finish " + first + " gap " + delay, () => {
        const r = setup();
        for (let k = 0; k < 9; k++)
          for (let i = 0; i < 2; i++)
            assert.equal(hit(r, 3000 + k * 700, i), true);
        assert.equal(hit(r, 9300, first), true);
        assert.equal(
          hit(r, 9300 + delay, 1 - first),
          delay <= 150 ? true : undefined,
        );
        const state = r.snapshot(9600);
        assert.equal(state.phase, "FINISHED");
        assert.equal(winner(state.teams), delay <= 150 ? -1 : first);
        assert.equal(state.teams[first].correct, 10);
        assert.ok(
          setup()
            .snapshot(0)
            .teams.every((t) => !t.correct && !t.wrong),
        );
      });
    }
  test(name + " deadline leader", () => {
    const r = setup();
    hit(r, 302999, 1);
    assert.equal(winner(r.snapshot(303000).teams), 1);
  });
}
for (const pair of [
  [false, false],
  [true, true],
  [true, false],
  [false, true],
]) {
  test("simultaneous, repeated and paused inputs " + pair, () => {
    const draw = [0, 1].map(() =>
      queue(select(3, "Daily Activities", "Medium")),
    );
    const r = createRace(
      {
        names: ["A", "B"],
        minutes: 5,
        boat: false,
        initial: draw.map((d) => d()),
        draw,
      },
      0,
    );
    const first = r.snapshot(3000).teams;
    for (let i = 0; i < 2; i++) {
      const q = first[i].question;
      const value = pair[i]
        ? q.correctAnswer
        : q.options.find((o) => o !== q.correctAnswer);
      assert.equal(r.answer(3000, i, q.id, value), pair[i]);
      for (let k = 0; k < 20; k++)
        assert.equal(r.answer(3000, i, q.id, value), undefined);
    }
    r.pause(3200);
    assert.equal(r.snapshot(9000).phase, "PAUSED");
    r.resume(9000);
    assert.equal(r.snapshot(9000).nextTick, 450);
    r.snapshot(9449).teams.forEach((t, i) => {
      assert.equal(t.correct, Number(pair[i]));
      assert.equal(t.wrong, Number(!pair[i]));
      assert.ok(t.feedback);
    });
    r.snapshot(9450).teams.forEach((t, i) => {
      assert.equal(t.feedback, "");
      assert.equal(t.selected, "");
      assert.notEqual(t.question.id, first[i].question.id);
      assert.equal(
        r.answer(
          9450,
          i,
          first[i].question.id,
          first[i].question.correctAnswer,
        ),
        undefined,
      );
    });
  });
}
test("timeout freezes both teams during feedback", () => {
  const draw = [0, 1].map(() => queue(select(2, "Animals and Fruits", "Easy")));
  const initial = draw.map((d) => d());
  const race = createRace(
    { names: ["A", "B"], minutes: 5, boat: true, draw, initial },
    0,
  );
  race.answer(302999, 0, initial[0].id, initial[0].correctAnswer);
  assert.equal(
    race.answer(303000, 1, initial[1].id, initial[1].correctAnswer),
    undefined,
  );
  const view = race.snapshot(303500);
  assert.equal(view.phase, "FINISHED");
  assert.equal(view.seconds, 0);
  assert.equal(winner(view.teams), 0);
  assert.equal(view.teams[0].question.id, initial[0].id);
});
