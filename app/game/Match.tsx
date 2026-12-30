import { useEffect, useState } from "react";
import { Pause, Play, LogOut, Volume2, VolumeX, Timer } from "lucide-react";
import { Fullscreen } from "../ui/Fullscreen";
import { createRace, type Session, type View, type Team, winner } from "./race";
import { effect, unlock, setMusicPlaying } from "./sound";
import { Cue } from "./Cue";
import { Arena } from "./Arena";
import type { AnswerEntry } from "./review-data";

export function Match({
  session,
  finish,
  home,
  muted,
  toggleSound,
}: {
  session: Session;
  finish: (teams: Team[], history: AnswerEntry[]) => void;
  home: () => void;
  muted: boolean;
  toggleSound: () => void;
}) {
  const [race] = useState(() => createRace(session, performance.now()));
  const [view, set] = useState<View>(() => race.snapshot(performance.now()));
  const [exit, confirm] = useState(false);
  const { phase, teams, seconds, count, settling } = view;
  useEffect(() => {
    setMusicPlaying(phase === "COUNTDOWN" || phase === "PLAYING");
    return () => setMusicPlaying(false);
  }, [phase]);
  useEffect(() => {
    if (phase === "FINISHED") {
      effect(930);
      const timer = window.setTimeout(() => finish(teams, race.history()), 1750);
      return () => window.clearTimeout(timer);
    }
    if (phase === "PAUSED") return;
    const current = race.snapshot(performance.now());
    const changed =
      current.phase !== phase ||
      current.count !== count ||
      current.seconds !== seconds ||
      current.teams !== teams;
    const timer = window.setTimeout(
      () => {
        const next = race.snapshot(performance.now());
        if (next.count !== count)
          effect(next.count ? 380 : 700);
        set(next);
      },
      changed ? 0 : current.nextTick,
    );
    return () => window.clearTimeout(timer);
  }, [race, finish, phase, teams, count, seconds, view]);
  useEffect(() => {
    function hide() {
      if (document.hidden) {
        const now = performance.now();
        race.pause(now);
        set(race.snapshot(now));
      }
    }
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, [race]);
  function pause(leaving: boolean) {
    const now = performance.now();
    race.pause(now);
    confirm(leaving);
    set(race.snapshot(now));
  }
  function resume() {
    if (!muted) unlock();
    const now = performance.now();
    race.resume(now);
    confirm(false);
    set(race.snapshot(now));
  }
  function answer(i: number, value: string, now: number) {
    const accepted = race.answer(now, i, teams[i].question.id, value);
    if (accepted !== undefined) effect(accepted ? 540 : 215);
    set(race.snapshot(now));
  }
  const end = phase === "FINISHED",
    best = winner(teams);
  return (
    <main className="match" data-phase={phase}>
      <header inert={phase === "PAUSED"}>
        <span>{session.boat ? "Balap Perahu" : "Balap Karung"}</span>
        <strong>
          <Timer />
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
        </strong>
        <div>
          <button
            disabled={end || settling}
            onClick={() => pause(false)}
            aria-label="Jeda"
          >
            <Pause />
          </button>
          <Fullscreen />
          <button
            aria-label={muted ? "Aktifkan suara" : "Matikan suara"}
            onClick={toggleSound}
            title={muted ? "Aktifkan musik dan efek" : "Matikan musik dan efek"}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <button
            disabled={end || settling}
            aria-label="Keluar"
            onClick={() => pause(true)}
          >
            <LogOut />
          </button>
        </div>
      </header>
      <section className="arena" inert={phase === "PAUSED"}>
        {teams.map(
          ({ question: q, action, feedback, correct, selected }, i) => (
            <article key={i} className={i ? "red" : ""}>
              <h2>
                <span>{session.names[i]}</span>
                <b>{correct * 10}%</b>
              </h2>
              <div className="prompt">
                {q.image && <Cue image={q.image} />}
                {q.question}
              </div>
              {q.options.map((o) => (
                <button
                  key={q.id + o}
                  className={
                    action !== "idle" && o === q.correctAnswer
                      ? "solution"
                      : selected === o
                        ? "incorrect"
                        : ""
                  }
                  disabled={phase !== "PLAYING" || action !== "idle"}
                  onPointerDown={(e) => {
                    if (e.button === 0) {
                      e.preventDefault();
                      answer(i, o, performance.now());
                    }
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) answer(i, o, performance.now());
                  }}
                >
                  {o}
                </button>
              ))}
              <output
                className={feedback.startsWith("Benar") ? "good" : "retry"}
              >
                {feedback}
              </output>
            </article>
          ),
        )}
        <Arena boat={session.boat} teams={teams} ended={end} />
      </section>
      {phase === "COUNTDOWN" && (
        <div className="count">
          <b key={count}>{count}</b>
        </div>
      )}
      {end && (
        <div className="celebrate">
          <strong>
            {best < 0 ? "Seri!" : session.names[best] + " menang!"}
          </strong>
          {Array.from({ length: 36 }, (_, i) => (
            <i
              key={i}
              style={{
                left: i * 2.8 + "%",
                animationDelay: ((i * 47) % 500) + "ms",
                background: "hsl(" + i * 83 + " 95% 60%)",
              }}
            />
          ))}
        </div>
      )}
      {phase === "PAUSED" && (
        <div className="overlay" role="dialog" aria-modal="true">
          <h2>{exit ? "Keluar dari lomba?" : "Permainan dijeda"}</h2>
          {exit && <p>Progres pertandingan ini akan hilang.</p>}
          <button autoFocus onClick={resume}>
            <Play />
            Lanjut
          </button>
          <button onClick={() => (exit ? home() : confirm(true))}>
            <LogOut />
            {exit ? "Ya, keluar ke beranda" : "Keluar"}
          </button>
        </div>
      )}
    </main>
  );
}
