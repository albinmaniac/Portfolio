import React from "react";
import BlurText from "./BlurText";

const educationData = [
  {
    title: "Python Django Full-Stack Development",
    place: "Luminar Technolab, Kakkanad, Kochi",
    duration: "July 2024 - Feb 2025",
  },
  {
    title: "B.Sc Zoology",
    place: "St Michael's College, Cherthala (Kerala University)",
    duration: "2021 - 2024",
  },
  {
    title: "Bio-Maths (Higher Secondary)",
    place: "St Michael's HSS, Kudavechoor",
    duration: "2019 - 2021",
  },
  {
    title: "10th Grade",
    place: "St Ann's Public School, Cherthala",
    duration: "2019 Pass Out",
  },
];

const Education = () => {
  return (
    <section id="education" className="min-h-screen px-4 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <BlurText
            text="Education & Journey"
            delay={100}
            animateBy="words"
            className="text-3xl md:text-5xl font-extrabold text-green-400 drop-shadow-[0_0_20px_rgba(139,92,246,0.7)]"
          />
        </div>

        {/* Timeline */}
        <div className="relative border-l border-purple-500/30 ml-[60px] pl-[13px] space-y-10 py-20">

          {educationData.map((item, index) => (
            <>
              {index === 1 && (
                <div className="relative ml-2">
                  <div className="p-5 mb-6 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-400/30 shadow-[0_0_25px_rgba(139,92,246,0.4)]">
                    <h3 className="text-lg font-semibold text-purple-300">
                      🚀 Transition into Tech
                    </h3>
                    <p className="text-gray-300 text-sm mt-2">
                      From a Zoology background to becoming a Full Stack Developer — a journey of continuous learning, problem-solving, and passion for building real-world applications.
                    </p>
                  </div>
                </div>
              )}

            <div key={index} className="relative">

              {/* Dot */}
              <div className="absolute -left-3 top-2 w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>

              {/* Card */}
              <div className="p-5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] transition duration-300">

                <h3 className="text-lg font-semibold text-green-400">
                  {item.title}
                </h3>

                <p className="text-pink-400 text-sm">
                  {item.place}
                </p>

                <span className="text-purple-300 text-sm">
                  {item.duration}
                </span>

              </div>
            </div>
            </>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Education;