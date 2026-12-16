"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function RoomScene() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });

  const backX = useTransform(sx, (v) => v * -8);
  const backY = useTransform(sy, (v) => v * -6);
  const midX = useTransform(sx, (v) => v * 14);
  const midY = useTransform(sy, (v) => v * 8);
  const frontX = useTransform(sx, (v) => v * 26);
  const frontY = useTransform(sy, (v) => v * 12);

  return (
    <div
      className="relative w-full overflow-hidden rounded-sm bg-sand"
      style={{ aspectRatio: "4 / 5" }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <svg viewBox="0 0 480 600" className="h-full w-full" role="img" aria-label="Illustration of a styled living room with a sofa, lamp and plant">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EFE7DA" /><stop offset="1" stopColor="#E4D9C8" />
          </linearGradient>
          <radialGradient id="glow" cx="0.5" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#FFE7B8" stopOpacity="0.95" /><stop offset="1" stopColor="#FFE7B8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="600" fill="url(#wall)" />
        <motion.g style={{ x: backX, y: backY }}>
          <path d="M150 330V170a90 90 0 0 1 180 0v160z" fill="#F7E9C9" stroke="#1F3A2E" strokeWidth="5" />
          <rect x="150" y="170" width="180" height="160" fill="url(#glow)" opacity="0.6" />
          <path d="M240 80v250M150 210h180" stroke="#1F3A2E" strokeWidth="4" />
          <rect x="360" y="150" width="70" height="90" fill="#C58A4A" opacity="0.85" />
          <rect x="372" y="162" width="46" height="66" fill="#F4EFE8" opacity="0.8" />
        </motion.g>
        <rect y="430" width="480" height="170" fill="#C9B79C" />
        <motion.g style={{ x: midX, y: midY }}>
          <ellipse cx="240" cy="520" rx="190" ry="34" fill="#B89A74" opacity="0.55" />
          <path d="M68 440V270" stroke="#1B241F" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 280l24-52 24 52z" fill="#C58A4A" />
          <ellipse cx="68" cy="444" rx="22" ry="6" fill="#1B241F" />
          <g>
            <rect x="388" y="400" width="44" height="46" rx="6" fill="#8A5A24" />
            <path d="M410 400c-30-30-26-70-8-92 6 30 24 40 8 92zM410 400c26-24 30-60 14-84-2 30-16 40-14 84z" fill="#2F6B4A" />
          </g>
        </motion.g>
        <motion.g style={{ x: frontX, y: frontY }}>
          <rect x="96" y="372" width="288" height="96" rx="18" fill="#1F3A2E" />
          <rect x="78" y="392" width="44" height="86" rx="16" fill="#2A4A3A" />
          <rect x="358" y="392" width="44" height="86" rx="16" fill="#2A4A3A" />
          <rect x="116" y="430" width="248" height="48" rx="12" fill="#2F5642" />
          <rect x="140" y="396" width="64" height="52" rx="10" fill="#C58A4A" />
          <rect x="268" y="400" width="58" height="48" rx="10" fill="#E9E1D3" />
          <rect x="106" y="478" width="10" height="22" rx="3" fill="#1B241F" />
          <rect x="364" y="478" width="10" height="22" rx="3" fill="#1B241F" />
        </motion.g>
      </svg>
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-cream/85 px-3 py-1.5 text-xs font-medium text-forest backdrop-blur">
        Move your cursor
      </div>
    </div>
  );
}
