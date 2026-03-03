import React from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

const ProjectModal = ({ darkMode, selectedProject, setSelectedProject }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setSelectedProject(null)}>
    <div
      className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-start mb-6">
        <h3 className={`text-3xl font-bold ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>
          {selectedProject.title}
        </h3>
        <button onClick={() => setSelectedProject(null)} className={darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}>
          <X size={24} />
        </button>
      </div>
      <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover rounded-xl mb-6" />
      <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{selectedProject.fullDescription}</p>
      <div className="mb-6">
        <h4 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Technologies Used</h4>
        <div className="flex flex-wrap gap-2">
          {selectedProject.technologies.map((tech, idx) => (
            <span key={idx} className={`px-4 py-2 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="flex space-x-4">
        <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className={`px-6 py-3 rounded-full font-semibold flex items-center space-x-2 transition-all hover:scale-105 ${darkMode ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          <ExternalLink size={20} /><span>View Live</span>
        </a>
        <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className={`px-6 py-3 rounded-full font-semibold flex items-center space-x-2 transition-all hover:scale-105 ${darkMode ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/10' : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
          <Github size={20} /><span>View Code</span>
        </a>
      </div>
    </div>
  </div>
);

export default ProjectModal;
