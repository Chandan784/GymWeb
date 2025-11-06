"use client";

import { motion } from "framer-motion";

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
      desc: "HIIT, treadmill, and endurance sessions to boost stamina.",
    },
    {
      name: "CrossFit",
      image:
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
      desc: "High-intensity functional training for full-body fitness.",
    },
    {
      name: "Yoga & Mobility",
      image:
        "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=800&q=80",
      desc: "Recovery, flexibility, and mental balance.",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        {/* Animated heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-theme mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Programs
        </motion.h2>
        <motion.p
          className="text-muted text-lg mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Build your strength, endurance, and flexibility with our customized
          fitness programs — designed for all levels.
        </motion.p>

        {/* Program Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="relative">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition duration-300"></div>
              </div>

              <div className="p-6 text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {p.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {p.desc}
                </p>
                <a
                  href="#pricing"
                  className="inline-block text-theme font-semibold hover:underline"
                >
                  See Plans →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
