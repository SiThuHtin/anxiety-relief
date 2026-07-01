import Link from "next/link";

interface TechniqueCardProps {
  title: string;
  slug: string;
  shortDescription: string;
  duration: string;
  difficulty: string;
  icon: string;
  category: string;
}

const categoryColors: Record<string, string> = {
  breathing: "bg-blue-50 text-blue-700",
  grounding: "bg-green-50 text-green-700",
  pmr: "bg-purple-50 text-purple-700",
  journaling: "bg-amber-50 text-amber-700",
  meditation: "bg-indigo-50 text-indigo-700",
  cbt: "bg-rose-50 text-rose-700",
};

export default function TechniqueCard({
  title,
  slug,
  shortDescription,
  duration,
  difficulty,
  icon,
  category,
}: TechniqueCardProps) {
  return (
    <Link
      href={`/techniques/${slug}`}
      className="block bg-card-bg rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-primary/5"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[category] || "bg-gray-50 text-gray-700"}`}
        >
          {category}
        </span>
        <span className="text-xs text-muted">{duration}</span>
      </div>
      <h3 className="font-semibold text-lg text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{shortDescription}</p>
      <div className="mt-3 text-xs text-muted capitalize">{difficulty}</div>
    </Link>
  );
}
