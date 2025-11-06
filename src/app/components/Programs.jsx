export default function Programs() {
  const programs = [
    {
      name: "Strength Training",
      image:
        "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
      desc: "Personalized programs for strength & hypertrophy.",
    },
    {
      name: "Cardio & Endurance",
      image:
        "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=800&q=80",
      desc: "HIIT, treadmill and endurance sessions.",
    },
    {
      name: "CrossFit",
      image:
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
      desc: "Functional fitness and group intensity.",
    },
    {
      name: "Yoga & Mobility",
      image:
        "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=800&q=80",
      desc: "Recovery, flexibility and core control.",
    },
  ];

  return (
    <section id="programs" className="py-16">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-theme mb-6">
          Our Programs
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <div key={i} className="card overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-cover"
              />
              <div className="p-4 text-left">
                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-sm text-muted mt-2">{p.desc}</p>
                <div className="mt-3">
                  <a href="#pricing" className="text-theme font-medium">
                    See Plans →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
