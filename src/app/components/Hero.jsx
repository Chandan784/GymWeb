"use client";

import React from "react";

export default function Hero() {
  const themeColor = "var(--theme-color)";

  return (
    <header className="relative h-screen">
      <img
        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80"
        alt="gym hero"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />
      <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            BodyZone Gym
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Transform Your Body — Expert trainers, modern equipment & motivating
            community.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <a href="#pricing" className="theme-btn">
              Join Now
            </a>
            <a
              href="#contact"
              className="border border-white text-white px-5 py-2 rounded"
            >
              Contact
            </a>
            <a
              href={`https://wa.me/${
                process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"
              }`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 px-5 py-2 rounded text-white"
            >
              WhatsApp
            </a>
          </div>
          <div className="mt-6 text-sm text-gray-300">
            <span className="mr-2">
              <strong>Hours:</strong> Mon–Sat 5AM–10PM
            </span>
            <span className="mx-2">|</span>
            <span>Near Bus Stand, Khordha</span>
          </div>
        </div>
      </div>
    </header>
  );
}
