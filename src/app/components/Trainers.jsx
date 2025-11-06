export default function Trainers() {
  const trainers = [
    {
      name: "Rohit Das",
      role: "Head Trainer",
      image:
        "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Priya Mishra",
      role: "Yoga Expert",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Arjun Rao",
      role: "Cardio Coach",
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="trainers" className="section-light py-16">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-theme mb-6">
          Meet Our Trainers
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {trainers.map((t, i) => (
            <div key={i} className="card text-left">
              <img
                src={t.image}
                alt={t.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-sm text-muted">{t.role}</p>
                <p className="mt-3 text-sm text-muted">
                  Focused on personalized progress and safe coaching.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
