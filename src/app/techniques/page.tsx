import dbConnect from "@/lib/mongodb";
import Technique from "@/models/Technique";
import TechniqueCard from "@/components/TechniqueCard";

export const dynamic = "force-dynamic";

export default async function TechniquesPage() {
  await dbConnect();
  const techniques = await Technique.find({}).sort({ category: 1, title: 1 }).lean();

  const categories = [
    { key: "breathing", label: "Breathing Exercises" },
    { key: "grounding", label: "Grounding" },
    { key: "pmr", label: "Progressive Muscle Relaxation" },
    { key: "journaling", label: "Journaling" },
    { key: "meditation", label: "Meditation" },
    { key: "cbt", label: "Thought Reframing (CBT)" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-3xl font-bold text-foreground mb-2">All Techniques</h1>
      <p className="text-muted mb-10">
        Choose a technique that resonates with you. Each one is designed to help
        in a different way.
      </p>

      {categories.map((cat) => {
        const items = techniques.filter((t) => t.category === cat.key);
        if (items.length === 0) return null;
        return (
          <section key={cat.key} className="mb-10">
            <h2 className="text-lg font-semibold text-primary mb-4">
              {cat.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((t) => (
                <TechniqueCard
                  key={t.slug}
                  title={t.title}
                  slug={t.slug}
                  shortDescription={t.shortDescription}
                  duration={t.duration}
                  difficulty={t.difficulty}
                  icon={t.icon}
                  category={t.category}
                />
              ))}
            </div>
          </section>
        );
      })}

      {techniques.length === 0 && (
        <div className="text-center py-20 text-muted">
          <p className="text-lg mb-2">No techniques found.</p>
          <p className="text-sm">Run the seed script to populate the database.</p>
        </div>
      )}
    </div>
  );
}
