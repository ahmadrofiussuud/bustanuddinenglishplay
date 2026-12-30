// Original, gentle 16-bar instrumental loop. Synthesized once in the browser
// using the same local Web Audio workflow as the game's sound effects.
const bpm = 106;
const melody: (number | null)[][] = [
  [67, null, 71, null, 74, 71, null, 69],
  [76, null, 74, 71, null, 69, 67, null],
  [64, 67, null, 72, 76, null, 74, 72],
  [69, null, 74, 69, 66, null, 69, null],
  [72, null, 71, 69, 64, 67, null, 69],
  [76, 72, null, 67, 69, null, 71, 72],
  [74, null, 71, 67, 69, 71, null, 74],
  [69, null, 66, 69, 74, null, 71, null],
  [71, null, 74, 76, 79, null, 76, 74],
  [71, 67, null, 69, 76, null, 74, null],
  [72, null, 76, 74, 72, 67, null, 64],
  [69, 66, null, 69, 74, null, 72, 69],
  [67, null, 69, 72, 76, 72, null, 69],
  [71, 74, null, 76, 74, null, 71, 67],
  [72, null, 76, 74, 69, 72, null, 71],
  [69, 66, null, 74, 69, null, 67, null],
];
// Bass, then three soft arpeggio tones per measure.
const harmony = [
  [43, 55, 59, 62], [40, 55, 59, 64], [48, 55, 60, 64], [50, 57, 62, 66],
  [45, 57, 60, 64], [48, 55, 60, 64], [47, 55, 59, 62], [50, 57, 62, 66],
  [43, 55, 59, 62], [40, 55, 59, 64], [48, 55, 60, 64], [50, 57, 62, 66],
  [45, 57, 60, 64], [47, 55, 59, 62], [48, 55, 60, 64], [50, 57, 62, 66],
];

export function makeMusicLoop(sampleRate = 22050): Float32Array {
  const beat = 60 / bpm;
  const frames = Math.round(sampleRate * beat * 4 * melody.length);
  const mix = new Float32Array(frames);
  function pluck(midi: number, start: number, duration: number, volume: number, bass = false) {
    const hz = 440 * 2 ** ((midi - 69) / 12);
    const at = Math.round(start * sampleRate);
    const count = Math.round(duration * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const tail = Math.min(1, (duration - t) / 0.045);
      const envelope = Math.min(1, t / 0.012) * Math.exp(-t * (bass ? 4.5 : 9)) * tail;
      const angle = 2 * Math.PI * hz * t;
      const tone = Math.sin(angle) + (bass ? 0.1 : 0.22) * Math.sin(angle * 2) * Math.exp(-t * 11);
      mix[(at + i) % frames] += tone * envelope * volume;
    }
  }
  melody.forEach((notes, bar) => {
    const start = bar * 4 * beat;
    const [bass, ...chord] = harmony[bar];
    notes.forEach((note, i) => {
      if (note !== null) pluck(note, start + i * beat / 2, beat * 0.83, i % 4 === 0 ? 0.17 : 0.135);
    });
    pluck(bass, start, beat * 1.65, 0.135, true);
    pluck(bass + 12, start + beat * 2, beat * 1.6, 0.085, true);
    [0, 1, 2, 1].forEach((n, i) => pluck(chord[n], start + (i + 0.5) * beat, beat * 0.92, 0.058));
  });
  return mix;
}
