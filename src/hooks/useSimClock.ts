import { useState, useEffect, useRef, useCallback } from 'react';
import { SimulationDisplayToggles } from '../types/physics';

interface UseSimClockOptions {
  maxTime: number;
  loop?: boolean;
  onExplore?: () => void;
}

export function useSimClock({ maxTime, loop = false, onExplore }: UseSimClockOptions) {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [toggles, setToggles] = useState<SimulationDisplayToggles>({
    showVectors: true,
    showTrajectory: true,
    showAnnotations: true,
    showGraph: true,
  });

  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      return;
    }

    let rafId: number;
    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000) * speed;
        setTime((prev) => {
          const next = prev + dt;
          if (next >= maxTime) {
            if (loop) return next % maxTime;
            setIsPlaying(false);
            return maxTime;
          }
          return next;
        });
      }
      lastFrameRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxTime, loop, speed]);

  const togglePlay = useCallback(() => {
    onExplore?.();
    setIsPlaying((prev) => {
      if (!prev && time >= maxTime - 0.001) {
        setTime(0);
      }
      return !prev;
    });
  }, [time, maxTime, onExplore]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setTime(0);
  }, []);

  const step = useCallback(() => {
    onExplore?.();
    setIsPlaying(false);
    const delta = Math.max(0.02, maxTime / 40);
    setTime((prev) => Math.min(maxTime, prev + delta));
  }, [maxTime, onExplore]);

  const seek = useCallback(
    (t: number) => {
      onExplore?.();
      setTime(Math.max(0, Math.min(maxTime, t)));
    },
    [maxTime, onExplore]
  );

  const handleToggle = useCallback((key: keyof SimulationDisplayToggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return {
    time,
    setTime,
    isPlaying,
    setIsPlaying,
    speed,
    setSpeed,
    toggles,
    handleToggle,
    togglePlay,
    reset,
    step,
    seek,
  };
}
