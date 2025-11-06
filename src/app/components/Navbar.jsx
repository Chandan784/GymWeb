"use client";

import React from "react";

export default function Navbar() {
  const logoUrl = process.env.NEXT_PUBLIC_LOGO_URL || "/logo.png";
  const theme = "var(--theme-color)";

  // Simple scroll link handler
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="bg-black/70 backdrop-blur sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="BodyZone Logo"
            className="w-12 h-12 object-contain rounded-md bg-white p-1"
          />
          <div>
            <div className="text-white font-bold">BodyZone</div>
            <div className="text-xs text-gray-300">Khordha, Odisha</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <a
            href="#about"
            onClick={scrollTo("about")}
            className="text-gray-200 hover:text-theme"
          >
            About
          </a>
          <a
            href="#programs"
            onClick={scrollTo("programs")}
            className="text-gray-200 hover:text-theme"
          >
            Programs
          </a>
          <a
            href="#trainers"
            onClick={scrollTo("trainers")}
            className="text-gray-200 hover:text-theme"
          >
            Trainers
          </a>
          <a
            href="#pricing"
            onClick={scrollTo("pricing")}
            className="text-gray-200 hover:text-theme"
          >
            Plans
          </a>
          <a
            href="#contact"
            onClick={scrollTo("contact")}
            className="text-gray-200 hover:text-theme"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${
              process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"
            }`}
            target="_blank"
            rel="noreferrer"
            className="theme-btn text-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
