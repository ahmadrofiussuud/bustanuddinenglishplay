import { useState, useEffect } from "react";
import { Maximize, Minimize } from "lucide-react";
export function Fullscreen() {
  const [full, set] = useState(false);
  useEffect(() => {
    function sync() {
      set(!!document.fullscreenElement);
    }
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  return (
    <button
      aria-label={full ? "Keluar layar penuh" : "Layar penuh"}
      onClick={async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          alert("Layar penuh tidak tersedia di perangkat ini.");
        }
      }}
    >
      {full ? <Minimize /> : <Maximize />}
    </button>
  );
}
