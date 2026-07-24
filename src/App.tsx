import { useState, useEffect, useRef, FormEvent, ChangeEvent, MouseEvent, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  User, 
  GraduationCap, 
  Mail, 
  ExternalLink, 
  FileText, 
  CheckCircle, 
  Send, 
  Github, 
  Linkedin, 
  Cpu, 
  Briefcase,
  Layers,
  ChevronRight,
  Info,
  MousePointerClick
} from 'lucide-react';

import { PERSONAL_BIO, PROJECTS, SKILLS, EDUCATIONS, TESTIMONIALS } from './data';
import ThreeDCanvas from './components/ThreeDCanvas';
import ThreeDCard from './components/ThreeDCard';
import ThreeDCarousel from './components/ThreeDCarousel';

const CIRCLE_SKILLS = [
  { name: 'ReactJS', color: '#06b6d4', category: 'Frontend', level: 95, desc: 'Component orchestration, virtual DOM reconciliation, custom hooks, and state context schemas.' },
  { name: 'NodeJS', color: '#22c55e', category: 'Backend', level: 89, desc: 'Highly optimized V8 server runtimes, raw stream buffering, multi-threading clusters, and secure socket events.' },
  { name: 'ExpressJS', color: '#64748b', category: 'Backend', level: 91, desc: 'REST API path design, modular route controllers, validation, and dynamic error middlewares.' },
  { name: 'MySQL', color: '#0284c7', category: 'Database', level: 86, desc: 'Relational data structures, query profiling, transactional isolation, indexing algorithms, and complex table joins.' },
  { name: 'MongoDB', color: '#16a34a', category: 'Database', level: 85, desc: 'Flexible JSON collection schemas, robust aggregation frameworks, geospatial queries, and custom indices.' },
  { name: 'C++', color: '#2563eb', category: 'Language', level: 82, desc: 'Low-level performance optimization, compiler constraints, custom memory pools, and standard library algorithms.' },
  { name: 'REST API', color: '#0d9488', category: 'Architecture', level: 93, desc: 'Stateless resource controllers, robust status code protocols, structural query schemas, and security pipelines.' },
  { name: 'API', color: '#a855f7', category: 'Architecture', level: 92, desc: 'High-throughput system gateways, multi-service synchronous channels, and robust data serialization interfaces.' },
  { name: 'Canva', color: '#ec4899', category: 'Design', level: 87, desc: 'Rapid marketing presentation designs, multi-media visual assets, and high-impact graphic assets.' },
  { name: 'Figma', color: '#f43f5e', category: 'Design', level: 94, desc: 'Pixel-perfect wireframes, shared UI design systems, auto-layout paradigms, and interactive motion prototypes.' },
  { name: 'Exal', color: '#15803d', category: 'Analytics', level: 88, desc: 'Advanced math logic functions, financial forecasts, custom calculation sheets, and automation scripts.' },
  { name: 'JavaScript', color: '#eab308', category: 'Language', level: 95, desc: 'ES6+ lexical scopes, asynchronous execution loops, higher-order function paradigms, and direct DOM structures.' },
  { name: 'HTML', color: '#f97316', category: 'Structure', level: 96, desc: 'Standard semantic tags, document object trees, custom high-performance canvas wrappers, and asset parsing.' },
  { name: 'Tailwind CSS', color: '#38bdf8', category: 'Styling', level: 96, desc: 'Utility-first CSS grids, dynamic dark/light selectors, responsive transitions, and layout sheets.' }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [canvasPreset, setCanvasPreset] = useState<'helix' | 'cube' | 'fluid' | 'particle'>('particle');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('All');
  
  const [circleRotation, setCircleRotation] = useState({ x: -10, y: 0 });
  const [circleAutoSpin, setCircleAutoSpin] = useState(true);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const [ringRadius, setRingRadius] = useState(260);

  const isDraggingCircle = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const startRotation = useRef({ x: -10, y: 0 });
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedMessages, setSubmittedMessages] = useState<any[]>([]);

  const sections = [
    { id: 'home', label: 'Home', icon: Briefcase },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: Layers },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  useEffect(() => {
    const selectedProject = PROJECTS[activeProjectIndex];
    if (selectedProject) {
      setCanvasPreset(selectedProject.interactivePreset);
    }
  }, [activeProjectIndex]);

  useEffect(() => {
    const handleResize = () => {
      setRingRadius(window.innerWidth < 640 ? 170 : window.innerWidth < 1024 ? 220 : 275);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isDraggingCircle.current || !circleAutoSpin) return;
    const interval = setInterval(() => {
      setCircleRotation(prev => ({
        x: prev.x,
        y: (prev.y + 0.2) % 360
      }));
    }, 16);
    return () => clearInterval(interval);
  }, [circleAutoSpin]);

  const handleCircleMouseDown = (e: MouseEvent) => {
    isDraggingCircle.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    startRotation.current = { x: circleRotation.x, y: circleRotation.y };
  };

  const handleCircleMouseMove = (e: MouseEvent) => {
    if (!isDraggingCircle.current) return;
    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;
    
    const nextX = Math.max(-40, Math.min(40, startRotation.current.x - dy * 0.35));
    const nextY = startRotation.current.y + dx * 0.35;

    setCircleRotation({
      x: nextX,
      y: nextY
    });
  };

  const handleCircleMouseUp = () => {
    isDraggingCircle.current = false;
  };

  const handleCircleTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 1) {
      isDraggingCircle.current = true;
      dragStartPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      startRotation.current = { x: circleRotation.x, y: circleRotation.y };
    }
  };

  const handleCircleTouchMove = (e: TouchEvent) => {
    if (!isDraggingCircle.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStartPos.current.x;
    const dy = e.touches[0].clientY - dragStartPos.current.y;

    const nextX = Math.max(-40, Math.min(40, startRotation.current.x - dy * 0.35));
    const nextY = startRotation.current.y + dx * 0.35;

    setCircleRotation({
      x: nextX,
      y: nextY
    });
  };

  const selectSkill = (idx: number) => {
    setCircleAutoSpin(false);
    setActiveSkillIndex(idx);
    
    const angle = (idx * 360) / CIRCLE_SKILLS.length;
    setCircleRotation(prev => ({
      x: -10,
      y: -angle
    }));
  };

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_messages');
    if (saved) {
      try {
        setSubmittedMessages(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newMessage = {
        ...formData,
        id: Date.now().toString(),
        timestamp: new Date().toLocaleDateString()
      };

      const updated = [...submittedMessages, newMessage];
      setSubmittedMessages(updated);
      localStorage.setItem('portfolio_messages', JSON.stringify(updated));

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setCanvasPreset('cube');

      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    }, 1500);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <>
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-300 antialiased overflow-x-hidden">
      
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.15] overflow-hidden">
        <ThreeDCanvas preset={canvasPreset} isBackground={true} />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />

      <header className="fixed top-0 inset-x-0 z-50 bg-slate-950/60 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/10">
              <Sparkles className="w-5 h-5" />
              <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-violet-400 rounded-full" />
            </div>
            <span className="text-sm font-extrabold tracking-widest text-white uppercase bg-clip-text">
              Anjali<span className="text-violet-400 font-medium font-mono text-xs">.Portfolio</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/40 p-1 border border-slate-800/80 rounded-full">
            {sections.map((sec) => {
              const Icon = sec.icon;
              const isSelected = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  id={`nav-link-${sec.id}`}
                  onClick={() => scrollToSection(sec.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-500/10' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {sec.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-900/80 border border-slate-800 rounded-lg p-0.5">
              {(['particle', 'helix', 'cube', 'fluid'] as const).map((preset) => (
                <button
                  key={preset}
                  onClick={() => {
                    setCanvasPreset(preset);
                    const matchedProj = PROJECTS.findIndex(p => p.interactivePreset === preset);
                    if (matchedProj !== -1) setActiveProjectIndex(matchedProj);
                  }}
                  id={`preset-btn-${preset}`}
                  className={`p-1.5 rounded text-[10px] uppercase font-mono font-bold tracking-tight transition-all cursor-pointer ${
                    canvasPreset === preset 
                      ? 'bg-violet-950 text-violet-300 border border-violet-800/40 font-extrabold shadow' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                  title={`Morph 3D Particle system to ${preset}`}
                >
                  {preset.substring(0, 3)}
                </button>
              ))}
            </div>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-16">
        
        <section 
          id="home" 
          className="min-h-[calc(100vh-20rem)] flex flex-col lg:flex-row items-center justify-center gap-12 py-12 border-b border-slate-900 relative"
        >
          <div className="absolute top-1/4 -left-12 w-72 h-72 bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="flex-1 space-y-6 text-center lg:text-left z-10 max-w-xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-100 tracking-tight leading-[1.1]">
              Building Modern Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-teal-400">Experiences</span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
              Hi, I'm <strong className="text-slate-200">Anjali Pardhi</strong>, a Full Stack Developer passionate about creating responsive and user-friendly web applications using React, Node.js, Express, and MySQL.
            </p>
          </div>

          <div className="hidden lg:flex flex-1 w-full max-w-[480px] lg:max-w-none h-[420px] lg:h-[500px] flex-col justify-center relative bg-slate-900/20 border border-slate-900/60 rounded-3xl p-4 overflow-hidden shadow-inner">
            <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-slate-950/80 border border-slate-850 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400">
              <MousePointerClick className="w-3.5 h-3.5 text-violet-400" />
              Drag to rotate camera
            </div>

            {/* <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
              <Info className="w-3.5 h-3.5" />
              Interactive Node Grid
            </div> */}

            <ThreeDCanvas preset={canvasPreset} />


          </div>
        </section>

      

        <section 
          id="about" 
          className="py-20 border-b border-slate-900 relative"
        >
          <div className="absolute bottom-1/4 -right-12 w-72 h-72 bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-violet-400 font-bold font-mono">01 / About me</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mt-1">
              Full Stack Developer
            </h2>
            <div className="h-1 w-12 bg-violet-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="w-full max-w-[280px] md:max-w-[320px] aspect-square flex-shrink-0">
              <ThreeDCard glowColor="rgba(168, 85, 247, 0.25)" className="p-3 h-full">
                <div className="relative w-full h-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <img
                    src={PERSONAL_BIO.photo}
                    alt={PERSONAL_BIO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover select-none"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 text-center">
                    <h3 className="text-sm font-bold text-slate-200 mt-0.5">{PERSONAL_BIO.name}</h3>
                  </div>
                </div>
              </ThreeDCard>
            </div>

            <div className="flex-1 space-y-6 text-slate-300">
              <h3 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400" />
                Who I Am & What I Drive
              </h3>
              
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {PERSONAL_BIO.about}
              </p>



              {/* <div className="flex flex-wrap gap-3 pt-2">
                <a 
                  href="mailto:anjalipardhi84@gmail.com"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-white rounded-xl transition-all flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-violet-400" />
                  Email Developer
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-4 py-2 bg-violet-950/40 hover:bg-violet-900/40 border border-violet-800/50 hover:border-violet-700 text-xs font-semibold text-violet-300 rounded-xl transition-all flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Book Consultation
                </button>
              </div> */}
            </div>
          </div>
        </section>



        <section 
          id="skills" 
          className="py-20 border-b border-slate-900 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.03),transparent_70%)] pointer-events-none" />

          <div className="text-center max-w-xl mx-auto mb-12 relative z-10">
            <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-mono">02 / Technical Stack</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mt-1">
              My Development Stack
            </h2>
            <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4 rounded-full" />
            {/* <p className="text-xs text-slate-400 mt-3 font-mono">
              Drag to spin the system manually • Click names to inspect active modules
            </p> */}
          </div>

          <div className="flex flex-col items-center justify-center gap-10 max-w-6xl mx-auto px-4 relative z-10">

            
            <div className="w-full lg:w-[500px] flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[420px] h-[340px] sm:h-[420px] flex items-center justify-center border border-slate-900/60 bg-slate-950/20 rounded-3xl overflow-visible shadow-2xl">
                
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1322_1px,transparent_1px),linear-gradient(to_bottom,#0c1322_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
                
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-800 rounded-tl" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-800 rounded-tr" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-800 rounded-bl" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-800 rounded-br" />

                

                <div 
                  className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
                  style={{ perspective: '1000px' }}
                  onMouseDown={handleCircleMouseDown}
                  onMouseMove={handleCircleMouseMove}
                  onMouseUp={handleCircleMouseUp}
                  onMouseLeave={handleCircleMouseUp}
                  onTouchStart={handleCircleTouchStart}
                  onTouchMove={handleCircleTouchMove}
                  onTouchEnd={handleCircleMouseUp}
                >
                  <div 
                    className="w-full h-full relative flex items-center justify-center"
                    style={{
                      transform: 'none',
                    }}
                  >
                    <svg 
                      className="absolute w-[500px] h-[500px] pointer-events-none"
                      viewBox="-250 -250 500 500"
                    >
                      <path 
                        d={(() => {
                          const points = [];
                          const numPoints = 120;
                          const baseRadius = ringRadius * 0.7;
                          const zigzagCycles = 8;
                          const zigzagAmplitude = 35;
                          
                          for (let i = 0; i <= numPoints; i++) {
                            const angle = (i * 360) / numPoints;
                            const thetaRad = -angle * Math.PI / 180;
                            const zigzagValue = Math.sin(angle * zigzagCycles * Math.PI / 180);
                            const currentRadius = baseRadius + (zigzagValue * zigzagAmplitude);
                            
                            const x = Math.cos(thetaRad) * currentRadius;
                            const y = Math.sin(thetaRad) * currentRadius;
                            points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                          }
                          return points.join(' ') + ' Z';
                        })()}
                        fill="none"
                        stroke="rgba(6, 182, 212, 0.15)"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    {CIRCLE_SKILLS.map((skill, idx) => {
                      const baseAngle = (idx * 360) / CIRCLE_SKILLS.length;
                      const theta = baseAngle + circleRotation.y;
                      const thetaRad = -theta * Math.PI / 180;
                      
                      const zigzagCycles = 8;
                      const zigzagValue = Math.sin(theta * zigzagCycles * Math.PI / 180);
                      const zigzagAmplitude = 35;
                      
                      const currentRadius = (ringRadius * 0.7) + (zigzagValue * zigzagAmplitude);
                      const x = Math.cos(thetaRad) * currentRadius;
                      const y = Math.sin(thetaRad) * currentRadius;
                      
                      const isSelected = idx === activeSkillIndex;
                      
                      return (
                        <div
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            selectSkill(idx);
                          }}
                          className={`absolute px-4 py-2 rounded-xl border flex items-center gap-2 font-mono font-bold text-xs select-none transition-all duration-300 ${
                            isSelected 
                              ? 'bg-slate-950 text-white border-slate-400' 
                              : 'bg-slate-900/90 text-slate-300 border-slate-800/60 hover:border-slate-600'
                          }`}
                          style={{
                            transform: `translate3d(${x}px, ${y}px, 0px)`,
                            borderColor: isSelected ? skill.color : `${skill.color}30`,
                            boxShadow: isSelected 
                              ? `0 0 20px ${skill.color}30, inset 0 0 10px ${skill.color}15`
                              : `0 0 10px ${skill.color}05`,
                          }}
                        >
                          <span 
                            className="w-1.5 h-1.5 rounded-full" 
                            style={{ 
                              backgroundColor: skill.color,
                              boxShadow: `0 0 8px ${skill.color}`
                            }} 
                          />
                          {skill.name}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>



        <section 
          id="projects" 
          className="py-20 border-b border-slate-900 relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[160px] pointer-events-none" />

          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold font-mono">03 / Projects work</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mt-1">
              Featured Projects
            </h2>
            <div className="h-1 w-12 bg-indigo-500 mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 text-xs mt-3 leading-relaxed">
              Use the arrows or swipe to explore my projects. Each project demonstrates my skills in frontend, backend, and database development.
            </p>
          </div>

          <ThreeDCarousel 
            projects={PROJECTS} 
            activeIndex={activeProjectIndex} 
            onActiveIndexChange={setActiveProjectIndex}
          />
        </section>

        
        <section 
          id="education" 
          className="py-20 border-b border-slate-900"
        >
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-teal-400 font-bold font-mono">04 / Education & Learning</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mt-1">
              Educational Foundations
            </h2>
            <div className="h-1 w-12 bg-teal-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative max-w-3xl mx-auto pl-6 md:pl-10 space-y-12 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
            {EDUCATIONS.map((edu, idx) => (
              <div key={edu.id} className="relative group">
                
                
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-500 flex items-center justify-center transition-all duration-300 group-hover:scale-125 shadow-lg group-hover:shadow-teal-500/20" />
                
                <span className="inline-block px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-teal-400 font-mono text-[10px] uppercase font-bold rounded-md mb-2">
                  {edu.period}
                </span>

                <h3 className="text-lg font-extrabold text-slate-100 tracking-tight">
                  {edu.degree}
                </h3>
                
                <div className="text-xs font-semibold text-slate-400 mt-0.5 flex items-center gap-1.5">
                  <span>{edu.institution}</span>
                  {edu.grade && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span className="text-teal-400/90 font-mono">{edu.grade}</span>
                    </>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 text-xs text-slate-400 max-w-2xl leading-relaxed">
                  {edu.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

       
        <section 
          id="contact" 
          className="py-25 relative"
        >
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/5 rounded-full blur-[140px] pointer-events-none" />

          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-violet-400 font-bold font-mono">05 / Let's Connect</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mt-1">
              Let's Work Together
            </h2>
            <div className="h-1 w-12 bg-violet-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
            
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">



              <div className="pt-4 flex items-center gap-4">
                <a 
                  href="https://github.com/pardhigithub" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  aria-label="GitHub Developer Page"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/anjali-pardhi/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

            </div>

            <div className="lg:col-span-7">
              <ThreeDCard glowColor="rgba(168, 85, 247, 0.15)" className="p-6 md:p-8">
                
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="contact-form"
                      onSubmit={handleContactSubmit}
                      className="space-y-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="name" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Your Name</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Anjali"
                            className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 focus:border-violet-500 rounded-lg text-xs transition-colors outline-none text-slate-200"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="email" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Email Address</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="abc@example.com"
                            className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 focus:border-violet-500 rounded-lg text-xs transition-colors outline-none text-slate-200"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="subject" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Topic / Subject</label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder=""
                          className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 focus:border-violet-500 rounded-lg text-xs transition-colors outline-none text-slate-200"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Discription</label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder=""
                          className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 focus:border-violet-500 rounded-lg text-xs transition-colors outline-none resize-none text-slate-200 leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-850 text-white font-bold rounded-xl transition-all shadow-md shadow-violet-500/10 flex items-center justify-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            submit...
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            submit
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-card"
                      className="text-center py-8 space-y-4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="text-base font-extrabold text-slate-100">
                          Transmission Established!
                        </h3>
                        <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                          Your proposal packet was committed to our pipeline registry. Alex will follow up via email within 24 hours.
                        </p>
                      </div>

                      <div className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl max-w-sm mx-auto text-left space-y-1 text-[11px] font-mono text-slate-500">
                        <span className="font-bold text-violet-400 block uppercase tracking-widest text-[9px] mb-1">Packet Logged:</span>
                        <div><span className="text-slate-400 font-semibold">Name:</span> {submittedMessages[submittedMessages.length - 1]?.name}</div>
                        <div><span className="text-slate-400 font-semibold">Email:</span> {submittedMessages[submittedMessages.length - 1]?.email}</div>
                        <div><span className="text-slate-400 font-semibold">Stamp:</span> {submittedMessages[submittedMessages.length - 1]?.timestamp}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </ThreeDCard>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-sm font-extrabold tracking-widest text-white uppercase">
              Anjali <span className="text-violet-400 font-mono text-xs">.Studio</span>
            </span>
            <p className="text-[11px] text-slate-500 font-mono">
              © {new Date().getFullYear()} Anjali Pardhi. Built with React, Tailwind, and custom 3D projection shaders.
            </p>
          </div>
          
          <div className="flex gap-6 text-[11px] font-mono uppercase tracking-widest text-slate-500 font-bold">
            <button onClick={() => scrollToSection('home')} className="hover:text-violet-400 transition-colors cursor-pointer">Back to Top</button>
            <span>•</span>
            <button onClick={() => scrollToSection('projects')} className="hover:text-violet-400 transition-colors cursor-pointer">Projects</button>
            <span>•</span>
            <button onClick={() => scrollToSection('contact')} className="hover:text-violet-400 transition-colors cursor-pointer">Hire Me</button>
          </div>
        </div>
      </footer>

    </div>
    </>
  );
}
