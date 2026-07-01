import { notFound } from "next/navigation";
import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Technique from "@/models/Technique";
import BreathingAnimation from "@/components/BreathingAnimation";
import GroundingExercise from "@/components/GroundingExercise";
import MuscleRelaxation from "@/components/MuscleRelaxation";
import JournalPrompt from "@/components/JournalPrompt";
import MeditationTimer from "@/components/MeditationTimer";
import ThoughtReframer from "@/components/ThoughtReframer";

export const dynamic = "force-dynamic";

const interactiveComponents: Record<string, React.ComponentType> = {
  "box-breathing": BreathingAnimation,
  "4-7-8-breathing": BreathingAnimation,
  "diaphragmatic-breathing": BreathingAnimation,
  "5-4-3-2-1-grounding": GroundingExercise,
  "progressive-muscle-relaxation": MuscleRelaxation,
  "guided-journaling": JournalPrompt,
  "guided-meditation": MeditationTimer,
  "cbt-thought-reframing": ThoughtReframer,
};

export default async function TechniqueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await dbConnect();

  const { slug } = await params;
  const technique = await Technique.findOne({ slug }).lean();

  if (!technique) notFound();

  const InteractiveComponent = interactiveComponents[slug];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
      <Link
        href="/techniques"
        className="text-sm text-primary hover:underline mb-6 inline-block"
      >
        ← Back to techniques
      </Link>

      <div className="text-center mb-8">
        <div className="text-5xl mb-3">{technique.icon}</div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {technique.title}
        </h1>
        <p className="text-muted">{technique.shortDescription}</p>
        <div className="flex items-center justify-center gap-4 mt-3 text-sm text-muted">
          <span>{technique.duration}</span>
          <span className="capitalize">{technique.difficulty}</span>
        </div>
      </div>

      {InteractiveComponent && (
        <div className="bg-card-bg rounded-2xl p-8 shadow-sm border border-primary/5 mb-8">
          <InteractiveComponent />
        </div>
      )}

      <div className="bg-card-bg rounded-2xl p-8 shadow-sm border border-primary/5">
        <h2 className="font-semibold text-primary mb-4">How to Practice</h2>
        <ol className="space-y-3">
          {technique.instructions.map((step: string, i: number) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-foreground/80 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
