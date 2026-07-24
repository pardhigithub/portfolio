import { useEffect, useRef, useState, MouseEvent, TouchEvent } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  tx: number; 
  ty: number; 
  tz: number; 
  color: string;
  size: number;
  alpha: number;
}

interface SkillNode {
  name: string;
  x: number;
  y: number;
  z: number;
  tx?: number;
  ty?: number;
  tz?: number;
  color: string;
}

const SKILL_NAMES = [
  { name: 'ReactJS', color: '#06b6d4' },
  { name: 'NodeJS', color: '#22c55e' },
  { name: 'ExpressJS', color: '#64748b' },
  { name: 'MySQL', color: '#0284c7' },
  { name: 'MongoDB', color: '#16a34a' },
  { name: 'C++', color: '#2563eb' },
  { name: 'REST API', color: '#0d9488' },
  { name: 'Figma', color: '#f43f5e' },
  { name: 'JavaScript', color: '#eab308' },
  { name: 'HTML', color: '#f97316' },
  { name: 'Tailwind CSS', color: '#38bdf8' }
];

interface ThreeDCanvasProps {
  preset?: 'helix' | 'cube' | 'fluid' | 'particle';
  interactiveAccentColor?: string; 
  isBackground?: boolean;
}

export default function ThreeDCanvas({
  preset = 'particle',
  interactiveAccentColor = '#a855f7',
  isBackground = false
}: ThreeDCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 400, height: 400 });
  const [isDragging, setIsDragging] = useState(false);

  const angleXRef = useRef(0.005); 
  const angleYRef = useRef(0.003);
  const curAngleXRef = useRef(0); 
  const curAngleYRef = useRef(0);
  const dragStartMouse = useRef({ x: 0, y: 0 });
  const dragStartAngles = useRef({ x: 0, y: 0 });
  
  const particlesRef = useRef<Particle[]>([]);
  const numParticles = 350;

  const skillsRef = useRef<SkillNode[]>([]);

  useEffect(() => {
    const temp: Particle[] = [];
    for (let i = 0; i < numParticles; i++) {
      
      const r = Math.random() * 120 + 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const px = r * Math.sin(phi) * Math.cos(theta);
      const py = r * Math.sin(phi) * Math.sin(theta);
      const pz = r * Math.cos(phi);

      temp.push({
        x: px,
        y: py,
        z: pz,
        tx: px,
        ty: py,
        tz: pz,
        color: i % 2 === 0 ? '#3b82f6' : '#a855f7',
        size: Math.random() * 2.5 + 1.5,
        alpha: Math.random() * 0.5 + 0.5
      });
    }
    particlesRef.current = temp;

    const tempSkills: SkillNode[] = [];
    const R_skills = 200; 
    const N = SKILL_NAMES.length;
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / N);
      const theta = Math.sqrt(N * Math.PI) * phi;
      
      tempSkills.push({
        name: SKILL_NAMES[i].name,
        color: SKILL_NAMES[i].color,
        x: R_skills * Math.sin(phi) * Math.cos(theta),
        y: R_skills * Math.sin(phi) * Math.sin(theta),
        z: R_skills * Math.cos(phi)
      });
    }
    skillsRef.current = tempSkills;
  }, []);

  useEffect(() => {
    const particles = particlesRef.current;
    if (particles.length === 0) return;

    const R = 130; 

    particles.forEach((p, i) => {
      let tx = 0;
      let ty = 0;
      let tz = 0;
      let color = p.color;

      switch (preset) {
        case 'helix': {
          
          const t = (i / numParticles) * Math.PI * 5; 
          const isStrand2 = i % 2 === 0;
          const phi = t + (isStrand2 ? Math.PI : 0);
          
          tx = R * 0.7 * Math.cos(phi);
          ty = (t - Math.PI * 2.5) * 22; 
          tz = R * 0.7 * Math.sin(phi);
          color = isStrand2 ? '#ec4899' : '#3b82f6'; 
          break;
        }

        case 'cube': {
          
          const side = i % 6; 
          const u = ((i % 15) / 14) * 2 - 1; 
          const v = (Math.floor((i % 225) / 15) / 14) * 2 - 1;

          const size = R * 0.75;
          if (side === 0) { 
            tx = u * size; ty = -size; tz = v * size;
          } else if (side === 1) { 
            tx = u * size; ty = size; tz = v * size;
          } else if (side === 2) { 
            tx = u * size; ty = v * size; tz = size;
          } else if (side === 3) { 
            tx = u * size; ty = v * size; tz = -size;
          } else if (side === 4) { 
            tx = size; ty = u * size; tz = v * size;
          } else { 
            tx = -size; ty = u * size; tz = v * size;
          }
          color = '#10b981'; 
          break;
        }

        case 'fluid': {
          
          const theta = (i / numParticles) * Math.PI * 18; 
          const r = Math.pow(i / numParticles, 0.4) * R * 1.2;
          tx = r * Math.cos(theta);
          ty = Math.sin(r * 0.04) * 35; 
          tz = r * Math.sin(theta);
          color = '#14b8a6'; 
          break;
        }

        case 'particle':
        default: {
          
          const phi = Math.acos(1 - 2 * (i + 0.5) / numParticles);
          const theta = Math.sqrt(numParticles * Math.PI) * phi;
          
          tx = R * Math.sin(phi) * Math.cos(theta);
          ty = R * Math.sin(phi) * Math.sin(theta);
          tz = R * Math.cos(phi);
          color = i % 2 === 0 ? '#a855f7' : '#e11d48';
          break;
        }
      }

      p.tx = tx;
      p.ty = ty;
      p.tz = tz;
      
      if (interactiveAccentColor) {
        p.color = color;
      }
    });

    const skills = skillsRef.current || [];
    const N = skills.length;
    skills.forEach((s, i) => {
      let tx = 0;
      let ty = 0;
      let tz = 0;

      switch (preset) {
        case 'cube': {
          
          const size = R * 1.15;
          const cubeCoords = [
            { x: -size, y: -size, z: -size },
            { x: size, y: -size, z: -size }, 
            { x: -size, y: size, z: -size }, 
            { x: size, y: size, z: -size },
            { x: -size, y: -size, z: size }, 
            { x: size, y: -size, z: size },  
            { x: -size, y: size, z: size }, 
            { x: size, y: size, z: size }, 
            { x: 0, y: -size, z: 0 },         
            { x: 0, y: size, z: 0 },          
            { x: 0, y: 0, z: size }           
          ];
          const coord = cubeCoords[i % cubeCoords.length];
          tx = coord.x;
          ty = coord.y;
          tz = coord.z;
          break;
        }

        case 'helix': {
         
          const t = (i / N) * Math.PI * 4;
          tx = R * 1.25 * Math.cos(t);
          ty = (t - Math.PI * 2) * 35;
          tz = R * 1.25 * Math.sin(t);
          break;
        }

        case 'fluid': {
          
          const theta = (i / N) * Math.PI * 2;
          tx = R * 1.4 * Math.cos(theta);
          ty = Math.sin(theta * 3) * 20;
          tz = R * 1.4 * Math.sin(theta);
          break;
        }

        case 'particle':
        default: {
          
          const phi = Math.acos(1 - 2 * (i + 0.5) / N);
          const theta = Math.sqrt(N * Math.PI) * phi;
          tx = R * 1.5 * Math.sin(phi) * Math.cos(theta);
          ty = R * 1.5 * Math.sin(phi) * Math.sin(theta);
          tz = R * 1.5 * Math.cos(phi);
          break;
        }
      }

      s.tx = tx;
      s.ty = ty;
      s.tz = tz;
    });
  }, [preset, interactiveAccentColor]);

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({
          width: Math.max(width, 300),
          height: Math.max(height, 300)
        });
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!isBackground) return;

    const handleGlobalMouseMove = (e: globalThis.MouseEvent) => {
      
      const mx = e.clientX - window.innerWidth / 2;
      const my = e.clientY - window.innerHeight / 2;

      angleYRef.current = mx * 0.000015;
      angleXRef.current = my * 0.000015;
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [isBackground]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
     
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2;
      const focalLength = 300; 
      if (!isDragging) {
        curAngleXRef.current += angleXRef.current;
        curAngleYRef.current += angleYRef.current;
        
        angleXRef.current += (0.003 - angleXRef.current) * 0.05;
        angleYRef.current += (0.002 - angleYRef.current) * 0.05;
      }

      const cosX = Math.cos(curAngleXRef.current);
      const sinX = Math.sin(curAngleXRef.current);
      const cosY = Math.cos(curAngleYRef.current);
      const sinY = Math.sin(curAngleYRef.current);

      const particles = particlesRef.current;
      particles.forEach((p) => {
        p.x += (p.tx - p.x) * 0.08;
        p.y += (p.ty - p.y) * 0.08;
        p.z += (p.tz - p.z) * 0.08;
      });

      const skills = skillsRef.current || [];
      skills.forEach((s) => {
        if (s.tx !== undefined && s.ty !== undefined && s.tz !== undefined) {
          s.x += (s.tx - s.x) * 0.08;
          s.y += (s.ty - s.y) * 0.08;
          s.z += (s.tz - s.z) * 0.08;
        }
      });

      const projected = particles.map((p, idx) => {
        
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        const scale = focalLength / (focalLength + z2);
        const projX = x1 * scale + cx;
        const projY = y2 * scale + cy;

        return {
          projX,
          projY,
          depth: z2,
          scale,
          color: p.color,
          size: p.size * scale,
          origIdx: idx
        };
      });

      projected.sort((a, b) => b.depth - a.depth);

      const projectedSkills = (skillsRef.current || []).map((s) => {
        
        let x1 = s.x * cosY - s.z * sinY;
        let z1 = s.z * cosY + s.x * sinY;

        let y2 = s.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + s.y * sinX;

        const scale = focalLength / (focalLength + z2);
        const projX = x1 * scale + cx;
        const projY = y2 * scale + cy;

        return {
          projX,
          projY,
          depth: z2,
          scale,
          color: s.color,
          size: 0,
          origIdx: -1,
          isSkill: true,
          name: s.name
        };
      });

      if (preset === 'cube') {
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.06)';
        ctx.lineWidth = 0.5;
      
        for (let i = 0; i < projected.length; i += 8) {
          const p1 = projected[i];
          for (let j = i + 1; j < Math.min(i + 8, projected.length); j++) {
            const p2 = projected[j];
            
            const orig1 = particles[p1.origIdx];
            const orig2 = particles[p2.origIdx];
            const dx = orig1.x - orig2.x;
            const dy = orig1.y - orig2.y;
            const dz = orig1.z - orig2.z;
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (dist < 80) {
              ctx.beginPath();
              ctx.moveTo(p1.projX, p1.projY);
              ctx.lineTo(p2.projX, p2.projY);
              ctx.stroke();
            }
          }
        }
      } else if (preset === 'helix') {
        
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)';
        ctx.lineWidth = 0.6;
        for (let i = 0; i < projected.length; i++) {
          const p1 = projected[i];
          const idx1 = p1.origIdx;
          
          const idx2 = idx1 + (idx1 % 2 === 0 ? 1 : -1);
          if (idx2 >= 0 && idx2 < projected.length) {
            const p2 = projected.find(p => p.origIdx === idx2);
            if (p2) {
              ctx.beginPath();
              ctx.moveTo(p1.projX, p1.projY);
              ctx.lineTo(p2.projX, p2.projY);
              ctx.stroke();
            }
          }
        }
      } else if (preset === 'fluid') {
        ctx.strokeStyle = 'rgba(20, 184, 166, 0.04)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (let i = 0; i < projected.length; i += 12) {
          const p = projected[i];
          if (i === 0) ctx.moveTo(p.projX, p.projY);
          else ctx.lineTo(p.projX, p.projY);
        }
        ctx.stroke();
      }

      const drawList = [
        ...projected.map(p => ({ ...p, isSkill: false, name: '' })),
        ...projectedSkills
      ];
      drawList.sort((a, b) => b.depth - a.depth);

      drawList.forEach((item) => {
        if (item.isSkill) {
          
          let baseAlpha = 0.15; // 
          
          if (item.depth < -100) {
            
            baseAlpha *= Math.max(0, (item.depth + 180) / 80);
          } else {
            
            const normalizedDepth = (item.depth + 100) / 320; 
            baseAlpha *= Math.max(0.04, Math.min(1, 1 - normalizedDepth));
          }

          ctx.save();
          ctx.globalAlpha = baseAlpha;
          ctx.fillStyle = item.color;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
         
          const fontSize = Math.max(8, Math.min(11, 10 * item.scale));
          ctx.font = `bold ${fontSize}px monospace`;

         
          ctx.beginPath();
          ctx.arc(item.projX, item.projY - 7, 1.5 * item.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillText(item.name.toUpperCase(), item.projX, item.projY + 4);
          ctx.restore();
        } else {
          const p = item;
          const normalizedDepth = (p.depth + 130) / 260; 
          const alpha = Math.max(0.12, Math.min(0.9, 1 - normalizedDepth));

          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;

          ctx.beginPath();
          ctx.arc(p.projX, p.projY, Math.max(0.4, p.size), 0, Math.PI * 2);
          ctx.fill();

         
          if (p.depth < -40 && p.size > 2.2) {
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = alpha * 0.35;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.arc(p.projX, p.projY, p.size * 2.5, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      });

      ctx.globalAlpha = 1.0; // Reset
      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [dimensions, isDragging, preset]);

 
  const handlePointerDown = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    dragStartMouse.current = { x: clientX, y: clientY };
    dragStartAngles.current = { x: curAngleXRef.current, y: curAngleYRef.current };
  };

  const handlePointerMove = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    if (!isDragging) {
     
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        const mx = clientX - rect.left - rect.width / 2;
        const my = clientY - rect.top - rect.height / 2;
       
        angleYRef.current = mx * 0.00003;
        angleXRef.current = my * 0.00003;
      }
      return;
    }

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const dx = clientX - dragStartMouse.current.x;
    const dy = clientY - dragStartMouse.current.y;

    curAngleYRef.current = dragStartAngles.current.y + dx * 0.008;
    curAngleXRef.current = dragStartAngles.current.x + dy * 0.008;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div 
      ref={containerRef} 
      className={`relative w-full h-full flex items-center justify-center select-none ${
        isBackground ? 'pointer-events-none min-h-0' : 'cursor-grab active:cursor-grabbing min-h-[300px]'
      }`}
    >
      
      {!isBackground && (
        <div 
          className="absolute w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-30 transition-colors duration-1000"
          style={{
            background: `radial-gradient(circle, ${preset === 'helix' ? '#ec4899' : preset === 'cube' ? '#10b981' : preset === 'fluid' ? '#14b8a6' : '#a855f7'} 0%, transparent 70%)`
          }}
        />
      )}
      
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        onMouseDown={isBackground ? undefined : handlePointerDown}
        onMouseMove={isBackground ? undefined : handlePointerMove}
        onMouseUp={isBackground ? undefined : handlePointerUp}
        onMouseLeave={isBackground ? undefined : handlePointerUp}
        onTouchStart={isBackground ? undefined : handlePointerDown}
        onTouchMove={isBackground ? undefined : handlePointerMove}
        onTouchEnd={isBackground ? undefined : handlePointerUp}
        className="block relative z-10"
      />


    </div>
  );
}
