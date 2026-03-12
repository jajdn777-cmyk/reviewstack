import { useEffect, useRef, memo } from "react";
import { createNoise3D } from "simplex-noise";
import { cn } from "@/lib/utils";

const noise = createNoise3D();

const DEFAULT_WAVE_COLORS = [
  "rgba(253, 164, 175, 0.85)", // red-300   — soft pink
  "rgba(251, 113, 133, 0.75)", // red-400   — warm pink
  "rgba(249, 168, 212, 0.80)", // red-300   — light blush pink
  "rgba(254, 205, 211, 0.65)", // red-200   — pale blush
  "rgba(251, 191, 36,  0.55)", // red-400  — warm gold
];

const NOISE_SCALE = 1 / 900;

interface WavyBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
}

export const WavyBackground = memo(function WavyBackground({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 8,
  speed = "slow",
  waveOpacity = 0.4,
}: WavyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const ntRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const getSpeed = () => (speed === "fast" ? 0.002 : 0.0008);

    const waveColors = colors ?? DEFAULT_WAVE_COLORS;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const drawWave = (n: number) => {
      const nt = (ntRef.current += getSpeed());
      const centerY = h * 0.5;
      for (let i = 0; i < n; i++) {
        const noiseOffset = 0.25 * i;
        ctx.beginPath();
        ctx.lineWidth = waveWidth ?? 45;
        ctx.strokeStyle = waveColors[i % waveColors.length];
        for (let x = 0; x < w; x += 20) {
          const y = noise(x * NOISE_SCALE, noiseOffset, nt) * 120;
          ctx.lineTo(x, y + centerY);
        }
        ctx.stroke();
      }
    };

    const render = () => {
      ctx.fillStyle = backgroundFill ?? "rgba(3, 3, 5, 1)";
      ctx.globalAlpha = waveOpacity;
      ctx.fillRect(0, 0, w, h);
      drawWave(5);
      animationRef.current = requestAnimationFrame(render);
    };

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    render();

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [blur, speed, waveWidth, waveOpacity, backgroundFill, colors]);

  return (
    <div className={cn("relative flex flex-col items-center justify-center", containerClassName)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ filter: `blur(${blur}px)` }}
      />
      {children && (
        <div className={cn("relative z-10 w-full", className)}>
          {children}
        </div>
      )}
    </div>
  );
});
