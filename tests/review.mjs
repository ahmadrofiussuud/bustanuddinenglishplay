import { test } from "node:test";
import assert from "node:assert/strict";
import { createRace } from "../app/game/race.ts";
import { groupAnswers, summarize } from "../app/game/review-data.ts";
import { select, topics, general, levels } from "../app/data/questions.ts";
import { queue } from "../app/lib/engine.ts";

function setup(boat, pool) {
  const draw = [queue(pool), queue(pool)];
  return createRace({ boat, names: ["Blue", "Red"], minutes: 5, draw, initial: draw.map((f) => f()) }, 0);
}

for (const boat of [false, true]) for (const topic of [...topics[3], general]) for (const level of levels) {
  test(`grade 4 ${boat ? "boat" : "sack"} ${topic} ${level}: accepted history and finish`, () => {
    const pool = select(4, topic, level);
    const race = setup(boat, pool);
    const first = race.snapshot(3000).teams;
    assert.equal(race.answer(2999, 0, first[0].question.id, first[0].question.correctAnswer), undefined);
    assert.equal(race.history().length, 0);
    for (let n = 0; n < 10; n++) {
      const now = 3000 + n * 700;
      const teams = race.snapshot(now).teams;
      for (let team = 0; team < 2; team++) {
        const q = teams[team].question;
        const selected = team === 1 && n % 2 === 0 ? q.options.find((o) => o !== q.correctAnswer) : q.correctAnswer;
        const success = selected === q.correctAnswer;
        assert.equal(race.answer(now, team, q.id, selected), success);
        assert.equal(race.answer(now, team, q.id, selected), undefined);
        const entry = race.history().at(-1);
        assert.equal(entry.order, n * 2 + team + 1);
        assert.equal(entry.team, team);
        assert.equal(entry.teamName, team === 0 ? "Blue" : "Red");
        assert.deepEqual(entry.question, q);
        assert.notEqual(entry.question.options, q.options);
        assert.equal(entry.selected, selected);
        assert.equal(entry.correct, success);
      }
    }
    assert.equal(race.snapshot(9600).phase, "FINISHED");
    const history = race.history();
    assert.equal(history.length, 20);
    const report = summarize(history);
    assert.deepEqual(report.teams.map((t) => [t.correct, t.wrong, t.accuracy]), [[10, 0, 100], [5, 5, 50]]);
    assert.equal(report.total, report.correct + report.wrong);
    assert.equal(setup(boat, pool).history().length, 0);
    const questions = groupAnswers(history);
    assert.equal(questions.flatMap((g) => g.entries).length, 20);
    assert.ok(groupAnswers(history, "wrong").every((g) => g.entries.some((e) => !e.correct)));
    assert.ok(groupAnswers(history, "a").every((g) => g.entries.some((e) => e.team === 0)));
    assert.ok(groupAnswers(history, "b").every((g) => g.entries.some((e) => e.team === 1)));
  });
}

test("same ID groups repeat attempts and teams without conflating identical text with distinct IDs", () => {
  const [q, other] = select(4, topics[3][0], "Easy");
  const question2 = { ...q, id: other.id };
  const make = (order, team, question, correct) => ({ order, team, teamName: ["A", "B"][team], question, correct, selected: correct ? question.correctAnswer : question.options[1] });
  const history = [make(1, 0, q, true), make(2, 1, { ...q, options: [...q.options].reverse() }, false), make(3, 0, q, false), make(4, 1, question2, true)];
  const groups = groupAnswers(history);
  assert.deepEqual(groups.map((g) => g.entries.map((e) => e.order)), [[1, 2, 3], [4]]);
  assert.equal(groupAnswers(history, "wrong").length, 1);
  assert.equal(groupAnswers(history, "a").length, 1);
  assert.equal(groupAnswers(history, "b").length, 2);
  assert.match(summarize(history).recommendation, /berlatih kembali/);
  assert.equal(summarize([]).teams[0].accuracy, null);
  assert.equal(groupAnswers([], "wrong").length, 0);
});
