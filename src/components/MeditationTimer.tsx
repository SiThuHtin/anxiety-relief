"use client";

import { useState, useEffect } from "react";

const durations = [
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
];

const guidedTexts = [
  "Find a comfortable position. Close your eyes gently.",
  "Begin to notice your breathing. Don't change it — just observe.",
  "Feel the air entering through your nose, filling your lungs.",
  "Notice the gentle rise and fall of your chest.",
  "If your mind wanders, that's okay. Gently bring it back to your breath.",
  "Let go of any tension you're holding. Soften your shoulders.",
  "You are safe in this moment. Nothing needs your attention right now.",
  "With each exhale, release a little more tension.",
  "Feel the weight of your body being supported. Let yourself be held.",
  "When you're ready, slowly bring your awareness back to the room.",
];

export default function MeditationTimer() {
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [completed, setCompleted] = useState(false);

  const total = durations[selectedDuration].seconds;

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          setCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    const interval = total / guidedTexts.length;
    const elapsed = total - timeLeft;
    const idx = Math.min(Math.floor(elapsed / interval), guidedTexts.length - 1);
    setTextIndex(idx);
  }, [timeLeft, isActive, total]);

  const start = () => {
    setTimeLeft(total);
    setIsActive(true);
    setTextIndex(0);
    setCompleted(false);
  };

  const stop = () => {
    setIsActive(false);
    setTimeLeft(0);
    setCompleted(false);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = isActive || completed ? ((total - timeLeft) / total) * 100 : 0;

  if (completed) {
    return (
      <div className="text-center animate-fade-in">
        <div className="text-6xl mb-4">🔔</div>
        <h3 className="text-xl font-semibold text-primary mb-2">Session Complete</h3>
        <p className="text-muted mb-6">
          Take a moment to notice how you feel. Carry this stillness with you.
        </p>
        <button
          onClick={stop}
          className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          New Session
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto text-center">
      {!isActive ? (
        <div className="animate-fade-in">
          <p className="text-muted mb-6">
            Choose a duration and find a quiet, comfortable spot. The guided
            prompts will gently appear as you meditate.
          </p>
          <div className="flex gap-3 justify-center mb-8">
            {durations.map((d, i) => (
              <button
                key={d.label}
                onClick={() => setSelectedDuration(i)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  i === selectedDuration
                    ? "bg-primary text-white"
                    : "bg-primary/10 text-primary hover:bg-primary/20"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <button
            onClick={start}
            className="px-10 py-4 rounded-full bg-primary text-white text-lg font-medium hover:bg-primary-dark transition-colors"
          >
            Begin Meditation
          </button>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div className="relative w-48 h-48 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="4"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#6b8aad"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-light text-primary">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <p className="text-foreground/70 italic text-lg mb-8 min-h-[3rem] transition-opacity duration-500">
            &ldquo;{guidedTexts[textIndex]}&rdquo;
          </p>

          <button
            onClick={stop}
            className="px-6 py-2 rounded-full text-sm text-muted hover:text-primary transition-colors"
          >
            End Session
          </button>
        </div>
      )}
    </div>
  );
}
