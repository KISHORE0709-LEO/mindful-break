import { useEffect, useRef } from "react";

const BrainWaveAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawWave = (
      yOffset: number,
      amplitude: number,
      frequency: number,
      speed: number,
      color: string,
      lineWidth: number
    ) => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;

      for (let x = 0; x <= width; x += 2) {
        const y =
          height / 2 +
          yOffset +
          Math.sin((x * frequency) / 100 + time * speed) * amplitude +
          Math.sin((x * frequency * 0.5) / 100 + time * speed * 1.5) * (amplitude * 0.5);

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
    };

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      // Multiple layered waves for EEG effect
      drawWave(0, 30, 2, 0.02, "rgba(45, 212, 191, 0.15)", 2);
      drawWave(-20, 25, 3, 0.025, "rgba(45, 212, 191, 0.25)", 2);
      drawWave(20, 20, 4, 0.03, "rgba(56, 189, 248, 0.3)", 2);
      drawWave(0, 15, 5, 0.035, "rgba(45, 212, 191, 0.5)", 2.5);
      drawWave(-10, 10, 6, 0.04, "rgba(56, 189, 248, 0.6)", 2);

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default BrainWaveAnimation;
