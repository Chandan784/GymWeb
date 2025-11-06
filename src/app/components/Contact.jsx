"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(null);
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setSent({ ok: false, msg: "Please fill all fields." });
      return;
    }

    const text = `New Enquiry from ${encodeURIComponent(
      form.name
    )}%0AEmail: ${encodeURIComponent(
      form.email
    )}%0A%0AMessage: ${encodeURIComponent(form.message)}`;
    const url = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(url, "_blank");
    setSent({ ok: true, msg: "Opening WhatsApp..." });
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="section-light py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl font-bold text-theme mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Contact & Enquiry
        </motion.h2>
        <motion.p
          className="text-muted mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          We’d love to hear from you! Reach us for memberships, training, or
          nutrition guidance. 💪
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white shadow-lg rounded-2xl p-8 text-left"
            >
              <div className="space-y-5">
                <label className="block">
                  <span className="text-sm text-muted">Your Name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="block w-full border border-gray-300 focus:border-theme focus:ring-theme focus:ring-1 rounded-lg p-3 mt-1 outline-none transition-all"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-muted">Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="block w-full border border-gray-300 focus:border-theme focus:ring-theme focus:ring-1 rounded-lg p-3 mt-1 outline-none transition-all"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-muted">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows="4"
                    className="block w-full border border-gray-300 focus:border-theme focus:ring-theme focus:ring-1 rounded-lg p-3 mt-1 outline-none transition-all"
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="theme-btn w-full py-3 rounded-lg text-white font-semibold text-lg transition-transform hover:scale-105"
                >
                  Send on WhatsApp
                </button>

                {sent && (
                  <div
                    className={`text-sm mt-2 ${
                      sent.ok ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {sent.msg}
                  </div>
                )}
              </div>
            </form>

            <div className="mt-8 text-left space-y-2 text-gray-600">
              <p className="flex items-center gap-2">
                <MapPin className="text-theme" /> Khordha, Odisha
              </p>
              <p className="flex items-center gap-2">
                <Phone className="text-theme" /> +91{" "}
                {whatsappNumber.replace(/^91/, "")}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="text-theme" /> info@firstgymcenter.com
              </p>
            </div>
          </motion.div>

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="overflow-hidden rounded-2xl shadow-xl border-4 border-theme">
              <iframe
                title="Gym Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7899318459975!2d85.833!3d20.266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a8c6b95f82c7%3A0xa2a6c1f1b5a4b548!2sKhordha%2C%20Odisha!5e0!3m2!1sen!2sin!4v1730800800000!5m2!1sen!2sin"
                width="100%"
                height="380"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
