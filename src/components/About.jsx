import React from "react";
import BlurText from "./BlurText";

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 py-16">
      <div className="max-w-6xl mx-auto w-full">

        {/* Heading */}
        <div className="mb-14 text-center space-y-3">
          <BlurText
            text="From Bsc Zoology to  Software Developer"
            delay={120}
            animateBy="words"
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]"
          />

          <BlurText
            text="My journey into tech 🚀"
            delay={120}
            animateBy="words"
            className="text-lg md:text-xl text-gray-400"
          />
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center py-20">

          {/* Left - Text */}
          <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
            <p>
              Hi, I'm <span className="text-white font-semibold">Albin Mathew</span> — a  Software developer who enjoys turning ideas into real, working applications. I specialize in Python and Django, and I love building web apps that are both useful and easy to use.
            </p>

            <p>
              What excites me most is solving real-world problems through code. From CRM systems to booking platforms and e-commerce apps, I enjoy working on projects that actually make a difference.
            </p>

            <p>
              I'm always learning, improving, and exploring new technologies. My goal is to grow into a strong full-stack developer who can build scalable, efficient, and impactful solutions.
            </p>
          </div>

          {/* Right - Cards / Highlights */}
          <div className="grid grid-cols-2 gap-4">

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <h3 className="text-xl font-bold">1+ Years</h3>
              <p className="text-sm text-gray-400">Work Experiance</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <h3 className="text-xl font-bold">5+</h3>
              <p className="text-sm text-gray-400"> Real World Projects</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <h3 className="text-xl font-bold">Django + RestAPI</h3>
              <p className="text-sm text-gray-400">Backend</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <h3 className="text-xl font-bold">React + HTML&CSS  </h3>
              <p className="text-sm text-gray-400">Frontend</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;