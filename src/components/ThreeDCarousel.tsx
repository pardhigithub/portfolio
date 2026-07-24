import { motion } from 'motion/react';
import { Project } from '../types';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

interface ThreeDCarouselProps {
  projects: Project[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
}

export default function ThreeDCarousel({
  projects,
  activeIndex,
  onActiveIndexChange
}: ThreeDCarouselProps) {
  const nextProject = () => {
    onActiveIndexChange((activeIndex + 1) % projects.length);
  };

  const prevProject = () => {
    onActiveIndexChange((activeIndex - 1 + projects.length) % projects.length);
  };

  return (
    <div id="projects-carousel" className="relative w-full max-w-5xl mx-auto py-12 px-4 flex flex-col items-center">
      
      <div className="relative w-full h-[380px] md:h-[420px] flex items-center justify-center overflow-visible">
        
        <button
          onClick={prevProject}
          id="carousel-prev"
          className="absolute left-2 md:left-8 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-violet-600 border border-slate-800 hover:border-violet-400 text-white transition-all cursor-pointer shadow-lg hover:shadow-violet-500/20 active:scale-95"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextProject}
          id="carousel-next"
          className="absolute right-2 md:right-8 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-violet-600 border border-slate-800 hover:border-violet-400 text-white transition-all cursor-pointer shadow-lg hover:shadow-violet-500/20 active:scale-95"
          aria-label="Next Project"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="relative w-[280px] sm:w-[360px] md:w-[440px] h-[340px] md:h-[380px] flex items-center justify-center">
          {projects.map((project, i) => {
            let offset = i - activeIndex;
            
            if (offset < -projects.length / 2) offset += projects.length;
            if (offset > projects.length / 2) offset -= projects.length;

            const isActive = offset === 0;
            const isPrev = offset === -1;
            const isNext = offset === 1;
            const isVisible = Math.abs(offset) <= 1;

            if (!isVisible) return null;

            let rotateY = 0;
            let translateX = 0;
            let translateZ = 0;
            let scale = 1;
            let zIndex = 10;
            let opacity = 0;

            if (isActive) {
              rotateY = 0;
              translateX = 0;
              translateZ = 100;
              scale = 1;
              zIndex = 30;
              opacity = 1;
            } else if (isPrev) {
              rotateY = 32;
              translateX = -140; 
              translateZ = -80;
              scale = 0.82;
              zIndex = 20;
              opacity = 0.5;
            } else if (isNext) {
              rotateY = -32;
              translateX = 140; 
              translateZ = -80;
              scale = 0.82;
              zIndex = 20;
              opacity = 0.5;
            }

            return (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                className={`absolute w-full h-full rounded-2xl border bg-slate-900/90 shadow-2xl overflow-hidden cursor-pointer ${
                  isActive ? 'border-violet-500/40 ring-1 ring-violet-500/30' : 'border-slate-800 hover:border-slate-700'
                }`}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                }}
                animate={{
                  transform: `perspective(1000px) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 18
                }}
                onClick={() => {
                  if (!isActive) onActiveIndexChange(i);
                }}
              >
                <div className="relative h-[48%] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-80" />
                  
                  <div className="absolute top-3 left-3 px-3 py-1 bg-violet-600/90 text-white text-[10px] tracking-wider uppercase font-semibold rounded-full border border-violet-400/20 backdrop-blur-md">
                    {project.category}
                  </div>

                  <div className="absolute bottom-3 left-3 text-slate-400 text-xs font-semibold uppercase flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-violet-400" />
                    {project.year}
                  </div>
                </div>

                <div className="p-4 md:p-5 flex flex-col justify-between h-[52%]">
                  <div>
                    <h3 className="text-md md:text-lg font-bold text-slate-100 tracking-tight line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-2 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1 max-w-[70%]">
                      {project.tools.slice(0, 2).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 bg-slate-850 border border-slate-800 text-slate-300 text-[10px] rounded"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    
                    {isActive ? (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-[10px] text-violet-400 bg-violet-950/40 border border-violet-800/50 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium hover:bg-violet-700/40 transition">
    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-ping" />
    Live Demo
  </a>
                    ) : (
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">
                        Preview
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
