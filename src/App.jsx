import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitBranch, Link as LinkIcon, Mail, Download, Menu, X, ExternalLink, 
  ArrowRight, Code, Cpu, Zap, Home, Server, Globe 
} from 'lucide-react';
import mePhoto from './assets/Me.jpg';

// Reusable Components
const NavLink = ({ href, children, isActive, onClick }) => (
  <a 
    href={href} 
    onClick={onClick}
    className={`nav-link text-sm font-medium transition-colors px-3 py-1.5 rounded-md ${
      isActive ? 'text-[#a78bfa] bg-white/5' : 'text-zinc-400 hover:text-white'
    }`}
  >
    {children}
  </a>
);

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08 }}
    whileHover={{ y: -8, scale: 1.01 }}
    className="project-card bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 flex flex-col h-full group"
  >
    <div className="h-44 bg-zinc-900 relative flex items-center justify-center overflow-hidden">
      <div className="text-center px-4">
        <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 ${project.iconBg}`}>
          {project.icon}
        </div>
        <div className="text-xs font-mono tracking-[2px] text-zinc-400">{project.tag}</div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />
    </div>

    <div className="p-6 flex-1 flex flex-col">
      <h3 className="font-semibold text-lg text-white mb-2 group-hover:text-[#a78bfa] transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t, i) => (
          <span key={i} className="tech-tag text-xs text-zinc-300">{t}</span>
        ))}
      </div>

      <div className="flex gap-3 mt-auto">
        <a 
          href={project.live} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-medium px-4 py-2 border border-zinc-700 hover:bg-zinc-900 hover:border-zinc-600 rounded-lg transition-all"
        >
          Live Demo <ExternalLink size={13} />
        </a>
        <a 
          href={project.github} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-medium px-4 py-2 border border-zinc-700 hover:bg-zinc-900 hover:border-zinc-600 rounded-lg transition-all"
        >
          GitHub <GitBranch size={13} />
        </a>
      </div>
    </div>
  </motion.div>
);

const SkillBadge = ({ icon, name, category }) => (
  <div className="skill-badge bg-zinc-950 rounded-xl p-4 flex flex-col items-center text-center hover:border-[#a78bfa]/60">
    <div className="w-9 h-9 flex items-center justify-center mb-3 text-[#a78bfa]">
      {icon}
    </div>
    <span className="font-medium text-sm text-white">{name}</span>
    <span className="text-[10px] text-zinc-500 mt-0.5">{category}</span>
  </div>
);

const StatCard = ({ label, value, icon: Icon }) => (
  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col">
    <div className="flex items-center gap-2 text-zinc-400 mb-2">
      <Icon size={16} />
      <span className="text-xs uppercase tracking-widest">{label}</span>
    </div>
    <div className="text-3xl font-semibold text-white mt-auto">{value}</div>
  </div>
);

const TimelineItem = ({ year, title, description }) => (
  <div className="relative pl-8 pb-8 last:pb-0">
    <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-[#a78bfa] border-4 border-black" />
    <div className="absolute left-[5px] top-5 bottom-0 w-px bg-zinc-800 last:hidden" />
    <div className="text-sm font-mono text-[#a78bfa] mb-1">{year}</div>
    <div className="font-medium text-white mb-1">{title}</div>
    <div className="text-sm text-zinc-400 leading-relaxed">{description}</div>
  </div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Real name
  const name = "Abdelkhalek Mammeri";

  // Navigation
  const navItems = [
    { label: '#home', id: 'home' },
    { label: '#projects', id: 'projects' },
    { label: '#skills', id: 'skills' },
    { label: '#stats', id: 'stats' },
    { label: '#about', id: 'about' },
    { label: '#contact', id: 'contact' },
  ];

  // Smooth scroll handler
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  // Active section detection (simple scroll listener)
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Projects data - Real projects from GitHub (https://github.com/Ab40D)
  const projects = [
    {
      title: "Smart Building Dashboard",
      tag: "KNX • MQTT • ESP32",
      description: "Smart Building Dashboard integrating KNX, MQTT, ESP32, Node-RED, and Home Assistant for real-time monitoring and control of building systems.",
      tech: ["KNX", "MQTT", "ESP32", "Node-RED", "Home Assistant"],
      icon: <Cpu size={28} className="text-blue-400" />,
      iconBg: "bg-blue-500/10",
      live: "#",
      github: "https://github.com/Ab40D/smart-building-dashboard",
    },
    {
      title: "Smart Room Management System",
      tag: "IOT • PROTOTYPE",
      description: "Smart Room Management System prototype for intelligent room automation and control using modern IoT technologies.",
      tech: ["JavaScript", "IoT", "Automation"],
      icon: <Code size={28} className="text-emerald-400" />,
      iconBg: "bg-emerald-500/10",
      live: "#",
      github: "https://github.com/Ab40D/Smart-Room-Management-System-prototype",
    },
    {
      title: "IoT MQTT Command System",
      tag: "MQTT • NODE-RED",
      description: "Real-time IoT command system using MQTT and Node-RED to remotely control devices. Commands sent from Node-RED via MQTT broker.",
      tech: ["MQTT", "Node-RED", "IoT", "Embedded"],
      icon: <Zap size={28} className="text-violet-400" />,
      iconBg: "bg-violet-500/10",
      live: "#",
      github: "https://github.com/Ab40D/iot-mqtt-command-system",
    },
    {
      title: "Arduino LCD Animation",
      tag: "ARDUINO • C++",
      description: "Arduino project featuring LCD animations and display control for embedded systems demonstrations.",
      tech: ["Arduino", "C++", "LCD", "Embedded"],
      icon: <Cpu size={28} className="text-amber-400" />,
      iconBg: "bg-amber-500/10",
      live: "#",
      github: "https://github.com/Ab40D/arduino-lcd-animation",
    },
    {
      title: "Simple Room Dashboard",
      tag: "WEB • SIMULATION",
      description: "A simple web dashboard to simulate room status (empty/occupied) and LED control for IoT prototyping and testing.",
      tech: ["CSS", "JavaScript", "Simulation"],
      icon: <Code size={28} className="text-rose-400" />,
      iconBg: "bg-rose-500/10",
      live: "#",
      github: "https://github.com/Ab40D/Simple-Room-Dashboard01",
    },
  ];

  // Skills - categorized with better tech-specific icons
  const skills = [
    { icon: <Cpu size={20} className="text-orange-400" />, name: "Arduino", category: "Electronics" },
    { icon: <Cpu size={20} className="text-sky-400" />, name: "ESP32", category: "Hardware" },
    { icon: <Server size={20} className="text-red-400" />, name: "Raspberry Pi", category: "Hardware" },
    { icon: <Zap size={20} className="text-purple-400" />, name: "MQTT", category: "Protocols" },
    { icon: <LinkIcon size={20} className="text-emerald-400" />, name: "KNX", category: "Protocols" },
    { icon: <Code size={20} className="text-yellow-400" />, name: "JavaScript", category: "Web Dev" },
    { icon: <Code size={20} className="text-cyan-400" />, name: "React.js", category: "Web Dev" },
    { icon: <Home size={20} className="text-blue-400" />, name: "Home Assistant", category: "Platforms" },
    { icon: <Zap size={20} className="text-rose-400" />, name: "Node-RED", category: "Automation" },
    { icon: <Code size={20} className="text-green-400" />, name: "C++ / Embedded", category: "Embedded" },
    { icon: <GitBranch size={20} className="text-zinc-400" />, name: "Git & GitHub", category: "Tools" },
    { icon: <Globe size={20} className="text-teal-400" />, name: "Tailwind CSS", category: "Frontend" },
  ];

  // Experience timeline
  const timeline = [
    {
      year: "2023 — Present",
      title: "Electronics Engineer & Freelancer",
      description: "Working on IoT & Smart Building Systems. Developing projects with ESP32, Arduino, KNX, MQTT, and Home Assistant."
    },
    {
      year: "2024 — Present",
      title: "Personal Projects & Prototyping",
      description: "Built multiple real-world prototypes including Smart Building Dashboards, MQTT command systems, and room automation solutions."
    },
    {
      year: "Ongoing",
      title: "Open Source & Learning",
      description: "Active on GitHub with focus on embedded systems, automation protocols, and web interfaces for IoT."
    },
  ];

  // GitHub stats (visual)
  const githubStats = {
    contributions: "312",
    repos: "13",
    stars: "8",
  };

  // Fake contribution grid (simplified 12 weeks x 7 days)
  const contributionLevels = Array.from({ length: 84 }, () => Math.floor(Math.random() * 5));

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Profile.pdf';
    link.download = 'Abdelkhalek_Mammeri_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const contactLinks = {
    github: "https://github.com/Ab40D",
    linkedin: "https://www.linkedin.com/in/abdelkhalekmammeri/",
    email: "mailto:abdelkhalekmammeri@gmail.com",
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center">
              <span className="text-sm font-semibold tracking-tighter">A</span>
            </div>
            <span className="font-semibold tracking-tight text-lg">{name.split(' ')[0]}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 text-sm">
            {navItems.map((item) => (
              <NavLink 
                key={item.id} 
                href={`#${item.id}`} 
                isActive={activeSection === item.id}
                onClick={(e) => { e.preventDefault(); scrollTo(item.id); }}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-zinc-400 hover:text-white p-2"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-zinc-800 bg-black/95 px-6 py-4 flex flex-col gap-2 text-sm"
            >
              {navItems.map((item) => (
                <a 
                  key={item.id}
                  href={`#${item.id}`} 
                  onClick={(e) => { e.preventDefault(); scrollTo(item.id); }}
                  className="py-2 text-zinc-400 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-[100dvh] pt-16 flex items-center border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-10 items-center py-12">
          {/* Left Content */}
          <div className="md:col-span-7 max-w-2xl">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-sm text-zinc-400 mb-4">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                OPEN TO OPPORTUNITIES • 2026
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[0.95] mb-6">
              {name}
            </h1>

            <p className="text-2xl md:text-3xl font-medium tracking-tight text-[#a78bfa] mb-8">
              Electronics Engineer | IoT Developer | Smart Building Enthusiast
            </p>

            <p className="text-lg text-zinc-400 max-w-lg mb-10 leading-relaxed">
              Electronics Engineer & IoT / Smart Systems Developer based in El Bayadh, Algeria. 
              Specializing in embedded systems, MQTT, KNX, Home Assistant and building automation.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-medium text-sm hover:bg-zinc-200 transition-colors"
              >
                View Projects <ArrowRight size={16} />
              </button>

              <a 
                href={contactLinks.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-700 hover:bg-zinc-900 rounded-xl text-sm font-medium transition-colors"
              >
                <GitBranch size={16} /> GitHub
              </a>

              <a 
                href={contactLinks.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-700 hover:bg-zinc-900 rounded-xl text-sm font-medium transition-colors"
              >
                <LinkIcon size={16} /> LinkedIn
              </a>

              <a 
                href={contactLinks.email}
                className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-700 hover:bg-zinc-900 rounded-xl text-sm font-medium transition-colors"
              >
                <Mail size={16} /> Email
              </a>

              <button 
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#a78bfa] text-[#a78bfa] hover:bg-[#a78bfa]/10 rounded-xl text-sm font-medium transition-colors"
              >
                <Download size={16} /> Download CV
              </button>
            </div>
          </div>

          {/* Right Photo with Geometric Overlays */}
          <div className="md:col-span-5 relative flex justify-center md:justify-end mt-10 md:mt-0">
            <div className="relative w-[260px] h-[300px] md:w-[300px] md:h-[340px]">
              {/* Purple geometric overlays - matching reference exactly */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border-[3px] border-[#a78bfa] rounded-lg opacity-70" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 border-[3px] border-[#a78bfa] rounded-lg opacity-60" />
              <div className="absolute top-6 -right-7 w-7 h-7 border border-[#a78bfa] opacity-50" />

              <div className="relative z-10 w-full h-full overflow-hidden rounded-3xl border border-zinc-800 shadow-2xl hero-photo">
                <img 
                  src={mePhoto} 
                  alt={name} 
                  className="w-full h-full object-cover object-[50%_15%]" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent" />
              </div>

              {/* Status badge */}
              <div className="absolute -bottom-2 right-4 z-20">
                <div className="status-bar flex items-center gap-2 px-3.5 py-1.5 rounded-xl shadow-lg text-xs">
                  <div className="w-2 h-2 bg-[#a78bfa] rounded-sm" />
                  <span className="font-medium text-zinc-300">Currently working on IoT & Smart Building Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <div className="max-w-3xl mx-auto px-6 py-14">
        <div className="quote-box px-8 py-8 rounded-3xl relative">
          <div className="flex items-start gap-4">
            <div className="text-5xl text-zinc-700 leading-none mt-1">“</div>
            <div>
              <p className="text-xl leading-tight text-zinc-200">
                The best way to predict the future is to invent it — especially when it involves sensors, protocols, and beautiful interfaces.
              </p>
              <div className="mt-5 text-right">
                <span className="text-sm text-zinc-400">— My daily mantra as an engineer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-header">#projects</div>
            <p className="text-zinc-400 mt-1">Selected work in IoT, automation &amp; smart infrastructure</p>
          </div>
          <a href="https://github.com/Ab40D?tab=repositories" target="_blank" className="hidden md:flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
            View all on GitHub <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="section-header mb-8">#skills</div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.03, 0.3) }}
            >
              <SkillBadge {...skill} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* GitHub-style Stats Section */}
      <section id="stats" className="max-w-7xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="section-header mb-10">#github &amp; experience</div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Stats cards */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            <StatCard label="Contributions (2025)" value={githubStats.contributions} icon={Code} />
            <StatCard label="Public Repos" value={githubStats.repos} icon={GitBranch} />
            <StatCard label="Stars Received" value={githubStats.stars} icon={Zap} />
          </div>

          {/* Contribution Graph Placeholder */}
          <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="font-medium">Contribution Activity</div>
                <div className="text-xs text-zinc-400">Last 12 months • {githubStats.contributions} contributions</div>
              </div>
              <a href="https://github.com/Ab40D?tab=overview" target="_blank" className="text-xs flex items-center gap-1 text-[#a78bfa]">
                View on GitHub <ExternalLink size={12} />
              </a>
            </div>

            <div className="contribution-graph mt-4" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
              {contributionLevels.map((level, i) => (
                <div 
                  key={i} 
                  className={`contribution-cell level-${level}`}
                  title={`${level} contributions`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-3">
              <div>Less</div>
              <div className="flex gap-1">
                <div className="w-2.5 h-2.5 bg-[#27272a] rounded-sm" />
                <div className="w-2.5 h-2.5 bg-[#312e81] rounded-sm" />
                <div className="w-2.5 h-2.5 bg-[#4338ca] rounded-sm" />
                <div className="w-2.5 h-2.5 bg-[#6366f1] rounded-sm" />
                <div className="w-2.5 h-2.5 bg-[#a5b4fc] rounded-sm" />
              </div>
              <div>More</div>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="lg:col-span-12 mt-4">
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-7">
              <div className="font-medium mb-6 flex items-center gap-2">
                Experience Timeline <span className="text-xs text-zinc-400 font-normal">• Building real systems</span>
              </div>
              <div className="max-w-3xl">
                {timeline.map((item, i) => (
                  <TimelineItem key={i} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="grid md:grid-cols-12 gap-x-10 gap-y-8">
          <div className="md:col-span-5">
            <div className="section-header">#about-me</div>
            <div className="mt-4 text-lg text-white">Hello, I'm Abdelkhalek Mammeri.</div>
          </div>

          <div className="md:col-span-7 space-y-5 text-zinc-300 leading-relaxed text-[15px]">
            <p>
              I'm an Electronics Engineer and IoT & Smart Systems Developer with a strong focus on embedded systems, building automation, and IoT solutions. 
              I build practical systems that bridge reliable hardware (Arduino, ESP32, Raspberry Pi) with modern web interfaces and automation platforms.
            </p>
            <p>
              I work with protocols like MQTT and KNX, tools such as Node-RED and Home Assistant, and enjoy creating responsive dashboards with React and JavaScript. 
              My projects often involve real-world smart building and home automation prototypes that improve efficiency and control.
            </p>
            <p>
              Currently based in El Bayadh, Algeria and open to opportunities abroad. I'm self-driven and always looking to collaborate on ESP32, Arduino, and smart automation projects.
            </p>

            <div className="pt-3">
              <button 
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-zinc-700 hover:bg-zinc-900 rounded-xl transition-colors"
              >
                <Download size={15} /> Download full CV
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-16 border-t border-zinc-800">
        <div className="max-w-2xl">
          <div className="section-header mb-3">#get in touch</div>
          <p className="text-zinc-400 mb-8 text-lg">
            Freelancer and Electronics Engineer open to collaborations on IoT, Smart Buildings, embedded systems, and automation projects. Feel free to reach out!
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <a href={contactLinks.github} target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-between gap-4 px-6 py-4 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-2xl transition-colors group">
              <div className="flex items-center gap-4">
                <GitBranch className="text-[#a78bfa]" size={22} />
                <div>
                  <div className="font-medium">GitHub</div>
                  <div className="text-sm text-zinc-400">@Ab40D</div>
                </div>
              </div>
              <ArrowRight className="group-hover:translate-x-1 transition" size={18} />
            </a>

            <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-between gap-4 px-6 py-4 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-2xl transition-colors group">
              <div className="flex items-center gap-4">
                <LinkIcon className="text-[#a78bfa]" size={22} />
                <div>
                  <div className="font-medium">LinkedIn</div>
                  <div className="text-sm text-zinc-400">Professional profile</div>
                </div>
              </div>
              <ArrowRight className="group-hover:translate-x-1 transition" size={18} />
            </a>

            <a href={contactLinks.email}
               className="flex items-center justify-between gap-4 px-6 py-4 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-2xl transition-colors group">
              <div className="flex items-center gap-4">
                <Mail className="text-[#a78bfa]" size={22} />
                <div>
                  <div className="font-medium">Email me</div>
                  <div className="text-sm text-zinc-400">abdelkhalekmammeri@gmail.com</div>
                </div>
              </div>
              <ArrowRight className="group-hover:translate-x-1 transition" size={18} />
            </a>

            <button 
              onClick={handleDownloadCV}
              className="flex items-center justify-between gap-4 px-6 py-4 bg-zinc-950 border border-[#a78bfa]/30 hover:bg-zinc-900 hover:border-[#a78bfa]/50 text-left rounded-2xl transition-colors group"
            >
              <div className="flex items-center gap-4">
                <Download className="text-[#a78bfa]" size={22} />
                <div>
                  <div className="font-medium">Download CV</div>
                  <div className="text-sm text-zinc-400">PDF • Latest version</div>
                </div>
              </div>
              <ArrowRight className="group-hover:translate-x-1 transition" size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-y-4 text-sm">
            <div className="flex items-center gap-2 text-zinc-400">
              <div className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center text-[10px] font-bold">MA</div>
              <span>{name}</span>
            </div>

            <div className="text-zinc-500 text-xs md:text-sm">
              © {new Date().getFullYear()} Abdelkhalek Mammeri. All rights reserved.
            </div>

            <div className="flex items-center gap-5 text-zinc-400">
              <a href={contactLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                <GitBranch size={15} /> GitHub
              </a>
              <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                <LinkIcon size={15} /> LinkedIn
              </a>
              <a href={contactLinks.email} className="hover:text-white transition-colors flex items-center gap-1.5">
                <Mail size={15} /> Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;