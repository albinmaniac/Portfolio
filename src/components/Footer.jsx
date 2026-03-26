import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaFacebook
} from "react-icons/fa";
import { SiLinktree } from "react-icons/si";
import { FaThreads } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="relative mt-20 px-6 py-10">
      
      {/* Glass Container */}
      <div className="max-w-6xl mx-auto p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.2)] relative overflow-hidden hover:scale-[1.01] transition duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none"></div>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Logo / Name */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl md:text-2xl font-semibold italic tracking-wide bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]">
              AMC
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap gap-6 text-gray-300 text-sm">
            {["Home", "About", "Projects", "Skills", "Education", "Experience", "Blogs", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative hover:text-purple-400 transition after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </div>

        </div>

        {/* Divider */}
        <div className="my-6 border-t border-white/10"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Social Icons */}
          <div className="flex gap-5 text-xl">
            <a href="mailto:albin07work@gmail.com" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaEnvelope /></span>
            </a>
            <a href="https://github.com/albinmaniac" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaGithub /></span>
            </a>
            <a href="https://www.linkedin.com/in/albinmathew-0761-/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaLinkedin /></span>
            </a>
            <a href="https://www.instagram.com/albinmaniac/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaInstagram /></span>
            </a>
            <a href="https://www.threads.net/@albinmaniac" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaThreads /></span>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><FaFacebook /></span>
            </a>
            <a href="https://linktr.ee/albinmaniac" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition transform hover:scale-125 hover:-translate-y-1 duration-300">
              <span className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"><SiLinktree /></span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Albin Mathew. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;