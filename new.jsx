import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Mail, Phone, MapPin, Github, Linkedin, Twitter, ExternalLink, Download, Code, Briefcase, GraduationCap, Award } from 'lucide-react';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
const roles = ["Full Stack Developer", "Designer", "Problem Solver"];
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Projects', 'Contact'];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration',
      fullDescription: 'A comprehensive e-commerce solution built with React and Node.js, featuring user authentication, product management, shopping cart functionality, and secure payment processing through Stripe.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates',
      fullDescription: 'A real-time task management application that enables teams to collaborate efficiently. Features include drag-and-drop task boards, real-time notifications, and team chat.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      technologies: ['React', 'Socket.io', 'PostgreSQL', 'Express'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather forecast application with beautiful UI',
      fullDescription: 'An elegant weather dashboard that provides detailed weather information and forecasts for locations worldwide with interactive maps and weather alerts.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop',
      technologies: ['React', 'OpenWeather API', 'Chart.js'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management',
      fullDescription: 'A comprehensive social media analytics platform that aggregates data from multiple social networks with engagement metrics and audience demographics.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      technologies: ['React', 'D3.js', 'Firebase'],
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  const timeline = [
    { year: '2024', title: 'Senior Full Stack Developer', company: 'Tech Company', description: 'Leading development of enterprise applications' },
    { year: '2022', title: 'Full Stack Developer', company: 'Startup Inc', description: 'Built scalable web applications using modern technologies' },
    { year: '2020', title: 'Bachelor in Computer Science', company: 'University Name', description: 'Graduated with honors, specialized in web development' },
    { year: '2019', title: 'First Web Project', company: 'Freelance', description: 'Started my journey in web development' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 3000);
    }, 1000);
  };

  const timelineIcons = [<Briefcase size={20} />, <Code size={20} />, <GraduationCap size={20} />, <Award size={20} />];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? (darkMode ? 'bg-black/90 backdrop-blur-md shadow-lg shadow-yellow-500/10' : 'bg-white/90 backdrop-blur-md shadow-lg') : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16">
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button key={item} onClick={() => setActiveSection(item.toLowerCase())} className={`transition-colors duration-300 ${activeSection === item.toLowerCase() ? (darkMode ? 'text-yellow-400' : 'text-blue-600') : (darkMode ? 'text-gray-300 hover:text-yellow-400' : 'text-gray-700 hover:text-blue-600')}`}>{item}</button>
              ))}
              <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
            <div className="md:hidden flex items-center space-x-2">
              <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={darkMode ? 'text-yellow-400' : 'text-blue-600'}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className={`md:hidden ${darkMode ? 'bg-black' : 'bg-white'} border-t ${darkMode ? 'border-yellow-400/20' : 'border-gray-200'}`}>
            {navItems.map((item) => (
              <button key={item} onClick={() => { setActiveSection(item.toLowerCase()); setIsMenuOpen(false); }} className={`block w-full text-left px-4 py-3 ${activeSection === item.toLowerCase() ? (darkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-blue-600 bg-blue-50') : (darkMode ? 'text-gray-300' : 'text-gray-700')}`}>{item}</button>
            ))}
          </div>
        )}
      </nav>

      {activeSection === 'home' && (
        <section className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-black' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Hi, I'm <span className={darkMode ? 'text-yellow-400' : 'text-blue-600'}>Ronit Khandelwal</span>
              </h1>
               <p
      className={`text-xl md:text-2xl mb-8 transition-opacity duration-500 ease-in-out ${
        fade ? "opacity-100" : "opacity-0"
      } ${darkMode ? "text-gray-300" : "text-gray-700"}`}
    >
      {roles[current]}
    </p>
              <div className="flex justify-center space-x-4 mb-8">
                {[Github, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className={`p-3 rounded-full transition-all hover:scale-110 ${darkMode ? 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}>
                    <Icon size={24} />
                  </a>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button onClick={() => setActiveSection('projects')} className={`px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 ${darkMode ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>View My Work</button>
                <a href="/resume.pdf" download className={`px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 flex items-center justify-center space-x-2 ${darkMode ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/10' : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                  <Download size={20} /><span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'about' && (
        <section className={`min-h-screen py-20 ${darkMode ? 'bg-gradient-to-b from-black to-gray-900' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <div className="space-y-6">
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>I'm a passionate full-stack developer with a love for creating beautiful, functional, and user-friendly websites and applications. With expertise in modern web technologies, I bring ideas to life through clean code and creative solutions.</p>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>My journey in web development started with a curiosity about how websites work, and it has evolved into a career where I get to solve complex problems and build amazing digital experiences every day.</p>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'AWS'].map((skill) => (
                    <span key={skill} className={`px-4 py-2 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" alt="Profile" className="w-full h-64 object-cover rounded-xl mb-4" />
                <div className="text-center">
                  <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Your Name</h3>
                  <p className={darkMode ? 'text-yellow-400' : 'text-blue-600'}>Full Stack Developer</p>
                </div>
              </div>
            </div>
            <h3 className={`text-3xl font-bold text-center mb-12 ${darkMode ? 'text-white' : 'text-gray-900'}`}>My Journey</h3>
            <div className="relative">
              <div className={`absolute left-1/2 transform -translate-x-1/2 h-full w-1 ${darkMode ? 'bg-yellow-400/20' : 'bg-blue-200'}`}></div>
              {timeline.map((item, idx) => (
                <div key={idx} className={`relative mb-12 ${idx % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2'}`}>
                  <div className={`flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
                    <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <div className={`p-6 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800 hover:shadow-xl hover:shadow-yellow-400/20' : 'bg-white hover:shadow-xl shadow-lg'}`}>
                        <span className={`text-sm font-semibold ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>{item.year}</span>
                        <h4 className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h4>
                        <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.company}</p>
                        <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{item.description}</p>
                      </div>
                    </div>
                    <div className={`absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full ${darkMode ? 'bg-yellow-400 text-black' : 'bg-blue-600 text-white'}`}>{timelineIcons[idx]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeSection === 'projects' && (
        <section className={`min-h-screen py-20 ${darkMode ? 'bg-black' : 'bg-gradient-to-b from-gray-50 to-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>My Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, idx) => (
                <div key={idx} className={`rounded-2xl overflow-hidden transition-all hover:scale-105 cursor-pointer ${darkMode ? 'bg-gray-900 hover:shadow-2xl hover:shadow-yellow-400/20' : 'bg-white hover:shadow-2xl shadow-lg'}`} onClick={() => setSelectedProject(project)}>
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
                    <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={i} className={`px-3 py-1 text-sm rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>{tech}</span>
                      ))}
                    </div>
                    <div className={`font-semibold flex items-center space-x-2 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>
                      <span>View Details</span><ExternalLink size={16} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setSelectedProject(null)}>
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8 ${darkMode ? 'bg-gray-900' : 'bg-white'}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className={`text-3xl font-bold ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>{selectedProject.title}</h3>
              <button onClick={() => setSelectedProject(null)} className={darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}><X size={24} /></button>
            </div>
            <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover rounded-xl mb-6" />
            <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{selectedProject.fullDescription}</p>
            <div className="mb-6">
              <h4 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={idx} className={`px-4 py-2 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}>{tech}</span>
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
      )}

      {activeSection === 'contact' && (
        <section className={`min-h-screen py-20 ${darkMode ? 'bg-gradient-to-b from-gray-900 to-black' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Let's Work Together</h3>
                <p className={`text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!</p>
                <div className="space-y-4">
                  {[
                    { Icon: Mail, label: 'Email', value: 'your.email@example.com' },
                    { Icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
                    { Icon: MapPin, label: 'Location', value: 'Your City, Country' }
                  ].map(({ Icon, label, value }, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}><Icon size={24} /></div>
                      <div>
                        <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{label}</p>
                        <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                <div className="space-y-6">
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Email</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Message</label>
                    <textarea rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <button onClick={handleSubmit} disabled={formStatus === 'sending'} className={`w-full px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 ${darkMode ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-blue-600 text-white hover:bg-blue-700'} disabled:opacity-50 disabled:cursor-not-allowed`}>
                    {formStatus === 'sending' ? 'Sending...' : formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className={`py-8 ${darkMode ? 'bg-black border-t border-yellow-400/20' : 'bg-gray-100 border-t border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className={`text-center md:text-left mb-4 md:mb-0 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>© 2024 Your Name. All rights reserved.</p>
            <div className="flex space-x-6">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-yellow-400' : 'text-gray-600 hover:text-blue-600'}`}><Icon size={24} /></a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

