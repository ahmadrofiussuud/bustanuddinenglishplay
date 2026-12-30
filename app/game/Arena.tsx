import { Racer } from "./Racer";
import { winner, type Team } from "./race";
export function Arena({
  boat,
  teams,
  ended,
}: {
  boat: boolean;
  teams: Team[];
  ended: boolean;
}) {
  const best = winner(teams);
  return (
    <div className={boat ? "track river" : "track field"}>
      <div className="course">
        <span className="start">START</span>
        <span className="finish">FINIS</span>
        {teams.map(({ correct, action }, i) => (
          <div className="lane" key={i}>
            <div
              key={correct}
              className={correct ? "vehicle advanced" : "vehicle"}
              style={{ transform: "translateX(" + correct * 40 + "%)" }}
            >
              <div
                className={
                  ended && (best === i || best === -1) ? "victor" : action
                }
              >
                <Racer boat={boat} red={!!i} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
