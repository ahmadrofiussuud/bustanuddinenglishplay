let ctx: AudioContext | undefined;
export function unlock() {
  if (!window.AudioContext) return;
  ctx ??= new AudioContext();
  void ctx.resume();
}
export function effect(hz: number) {
  if (!ctx || ctx.state !== "running") return;
  const voice = ctx.createOscillator(),
    gain = ctx.createGain(),
    start = ctx.currentTime;
  voice.frequency.setValueAtTime(hz, start);
  voice.frequency.exponentialRampToValueAtTime(
    hz * (hz < 300 ? 0.55 : 1.45),
    start + 0.14,
  );
  gain.gain.setValueAtTime(0.085, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
  voice.connect(gain).connect(ctx.destination);
  voice.start();
  voice.stop(start + 0.21);
}
