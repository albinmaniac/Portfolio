import React from "react";
import BlurText from "./BlurText";

const experienceData = [

    {
      role: "Python Developer",
      company: "Ziya Academy",
      duration: "March 2026 - Present",
      description:
        "Currently working as a Python Developer, building and maintaining real-world web applications using Django. Contributing to backend development, API integration, and deployment processes while continuously improving code quality and scalability.",
    },
    {
      role: "Python + React Intern",
      company: "Knovista Technologies, Kochi",
      duration: "June 2025 - March 2026",
      description:
        "Worked as a full-stack intern, developing web applications using Django and React. Gained hands-on experience in building REST APIs, integrating frontend with backend, and working on real-time project requirements in a team environment.",
    },
    {
      role: "Research & Development Intern",
      company: "Luminar Technohub, Kakkanad, Kochi",
      duration: "Feb 2025 - May 2025",
      description:
        "Started my journey in software development by working on core Python and Django concepts. Involved in learning-based projects, problem-solving, and understanding the fundamentals of web application development.",
    },

];

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen px-4 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <BlurText
            text=" Professional Work Experience"
            delay={100}
            animateBy="words"
            className="text-3xl md:text-5xl font-extrabold text-green-400 drop-shadow-[0_0_20px_rgba(139,92,246,0.7)]"
          />
        </div>

        {/* Timeline */}
        <div className="relative border-l border-purple-500/30 ml-[60px] pl-[13px] space-y-10 py-16">

          {experienceData.map((item, index) => (
            <div key={index} className="relative">

              {/* Dot */}
              <div className="absolute -left-3 top-2 w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>

              {/* Card */}
              <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] transition duration-300">

                <h3 className="text-xl font-semibold text-white">
                  {item.role}
                </h3>

                <p className="text-pink-400 text-sm">
                  {item.company}
                </p>

                <span className="text-purple-300 text-sm">
                  {item.duration}
                </span>

                <p className="text-gray-300 text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;