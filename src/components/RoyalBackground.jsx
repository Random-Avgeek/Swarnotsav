import React, { useEffect, useRef } from 'react';

/**
 * RoyalBackground Component
 * - Deep obsidian-to-charcoal backdrop (#050505 to #140F07)
 * - Ambient radial gold glows
 * - 60fps lightweight canvas sparkles / golden dust
 * - Translucent golden SVG silk ribbons weaving gently behind sections
 */
export const RoyalBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive particle count (fewer on mobile for 60fps guarantee)
    const particleCount = window.innerWidth < 768 ? 28 : 50;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      speedY: -(Math.random() * 0.35 + 0.1),
      speedX: (Math.random() - 0.5) * 0.2,
      pulse: Math.random() * 0.02 + 0.01,
      maxAlpha: Math.random() * 0.5 + 0.35,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const render = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y += p.speedY;
          p.x += p.speedX;
          p.alpha += p.pulse;

          if (p.alpha > p.maxAlpha || p.alpha < 0.1) {
            p.pulse = -p.pulse;
          }

          // Wrap around edges
          if (p.y < 0) {
            p.y = height + 5;
            p.x = Math.random() * width;
          }
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(252, 246, 186, ${Math.max(0, p.alpha)})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Obsidian to Charcoal Gradient Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0D0A06] to-[#140F07]" />

      {/* Ambient Radial Gold Glows */}
      <div 
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[650px] rounded-full blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(186,140,40,0.1) 50%, transparent 80%)'
        }}
      />
      <div 
        className="absolute top-[35%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(191,149,63,0.3) 0%, transparent 70%)'
        }}
      />
      <div 
        className="absolute top-[65%] -right-[10%] w-[650px] h-[650px] rounded-full blur-[150px] opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(252,246,186,0.2) 0%, transparent 70%)'
        }}
      />
      <div 
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[140px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(170,119,28,0.35) 0%, transparent 75%)'
        }}
      />

      {/* Flowing Translucent Golden SVG Silk Ribbons */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-20 mix-blend-screen"
        preserveAspectRatio="none" 
        viewBox="0 0 1440 900" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BF953F" stopOpacity="0.05" />
            <stop offset="30%" stopColor="#FCF6BA" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#B38728" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#AA771C" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="ribbonGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#AA771C" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#FCF6BA" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#BF953F" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Ribbon Wave 1 */}
        <path
          d="M-100,200 C300,50 600,400 1100,180 C1350,70 1500,320 1600,280 L1600,420 C1350,480 1100,310 700,520 C300,700 0,400 -100,450 Z"
          fill="url(#ribbonGrad1)"
          className="animate-ribbon-1"
        />

        {/* Ribbon Wave 2 */}
        <path
          d="M-50,650 C250,500 550,820 950,680 C1250,570 1450,720 1550,700 L1550,850 C1350,890 1050,760 650,920 C350,1050 50,850 -50,880 Z"
          fill="url(#ribbonGrad2)"
          className="animate-ribbon-2"
        />
      </svg>

      {/* Golden Dust Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Subtle Ornate Royal Vignette Border */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.85)]" />
    </div>
  );
};
