import React, { useEffect, useRef } from 'react';
import { Trees } from 'lucide-react';

const MAX_VISUAL_AGENTS_PER_SPECIES = 65;

function createAgent(type, width, height) {
  const angle = Math.random() * Math.PI * 2;
  const speed = type === 'fox' ? 0.85 + Math.random() * 0.8 : 0.55 + Math.random() * 0.65;
  return {
    type,
    x: 24 + Math.random() * Math.max(40, width - 48),
    y: 28 + Math.random() * Math.max(40, height - 52),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.15,
  };
}

function syncAgentPool(pool, targetCount, type, width, height) {
  while (pool.length < targetCount) {
    pool.push(createAgent(type, width, height));
  }
  if (pool.length > targetCount) {
    pool.length = targetCount;
  }
}

function drawRabbit(ctx, agent, timeMs) {
  const hop = Math.abs(Math.sin(timeMs * 0.006 + agent.phase)) * 3.5;
  const dir = agent.vx >= 0 ? 1 : -1;

  ctx.save();
  ctx.translate(agent.x, agent.y - hop);
  ctx.scale(dir, 1);
  ctx.globalAlpha = agent.opacity;

  // Soft shadow on grass
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 7 + hop, 6.5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#d1fae5';
  ctx.beginPath();
  ctx.ellipse(0, 2, 6.2, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-6, 1.5, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#ecfdf5';
  ctx.beginPath();
  ctx.arc(4.8, -1.6, 3.6, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = '#a7f3d0';
  ctx.beginPath();
  ctx.ellipse(4.2, -6.5, 1.3, 3.6, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(6.2, -6.2, 1.3, 3.4, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = '#064e3b';
  ctx.beginPath();
  ctx.arc(6.2, -2.0, 0.85, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFox(ctx, agent, timeMs) {
  const stride = Math.sin(timeMs * 0.007 + agent.phase) * 2.0;
  const dir = agent.vx >= 0 ? 1 : -1;

  ctx.save();
  ctx.translate(agent.x, agent.y + stride * 0.5);
  ctx.scale(dir, 1);
  ctx.globalAlpha = agent.opacity;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 9, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bushy tail
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.ellipse(-9, 1, 5.5, 2.8, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.arc(-13, -0.2, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.ellipse(0, 2, 7.6, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.arc(6.5, -1.2, 4.2, 0, Math.PI * 2);
  ctx.fill();

  // Pointed ears
  ctx.fillStyle = '#c2410c';
  ctx.beginPath();
  ctx.moveTo(4.2, -4.2);
  ctx.lineTo(3.2, -8.5);
  ctx.lineTo(6.4, -5.1);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(6.8, -4.5);
  ctx.lineTo(7.8, -8.7);
  ctx.lineTo(9.2, -4.2);
  ctx.closePath();
  ctx.fill();

  // Snout + eye
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.arc(9.2, -0.3, 1.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(7.8, -1.8, 0.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function EcosystemCanvas({
  rabbits,
  foxes,
  isRunning,
  simulationTime,
  duration,
}) {
  const canvasRef = useRef(null);
  const rabbitsPoolRef = useRef([]);
  const foxesPoolRef = useRef([]);
  const countsRef = useRef({ rabbits: 0, foxes: 0, isRunning: false });

  const roundedRabbits = Math.max(0, Math.round(rabbits));
  const roundedFoxes = Math.max(0, Math.round(foxes));

  const maxPop = Math.max(roundedRabbits, roundedFoxes);
  const scaleFactor =
    maxPop > MAX_VISUAL_AGENTS_PER_SPECIES
      ? Math.ceil(maxPop / MAX_VISUAL_AGENTS_PER_SPECIES)
      : 1;

  const visualRabbits =
    roundedRabbits === 0 ? 0 : Math.max(1, Math.round(roundedRabbits / scaleFactor));
  const visualFoxes =
    roundedFoxes === 0 ? 0 : Math.max(1, Math.round(roundedFoxes / scaleFactor));

  countsRef.current = {
    rabbits: visualRabbits,
    foxes: visualFoxes,
    isRunning,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animFrameId;
    const grassTufts = Array.from({ length: 34 }, (_, idx) => ({
      rx: ((idx * 37) % 97) / 100,
      ry: ((idx * 53 + 17) % 92) / 100,
      size: 6 + (idx % 5),
      phase: idx * 0.7,
    }));

    const renderFrame = (timeMs) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(300, rect.width);
      const height = Math.max(220, rect.height);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Grassy dark ecosystem gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#071b26');
      bgGrad.addColorStop(0.45, '#092729');
      bgGrad.addColorStop(1, '#08291f');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft meadow patches
      ctx.fillStyle = 'rgba(16, 185, 129, 0.06)';
      ctx.beginPath();
      ctx.ellipse(width * 0.28, height * 0.55, width * 0.22, height * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(width * 0.73, height * 0.48, width * 0.2, height * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Swaying grass blades
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.28)';
      ctx.lineWidth = 1.4;
      for (const tuft of grassTufts) {
        const gx = 16 + tuft.rx * (width - 32);
        const gy = 22 + tuft.ry * (height - 32);
        const sway = Math.sin(timeMs * 0.002 + tuft.phase) * 2.2;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + sway, gy - tuft.size * 0.6, gx + sway * 1.3, gy - tuft.size);
        ctx.moveTo(gx + 3, gy);
        ctx.quadraticCurveTo(gx + 3 + sway, gy - tuft.size * 0.5, gx + 4 + sway, gy - tuft.size * 0.85);
        ctx.stroke();
      }

      const { rabbits: targetR, foxes: targetF } = countsRef.current;
      syncAgentPool(rabbitsPoolRef.current, targetR, 'rabbit', width, height);
      syncAgentPool(foxesPoolRef.current, targetF, 'fox', width, height);

      const moveSpeedMultiplier = countsRef.current.isRunning ? 1.15 : 0.45;

      const stepPool = (pool) => {
        for (const agent of pool) {
          agent.opacity = Math.min(1, agent.opacity + 0.08);
          agent.x += agent.vx * moveSpeedMultiplier;
          agent.y += agent.vy * moveSpeedMultiplier;

          // Gentle organic steering
          if (Math.random() < 0.025) {
            const turn = (Math.random() - 0.5) * 0.55;
            const cos = Math.cos(turn);
            const sin = Math.sin(turn);
            const nvx = agent.vx * cos - agent.vy * sin;
            const nvy = agent.vx * sin + agent.vy * cos;
            agent.vx = nvx;
            agent.vy = nvy;
          }

          if (agent.x < 18) {
            agent.x = 18;
            agent.vx = Math.abs(agent.vx);
          } else if (agent.x > width - 18) {
            agent.x = width - 18;
            agent.vx = -Math.abs(agent.vx);
          }

          if (agent.y < 22) {
            agent.y = 22;
            agent.vy = Math.abs(agent.vy);
          } else if (agent.y > height - 16) {
            agent.y = height - 16;
            agent.vy = -Math.abs(agent.vy);
          }
        }
      };

      stepPool(rabbitsPoolRef.current);
      stepPool(foxesPoolRef.current);

      for (const r of rabbitsPoolRef.current) {
        drawRabbit(ctx, r, timeMs);
      }
      for (const f of foxesPoolRef.current) {
        drawFox(ctx, f, timeMs);
      }

      animFrameId = window.requestAnimationFrame(renderFrame);
    };

    animFrameId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(animFrameId);
  }, []);

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
            <Trees className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Live Grassy Ecosystem Habitat</h3>
            <p className="text-xs text-slate-400">
              Visual entity counts track the numerical RK4 simulation state
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Rabbits: {rabbits.toFixed(1)} ({visualRabbits} shown)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono font-semibold text-orange-300">
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Foxes: {foxes.toFixed(1)} ({visualFoxes} shown)
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-emerald-500/20">
        <canvas
          ref={canvasRef}
          aria-label={`Animated grassy ecosystem showing ${visualRabbits} rabbits and ${visualFoxes} foxes at time ${simulationTime.toFixed(1)}`}
          className="block h-[250px] w-full sm:h-[280px]"
        />
        <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="rounded-md bg-slate-950/75 px-2.5 py-1 font-mono text-slate-300 backdrop-blur-sm">
            t = {simulationTime.toFixed(1)} / {duration}
          </span>
          <span className="rounded-md bg-slate-950/75 px-2.5 py-1 text-slate-300 backdrop-blur-sm">
            Scale: {scaleFactor === 1 ? '1:1 Exact Model Count' : `1 icon ≈ ${scaleFactor} animals`}
          </span>
        </div>
      </div>
    </div>
  );
}
