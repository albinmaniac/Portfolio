import React from "react";
import BlurText from "./BlurText";
import LogoLoop from "./LogoLoop.jsx";

const skills = [
  {
    category: "Backend",
    items: ["Python", "Django", "Django REST Framework"],
  },
  {
    category: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "SQLite","MySQL"],
  },
  {
    category: "Tools & Others",
    items: ["Git", "GitHub", "Render", "VS Code","Docker"],
  },
];

const logos = [
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    alt: "Python",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    alt: "Django",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    alt: "React",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    alt: "JavaScript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    alt: "Tailwind CSS",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    alt: "PostgreSQL",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    alt: "Docker",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    alt: "AWS",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    alt: "Git",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen px-8 py-20">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <BlurText
            text="Technical Skills"
            delay={150}
            animateBy="words"
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]"
          />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 py-20">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition duration-300"
            >
              <h3 className="text-xl font-bold mb-4 text-pink-400">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm bg-purple-500/20 text-green-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)] rounded-full border border-purple-400/20 hover:bg-purple-500/30 transition"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Logo Loop */}
<div className="mt-16 h-[120px] w-full overflow-hidden">          <LogoLoop
          
            logos={logos}
            speed={60}
            direction="left"
            logoHeight={50}
            gap={50}
            pauseOnHover
            scaleOnHover
            fadeOut
            width="100%"
          />
        </div>

      </div>
    </section>
  );
};

export default Skills;