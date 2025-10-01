import React, { useEffect, useRef } from 'react';

interface FaultyTerminalProps {
  scale?: number;
  gridMul?: [number, number];
  digitSize?: number;
  timeScale?: number;
  scanlineIntensity?: number;
  glitchAmount?: number;
  flickerAmount?: number;
  noiseAmp?: number;
  chromaticAberration?: number;
  dither?: number;
  curvature?: number;
  tint?: string;
  mouseReact?: boolean;
  mouseStrength?: number;
  dpr?: number;
  pageLoadAnimation?: boolean;
  brightness?: number;
}

const FaultyTerminal: React.FC<FaultyTerminalProps> = ({
  scale = 4.0,
  gridMul = [4, 3],
  digitSize = 3.0,
  timeScale = 0.8,
  scanlineIntensity = 1.2,
  glitchAmount = 1,
  flickerAmount = 1.2,
  noiseAmp = 2.0,
  chromaticAberration = 0,
  dither = 0.5,
  curvature = 0,
  tint = '#d97706',
  mouseReact = true,
  mouseStrength = 1.0,
  dpr = 1,
  pageLoadAnimation = true,
  brightness = 2.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    setCanvasSize();

    const gridWidth = Math.floor(window.innerWidth / (scale * gridMul[0]));
    const gridHeight = Math.floor(window.innerHeight / (scale * gridMul[1]));
    const chars = '01';
    let time = 0;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      if (mouseReact) {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', setCanvasSize);

    const animate = () => {
      time += 0.016 * timeScale;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
          ? {
              r: parseInt(result[1], 16),
              g: parseInt(result[2], 16),
              b: parseInt(result[3], 16),
            }
          : { r: 217, g: 119, b: 6 };
      };

      const rgb = hexToRgb(tint);

      for (let y = 0; y < gridHeight; y++) {
        for (let x = 0; x < gridWidth; x++) {
          const noise = Math.random() * noiseAmp;
          const flicker = Math.sin(time * flickerAmount + x * 0.5) * 0.5 + 0.5;
          const scanline = Math.sin(y * scanlineIntensity + time) * 0.3 + 0.7;
          const glitch = Math.random() < glitchAmount * 0.01 ? Math.random() : 1;

          let mouseDist = 1;
          if (mouseReact) {
            const dx = (x * scale * gridMul[0] - mouseX) / window.innerWidth;
            const dy = (y * scale * gridMul[1] - mouseY) / window.innerHeight;
            mouseDist = Math.sqrt(dx * dx + dy * dy);
            mouseDist = 1 - Math.min(mouseDist * mouseStrength, 1);
          }

          const alpha =
            (noise + flicker * scanline * glitch * mouseDist * brightness) / 10;
          const char = chars[Math.floor(Math.random() * chars.length)];

          ctx.font = `${digitSize * scale}px monospace`;
          ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.min(
            alpha,
            0.8
          )})`;

          const posX = x * scale * gridMul[0];
          const posY = y * scale * gridMul[1];

          ctx.fillText(char, posX, posY);
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', setCanvasSize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [
    scale,
    gridMul,
    digitSize,
    timeScale,
    scanlineIntensity,
    glitchAmount,
    flickerAmount,
    noiseAmp,
    tint,
    mouseReact,
    mouseStrength,
    dpr,
    brightness,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default FaultyTerminal;
