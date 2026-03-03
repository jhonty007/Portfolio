import React from 'react';
import { motion } from 'framer-motion';
// import { Briefcase, GraduationCap, Code } from 'lucide-react';
import { skills } from '../../data/skills';
import '../../index.css';
const About = ({ darkMode, timeline }) => {

  return (
    <section
      className={`min-h-screen py-20 ${darkMode ? 'bg-gradient-to-b from-black to-gray-900' : 'bg-white'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 ${darkMode ? 'text-yellow-400' : 'text-blue-600'
            }`}
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        {/* About content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p
              className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
            >
              I'm a passionate full-stack developer with a love for creating
              beautiful, functional, and user-friendly websites and
              applications. With expertise in modern web technologies, I bring
              ideas to life through clean code and creative solutions.
            </p>
            <p
              className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
            >
              My journey in web development started with a curiosity about how
              websites work, and it has evolved into a career where I get to
              solve complex problems and build amazing digital experiences every
              day.
            </p>

          </motion.div>

          <motion.div
            className={`rounded-2xl p-8 ${darkMode
              ? 'bg-gray-800'
              : 'bg-gradient-to-br from-blue-50 to-indigo-100'
              }`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="/profile.png"
              alt="Profile"
              className="w-full h-auto object-cover rounded-xl mb-4"
            />

          </motion.div>

          {/* infinite carousel for skills */}


        </div>

        {/* Timeline section */}
        <motion.h3
          className={`text-3xl font-bold text-center mb-12 ${darkMode ? 'text-white' : 'text-gray-900'
            }`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My Journey
        </motion.h3>

        <div className="relative">
          <div
            className={`absolute left-1/2 transform -translate-x-1/2 h-full w-1 ${darkMode ? 'bg-yellow-400/20' : 'bg-blue-200'
              }`}
          ></div>

          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              className={`relative mb-12 ${idx % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2'
                }`}
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -80 : 80,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.1,
                type: 'spring',
                stiffness: 80,
              }}
              viewport={{ once: true }}
            >
              <div
                className={`flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } items-center`}
              >
                <div
                  className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
                    }`}
                >
                  <div
                    className={`p-6 rounded-xl transition-all hover:scale-105 ${darkMode
                      ? 'bg-gray-800 hover:shadow-xl hover:shadow-yellow-400/20'
                      : 'bg-white hover:shadow-xl shadow-lg'
                      }`}
                  >
                    <span
                      className={`text-sm font-semibold ${darkMode ? 'text-yellow-400' : 'text-blue-600'
                        }`}
                    >
                      {item.year}
                    </span>
                    <h4
                      className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}
                    >
                      {item.company}
                    </p>
                    <p
                      className={darkMode ? 'text-gray-300' : 'text-gray-700'}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>



              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <motion.div
            className="rounded-2xl p-6 w-full overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3
              className={`text-3xl font-bold mb-10 mt-20 text-center ${darkMode ? "text-white" : "text-gray-900"
                }`}
            >
              Skills
            </h3>

            <div className="overflow-hidden w-full">
              <div
                className="flex gap-12 animate-scroll whitespace-nowrap min-w-max"
                style={{ animationDuration: "40s" }}
              >
                {[...skills, ...skills].map((skill, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-center cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 150 }}
                      className={`w-24 h-24 rounded-full overflow-hidden 
                flex items-center justify-center shadow-lg 
                ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}
                    >
                      <img
                        src={skill.logo}
                        alt={skill.name}
                        className="w-14 h-14 object-contain"
                      />
                    </motion.div>

                    <p
                      className={`mt-3 text-base font-semibold ${darkMode ? "text-gray-300" : "text-gray-800"
                        }`}
                    >
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>


      </div>
    </section>
  );
};

export default About;
