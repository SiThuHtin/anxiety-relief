import Link from "next/link";

const categories = [
  { icon: "🌬️", title: "Breathing Exercises", description: "Guided breathing patterns to calm your nervous system", color: "bg-blue-50" },
  { icon: "🌍", title: "Grounding", description: "5-4-3-2-1 sensory technique to anchor you in the present", color: "bg-green-50" },
  { icon: "💆", title: "Muscle Relaxation", description: "Progressive tension and release for full-body calm", color: "bg-purple-50" },
  { icon: "📝", title: "Journaling", description: "Guided prompts to process thoughts and feelings", color: "bg-amber-50" },
  { icon: "🧘", title: "Meditation", description: "Timed meditation sessions with gentle guidance", color: "bg-indigo-50" },
  { icon: "💡", title: "Thought Reframing", description: "CBT-based technique to challenge anxious thoughts", color: "bg-rose-50" },
];

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="max-w-3xl mx-auto text-center px-4 pt-16 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
          Find Your <span className="text-primary">Calm</span>
        </h1>
        <p className="text-lg text-muted max-w-xl mx-auto mb-8">
          Evidence-based techniques to help you manage anxiety, reduce stress,
          and reconnect with the present moment.
        </p>
        <Link
          href="/techniques"
          className="inline-block px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Explore Techniques
        </Link>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href="/techniques"
              className={`${cat.color} rounded-2xl p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-foreground mb-1">{cat.title}</h3>
              <p className="text-sm text-foreground/60">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto text-center px-4 pb-16">
        <div className="bg-card-bg rounded-2xl p-8 shadow-sm border border-primary/5">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            You don&apos;t have to face it alone
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            If you&apos;re experiencing severe anxiety, please reach out to a
            mental health professional. These techniques are supplements to — not
            replacements for — professional care.
          </p>
        </div>
      </section>
    </div>
  );
}
