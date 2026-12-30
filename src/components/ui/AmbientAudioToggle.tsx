"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioNodes {
  ctx: AudioContext;
  masterGain: GainNode;
}

export function AmbientAudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const nodesRef = useRef<AudioNodes | null>(null);

  useEffect(() => {
    const onVisibilityChange = () => {
      const nodes = nodesRef.current;
      if (!nodes) return;
      if (document.hidden && nodes.ctx.state === "running") {
        void nodes.ctx.suspend();
      } else if (!document.hidden && enabled && nodes.ctx.state === "suspended") {
        void nodes.ctx.resume();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      if (nodesRef.current) {
        void nodesRef.current.ctx.close();
        nodesRef.current = null;
      }
    };
  }, []);

  const ensureAudioContext = (): AudioNodes | null => {
    if (nodesRef.current) return nodesRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);

    // Subtle soft ambient harmonic interval (whisper quiet, original synthesis)
    const freqs = [110, 164.81, 220];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : 0.25, ctx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
    });

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    nodesRef.current = { ctx, masterGain };
    return nodesRef.current;
  };

  const toggleAudio = async () => {
    const next = !enabled;
    const nodes = ensureAudioContext();
    if (!nodes) return;

    if (next) {
      if (nodes.ctx.state === "suspended") {
        await nodes.ctx.resume();
      }
      nodes.masterGain.gain.cancelScheduledValues(nodes.ctx.currentTime);
      nodes.masterGain.gain.setTargetAtTime(0.022, nodes.ctx.currentTime, 0.25);
      setEnabled(true);
    } else {
      nodes.masterGain.gain.cancelScheduledValues(nodes.ctx.currentTime);
      nodes.masterGain.gain.setTargetAtTime(0.0001, nodes.ctx.currentTime, 0.15);
      setEnabled(false);
    }
  };

  return (
    <aside aria-label="Ambient audio control">
      <button
        type="button"
        onClick={() => void toggleAudio()}
        aria-pressed={enabled}
        aria-label={
          enabled ? "Mute ambient audio" : "Enable optional ambient audio"
        }
        title={enabled ? "Ambient audio: On (click to mute)" : "Ambient audio: Off"}
        className={`fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 md:right-8 md:bottom-7 ${
          enabled
            ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-sm"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)]/85 text-[var(--text-primary)] backdrop-blur-sm hover:border-[var(--accent-primary)]"
        }`}
      >
        {enabled ? (
          <Volume2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
