"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "₹999 / month",
      features: ["Gym Access", "Locker", "1 PT / month"],
      popular: false,
    },
    {
      title: "Standard",
      price: "₹1,499 / month",
      features: ["All Basic", "4 PT sessions", "Group Classes"],
      popular: true,
    },
    {
      title: "Premium",
      price: "₹2,499 / month",
      features: [
        "Unlimited PT",
        "Nutrition Plan",
        "Unlimited Group Classes",
        "Priority Support",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="section-light py-20">
      <div className="container text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-theme mb-4"
        >
          Membership Plans
        </motion.h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Choose a plan that fits your fitness journey — from beginners to
          athletes, we’ve got you covered.
        </p>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative card p-8 text-left rounded-2xl shadow-xl hover:shadow-2xl transition-transform transform hover:-translate-y-2 ${
                plan.popular ? "border-4 border-[var(--theme-color)]" : ""
              } bg-white`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-0 bg-[var(--theme-color)] text-white text-xs font-bold py-1 px-3 rounded-bl-lg">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {plan.title}
              </h3>
              <p className="text-3xl font-extrabold text-theme mb-6">
                {plan.price}
              </p>

              <ul className="text-gray-700 space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="text-[var(--theme-color)]">✔</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="theme-btn w-full text-center text-lg shadow-lg shadow-[var(--theme-color)]/40"
              >
                Join {plan.title}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
