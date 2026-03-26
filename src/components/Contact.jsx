import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import BlurText from "./BlurText";
import { FaEnvelope, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_1sywwcj",
      "albinmaniac",
      formData,
      "rHArtcy8QMd5hZH5D"
    )
    .then(() => {
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    })
    .catch(() => {
      alert("Failed to send message");
    });
  };

  return (
    <section id="contact" className="min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto text-center">

        <div className="mb-12 flex justify-center">
          <BlurText
            text="Let's Connect"
            delay={120}
            animateBy="words"
            className="text-3xl md:text-5xl text-center font-extrabold text-pink-400 underline underline-offset-8 decoration-pink-400"
          />
        </div>

        <div className="flex  justify-center gap-6 pt-4 py-8">

          <a href="mailto:albin07@gmail.com" className="p-6 glass-card">
            <FaEnvelope className="text-purple-400 text-2xl mx-auto mb-2" />
            <h3 className="text-white">Email</h3>
            <p className="text-gray-400 text-sm"></p>
          </a>

          <a href="https://www.linkedin.com/in/albinmathew-0761-/" target="_blank" className="p-6 glass-card">
            <FaLinkedin className="text-purple-400 text-2xl mx-auto mb-2" />
            <h3 className="text-white">LinkedIn</h3>
          </a>

          <a href="https://github.com/albinmaniac" target="_blank" className="p-6 glass-card">
            <FaGithub className="text-purple-400 text-2xl mx-auto mb-2" />
            <h3 className="text-white">GitHub</h3>
          </a>

          <a href="https://www.instagram.com/albinmaniac/" target="_blank" className="p-6 glass-card">
            <FaInstagram className="text-purple-400 text-2xl mx-auto mb-2" />
            <h3 className="text-white">Instagram</h3>
          </a>

        </div>

        {/* Contact Form */}
        <div className="mt-8 max-w-xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-5 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
          >

            <div className="text-left">
              <label className="text-sm text-purple-300">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 w-full p-3 rounded-lg bg-white/10 text-white outline-none border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition"
              />
            </div>

            <div className="text-left">
              <label className="text-sm text-purple-300">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 w-full p-3 rounded-lg bg-white/10 text-white outline-none border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition"
              />
            </div>

            <div className="text-left">
              <label className="text-sm text-purple-300">Message</label>
              <textarea
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="mt-1 w-full p-3 rounded-lg bg-white/10 text-white outline-none border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition"
              />
            </div>

            <button
              type="submit"
              className="group relative w-full py-3 rounded-xl overflow-hidden font-semibold text-white mt-2"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 transition-all duration-500 group-hover:scale-110"></span>

              <span className="relative flex items-center justify-center gap-2">
                Send Message
                <span className="transition-transform duration-300 group-hover:translate-x-1">🚀</span>
              </span>

              <span className="absolute inset-0 rounded-xl border border-white/10"></span>
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;