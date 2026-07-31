"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CountdownTimer from "./components/countdown-timer";

/* ──────────────────────────────────────────
   Nebula canvas background
   ────────────────────────────────────────── */

function NebulaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / w, y: e.clientY / h };
    };
    window.addEventListener("mousemove", onMouseMove);

    /* Stars */
    const stars = Array.from({ length: 260 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
    }));

    /* Floating particles */
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(), y: Math.random() + 0.2,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.0003,
      dy: -(Math.random() * 0.0004 + 0.0001),
      alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5 ? [99, 102, 241] : [139, 92, 246],
    }));

    /* Nebula clouds */
    const clouds = [
      { cx: 0.15, cy: 0.25, rx: 0.35, ry: 0.28, color: "rgba(79,70,229,0.065)", phase: 0 },
      { cx: 0.78, cy: 0.15, rx: 0.30, ry: 0.22, color: "rgba(124,58,237,0.07)", phase: 1 },
      { cx: 0.50, cy: 0.70, rx: 0.42, ry: 0.30, color: "rgba(67,56,202,0.06)", phase: 2 },
      { cx: 0.85, cy: 0.60, rx: 0.28, ry: 0.24, color: "rgba(109,40,217,0.055)", phase: 0.5 },
      { cx: 0.12, cy: 0.75, rx: 0.25, ry: 0.20, color: "rgba(99,102,241,0.05)", phase: 1.5 },
    ];

    let t = 0;
    const draw = () => {
      t += 0.002;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      /* Background */
      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.4, Math.max(w, h) * 0.9);
      bg.addColorStop(0, "#08062a");
      bg.addColorStop(0.45, "#04031a");
      bg.addColorStop(1, "#020109");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      /* Nebula clouds */
      clouds.forEach((c) => {
        const ox = (mx - 0.5) * 0.018;
        const oy = (my - 0.5) * 0.018;
        const drift = Math.sin(t + c.phase) * 0.015;
        const cx = (c.cx + ox + drift) * w;
        const cy = (c.cy + oy + Math.cos(t + c.phase) * 0.01) * h;
        const rx = c.rx * w;
        const ry = c.ry * h;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
        grad.addColorStop(0, c.color.replace(")", ", 2)").replace("rgba(", "rgba(").replace(", 2)", "").replace("0.0", "0.1"));
        grad.addColorStop(0, c.color);
        grad.addColorStop(1, "transparent");

        ctx.save();
        ctx.scale(1, ry / rx);
        const g2 = ctx.createRadialGradient(cx, cy * (rx / ry), 0, cx, cy * (rx / ry), rx);
        g2.addColorStop(0, c.color);
        g2.addColorStop(1, "transparent");
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.ellipse(cx, cy * (rx / ry), rx, rx, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* Stars */
      stars.forEach((s) => {
        const ox = (mx - 0.5) * 0.012;
        const oy = (my - 0.5) * 0.012;
        const x = (s.x + ox) * w;
        const y = (s.y + oy) * h;
        s.twinkle += s.speed;
        const alpha = 0.3 + Math.sin(s.twinkle) * 0.4;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 210, 255, ${alpha})`;
        ctx.fill();
      });

      /* Floating particles */
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        const [r, g, b] = p.color;
        const px = p.x * w, py = p.y * h;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, p.r * 2.5);
        grd.addColorStop(0, `rgba(${r},${g},${b},${p.alpha})`);
        grd.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(px, py, p.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ willChange: "transform" }}
    />
  );
}

/* ──────────────────────────────────────────
   Main landing page
   ────────────────────────────────────────── */

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Nebula background */}
      <NebulaCanvas />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(2,1,9,0.6) 100%)",
        }}
      />

      {/* Center content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 0.8s ease" }}
      >
        {/* Logo orb */}
        <div className="relative mb-10">
          {/* Outer glow ring */}
          <div
            className="absolute -inset-6 rounded-full animate-pulse-glow"
            style={{
              background:
                "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
              filter: "blur(12px)",
            }}
          />
          {/* Rotating orbit */}
          <div
            className="absolute -inset-4 rounded-full animate-spin-slow"
            style={{
              border: "1px solid rgba(139,92,246,0.3)",
              boxShadow: "0 0 20px rgba(99,102,241,0.2)",
            }}
          />
          {/* Core orb */}
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, rgba(99,102,241,0.9), rgba(67,56,202,0.7) 60%, rgba(30,20,80,0.95))",
              boxShadow:
                "0 0 40px rgba(99,102,241,0.5), 0 0 80px rgba(99,102,241,0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
              border: "1px solid rgba(139,92,246,0.5)",
            }}
          >
            <span style={{ fontSize: "2.2rem", filter: "drop-shadow(0 0 8px rgba(200,210,255,0.8))" }}>✦</span>
          </div>
        </div>

        {/* Title */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.45em] mb-4"
            style={{ color: "rgba(139,92,246,0.85)" }}
          >
            Maheshwari Gen‑Z &nbsp;·&nbsp; Friendship Day 2026
          </p>
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none"
            style={{
              background:
                "linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 40%, #c4b5fd 70%, #ddd6fe 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              filter: "drop-shadow(0 4px 30px rgba(99,102,241,0.35))",
            }}
          >
            Friendship Day
            <br />
            <span style={{ color: undefined }}>Anonymous Confessions</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className="animate-fade-in-up mt-6"
          style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p
            className="text-lg sm:text-xl font-light tracking-wide"
            style={{ color: "rgba(196,181,253,0.8)", letterSpacing: "0.02em" }}
          >
            Speak what your heart couldn&apos;t.
          </p>
        </div>

        {/* Live Countdown Timer */}
        <div
          className="animate-fade-in-up mt-8 w-full"
          style={{ animationDelay: "0.45s", opacity: 0, animationFillMode: "forwards" }}
        >
          <CountdownTimer />
        </div>

        {/* CTA Button */}
        <div
          className="animate-fade-in-up mt-12"
          style={{ animationDelay: "0.55s", opacity: 0, animationFillMode: "forwards" }}
        >
          <Link
            href="/members"
            id="dive-into-website-btn"
            className="btn-cosmic animate-glow-pulse inline-flex items-center gap-3 rounded-full px-10 py-5 text-base sm:text-lg font-bold"
          >
            <span>Dive Into Website</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* Floating hint */}
        <div
          className="animate-fade-in mt-10"
          style={{ animationDelay: "1.2s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p className="text-xs font-medium tracking-widest uppercase" style={{ color: "rgba(99,102,241,0.5)" }}>
            100% anonymous &nbsp;·&nbsp; No login required &nbsp;·&nbsp; Your identity stays secret
          </p>
        </div>
      </div>
    </main>
  );
}
