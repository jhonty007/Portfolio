import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Projects from './components/pages/Projects';
import Contact from './components/pages/Contact';
import {projects} from './data/project';
import { timeline } from './data/timeline';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => window.scrollY > 50;
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {activeSection === 'home' && <Home darkMode={darkMode} setActiveSection={setActiveSection} />}
      {activeSection === 'about' && <About darkMode={darkMode} timeline={timeline} />}
      {activeSection === 'projects' && (
        <Projects
          darkMode={darkMode}
          projects={projects}
          setSelectedProject={setSelectedProject}
        />
      )}
      {activeSection === 'contact' && <Contact darkMode={darkMode} />}

      {selectedProject && (
        <ProjectModal
          darkMode={darkMode}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />
      )}

      <Footer darkMode={darkMode} />
    </div>
  );
};

export default App;
