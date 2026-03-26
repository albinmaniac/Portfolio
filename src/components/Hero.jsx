import React from 'react'
import BlurText from './BlurText.jsx'



const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <svg width="0" height="0">
        <defs>
          <clipPath id="founderClip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.1 0
                H 0.85
                Q 1 0.05 1 0.2
                V 0.9
                Q 1 1 0.9 1
                H 0.3
                Q 0.1 1 0.05 0.85
                V 0.1
                Q 0.05 0 0.1 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div className="text-center md:text-left">
          <br />
          <br />
          <br /><br />
          <BlurText
            text="I'm Albin Mathew"
            delay={150}
            animateBy="words"
            className="text-4xl md:text-6xl font-bold mb-4 font-extrabold tracking-tight text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]"
          />

          <BlurText
            text="Python Django Full Stack Developer"
            delay={120}
            animateBy="words"
            className="text-lg md:text-xl text-white-400 mb-6"
          />

          <div className="flex justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-white text-black hover:bg-gray-200 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="/Profile.png"
            alt="Albin Mathew"
            className="w-80 h-80 md:w-[480px] md:h-[480px] object-cover border border-white/20 shadow-[0_0_60px_rgba(139,92,246,0.7)] transition duration-300 hover:scale-105"
            style={{
              clipPath: "url(#founderClip)"
            }}
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
