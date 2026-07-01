"use client";

import { useState } from "react";

interface ReframedThought {
  original: string;
  distortion: string;
  challenge: string;
  reframed: string;
}

const distortions = [
  { name: "Catastrophizing", description: "Imagining the worst-case scenario" },
  { name: "All-or-Nothing", description: "Seeing things in black and white with no middle ground" },
  { name: "Mind Reading", description: "Assuming you know what others are thinking" },
  { name: "Fortune Telling", description: "Predicting negative outcomes without evidence" },
  { name: "Overgeneralization", description: "Using words like 'always' or 'never' based on a single event" },
  { name: "Emotional Reasoning", description: "Believing something is true because you feel it strongly" },
  { name: "Should Statements", description: "Rigid rules about how you or others should behave" },
  { name: "Labeling", description: "Attaching a negative label to yourself or others" },
];

const challengeQuestions = [
  "What evidence supports this thought? What evidence contradicts it?",
  "Would I say this to a close friend in the same situation?",
  "What's the most realistic outcome (not worst or best)?",
  "Will this matter in 5 years?",
  "Am I confusing a thought with a fact?",
];

export default function ThoughtReframer() {
  const [step, setStep] = useState(0);
  const [thought, setThought] = useState("");
  const [selectedDistortion, setSelectedDistortion] = useState<number | null>(null);
  const [challenge, setChallenge] = useState("");
  const [reframed, setReframed] = useState("");
  const [history, setHistory] = useState<ReframedThought[]>([]);

  const reset = () => {
    setStep(0);
    setThought("");
    setSelectedDistortion(null);
    setChallenge("");
    setReframed("");
  };

  const complete = () => {
    if (selectedDistortion === null) return;
    const entry: ReframedThought = {
      original: thought,
      distortion: distortions[selectedDistortion].name,
      challenge,
      reframed,
    };
    setHistory([entry, ...history]);
    setStep(4);
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex gap-1 mb-6">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i <= step ? "bg-primary" : "bg-primary/20"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="animate-fade-in">
          <h3 className="font-semibold text-primary mb-2">
            Step 1: Capture the Thought
          </h3>
          <p className="text-sm text-muted mb-4">
            Write down the anxious or negative thought exactly as it appears in
            your mind.
          </p>
          <textarea
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="e.g., Everyone will think I'm incompetent..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
          />
          <button
            onClick={() => setStep(1)}
            disabled={!thought.trim()}
            className="mt-4 w-full px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="animate-fade-in">
          <h3 className="font-semibold text-primary mb-2">
            Step 2: Identify the Distortion
          </h3>
          <p className="text-sm text-muted mb-4">
            Which cognitive distortion might be at play?
          </p>
          <div className="space-y-2">
            {distortions.map((d, i) => (
              <button
                key={d.name}
                onClick={() => setSelectedDistortion(i)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-colors text-sm ${
                  selectedDistortion === i
                    ? "border-primary bg-primary/5"
                    : "border-primary/10 hover:border-primary/30"
                }`}
              >
                <span className="font-medium">{d.name}</span>
                <span className="text-muted ml-2">— {d.description}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(2)}
            disabled={selectedDistortion === null}
            className="mt-4 w-full px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <h3 className="font-semibold text-primary mb-2">
            Step 3: Challenge the Thought
          </h3>
          <div className="bg-accent/20 rounded-xl p-4 mb-4">
            <p className="text-sm italic text-foreground/70 mb-3">
              &ldquo;{thought}&rdquo;
            </p>
            <div className="space-y-1">
              {challengeQuestions.map((q, i) => (
                <p key={i} className="text-xs text-muted">
                  • {q}
                </p>
              ))}
            </div>
          </div>
          <textarea
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            placeholder="Write your response to these challenge questions..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
          />
          <button
            onClick={() => setStep(3)}
            disabled={!challenge.trim()}
            className="mt-4 w-full px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in">
          <h3 className="font-semibold text-primary mb-2">
            Step 4: Reframe the Thought
          </h3>
          <p className="text-sm text-muted mb-4">
            Based on your challenge, write a more balanced, realistic version of
            the original thought.
          </p>
          <div className="bg-rose-50 rounded-xl p-3 mb-3 text-sm">
            <span className="text-rose-400 font-medium">Original:</span>{" "}
            <span className="text-foreground/70">{thought}</span>
          </div>
          <textarea
            value={reframed}
            onChange={(e) => setReframed(e.target.value)}
            placeholder="e.g., Some people might judge me, but many won't notice, and I know my work is solid..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
          />
          <button
            onClick={complete}
            disabled={!reframed.trim()}
            className="mt-4 w-full px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-40"
          >
            Complete
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="animate-fade-in text-center">
          <div className="text-6xl mb-4">💡</div>
          <h3 className="text-xl font-semibold text-primary mb-4">
            Thought Reframed
          </h3>
          <div className="space-y-3 text-left mb-6">
            <div className="bg-rose-50 rounded-xl p-4">
              <p className="text-xs font-medium text-rose-400 mb-1">Original Thought</p>
              <p className="text-sm">{history[0]?.original}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-xs font-medium text-green-600 mb-1">Reframed</p>
              <p className="text-sm">{history[0]?.reframed}</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
          >
            Reframe Another Thought
          </button>
        </div>
      )}
    </div>
  );
}
