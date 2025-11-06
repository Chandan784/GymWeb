export default function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "₹999 / month",
      features: ["Gym Access", "Locker", "1 PT / month"],
    },
    {
      title: "Standard",
      price: "₹1,499 / month",
      features: ["All Basic", "4 PT sessions", "Group Classes"],
    },
    {
      title: "Premium",
      price: "₹2,499 / month",
      features: ["Unlimited PT", "Nutrition Plan", "Unlimited Classes"],
    },
  ];

  return (
    <section id="pricing" className="section-light py-16">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-theme mb-6">
          Membership Plans
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className="card p-6 text-left">
              <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
              <div className="text-theme font-semibold mb-4">{p.price}</div>
              <ul className="text-sm text-muted space-y-2 mb-4">
                {p.features.map((f, j) => (
                  <li key={j}>• {f}</li>
                ))}
              </ul>
              <a href="#contact" className="theme-btn inline-block">
                Join {p.title}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
