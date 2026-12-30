import type { Question } from "../data/questions";

export type AnswerEntry = {
  order: number;
  team: 0 | 1;
  teamName: string;
  question: Question;
  selected: string;
  correct: boolean;
};
export type ReviewFilter = "all" | "wrong" | "a" | "b";
export type ReviewGroup = { question: Question; entries: AnswerEntry[] };

// One group per question ID; the first occurrence sets the review order.
// Keep all attempts (including repeats and both teams) inside each group.
export function groupAnswers(history: readonly AnswerEntry[], filter: ReviewFilter = "all"): ReviewGroup[] {
  const groups = new Map<string, ReviewGroup>();
  for (const entry of history) {
    const id = entry.question.id;
    const group = groups.get(id);
    if (group) group.entries.push(entry);
    else groups.set(id, { question: entry.question, entries: [entry] });
  }
  return Array.from(groups.values()).filter(({ entries }) =>
    filter === "all" || entries.some((e) => filter === "wrong" ? !e.correct : e.team === (filter === "a" ? 0 : 1)),
  );
}

export function summarize(history: readonly AnswerEntry[]) {
  function counts(entries: readonly AnswerEntry[]) {
    const total = entries.length;
    const correct = entries.filter((entry) => entry.correct).length;
    return { total, correct, wrong: total - correct, accuracy: total ? Math.round(correct / total * 100) : null };
  }
  const topics = new Map<string, AnswerEntry[]>();
  for (const entry of history) {
    const topic = entry.question.topic;
    if (!topics.has(topic)) topics.set(topic, []);
    topics.get(topic)!.push(entry);
  }
  const byTopic = Array.from(topics, ([topic, entries]) => ({ topic, ...counts(entries) }));
  const priority = byTopic.filter((t) => t.total >= 3 && t.wrong >= 2 && t.correct / t.total < 0.7)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.wrong - a.wrong)[0];
  const total = counts(history);
  return {
    ...total,
    teams: [0, 1].map((team) => counts(history.filter((entry) => entry.team === team))),
    byTopic: byTopic.filter((t) => t.total >= 3),
    recommendation: !total.total ? "Belum ada jawaban untuk disimpulkan. Coba pertandingan berikutnya."
      : priority ? `Berdasarkan sesi ini, ajak siswa berlatih kembali materi ${priority.topic}.`
      : total.wrong ? "Bahas ulang soal yang salah dan lanjutkan latihan secara bertahap."
      : "Semua jawaban pada sesi ini benar. Lanjutkan latihan dengan contoh yang berbeda.",
  };
}
