"use client";
import { useState, useCallback, useEffect } from "react";
import { Play, BookOpen, Trophy, Flag, Star, Volume2, VolumeX } from "lucide-react";
import { topics, levels, general, select } from "./data/questions";
import { queue } from "./lib/engine";
import { Fullscreen } from "./ui/Fullscreen";
import { unlock, setMusicPlaying, setSoundMuted } from "./game/sound";
import { type Session, type Team, accuracy, winner } from "./game/race";
import { Match } from "./game/Match";
import { Racer } from "./game/Racer";
import { Menu } from "./ui/Menu";
import { Review, ReviewSummary } from "./game/Review";
import type { AnswerEntry } from "./game/review-data";
export default function App() {
  const [step, go] = useState(0),
    [grade, setGrade] = useState(1),
    [topic, setTopic] = useState(""),
    [boat, setBoat] = useState(false);
  const [names, setNames] = useState(["Tim A", "Tim B"]),
    [minutes, time] = useState(20),
    [level, setLevel] = useState("Easy");
  const [session, setSession] = useState<Session>(),
    [score, result] = useState<Team[]>([]);
  const [history, setHistory] = useState<AnswerEntry[]>([]);
  const [help, toggle] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  function enableAudio() {
    setAudioReady(true);
    if (!muted) unlock();
  }
  function toggleAudio() {
    const next = audioReady ? !muted : false;
    setAudioReady(true);
    setMuted(next);
    setSoundMuted(next);
    if (!next) unlock();
  }
  useEffect(() => {
    // Match controls its own phase; menu music is quiet during review/results.
    if (step !== 5) setMusicPlaying(audioReady && !muted && step < 5);
  }, [step, audioReady, muted]);
  useEffect(() => () => setMusicPlaying(false), []);
  const audioControl = (
    <button aria-label={audioReady && !muted ? "Matikan suara" : "Aktifkan suara"}
      title={audioReady && !muted ? "Matikan musik dan efek" : "Aktifkan musik dan efek"}
      onClick={toggleAudio} aria-pressed={audioReady && !muted}>
      {audioReady && !muted ? <Volume2 /> : <VolumeX />}
    </button>
  );
  const finish = useCallback((v: Team[], entries: AnswerEntry[]) => {
    result(v);
    setHistory(entries);
    go(6);
  }, []);
  function start() {
    enableAudio();
    setHistory([]);
    result([]);
    const pool = select(grade, topic, level);
    const draw = [queue(pool), queue(pool)];
    const labels = names.map((n, i) => n.trim() || (i ? "Tim B" : "Tim A"));
    setSession({
      names:
        labels[0].toLowerCase() === labels[1].toLowerCase()
          ? labels.map((n, i) => n + (i ? " B" : " A"))
          : labels,
      minutes,
      boat,
      draw,
      initial: draw.map((next) => next()),
    });
    go(5);
  }
  const home = () => { setHistory([]); result([]); go(0); };
  if (step === 5 && session)
    return <Match session={session} finish={finish} home={home} muted={muted} toggleSound={toggleAudio} />;
  if (step === 7 && session)
    return <Review history={history} names={session.names} back={() => go(6)} done={() => go(8)} />;
  if (step === 8 && session)
    return <ReviewSummary history={history} names={session.names} replay={start} choose={() => go(2)} settings={() => go(4)} back={() => go(6)} />;
  if (!step)
    return (
      <main className="home">
        <nav className="flex justify-between">
          <button onClick={() => toggle(true)}>
            <BookOpen />
            Cara bermain
          </button>
          <div className="flex gap-2">{audioControl}<Fullscreen /></div>
        </nav>
        <div className="hero">
          <div className="mascot">
            <Racer preview />
          </div>
          <div className="mascot right">
            <Racer red preview />
          </div>
          <div className="logo">
            <h1>
              English<span>Rally</span>
            </h1>
            <p>Bahasa Inggris • Kelas 1–4 SD</p>
          </div>
          <button className="cta" onClick={() => { enableAudio(); go(1); }}>
            <Play fill="white" />
            Mulai Bermain
          </button>
        </div>
        {help && (
          <div className="overlay">
            <h2>Cara bermain</h2>
            <p>
              Pilih kelas, materi, dan lomba. Bagi kelas menjadi dua tim. Tim
              biru menjawab di kiri dan tim merah di kanan secara bersamaan.
            </p>
            <p>
              Setiap jawaban benar membuat tim maju 10%. Tim pertama yang
              mencapai finis menang. Jika waktu habis, tim terdepan menang.
              Finis bersamaan atau posisi sama saat waktu habis berarti seri.
            </p>
            <button onClick={() => toggle(false)}>Mengerti</button>
          </div>
        )}
      </main>
    );
  const title = [
    "",
    "Pilih Kelas",
    "Pilih Materi",
    "Pilih Permainan",
    "Atur Permainan",
    "",
    !score.length || winner(score) === -1
      ? "Hasil Seri"
      : session?.names[winner(score)] + " Menang!",
  ][step];
  return (
    <Menu
      key={step}
      title={title}
      phase={step === 6 ? "RESULT" : "CONFIGURATION"}
      home={home}
      soundControl={step < 5 ? audioControl : undefined}
      back={step < 6 ? () => go(step - 1) : undefined}
    >
      {step >= 2 && (
        <p>
          Kelas {grade}
          {step >= 3 && " • " + topic}
          {step >= 4 && (boat ? " • Balap Perahu" : " • Balap Karung")}
        </p>
      )}
      {step === 1 && (
        <div className="choices grade-choices">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => {
                setGrade(n);
                go(2);
              }}
            >
              <b>{n}</b>Kelas {n}
              <small>{n >= 3 ? "Fase B" : "Fase A"}</small>
            </button>
          ))}
        </div>
      )}
      {step === 2 &&
        [...topics[grade - 1], general].map((t, i) => (
          <button
            key={t}
            onClick={() => {
              setTopic(t);
              go(3);
            }}
          >
            {i === 2 ? <Star /> : <BookOpen />}
            {t}
          </button>
        ))}
      {step === 3 && (
        <div className="choices">
          {["Balap Karung", "Balap Perahu"].map((t, i) => (
            <button
              key={t}
              onClick={() => {
                setBoat(!!i);
                go(4);
              }}
            >
              <Racer boat={!!i} red={!!i} preview />
              {t}
            </button>
          ))}
        </div>
      )}
      {step === 4 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          <div className="flex gap-3">
            {names.map((n, i) => (
              <label key={i}>
                {i ? "Tim merah" : "Tim biru"}
                <input
                  maxLength={14}
                  value={n}
                  onChange={(e) =>
                    setNames(
                      names.map((v, j) => (j === i ? e.target.value : v)),
                    )
                  }
                />
              </label>
            ))}
          </div>
          <fieldset>
            <legend>Kesulitan</legend>
            {levels.map((l) => (
              <button
                type="button"
                key={l}
                aria-pressed={level === l}
                onClick={() => setLevel(l)}
              >
                {l}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Durasi (menit)</legend>
            {[5, 10, 15, 20].map((m) => (
              <button
                type="button"
                key={m}
                aria-pressed={minutes === m}
                onClick={() => time(m)}
              >
                {m}
              </button>
            ))}
          </fieldset>
          <button className="cta">
            <Flag />
            Mulai Lomba
          </button>
        </form>
      )}
      {step === 6 && session && (
        <>
          <div className="choices results">
            {score.map((n, i) => (
              <section key={i}>
                {winner(score) === i ? <Trophy /> : <Flag />}
                {session.names[i]}
                <strong>{n.correct * 10}%</strong>
                <small>
                  {n.correct} benar · {n.wrong} salah
                </small>
                <small>Akurasi {accuracy(n)}%</small>
              </section>
            ))}
          </div>
          <button className="cta" onClick={() => go(7)}>
            <BookOpen />
            Mulai Pembahasan
          </button>
          <button onClick={() => go(8)}>Lewati pembahasan</button>
        </>
      )}
    </Menu>
  );
}
