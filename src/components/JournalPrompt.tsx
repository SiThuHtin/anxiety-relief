"use client";

import { useState, useEffect } from "react";

const prompts = [
  "What are three things that went well today?",
  "What emotion am I feeling right now, and what might be causing it?",
  "Write a letter to your anxious self with compassion.",
  "What would I tell a friend who was feeling this way?",
  "List five things I am grateful for right now.",
  "What is one worry I can let go of today?",
  "Describe a time when I overcame something difficult.",
  "What does my ideal calm day look like?",
  "What boundary do I need to set for my own wellbeing?",
  "Write about a place where you feel completely safe.",
];

interface JournalEntry {
  prompt: string;
  text: string;
  date: string;
}

export default function JournalPrompt() {
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [text, setText] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showEntries, setShowEntries] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("journal-entries");
    if (saved) setEntries(JSON.parse(saved));
    newPrompt();
  }, []);

  const newPrompt = () => {
    setCurrentPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
    setText("");
  };

  const save = () => {
    if (!text.trim()) return;
    const entry: JournalEntry = {
      prompt: currentPrompt,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    const updated = [entry, ...entries];
    setEntries(updated);
    localStorage.setItem("journal-entries", JSON.stringify(updated));
    newPrompt();
  };

  return (
    <div className="max-w-lg mx-auto">
      {!showEntries ? (
        <div className="animate-fade-in">
          <div className="bg-accent/20 rounded-2xl p-6 mb-6 text-center">
            <p className="text-sm text-muted mb-2 uppercase tracking-wide">
              Today&apos;s Prompt
            </p>
            <p className="text-lg font-medium text-foreground">{currentPrompt}</p>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start writing... there are no wrong answers."
            rows={8}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
          />

          <div className="flex justify-between mt-4">
            <button
              onClick={newPrompt}
              className="px-4 py-2 rounded-full text-sm text-muted hover:text-primary transition-colors"
            >
              New Prompt
            </button>
            <div className="flex gap-3">
              {entries.length > 0 && (
                <button
                  onClick={() => setShowEntries(true)}
                  className="px-4 py-2 rounded-full text-sm text-primary hover:bg-primary/10 transition-colors"
                >
                  Past Entries ({entries.length})
                </button>
              )}
              <button
                onClick={save}
                disabled={!text.trim()}
                className="px-6 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-40"
              >
                Save Entry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <button
            onClick={() => setShowEntries(false)}
            className="mb-4 text-sm text-primary hover:underline"
          >
            ← Back to writing
          </button>
          <div className="space-y-4">
            {entries.map((entry, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-primary/10">
                <p className="text-xs text-muted mb-1">{entry.date}</p>
                <p className="text-sm font-medium text-primary mb-2">{entry.prompt}</p>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
