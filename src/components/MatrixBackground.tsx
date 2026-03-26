import React, { useEffect, useRef } from 'react';

const MatrixBackground: React.FC<{ opacity?: number }> = ({ opacity = 0.2 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let frameCount = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const characters = "01$#&_<>[]{}/\\|?!"; // More "code-like" characters
    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = new Array(columns).fill(0).map(() => Math.random() * -100);

    const draw = () => {
      // Slower animation: Only update every 2 frames
      frameCount++;
      if (frameCount % 2 === 0) {
        // Semi-transparent black to create trailing effect
        ctx.fillStyle = `rgba(0, 0, 0, 0.1)`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00ff9f"; // Neon green
        ctx.font = `${fontSize}px Share Tech Mono`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#00ff9f";

        for (let i = 0; i < drops.length; i++) {
          const text = characters.charAt(Math.floor(Math.random() * characters.length));
          
          // Draw the character
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          // Reset drop if it hits bottom or randomly
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
            drops[i] = 0;
          }
          
          // Slow speed: increment by 0.5 or 1
          drops[i] += 0.75;
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity }}
    />
  );
};

export default MatrixBackground;
