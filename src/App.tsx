
import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let angle = 0;

    const render = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.1)";
      ctx.fillRect(0, 0, width, height);

      angle += 0.003;
      const cx = width / 2;
      const cy = height / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      const colors = ["#a78bfa", "#818cf8", "#c084fc", "#f43f5e", "#38bdf8"];
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 1.5;
        const size = 120 + Math.sin(angle * 2 + i) * 40;
        ctx.strokeRect(-size / 2, -size / 2, size, size);
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-[calc(100dvh-72px)] w-full overflow-hidden bg-[#09090b]">
      <div className="absolute top-4 left-4 z-10 sm:top-6 sm:left-6">
        <a href="#" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-black/40 px-3.5 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm text-text-secondary backdrop-blur-md transition-colors hover:border-accent/40 hover:text-text-primary">
          <ArrowLeft size={16} /> Powrót do projektów
        </a>
      </div>

      <div className="pointer-events-none absolute bottom-4 sm:bottom-12 left-1/2 z-10 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 text-center px-4">
        <h1 className="text-xl font-bold text-text-primary sm:text-3xl">
          Geometria Hipnotyczna
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-text-secondary">
          Rotująca kompozycja wielokątów z płynną modulacją skali i barw.
        </p>
      </div>

      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
