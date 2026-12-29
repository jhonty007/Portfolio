import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Twitter, Download } from 'lucide-react';

const roles = ['Full Stack Developer', 'Designer', 'Problem Solver'];

const Home = ({ darkMode, setActiveSection }) => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % roles.length);
        setFade(true);
      }, 500);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-black' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      <div className="text-center px-4">
        <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Hi, I'm <span className={darkMode ? 'text-yellow-400' : 'text-blue-600'}>Ronit Khandelwal</span>
        </h1>
        <p className={`text-xl md:text-2xl mb-8 transition-opacity duration-500 ease-in-out ${fade ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {roles[current]}
        </p>
       
        <div className="flex justify-center space-x-4 mb-8">
  <a
    href="https://github.com/jhonty007"
    target="_blank"
    rel="noopener noreferrer"
    className={`p-3 rounded-full transition-all hover:scale-110 ${
      darkMode
        ? 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30'
        : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
    }`}
  >
    <Github size={24} />
  </a>

  <a
    href="https://www.linkedin.com/in/ronit-khandelwal-484b15251/"
    target="_blank"
    rel="noopener noreferrer"
    className={`p-3 rounded-full transition-all hover:scale-110 ${
      darkMode
        ? 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30'
        : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
    }`}
  >
    <Linkedin size={24} />
  </a>

  <a
    href="https://x.com/jhonty_7"
    target="_blank"
    rel="noopener noreferrer"
    className={`p-3 rounded-full transition-all hover:scale-110 ${
      darkMode
        ? 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30'
        : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
    }`}
  >
    <Twitter size={24} />
  </a>
</div>

        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button onClick={() => setActiveSection('projects')} className={`px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 ${darkMode ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
            View My Work
          </button>
          <a
  href="https://drive.google.com/file/d/1kVaELoX4LdF3314dFSpNkv6PRrCjc8IY/view"
  target="_blank"
  rel="noopener noreferrer"
  className={`px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 flex items-center justify-center space-x-2 ${
    darkMode
      ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/10'
      : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
  }`}
>
  <Download size={20} />
  <span>View Resume</span>
</a>
        </div>
      </div>
    </section>
  );
};

export default Home;
