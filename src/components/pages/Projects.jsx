import React from 'react';
import { motion } from 'framer-motion';

const Projects = ({ darkMode, projects, setSelectedProject }) => {
  return (
    <section className={`min-h-screen py-20 ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className={`text-4xl font-bold mb-12 text-center ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`rounded-2xl overflow-hidden shadow-lg transition-transform hover:scale-105 cursor-pointer ${
                darkMode ? 'bg-gray-900' : 'bg-white'
              }`}
              onClick={() => setSelectedProject(project)}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
            >
              <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className={`text-2xl font-semibold mb-2 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>
                  {project.title}
                </h3>
                <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
