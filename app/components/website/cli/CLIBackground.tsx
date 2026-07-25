"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const STAR_COUNT = 14;
const EMBER_COUNT = 16;

// Fixed pseudo-random stars so they don't reshuffle on re-render
function generateStars() {
  const stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    const seed = i * 91.7;
    const rand = (n) => {
      const s = Math.sin(seed + n * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };
    stars.push({
      x: rand(1) * 96 + 2,
      y: rand(2) * 55 + 4,
      size: rand(3) * 1.6 + 1,
      delay: rand(4) * 2.5,
      duration: rand(5) * 1.5 + 2,
    });
  }
  return stars;
}

function hashRandom(seed) {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export default function CLIHeroBackground() {
  const canvasRef = useRef(null);
  const starsRef = useRef(generateStars());

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let columns = [];
    let embers = [];

    const ridgeY = (x, w, h, t) => {
      const nx = x / w;
      const base = h * 0.8;
      const leftMound = Math.sin(nx * Math.PI * 1.15 + 0.25) * h * 0.11;
      const rightMound = Math.pow(Math.max(0, nx - 0.55), 1.4) * h * 0.9;
      const wave =
        Math.sin(nx * Math.PI * 6 - t * 0.0009) * h * 0.02 +
        Math.sin(nx * Math.PI * 3 + t * 0.0006 + 1.5) * h * 0.015;
      const drift = Math.sin(t * 0.00015 + nx * 4) * h * 0.003;
      return base - leftMound - rightMound + wave + drift;
    };

    // Build the static particle field once per resize. Each particle carries
    // a precomputed alpha/size — no per-frame randomness for the bulk field.
    // A small "ember" subset is flagged separately so only ~1-2% of particles
    // ever get a per-frame trig call, keeping the hot loop cheap.
    const buildColumns = () => {
      const cols = [];
      const step = 3;
      const rows = 34;
      const depth = height * 0.5;
      const emberPool = [];
      for (let x = 0; x <= width; x += step) {
        const seedBase = x * 0.271;
        const particles = [];
        for (let i = 0; i < rows; i++) {
          const f = i / rows;
          const jitter = (hashRandom(seedBase + i * 7.31) - 0.5) * step * 1.8;
          const yOffset =
            Math.pow(f, 1.6) * depth +
            (hashRandom(seedBase + i * 3.71) - 0.5) * 5;
          const alpha = Math.pow(1 - f, 2.4);
          const size =
            0.6 + (1 - f) * 1.2 + hashRandom(seedBase + i * 5.13) * 0.5;
          const flicker = hashRandom(seedBase + i * 9.7);
          const isEmber = flicker > 0.985;
          const particle = {
            xJitter: jitter,
            yOffset,
            alpha,
            size,
            isEmber,
            phase: flicker * 10,
          };
          particles.push(particle);
          if (isEmber) emberPool.push({ x, particle });
        }
        cols.push({ x, particles });
      }
      columns = cols;

      // Floating sparks that drift upward off the ridge and loop — a small,
      // fixed-count array (cheap) rather than animating the whole field.
      embers = Array.from({ length: EMBER_COUNT }, (_, i) => {
        const base = emberPool[
          Math.floor(hashRandom(i * 3.3) * emberPool.length)
        ] || {
          x: hashRandom(i) * width,
          particle: { yOffset: 0 },
        };
        return {
          x: base.x,
          startY: base.particle.yOffset,
          rise: 40 + hashRandom(i * 5.5) * 60,
          speed: 0.00006 + hashRandom(i * 7.7) * 0.00007,
          offset: hashRandom(i * 9.1) * 1000,
          size: 1 + hashRandom(i * 11.3) * 1.2,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildColumns();
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);

      // one shared sin() call for all ember twinkle, not per-particle
      const twinkle = 0.75 + 0.25 * Math.sin(t * 0.001);
      for (const col of columns) {
        const ry = ridgeY(col.x, width, height, t);
        for (const p of col.particles) {
          const y = ry + p.yOffset;
          if (y > height || y < 0) continue;
          const a = p.isEmber
            ? Math.min(1, p.alpha * (0.6 + 0.5 * twinkle))
            : p.alpha;
          const g = 90 + Math.round(p.alpha * 90);
          ctx.fillStyle = `rgba(255,${g},20,${a})`;
          ctx.fillRect(col.x + p.xJitter, y, p.size, p.size);
        }
      }

      // floating sparks — fixed small count, drift up and loop
      for (const e of embers) {
        const cycle = ((t * e.speed + e.offset) % 1000) / 1000;
        const ry = ridgeY(e.x, width, height, t);
        const y = ry + e.startY - cycle * e.rise;
        const a = Math.sin(cycle * Math.PI) * 0.85;
        if (a <= 0) continue;
        ctx.fillStyle = `rgba(255,160,60,${a})`;
        ctx.fillRect(e.x, y, e.size, e.size);
      }

      // glowing ridge line, gently pulsing
      ctx.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const y = ridgeY(x, width, height, t);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "rgba(255,170,60,0.95)";
      ctx.shadowColor = "rgba(255,120,20,0.95)";
      ctx.shadowBlur = 10 + twinkle * 6;
      ctx.stroke();
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="absolute inset-0 h-screen w-full overflow-hidden bg-[#040404]">
      {/* Ambient glow — animated purely via CSS transform/opacity on the
          compositor thread, so it never touches the canvas draw loop */}
      <div className="hero-glow absolute bottom-0 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]" />

      {/* Stars */}
      {starsRef.current.map((star, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full bg-orange-100"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Particle mountain field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <style jsx>{`
        .hero-glow {
          animation: heroGlowBreathe 10s ease-in-out infinite;
        }
        @keyframes heroGlowBreathe {
          0%,
          100% {
            transform: translateX(-50%) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translateX(-50%) scale(1.15);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
