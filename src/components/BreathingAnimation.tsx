"use client";

import { useState, useEffect, useCallback } from "react";

type BreathingPattern = {
  name: string;
  phases: { label: string; duration: number }[];
};

const patterns: BreathingPattern[] = [
  {
    name: "Box Breathing",
    phases: [
      { label: "Breathe In", duration: 4 },
      { label: "Hold", duration: 4 },
      { label: "Breathe Out", duration: 4 },
      { label: "Hold", duration: 4 },
    ],
  },
  {
    name: "4-7-8 Breathing",
    phases: [
      { label: "Breathe In", duration: 4 },
      { label: "Hold", duration: 7 },
      { label: "Breathe Out", duration: 8 },
    ],
  },
  {
    name: "Deep Breathing",
    phases: [
      { label: "Breathe In", duration: 5 },
      { label: "Breathe Out", duration: 5 },
    ],
  },
];

export default function BreathingAnimation() {
  const [selectedPattern, setSelectedPattern] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [cycles, setCycles] = useState(0);

  const pattern = patterns[selectedPattern];
  const currentPhase = pattern.phases[phaseIndex];

  const isExpandPhase = currentPhase.label === "Breathe In";
  const isHoldPhase = currentPhase.label === "Hold";

  const reset = useCallback(() => {
    setIsActive(false);
    setPhaseIndex(0);
    setCountdown(0);
    setCycles(0);
  }, []);

  useEffect(() => {
    reset();
  }, [selectedPattern, reset]);

  useEffect(() => {
    if (!isActive) return;

    if (countdown === 0) {
      setCountdown(currentPhase.duration);
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          const nextPhase = (phaseIndex + 1) % pattern.phases.length;
          setPhaseIndex(nextPhase);
          if (nextPhase === 0) setCycles((c) => c + 1);
          return pattern.phases[nextPhase].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phaseIndex, currentPhase.duration, pattern.phases, countdown]);

  const circleScale = isActive
    ? isExpandPhase
      ? "scale-150"
      : isHoldPhase
        ? "scale-150"
        : "scale-100"
    : "scale-100";

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex gap-2 flex-wrap justify-center">
        {patterns.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setSelectedPattern(i)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              i === selectedPattern
                ? "bg-primary text-white"
                : "bg-primary/10 text-primary hover:bg-primary/20"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="relative flex items-center justify-center h-64 w-64">
        <div
          className={`w-48 h-48 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center transition-transform duration-1000 ease-in-out ${circleScale}`}
        >
          <div className="text-center text-white">
            <div className="text-lg font-semibold">
              {isActive ? currentPhase.label : "Ready"}
            </div>
            {isActive && (
              <div className="text-3xl font-bold mt-1">{countdown}</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-4 items-center">
        <button
          onClick={() => (isActive ? reset() : setIsActive(true))}
          className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          {isActive ? "Stop" : "Start"}
        </button>
        {cycles > 0 && (
          <span className="text-sm text-muted">
            {cycles} cycle{cycles !== 1 ? "s" : ""} completed
          </span>
        )}
      </div>

      <div className="flex gap-4 text-sm text-muted">
        {pattern.phases.map((phase, i) => (
          <span
            key={i}
            className={`${i === phaseIndex && isActive ? "text-primary font-semibold" : ""}`}
          >
            {phase.label}: {phase.duration}s
          </span>
        ))}
      </div>
    </div>
  );
}
