import { makeMusicLoop } from "./music";

let ctx: AudioContext | undefined;
let musicBuffer: AudioBuffer | undefined;
let music: { source: AudioBufferSourceNode; gain: GainNode; start: number } | undefined;
let effects: GainNode | undefined;
let offset = 0;
let musicWanted = false;
let muted = false;

function syncMusic() {
  if (!ctx || ctx.state !== "running") return;
  const now = ctx.currentTime;
  if (!musicWanted || muted || document.hidden) {
    if (music) {
      offset = (offset + now - music.start) % (musicBuffer?.duration || 1);
      music.gain.gain.cancelScheduledValues(now);
      music.gain.gain.setTargetAtTime(0, now, 0.015);
      music.source.stop(now + 0.065);
      music = undefined;
    }
    return;
  }
  if (music) return;
  if (!musicBuffer) {
    const samples = makeMusicLoop();
    musicBuffer = ctx.createBuffer(1, samples.length, 22050);
    musicBuffer.getChannelData(0).set(samples);
  }
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = musicBuffer;
  source.loop = true;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.26, now + 0.2);
  source.connect(gain).connect(ctx.destination);
  source.onended = () => { source.disconnect(); gain.disconnect(); };
  source.start(now, offset);
  music = { source, gain, start: now };
}

export function setMusicPlaying(value: boolean) {
  musicWanted = value;
  syncMusic();
}

export function setSoundMuted(value: boolean) {
  muted = value;
  if (ctx && effects) effects.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.015);
  syncMusic();
}

export function unlock() {
  if (!window.AudioContext) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      effects = ctx.createGain();
      effects.gain.value = muted ? 0 : 1;
      effects.connect(ctx.destination);
      document.addEventListener("visibilitychange", syncMusic);
      ctx.addEventListener("statechange", syncMusic);
    }
    void ctx.resume().then(syncMusic).catch(() => {});
  } catch { /* Audio support is optional; gameplay remains available. */ }
}
export function effect(hz: number) {
  if (!ctx || !effects || muted || ctx.state !== "running") return;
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
  voice.connect(gain).connect(effects);
  voice.onended = () => { voice.disconnect(); gain.disconnect(); };
  voice.start();
  voice.stop(start + 0.21);
}
