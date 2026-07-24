import { useState, useRef, MouseEvent, ReactNode } from 'react';

interface ThreeDCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string; 
}

export default function ThreeDCard({
  children,
  className = '',
  glowColor = 'rgba(168, 85, 247, 0.15)' 
}: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rX = (mouseY / height - 0.5) * -18; 
    const rY = (mouseX / width - 0.5) * 18;  

    setRotate({ x: rX, y: rY });

   
    const glareX = (mouseX / width) * 100;
    const glareY = (mouseY / height) * 100;
    setGlare({ x: glareX, y: glareY, opacity: 0.4 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl overflow-hidden transition-all duration-200 ease-out border border-slate-800 bg-slate-900/60 backdrop-blur-xl ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: 'preserve-3d',
        boxShadow: rotate.x !== 0 || rotate.y !== 0 
          ? `0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 30px 2px ${glowColor}` 
          : '0 4px 20px -2px rgba(0, 0, 0, 0.4)'
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 180px at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.12) 0%, transparent 80%)`,
          opacity: glare.opacity
        }}
      />

    
      <div 
        className="relative z-10 w-full h-full"
        style={{ transform: 'translateZ(25px)' }}
      >
        {children}
      </div>
    </div>
  );
}
