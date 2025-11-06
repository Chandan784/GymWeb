"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amit Kumar",
      text: "Best gym in Khordha! Trainers are super helpful and always motivating. I’ve seen real results in just 2 months!",
      rating: 5,
    },
    {
      name: "Sneha Patnaik",
      text: "Clean, energetic environment — highly recommended. Love the group classes and personal attention!",
      rating: 5,
    },
    {
      name: "Rakesh Nayak",
      text: "Great equipment, friendly staff, and top-notch atmosphere. Perfect for both beginners and advanced athletes!",
      rating: 4,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-theme mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          What Our Members Say
        </motion.h2>

        <motion.p
          className="text-muted mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Real stories from our BodyZone family — motivation, transformation,
          and results.
        </motion.p>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <div className="flex justify-center mb-4">
                {[...Array(item.rating)].map((_, index) => (
                  <Star
                    key={index}
                    className="text-theme fill-[var(--theme-color)] mx-0.5 h-5 w-5"
                  />
                ))}
              </div>
              <p className="italic text-gray-600 leading-relaxed">
                “{item.text}”
              </p>
              <h4 className="mt-5 font-bold text-lg text-gray-900">
                {item.name}
              </h4>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a href="#contact" className="theme-btn shadow-lg">
            Join the Transformation →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
