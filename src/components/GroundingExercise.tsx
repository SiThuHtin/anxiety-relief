"use client";

import { useState } from "react";

const steps = [
  { count: 5, sense: "SEE", prompt: "Name 5 things you can see around you.", icon: "👁️" },
  { count: 4, sense: "TOUCH", prompt: "Name 4 things you can physically feel.", icon: "✋" },
  { count: 3, sense: "HEAR", prompt: "Name 3 things you can hear right now.", icon: "👂" },
  { count: 2, sense: "SMELL", prompt: "Name 2 things you can smell.", icon: "👃" },
  { count: 1, sense: "TASTE", prompt: "Name 1 thing you can taste.", icon: "👅" },
];

export default function GroundingExercise() {
  const [currentStep, setCurrentStep] = useState(-1);
  const [inputs, setInputs] = useState<string[][]>(steps.map((s) => Array(s.count).fill("")));
  const [completed, setCompleted] = useState(false);

  const start = () => {
    setCurrentStep(0);
    setInputs(steps.map((s) => Array(s.count).fill("")));
    setCompleted(false);
  };

  const handleInput = (stepIdx: number, inputIdx: number, value: string) => {
    const updated = [...inputs];
    updated[stepIdx] = [...updated[stepIdx]];
    updated[stepIdx][inputIdx] = value;
    setInputs(updated);
  };

  const canProceed = currentStep >= 0 && inputs[currentStep].every((v) => v.trim().length > 0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    return (
      <div className="text-center animate-fade-in">
        <div className="text-6xl mb-4">🌟</div>
        <h3 className="text-xl font-semibold text-primary mb-2">
          Well done! You are grounded.
        </h3>
        <p className="text-muted mb-6">
          You have reconnected with the present moment through your senses.
        </p>
        <button
          onClick={start}
          className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (currentStep === -1) {
    return (
      <div className="text-center">
        <p className="text-muted mb-6 max-w-md mx-auto">
          The 5-4-3-2-1 grounding technique uses your five senses to bring you
          back to the present moment. It helps when anxiety pulls you into
          worrying thoughts.
        </p>
        <button
          onClick={start}
          className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Begin Exercise
        </button>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="max-w-md mx-auto animate-fade-in" key={currentStep}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-8 rounded-full ${
                i <= currentStep ? "bg-primary" : "bg-primary/20"
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-muted">
          Step {currentStep + 1} of 5
        </span>
      </div>

      <div className="text-center mb-6">
        <div className="text-5xl mb-3">{step.icon}</div>
        <h3 className="text-lg font-semibold text-primary">{step.sense}</h3>
        <p className="text-muted mt-1">{step.prompt}</p>
      </div>

      <div className="space-y-3">
        {inputs[currentStep].map((val, i) => (
          <input
            key={i}
            type="text"
            value={val}
            onChange={(e) => handleInput(currentStep, i, e.target.value)}
            placeholder={`${step.sense.toLowerCase()} #${i + 1}...`}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          />
        ))}
      </div>

      <button
        onClick={nextStep}
        disabled={!canProceed}
        className="mt-6 w-full px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {currentStep < steps.length - 1 ? "Next" : "Complete"}
      </button>
    </div>
  );
}
