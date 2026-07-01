"use client";

import { useState, useEffect } from "react";

const regions = [
  { name: "Hands & Forearms", instruction: "Clench your fists tightly. Feel the tension in your hands and forearms.", icon: "✊" },
  { name: "Upper Arms", instruction: "Flex your biceps by bending your arms. Hold the tension.", icon: "💪" },
  { name: "Shoulders", instruction: "Raise your shoulders up toward your ears. Hold them there.", icon: "🙆" },
  { name: "Face", instruction: "Scrunch up your face — squeeze eyes, clench jaw, wrinkle nose.", icon: "😣" },
  { name: "Chest & Back", instruction: "Take a deep breath and tighten your chest. Pull shoulder blades together.", icon: "🫁" },
  { name: "Stomach", instruction: "Tighten your abdominal muscles as if bracing for impact.", icon: "🧘" },
  { name: "Thighs", instruction: "Squeeze your thigh muscles by pressing your knees together.", icon: "🦵" },
  { name: "Feet & Calves", instruction: "Point your toes downward and tighten your calves and feet.", icon: "🦶" },
];

export default function MuscleRelaxation() {
  const [currentRegion, setCurrentRegion] = useState(-1);
  const [phase, setPhase] = useState<"tense" | "release">("tense");
  const [countdown, setCountdown] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive || currentRegion === -1) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (phase === "tense") {
            setPhase("release");
            return 10;
          } else {
            if (currentRegion < regions.length - 1) {
              setCurrentRegion((r) => r + 1);
              setPhase("tense");
              return 5;
            } else {
              setIsActive(false);
              setCurrentRegion(regions.length);
              return 0;
            }
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase, currentRegion]);

  const start = () => {
    setCurrentRegion(0);
    setPhase("tense");
    setCountdown(5);
    setIsActive(true);
  };

  const reset = () => {
    setCurrentRegion(-1);
    setPhase("tense");
    setCountdown(0);
    setIsActive(false);
  };

  if (currentRegion === regions.length) {
    return (
      <div className="text-center animate-fade-in">
        <div className="text-6xl mb-4">😌</div>
        <h3 className="text-xl font-semibold text-primary mb-2">Session Complete</h3>
        <p className="text-muted mb-6">
          Notice how your body feels now compared to before. Carry this relaxation with you.
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Start Over
        </button>
      </div>
    );
  }

  if (currentRegion === -1) {
    return (
      <div className="text-center">
        <p className="text-muted mb-6 max-w-md mx-auto">
          Progressive muscle relaxation involves tensing each muscle group for 5
          seconds, then releasing for 10 seconds. This helps your body learn the
          difference between tension and relaxation.
        </p>
        <button
          onClick={start}
          className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Begin Session
        </button>
      </div>
    );
  }

  const region = regions[currentRegion];

  return (
    <div className="max-w-md mx-auto text-center animate-fade-in" key={`${currentRegion}-${phase}`}>
      <div className="flex gap-1 mb-6 justify-center">
        {regions.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-6 rounded-full ${
              i < currentRegion
                ? "bg-accent"
                : i === currentRegion
                  ? "bg-primary"
                  : "bg-primary/20"
            }`}
          />
        ))}
      </div>

      <div className="text-5xl mb-3">{region.icon}</div>
      <h3 className="text-lg font-semibold text-primary mb-1">{region.name}</h3>

      <div
        className={`mt-4 px-6 py-4 rounded-2xl ${
          phase === "tense"
            ? "bg-amber-50 border border-amber-200"
            : "bg-green-50 border border-green-200"
        }`}
      >
        <div className="text-sm font-medium mb-1 uppercase tracking-wide">
          {phase === "tense" ? "Tense" : "Release & Relax"}
        </div>
        <p className="text-sm text-foreground/80">
          {phase === "tense"
            ? region.instruction
            : "Now slowly release. Let the tension melt away. Notice the difference."}
        </p>
      </div>

      <div className="mt-6 text-4xl font-bold text-primary">{countdown}s</div>

      <button
        onClick={reset}
        className="mt-6 px-6 py-2 rounded-full text-sm text-muted hover:text-primary transition-colors"
      >
        Stop
      </button>
    </div>
  );
}
