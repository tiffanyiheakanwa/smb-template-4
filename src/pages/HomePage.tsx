import { useState, useEffect } from 'react';
import { ChevronDown, Mail, Github, Linkedin, Menu, X, Sun, Moon } from 'lucide-react';

export const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState('dark');

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Ethereal E-commerce",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      description: "A minimalist e-commerce platform focusing on user experience and conversion optimization.",
      tech: ["React", "Figma", "Framer"],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "Nexus Mobile App",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      description: "A social networking app with focus on authentic connections and mental wellbeing.",
      tech: ["Figma", "Principle", "Adobe XD"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: "Zenith Brand Identity",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop",
      description: "Complete brand redesign for a sustainable fashion company including logo and guidelines.",
      tech: ["Illustrator", "InDesign", "Photoshop"],
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: "Aurora Dashboard",
      category: "Interface Design",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      description: "Analytics dashboard with complex data visualization and intuitive user flows.",
      tech: ["React", "D3.js", "Sketch"],
      color: "from-orange-500 to-red-500"
    }
  ];

  const skills = [
    { name: "UI/UX Design", level: 95 },
    { name: "Prototyping", level: 90 },
    { name: "Brand Identity", level: 85 },
    { name: "Frontend Development", level: 80 },
    { name: "Motion Graphics", level: 75 },
    { name: "User Research", level: 88 }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-white text-black dark:bg-black dark:text-white min-h-screen overflow-x-hidden transition-colors duration-500">
      {/* Cursor follower */}
      <div
        className="fixed w-4 h-4 bg-black dark:bg-white rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100 ease-out"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transform: 'scale(1.2)'
        }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-black/10 dark:border-white/10 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-black dark:from-white to-gray-600 dark:to-gray-400 bg-clip-text text-transparent">
            ALEX CHEN
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {['Work', 'About', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="relative group text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors duration-300"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-black/5 dark:bg-white/10 hover:scale-110 transition-all"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-black dark:text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-black/10 dark:border-white/10 transition-colors">
            <div className="px-6 py-4 space-y-4">
              {['Work', 'About', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors duration-300"
                >
                  {item}
                </button>
              ))}

              <button
                onClick={toggleTheme}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/10"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}

      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-pink-500/20" />
          <div className="grid grid-cols-12 gap-px h-full opacity-30">
            {Array.from({ length: 144 }).map((_, i) => (
              <div
                key={i}
                className="border border-white/10 animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-none">
            <span className=" bg-gradient-to-r transition-colors from-gray-900 via-purple-600 to-pink-600 dark:from-white dark:via-purple-200 dark:to-pink-200 bg-clip-text text-transparent animate-pulse">
              CREATIVE
            </span>
            <br />
            <span className="dark:text-white text-gray-600">DESIGNER</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-white/70 mb-8 max-w-3xl mx-auto leading-relaxed">
            Crafting digital experiences that bridge the gap between imagination and reality.
            Where pixels meet passion.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('work')}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
            >
              View My Work
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border border-gray-400 dark:border-white/30 rounded-full font-semibold text-gray-600 hover:bg-black hover:text-white dark:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-105"
            >
              Let's Talk
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-gray-600 dark:text-white/50" size={32} />
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-gray-400 to-gray-700 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
            Featured Work
          </span>
          </h2>          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <div key={project.id} className="rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 transition-colors">
                <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-black/70 dark:text-white/70 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-500/20 via-transparent to-pink-500/20 dark:from-purple-500/10 dark:via-transparent dark:to-pink-500/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-gray-400 to-gray-700 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                  About Me
                </span>
              </h2>

              <div className="space-y-6 text-gray-700 dark:text-white/80 text-lg leading-relaxed">
                <p>
                  I'm a passionate designer with over 7 years of experience crafting digital experiences
                  that not only look stunning but solve real problems for real people.
                </p>

                <p>
                  My journey began with traditional graphic design, but I quickly fell in love with
                  the intersection of design and technology. Today, I specialize in creating user-centered
                  digital products that push creative boundaries while maintaining usability.
                </p>

                <p>
                  When I'm not designing, you'll find me exploring new cities, photographing street art,
                  or experimenting with generative art and AI tools.
                </p>
              </div>

              <div className="flex space-x-6 mt-8">
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                  <Github size={24} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face"
                  alt="Designer portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-xl opacity-60 animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-white dark:bg-black transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Let’s Connect</h2>
          <p className="mb-8 text-black/70 dark:text-white/70">I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
          <div className="flex justify-center space-x-6">
            <a
              href="mailto:hello@alexchen.design"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2"
            >
              <Mail size={20} />
              <span>hello@alexchen.design</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </a>
            <a href="mailto:alex@example.com" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"><Mail /></a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"><Github /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"><Linkedin /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 transition-colors">
        <p className="text-black/70 dark:text-white/70">© 2025 Alex Chen. All rights reserved.</p>
      </footer>
    </div>
  );
};

