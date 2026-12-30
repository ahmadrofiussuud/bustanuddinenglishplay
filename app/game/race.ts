import type { Question } from "../data/questions";
import type { AnswerEntry } from "./review-data";
export type Session = {
  names: string[];
  minutes: number;
  boat: boolean;
  draw: (() => Question)[];
  initial: Question[];
};
export type Team = {
  question: Question;
  correct: number;
  wrong: number;
  lockedUntil: number;
  feedback: string;
  selected: string;
  action: "idle" | "move" | "miss";
};
export function accuracy(t: Team) {
  return Math.round((100 * t.correct) / (t.correct + t.wrong || 1));
}
export function winner(teams: Team[]) {
  return teams[0].correct === teams[1].correct
    ? -1
    : teams[0].correct > teams[1].correct
      ? 0
      : 1;
}
export const cooldown = 650,
  batch = 150;
// All deadlines use active milliseconds, starting at zero after countdown.
export function createRace(session: Session, now: number) {
  const history: AnswerEntry[] = [];
  let phase: "CONFIGURATION" | "COUNTDOWN" | "PLAYING" | "PAUSED" | "FINISHED" =
    "CONFIGURATION";
  let origin = now + 3000,
    pausedAt = 0,
    deadline = session.minutes * 60000,
    firstFinish = Infinity;
  let teams: Team[] = session.initial.map((question) => ({
    question,
    correct: 0,
    wrong: 0,
    lockedUntil: 0,
    feedback: "",
    selected: "",
    action: "idle",
  }));
  function replaceTeam(index: number, next: Team) {
    return teams.map((team, i) => (i === index ? next : team));
  }
  function tick(now: number) {
    if (phase === "PAUSED" || phase === "FINISHED") return;
    const t = now - origin;
    if (t < 0) {
      phase = "COUNTDOWN";
      return;
    }
    phase = "PLAYING";
    if (
      t >= deadline ||
      t > firstFinish + batch ||
      teams.every((team) => team.correct === 10)
    ) {
      phase = "FINISHED";
      return;
    }
    teams.forEach((team, i) => {
      if (team.action !== "idle" && t >= team.lockedUntil) {
        teams = replaceTeam(i, {
          ...team,
          question: session.draw[i](),
          feedback: "",
          selected: "",
          action: "idle",
        });
      }
    });
  }
  function snapshot(now: number) {
    tick(now);
    const t = (phase === "PAUSED" ? pausedAt : now) - origin;
    // Wake only on a visible change or a scoring deadline.
    const nextTick =
      phase === "PAUSED" || phase === "FINISHED"
        ? Infinity
        : t < 0
          ? -t % 1000 || 1000
          : Math.min(
              (deadline - t) % 1000 || 1000,
              firstFinish + batch - t + 1,
              ...teams.map((team) =>
                team.action === "idle" ? Infinity : team.lockedUntil - t,
              ),
            );
    return {
      nextTick: Math.max(1, Math.ceil(nextTick)),
      phase,
      teams,
      count: Math.max(0, Math.ceil(-t / 1000)),
      seconds: Math.max(0, Math.ceil((deadline - Math.max(0, t)) / 1000)),
      settling: Number.isFinite(firstFinish),
    };
  }
  function answer(now: number, i: number, id: string, value: string) {
    tick(now);
    const team = teams[i];
    if (
      phase !== "PLAYING" ||
      !team ||
      team.action !== "idle" ||
      team.question.id !== id ||
      !team.question.options.includes(value)
    )
      return;
    const success = team.question.correctAnswer === value;
    // Only accepted inputs are recorded; copy the displayed option order.
    history.push({
      order: history.length + 1,
      team: i === 0 ? 0 : 1,
      teamName: session.names[i],
      question: { ...team.question, options: [...team.question.options] },
      selected: value,
      correct: success,
    });
    const correct = team.correct + Number(success);
    teams = replaceTeam(i, {
      ...team,
      correct,
      wrong: team.wrong + Number(!success),
      lockedUntil: now - origin + cooldown,
      action: success ? "move" : "miss",
      selected: value,
      feedback: success
        ? "Benar! +10%"
        : "Yang benar: " + team.question.correctAnswer,
    });
    if (correct === 10) firstFinish = Math.min(firstFinish, now - origin);
    tick(now);
    return success;
  }
  function pause(now: number) {
    tick(now);
    if (
      (phase === "COUNTDOWN" || phase === "PLAYING") &&
      !Number.isFinite(firstFinish)
    ) {
      pausedAt = now;
      phase = "PAUSED";
    }
  }
  function resume(now: number) {
    if (phase !== "PAUSED") return;
    origin += now - pausedAt;
    phase = "COUNTDOWN";
    tick(now);
  }
  tick(now);
  return { snapshot, answer, pause, resume, history: () => [...history] };
}
export type View = ReturnType<ReturnType<typeof createRace>["snapshot"]>;
