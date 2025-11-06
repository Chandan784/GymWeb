"use client";

import React from "react";

export default function Hero() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

  return (
    <header className="relative w-full">
      {/* Desktop View */}
      <div className="hidden md:flex h-screen items-center justify-center text-center overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80"
          alt="BodyZone Gym"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>

        {/* Content Overlay */}
        <div className="relative z-10 text-white px-6 md:px-12 animate-fadeInUp">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
            <span className="text-theme">BodyZone</span> Gym
          </h1>
          <p className="text-gray-200 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Transform your body and mind with <strong>expert trainers</strong>,
            <br /> world-class equipment & a supportive community.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#pricing"
              className="theme-btn shadow-lg shadow-[var(--theme-color)]/40"
            >
              Join Now
            </a>
            <a
              href="#contact"
              className="border border-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Contact
            </a>
          </div>

          {/* Extra Info */}
          <div className="mt-8 text-gray-300 text-sm md:text-base bg-white/10 backdrop-blur-sm py-2 px-4 rounded-lg inline-block">
            <span className="mr-3 font-medium">
              🕒 <strong>Hours:</strong> Mon–Sat 5AM–10PM
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="ml-3">📍 Near Bus Stand, Khordha, Odisha</span>
          </div>
        </div>

        {/* Scroll Down indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-gray-300 animate-bounce">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {/* Mobile View */}
      <div className="flex flex-col md:hidden">
        {/* Image First */}
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80"
          alt="BodyZone Gym"
          className="w-full h-[60vh] object-cover"
        />

        {/* Text After Image */}
        <div className="bg-gray-900 text-white py-10 px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-3">
            <span className="text-theme">BodyZone</span> Gym
          </h1>
          <p className="text-gray-300 text-base leading-relaxed">
            Transform your body and mind with <strong>expert trainers</strong>,
            modern equipment & a supportive community.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            <a
              href="#pricing"
              className="theme-btn w-40 text-center shadow-lg shadow-[var(--theme-color)]/40"
            >
              Join Now
            </a>
            <a
              href="#contact"
              className="border border-white px-5 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-black transition w-40 text-center"
            >
              Contact
            </a>
          </div>

          <div className="mt-6 text-gray-400 text-sm">
            🕒 Mon–Sat 5AM–10PM <br /> 📍 Khordha, Odisha
          </div>
        </div>
      </div>
    </header>
  );
}
