import { useRef, useState } from 'react';
import { readJson, writeJson } from './storage.js';

const KEY = 'game-sound.v1';

export function useGameAudio() {
  const [enabled, setEnabled] = useState(() => readJson(KEY, false));
  const contextRef = useRef(null);

  function context() {
    if (typeof window === 'undefined') return null;
    if (!contextRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      contextRef.current = new AudioCtx();
    }
    if (contextRef.current.state === 'suspended') contextRef.current.resume().catch(() => {});
    return contextRef.current;
  }

  function tone(frequency, duration = 0.08, type = 'sine', gain = 0.04, delay = 0) {
    const ctx = context();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const volume = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(gain, start + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(volume);
    volume.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function play(kind = 'click') {
    if (!enabled) return;
    if (kind === 'correct') {
      tone(660, 0.09, 'triangle', 0.05);
      tone(880, 0.12, 'triangle', 0.045, 0.09);
    } else if (kind === 'wrong') {
      tone(180, 0.12, 'sine', 0.045);
      tone(150, 0.15, 'sine', 0.04, 0.08);
    } else if (kind === 'reveal') {
      tone(440, 0.06, 'sine', 0.035);
    } else if (kind === 'result') {
      tone(523, 0.08, 'triangle', 0.04);
      tone(659, 0.08, 'triangle', 0.04, 0.08);
      tone(784, 0.14, 'triangle', 0.04, 0.16);
    } else {
      tone(520, 0.04, 'sine', 0.025);
    }
  }

  function toggle() {
    setEnabled((previous) => {
      const next = !previous;
      writeJson(KEY, next);
      if (next) {
        setTimeout(() => {
          context()?.resume().catch(() => {});
          tone(520, 0.05, 'sine', 0.03);
        }, 0);
      }
      return next;
    });
  }

  return { enabled, toggle, play };
}
