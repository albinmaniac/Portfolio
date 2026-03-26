import React from "react";
import BlurText from "./BlurText";

const projects = [
  {
    title: "LFC Parish Management System",
    description:
      "A comprehensive parish management system built with Django to manage families, members, and church activities efficiently. Includes family-wise organization, detailed member profiles, role-based access, announcements, and an admin dashboard for smooth parish operations.",
    tech: ["Django", "PostgreSQL","Cloudinary" ,"JavaScript", "HTML", "CSS"],
    link: "https://lfc-church.onrender.com",
    image: "/projects/lfc.jpeg",
  },
  {
    title: "Driving School Management",
    description:
      "A complete driving school management system developed using Django and DRF to handle student registrations, trainer assignments, session scheduling, vehicle management, and secure online payments. Includes role-based access and admin controls for efficient operations.",
    tech: ["Django", "DRF", "Razorpay","JavaScript", "HTML", "CSS"],
    link: "https://github.com/albinmaniac/Routine-Tracker.git",
    image: "/projects/drivingschool.png",
  },
  {
    title: "BeanBag E-Commerce",
    description:
      "A full-featured e-commerce platform built with Django that allows users to browse products, add to cart, make payments, and leave reviews. Includes an admin dashboard for product management, order tracking, and customer interaction handling.",
    tech: ["Django", "Bootstrap","JavaScript", "HTML", "Docker","CSS"],
    link: "https://github.com/albinmaniac/BeanBag-Store.git",
    image: "/projects/beanbag.png",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <BlurText
            text="Featured Works"
            delay={120}
            animateBy="words"
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8 py-20">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 hover:scale-[1.03] transition duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-pink-400">
                  {project.title}
                </h3>

                <p className="text-green-300 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-purple-500/20 text-pink-300 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 px-4 py-2 text-sm font-medium text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)] bg-purple-500/20 border border-purple-400/30 rounded-full hover:bg-purple-500/30 transition"
                >
                  View Project
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3h7m0 0v7m0-7L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;