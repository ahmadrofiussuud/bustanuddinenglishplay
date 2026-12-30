import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, XCircle, RotateCcw, Flag } from "lucide-react";
import { Cue } from "./Cue";
import { Fullscreen } from "../ui/Fullscreen";
import { groupAnswers, summarize, type AnswerEntry, type ReviewFilter } from "./review-data";

const filters: { value: ReviewFilter; label: string }[] = [
  { value: "all", label: "Semua soal" },
  { value: "wrong", label: "Jawaban salah" },
  { value: "a", label: "Team A" },
  { value: "b", label: "Team B" },
];

export function Review({ history, names, back, done }: { history: AnswerEntry[]; names: string[]; back: () => void; done: () => void }) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [index, setIndex] = useState(0);
  const groups = useMemo(() => groupAnswers(history, filter), [history, filter]);
  const group = groups[index];
  const question = group?.question;
  return <main className="review" data-phase="REVIEW">
    <header className="review-header">
      <button onClick={back} aria-label="Kembali ke hasil"><ArrowLeft /></button>
      <h1>Pembahasan Soal</h1>
      <Fullscreen />
    </header>
    <div className="review-filters" aria-label="Filter pembahasan">
      {filters.map(({ value, label }) => <button key={value} className={`filter-${value}`} aria-pressed={filter === value} onClick={() => { setFilter(value); setIndex(0); }}>{label}</button>)}
    </div>
    {question && group ? <section className="review-sheet" key={question.id}>
      <div className="review-question">
        <div className="review-meta"><span>{question.topic}</span><span>Soal {index + 1} / {groups.length}</span></div>
        <div className="review-prompt">
          {question.image && <Cue image={question.image} />}
          <h2>{question.question}</h2>
        </div>
        <div className="review-options" aria-label="Pilihan jawaban">
          {question.options.map((option, i) => <div key={option} className={option === question.correctAnswer ? "correct-option" : ""}>
            <b className="option-letter">{String.fromCharCode(65 + i)}</b><span>{option}</span>
            {option === question.correctAnswer && <CheckCircle aria-label="Jawaban benar" />}
          </div>)}
        </div>
      </div>
      <div className="review-details">
        <h2>Jawaban kedua tim</h2>
        <div className="review-attempts">
          {[0, 1].map((team) => {
            const entries = group.entries.filter((entry) => entry.team === team);
            return <section className={`review-team team-${team}`} key={team}>
              <h3>{names[team]} <small>· Team {team === 0 ? "A" : "B"}</small></h3>
              {entries.length ? entries.map((entry) => <div key={entry.order} className={`attempt ${entry.correct ? "attempt-correct" : "attempt-wrong"}`}>
                {entry.correct ? <CheckCircle aria-hidden="true" /> : <XCircle aria-hidden="true" />}
                <div><b>{entry.selected}</b><small>{entry.correct ? "Benar" : "Salah"} · Jawaban ke-{entry.order}</small></div>
              </div>) : <p>Belum menjawab soal ini.</p>}
            </section>;
          })}
        </div>
        <section className="review-explanation">
          <h3><CheckCircle /> Jawaban benar: {question.correctAnswer}</h3>
          <p>{question.explanation}</p>
        </section>
      </div>
    </section> : <section className="review-sheet review-empty">
      <BookOpen />
      <h2>{history.length ? "Tidak ada soal pada filter ini" : "Belum ada soal yang dijawab"}</h2>
      <p>{history.length ? "Pilih filter lain untuk melanjutkan pembahasan." : "Pertandingan belum menghasilkan jawaban untuk dibahas."}</p>
    </section>}
    <footer className="review-controls">
      <button disabled={index === 0 || !group} onClick={() => setIndex((n) => n - 1)}><ArrowLeft /> Sebelumnya</button>
      <button className="review-skip" onClick={done}>Selesai pembahasan</button>
      {group && index + 1 < groups.length ? <button className="cta" onClick={() => setIndex((n) => n + 1)}>Selanjutnya <ArrowRight /></button> : <button className="cta" onClick={done}>Ringkasan <Flag /></button>}
    </footer>
  </main>;
}

export function ReviewSummary({ history, names, replay, choose, settings, back }: { history: AnswerEntry[]; names: string[]; replay: () => void; choose: () => void; settings: () => void; back: () => void }) {
  const summary = useMemo(() => summarize(history), [history]);
  return <main className="review review-summary" data-phase="REVIEW_SUMMARY">
    <header className="review-header"><button onClick={back} aria-label="Kembali ke hasil"><ArrowLeft /></button><h1>Ringkasan Pembelajaran</h1><Fullscreen /></header>
    <section className="summary-sheet">
      <div className="summary-stats">
        <div><BookOpen /><strong>{summary.total}</strong><span>Total jawaban</span></div>
        <div className="stat-correct"><CheckCircle /><strong>{summary.correct}</strong><span>Benar</span></div>
        <div className="stat-wrong"><XCircle /><strong>{summary.wrong}</strong><span>Salah</span></div>
      </div>
      <div className="summary-teams">
        {summary.teams.map((team, i) => <section key={i} className={`review-team team-${i}`}><h3>{names[i]} <small>· Team {i === 0 ? "A" : "B"}</small></h3><strong>{team.accuracy === null ? "—" : `${team.accuracy}%`}</strong><p>Akurasi · {team.correct} dari {team.total} jawaban benar</p></section>)}
      </div>
      {summary.byTopic.length > 0 && <section className="summary-topics"><h2>Performa per topik</h2>{summary.byTopic.map((t) => <div key={t.topic}><span>{t.topic}</span><meter min={0} max={100} value={t.accuracy ?? 0} aria-label={`Akurasi ${t.topic}`} /><b>{t.correct}/{t.total} benar</b></div>)}</section>}
      <section className="review-explanation"><h3><BookOpen /> Saran latihan</h3><p>{summary.recommendation}</p><small>Ringkasan ini hanya berdasarkan jawaban pada pertandingan ini, bukan penilaian kemampuan keseluruhan siswa.</small></section>
    </section>
    <footer className="review-controls summary-controls"><button onClick={choose}>Pilih Materi Lain</button><button onClick={settings}>Ubah Pengaturan</button><button className="cta" onClick={replay}><RotateCcw /> Main Lagi</button></footer>
  </main>;
}
