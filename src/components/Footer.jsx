import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = ({ darkMode }) => (
  <footer className={`py-8 ${darkMode ? 'bg-black border-t border-yellow-400/20' : 'bg-gray-100 border-t border-gray-200'}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
      <p className={`text-center md:text-left mb-4 md:mb-0 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        © 2026 Ronit Khandelwal. All rights reserved.
      </p>
      <div className="flex space-x-6">
        {[Github, Linkedin, Twitter].map((Icon, i) => (
          <a key={i} href="#" className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-yellow-400' : 'text-gray-600 hover:text-blue-600'}`}>
            <Icon size={24} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
