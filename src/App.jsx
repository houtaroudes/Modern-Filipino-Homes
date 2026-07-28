import { useState, useEffect, useRef, cloneElement } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";

/* ===== Data ===== */
const models = [
  {
    id: 1, name: "Tulay", badge: "Compact Living",
    desc: "A cozy, efficient home designed for starting families. Open-plan living with a private garden court.",
    price: "₱2,850,000", area: "85 m²", bedrooms: 2, bathrooms: 1,
    specs: { lot: "120 m²", floors: 1, parking: "1 slot" },
  },
  {
    id: 2, name: "Silang", badge: "Standard Living",
    desc: "Our most popular design — spacious interiors with premium finishes. Perfect balance of comfort and style.",
    price: "₱4,950,000", area: "150 m²", bedrooms: 3, bathrooms: 2,
    specs: { lot: "200 m²", floors: 2, parking: "2 slots" },
    featured: true,
  },
  {
    id: 3, name: "Dakila", badge: "Premium Living",
    desc: "Expansive luxury living with a private courtyard, rooftop terrace, and smart home integration throughout.",
    price: "₱8,500,000", area: "250 m²", bedrooms: 4, bathrooms: 3,
    specs: { lot: "350 m²", floors: 2, parking: "2 slots" },
  },
];

/* ===== Custom SVG Icon Set ===== */
const Icons = {
  sun: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  leaf: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  umbrella: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12a10 10 0 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/></svg>,
  zap: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  home: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  lock: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  diamond: <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M5 0L10 5L5 10L0 5Z"/></svg>,
  mail: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 4 10 8 10-8"/></svg>,
  github: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
  phone: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  mapPin: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
};

const features = [
  { icon: Icons.sun, title: "Tropical Design", desc: "Cross-ventilation and deep overhangs keep homes cool naturally in the Philippine climate." },
  { icon: Icons.leaf, title: "Sustainable Materials", desc: "Locally-sourced bamboo, coconut lumber, and eco-friendly concrete alternatives." },
  { icon: Icons.umbrella, title: "Weather Ready", desc: "Engineered for typhoon season with reinforced roofing and elevated foundations." },
  { icon: Icons.zap, title: "Energy Efficient", desc: "Solar-ready roofs, LED lighting, and optimal insulation for reduced energy costs." },
  { icon: Icons.home, title: "Indoor-Outdoor Flow", desc: "Sliding glass walls open to lanai and garden spaces — modern Filipino living at its best." },
  { icon: Icons.lock, title: "Secure Communities", desc: "Gated developments with 24/7 security, CCTV, and well-lit pedestrian paths." },
];

/* ===== Gallery SVG Illustrations ===== */
/* ===== Front Facade SVG with 5 Construction Phases ===== */
function FrontFacadeSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 20, scale: 0.95 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 20, scale: p <= phase ? 1 : 0.95 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#16213e" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2a3a" />
          <stop offset="100%" stopColor="#1f1f2e" />
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c75146" />
          <stop offset="100%" stopColor="#a33d34" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4fc3f7" />
          <stop offset="100%" stopColor="#29b6f6" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#0d0d0d" />
        </linearGradient>
      </defs>
      {/* Phase 1 — Foundation & Sky */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="url(#sky)" />
        <rect x="0" y="240" width="400" height="60" fill="url(#ground)" />
        <rect x="190" y="240" width="20" height="40" fill="#2a2a2a" rx="2" />
      </motion.g>
      {/* Phase 2 — Walls & Structure */}
      <motion.g {...pv(2)}>
        <rect x="80" y="140" width="240" height="100" rx="2" fill="url(#wall)" stroke="#333" strokeWidth="1" />
        <rect x="80" y="228" width="240" height="12" rx="2" fill="#2a2a3a" stroke="#444" strokeWidth="1" />
        <rect x="85" y="228" width="6" height="12" fill="#3a3a4a" />
        <rect x="309" y="228" width="6" height="12" fill="#3a3a4a" />
      </motion.g>
      {/* Phase 3 — Roof */}
      <motion.g {...pv(3)}>
        <polygon points="60,140 200,70 340,140" fill="url(#roof)" stroke="#a33d34" strokeWidth="1" />
        <line x1="65" y1="140" x2="335" y2="140" stroke="rgba(0,0,0,0.3)" strokeWidth="3" />
      </motion.g>
      {/* Phase 4 — Windows & Doors */}
      <motion.g {...pv(4)}>
        <rect x="100" y="160" width="50" height="55" rx="2" fill="url(#glass)" opacity="0.4" stroke="#444" strokeWidth="1" />
        <line x1="125" y1="160" x2="125" y2="215" stroke="#444" strokeWidth="1" />
        <line x1="100" y1="187" x2="150" y2="187" stroke="#444" strokeWidth="1" />
        <rect x="250" y="160" width="50" height="55" rx="2" fill="url(#glass)" opacity="0.4" stroke="#444" strokeWidth="1" />
        <line x1="275" y1="160" x2="275" y2="215" stroke="#444" strokeWidth="1" />
        <line x1="250" y1="187" x2="300" y2="187" stroke="#444" strokeWidth="1" />
        <rect x="175" y="175" width="50" height="65" rx="2" fill="#3a3a4a" stroke="#555" strokeWidth="1" />
        <circle cx="216" cy="210" r="2" fill="#d4a373" />
        <path d="M175 185 Q200 165 225 185" fill="none" stroke="#d4a373" strokeWidth="1" />
      </motion.g>
      {/* Phase 5 — Details & Decor */}
      <motion.g {...pv(5)}>
        <rect x="160" y="90" width="80" height="20" rx="1" fill="#1a3a5c" opacity="0.6" stroke="#2a5a8c" strokeWidth="1" />
        <line x1="180" y1="90" x2="180" y2="110" stroke="#2a5a8c" strokeWidth="0.5" />
        <line x1="200" y1="90" x2="200" y2="110" stroke="#2a5a8c" strokeWidth="0.5" />
        <line x1="220" y1="90" x2="220" y2="110" stroke="#2a5a8c" strokeWidth="0.5" />
        <circle cx="45" cy="215" r="25" fill="#1a3a1a" opacity="0.6" />
        <rect x="43" y="235" width="4" height="15" fill="#2a2a2a" />
        <circle cx="355" cy="220" r="20" fill="#1a3a1a" opacity="0.5" />
        <rect x="353" y="235" width="4" height="12" fill="#2a2a2a" />
        <circle cx="50" cy="30" r="1" fill="#fff" opacity="0.6" />
        <circle cx="120" cy="45" r="0.8" fill="#fff" opacity="0.4" />
        <circle cx="300" cy="25" r="1.2" fill="#fff" opacity="0.5" />
        <circle cx="350" cy="55" r="0.7" fill="#fff" opacity="0.3" />
        <circle cx="180" cy="35" r="0.9" fill="#fff" opacity="0.5" />
        <circle cx="330" cy="40" r="12" fill="#d4a373" opacity="0.4" />
        <circle cx="335" cy="37" r="10" fill="url(#sky)" opacity="0.6" />
        <circle cx="95" cy="235" r="5" fill="#1a4a1a" opacity="0.5" />
        <circle cx="310" cy="238" r="4" fill="#1a4a1a" opacity="0.5" />
      </motion.g>
    </svg>
  );
}

function LivingRoomSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Room & Floor */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#16161e" />
        <rect x="0" y="220" width="400" height="80" fill="#1e1e28" />
        <line x1="0" y1="220" x2="400" y2="220" stroke="#2a2a3a" strokeWidth="1" />
      </motion.g>
      {/* Phase 2 — Back wall & Window */}
      <motion.g {...pv(2)}>
        <rect x="20" y="60" width="360" height="160" rx="2" fill="#1a1a24" stroke="#2a2a3a" strokeWidth="1" />
        <rect x="40" y="80" width="200" height="120" rx="2" fill="#0d2a3a" opacity="0.5" stroke="#333" strokeWidth="1" />
        <line x1="140" y1="80" x2="140" y2="200" stroke="#333" strokeWidth="0.5" />
        <line x1="40" y1="140" x2="240" y2="140" stroke="#333" strokeWidth="0.5" />
        <circle cx="120" cy="110" r="12" fill="#d4a373" opacity="0.3" />
      </motion.g>
      {/* Phase 3 — Sofa & Coffee Table */}
      <motion.g {...pv(3)}>
        <rect x="260" y="160" width="110" height="55" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="270" y="150" width="90" height="65" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="280" y="155" width="35" height="20" rx="3" fill="#c75146" opacity="0.5" />
        <rect x="320" y="155" width="35" height="20" rx="3" fill="#c75146" opacity="0.4" />
        <rect x="275" y="195" width="80" height="8" rx="2" fill="#3a3a4a" />
        <rect x="280" y="203" width="4" height="17" fill="#2a2a3a" />
        <rect x="346" y="203" width="4" height="17" fill="#2a2a3a" />
      </motion.g>
      {/* Phase 4 — Lamp & Plant */}
      <motion.g {...pv(4)}>
        <line x1="370" y1="130" x2="370" y2="220" stroke="#555" strokeWidth="2" />
        <path d="M360 130 Q370 120 380 130" fill="#2a2a3a" stroke="#444" strokeWidth="1" />
        <circle cx="50" cy="215" r="12" fill="#1a3a1a" opacity="0.6" />
        <rect x="48" y="215" width="4" height="10" fill="#2a2a2a" />
      </motion.g>
      {/* Phase 5 — Art & Rug */}
      <motion.g {...pv(5)}>
        <rect x="275" y="80" width="80" height="55" rx="2" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
        <circle cx="315" cy="105" r="12" fill="#c75146" opacity="0.3" />
        <circle cx="315" cy="105" r="6" fill="#d4a373" opacity="0.3" />
        <rect x="265" y="212" width="100" height="15" rx="3" fill="#3a2a2a" opacity="0.4" />
      </motion.g>
    </svg>
  );
}

function BedroomSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Room & Floor */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#14141e" />
        <rect x="0" y="230" width="400" height="70" fill="#1c1c26" />
        <line x1="0" y1="230" x2="400" y2="230" stroke="#2a2a3a" strokeWidth="1" />
      </motion.g>
      {/* Phase 2 — Headboard Wall */}
      <motion.g {...pv(2)}>
        <rect x="20" y="80" width="360" height="150" rx="2" fill="#1a1a22" stroke="#2a2a3a" strokeWidth="1" />
      </motion.g>
      {/* Phase 3 — Bed & Bedding */}
      <motion.g {...pv(3)}>
        <rect x="60" y="160" width="160" height="65" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="60" y="140" width="160" height="25" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="70" y="150" width="30" height="18" rx="4" fill="#3a3a4e" />
        <rect x="105" y="150" width="30" height="18" rx="4" fill="#3a3a4e" />
        <rect x="75" y="172" width="130" height="48" rx="2" fill="#c75146" opacity="0.3" />
      </motion.g>
      {/* Phase 4 — Side Tables & Window */}
      <motion.g {...pv(4)}>
        <rect x="30" y="185" width="25" height="35" rx="2" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
        <rect x="225" y="185" width="25" height="35" rx="2" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
        <rect x="34" y="175" width="17" height="10" rx="3" fill="#d4a373" opacity="0.4" />
        <rect x="229" y="175" width="17" height="10" rx="3" fill="#d4a373" opacity="0.4" />
        <rect x="265" y="95" width="110" height="110" rx="2" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="1" />
        <line x1="320" y1="95" x2="320" y2="205" stroke="#333" strokeWidth="0.5" />
        <line x1="265" y1="150" x2="375" y2="150" stroke="#333" strokeWidth="0.5" />
      </motion.g>
      {/* Phase 5 — Curtains, Rug & Glow */}
      <motion.g {...pv(5)}>
        <rect x="260" y="90" width="15" height="125" fill="#2a2a3e" opacity="0.5" />
        <rect x="365" y="90" width="15" height="125" fill="#2a2a3e" opacity="0.5" />
        <rect x="50" y="218" width="180" height="15" rx="3" fill="#3a2a2a" opacity="0.3" />
        <circle cx="42" cy="170" r="25" fill="#d4a373" opacity="0.05" />
        <circle cx="238" cy="170" r="25" fill="#d4a373" opacity="0.05" />
      </motion.g>
    </svg>
  );
}

function GardenSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Sky & Ground */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#0d1a0d" />
        <rect width="400" height="140" fill="#0a121a" />
        <rect x="0" y="140" width="400" height="160" fill="#0f1a0f" />
        <line x1="0" y1="140" x2="400" y2="140" stroke="#1a2a1a" strokeWidth="1" />
      </motion.g>
      {/* Phase 2 — Glass Door & Frame */}
      <motion.g {...pv(2)}>
        <rect x="120" y="60" width="160" height="120" rx="2" fill="#0d2a3a" opacity="0.4" stroke="#2a3a4a" strokeWidth="1" />
        <line x1="200" y1="60" x2="200" y2="180" stroke="#2a3a4a" strokeWidth="0.5" />
        <rect x="120" y="60" width="80" height="120" fill="#0d2a3a" opacity="0.2" />
        <rect x="200" y="60" width="80" height="120" fill="#0d2a3a" opacity="0.15" />
        <rect x="115" y="55" width="170" height="5" fill="#2a2a2a" />
      </motion.g>
      {/* Phase 3 — Lanai & Path */}
      <motion.g {...pv(3)}>
        <rect x="100" y="55" width="200" height="4" fill="#1a1a1a" />
        <rect x="110" y="58" width="6" height="182" fill="#2a2a3a" />
        <rect x="284" y="58" width="6" height="182" fill="#2a2a3a" />
        <rect x="185" y="180" width="30" height="80" fill="#1a1a1a" rx="3" />
      </motion.g>
      {/* Phase 4 — Plants & Flowers */}
      <motion.g {...pv(4)}>
        <circle cx="50" cy="200" r="30" fill="#0a2a0a" opacity="0.7" />
        <circle cx="60" cy="185" r="20" fill="#0d2a0d" opacity="0.6" />
        <circle cx="340" cy="190" r="35" fill="#0a2a0a" opacity="0.7" />
        <circle cx="350" cy="175" r="22" fill="#0d2a0d" opacity="0.6" />
        <circle cx="90" cy="220" r="3" fill="#c75146" opacity="0.5" />
        <circle cx="150" cy="210" r="2.5" fill="#d4a373" opacity="0.4" />
        <circle cx="310" cy="215" r="3" fill="#c75146" opacity="0.4" />
        <circle cx="260" cy="205" r="2" fill="#d4a373" opacity="0.5" />
        <rect x="70" y="225" width="2" height="8" fill="#1a3a1a" transform="rotate(-10,71,229)" />
        <rect x="80" y="230" width="2" height="6" fill="#1a3a1a" transform="rotate(5,81,233)" />
        <rect x="300" y="220" width="2" height="9" fill="#1a3a1a" transform="rotate(-5,301,224)" />
        <rect x="320" y="225" width="2" height="7" fill="#1a3a1a" transform="rotate(8,321,228)" />
      </motion.g>
      {/* Phase 5 — Lights, Furniture & Fence */}
      <motion.g {...pv(5)}>
        <line x1="150" y1="55" x2="150" y2="70" stroke="#555" strokeWidth="0.5" />
        <circle cx="150" cy="73" r="3" fill="#d4a373" opacity="0.4" />
        <line x1="250" y1="55" x2="250" y2="70" stroke="#555" strokeWidth="0.5" />
        <circle cx="250" cy="73" r="3" fill="#d4a373" opacity="0.4" />
        <rect x="145" y="145" width="16" height="16" rx="2" fill="#2a2a2a" opacity="0.5" />
        <rect x="165" y="145" width="16" height="16" rx="2" fill="#2a2a2a" opacity="0.5" />
        <line x1="0" y1="185" x2="100" y2="185" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="300" y1="185" x2="400" y2="185" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="20" y1="180" x2="20" y2="200" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="50" y1="180" x2="50" y2="200" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="80" y1="180" x2="80" y2="200" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="320" y1="180" x2="320" y2="200" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="350" y1="180" x2="350" y2="200" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="380" y1="180" x2="380" y2="200" stroke="#1a1a1a" strokeWidth="1" />
      </motion.g>
    </svg>
  );
}

function KitchenSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Room & Floor */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#151520" />
        <rect x="0" y="230" width="400" height="70" fill="#1c1c28" />
        <line x1="0" y1="230" x2="400" y2="230" stroke="#2a2a3a" strokeWidth="1" />
      </motion.g>
      {/* Phase 2 — Wall & Cabinets */}
      <motion.g {...pv(2)}>
        <rect x="20" y="60" width="360" height="170" rx="2" fill="#1a1a24" stroke="#2a2a3a" strokeWidth="1" />
        <rect x="30" y="65" width="160" height="55" rx="2" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <line x1="110" y1="65" x2="110" y2="120" stroke="#3a3a4e" strokeWidth="0.5" />
        <rect x="220" y="65" width="150" height="55" rx="2" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <line x1="295" y1="65" x2="295" y2="120" stroke="#3a3a4e" strokeWidth="0.5" />
        <rect x="88" y="80" width="3" height="20" rx="1" fill="#555" />
        <rect x="270" y="80" width="3" height="20" rx="1" fill="#555" />
      </motion.g>
      {/* Phase 3 — Counter & Appliances */}
      <motion.g {...pv(3)}>
        <rect x="20" y="160" width="360" height="10" rx="1" fill="#2a2a3a" />
        <rect x="20" y="170" width="360" height="60" fill="#1e1e2e" />
        <rect x="40" y="162" width="55" height="25" rx="3" fill="#1a2a3a" stroke="#3a4a5a" strokeWidth="1" />
        <path d="M67 162 L67 140 L80 140" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
        <rect x="110" y="165" width="60" height="8" rx="2" fill="#2a2a3e" />
        <circle cx="125" cy="169" r="4" fill="#3a3a4a" stroke="#444" strokeWidth="1" />
        <circle cx="155" cy="169" r="4" fill="#3a3a4a" stroke="#444" strokeWidth="1" />
        <rect x="115" y="125" width="50" height="30" rx="2" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
      </motion.g>
      {/* Phase 4 — Island & Stools */}
      <motion.g {...pv(4)}>
        <rect x="240" y="175" width="110" height="55" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="240" y="173" width="110" height="5" rx="1" fill="#3a3a4e" />
        <rect x="245" y="225" width="4" height="15" fill="#555" />
        <rect x="242" y="215" width="10" height="10" rx="2" fill="#2a2a3e" />
        <rect x="335" y="225" width="4" height="15" fill="#555" />
        <rect x="332" y="215" width="10" height="10" rx="2" fill="#2a2a3e" />
      </motion.g>
      {/* Phase 5 — Window, Pots & Lights */}
      <motion.g {...pv(5)}>
        <rect x="35" y="30" width="65" height="30" rx="2" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="1" />
        <line x1="170" y1="60" x2="170" y2="75" stroke="#555" strokeWidth="0.5" />
        <circle cx="170" cy="78" r="5" fill="none" stroke="#555" strokeWidth="1" />
        <line x1="185" y1="60" x2="185" y2="70" stroke="#555" strokeWidth="0.5" />
        <circle cx="185" cy="73" r="4" fill="none" stroke="#555" strokeWidth="1" />
        <line x1="280" y1="60" x2="280" y2="80" stroke="#555" strokeWidth="0.5" />
        <path d="M270 85 Q280 80 290 85" fill="none" stroke="#d4a373" strokeWidth="1" opacity="0.5" />
        <line x1="310" y1="60" x2="310" y2="80" stroke="#555" strokeWidth="0.5" />
        <path d="M300 85 Q310 80 320 85" fill="none" stroke="#d4a373" strokeWidth="1" opacity="0.5" />
      </motion.g>
    </svg>
  );
}

function TerraceSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Night Sky & Mountains */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#0d0d1a" />
        <path d="M0 220 L60 160 L120 200 L180 140 L240 190 L300 130 L350 170 L400 150 L400 300 L0 300Z" fill="#12121e" />
        <path d="M0 230 L50 180 L100 210 L160 160 L220 200 L280 155 L340 190 L400 170 L400 300 L0 300Z" fill="#0f0f1a" />
      </motion.g>
      {/* Phase 2 — Floor & Railing */}
      <motion.g {...pv(2)}>
        <rect x="60" y="200" width="280" height="15" rx="2" fill="#1a1a24" stroke="#2a2a3a" strokeWidth="1" />
        <rect x="60" y="200" width="3" height="30" fill="#3a3a4a" />
        <rect x="337" y="200" width="3" height="30" fill="#3a3a4a" />
        <line x1="60" y1="200" x2="340" y2="200" stroke="#3a3a4a" strokeWidth="1" />
        <line x1="60" y1="215" x2="340" y2="215" stroke="#3a3a4a" strokeWidth="1" />
        <line x1="60" y1="230" x2="340" y2="230" stroke="#3a3a4a" strokeWidth="1" />
        {[80,100,120,140,160,180,200,220,240,260,280,300,320].map((x,i) => (
          <line key={i} x1={x} y1="200" x2={x} y2="230" stroke="#3a3a4a" strokeWidth="0.5" />
        ))}
      </motion.g>
      {/* Phase 3 — Furniture */}
      <motion.g {...pv(3)}>
        <rect x="90" y="207" width="50" height="18" rx="3" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="95" y="204" width="40" height="5" rx="2" fill="#c75146" opacity="0.4" />
        <rect x="160" y="210" width="40" height="6" rx="1" fill="#2a2a3a" />
        <rect x="162" y="216" width="3" height="10" fill="#3a3a4a" />
        <rect x="195" y="216" width="3" height="10" fill="#3a3a4a" />
      </motion.g>
      {/* Phase 4 — Plants & String Lights */}
      <motion.g {...pv(4)}>
        <path d="M240 225 L245 210 L255 210 L260 225Z" fill="#c75146" opacity="0.5" />
        <circle cx="250" cy="205" r="8" fill="#1a3a1a" opacity="0.6" />
        <path d="M270 225 L274 213 L284 213 L288 225Z" fill="#c75146" opacity="0.4" />
        <circle cx="279" cy="208" r="7" fill="#1a3a1a" opacity="0.5" />
        <path d="M65 190 Q150 180 200 190 Q280 200 335 190" fill="none" stroke="#555" strokeWidth="0.5" />
        <circle cx="100" cy="187" r="3" fill="#d4a373" opacity="0.6" />
        <circle cx="150" cy="184" r="3" fill="#d4a373" opacity="0.5" />
        <circle cx="200" cy="190" r="3" fill="#d4a373" opacity="0.6" />
        <circle cx="250" cy="194" r="3" fill="#d4a373" opacity="0.5" />
        <circle cx="300" cy="193" r="3" fill="#d4a373" opacity="0.6" />
      </motion.g>
      {/* Phase 5 — Stars & Moon */}
      <motion.g {...pv(5)}>
        <circle cx="50" cy="30" r="1.5" fill="#fff" opacity="0.5" />
        <circle cx="120" cy="50" r="1" fill="#fff" opacity="0.4" />
        <circle cx="200" cy="25" r="1.2" fill="#fff" opacity="0.6" />
        <circle cx="280" cy="45" r="0.8" fill="#fff" opacity="0.3" />
        <circle cx="350" cy="35" r="1.3" fill="#fff" opacity="0.5" />
        <circle cx="80" cy="60" r="0.7" fill="#fff" opacity="0.4" />
        <circle cx="320" cy="20" r="1" fill="#fff" opacity="0.5" />
        <circle cx="160" cy="15" r="0.9" fill="#fff" opacity="0.3" />
        <circle cx="320" cy="45" r="15" fill="#d4a373" opacity="0.35" />
        <circle cx="326" cy="41" r="13" fill="#0d0d1a" opacity="0.5" />
      </motion.g>
    </svg>
  );
}

function BathroomSVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Room & Tiles */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#141420" />
        <rect x="20" y="60" width="360" height="180" rx="2" fill="#1a1a26" stroke="#2a2a3a" strokeWidth="1" />
        <line x1="20" y1="120" x2="380" y2="120" stroke="#222230" strokeWidth="0.5" />
        <line x1="20" y1="180" x2="380" y2="180" stroke="#222230" strokeWidth="0.5" />
        <line x1="110" y1="60" x2="110" y2="240" stroke="#222230" strokeWidth="0.5" />
        <line x1="200" y1="60" x2="200" y2="240" stroke="#222230" strokeWidth="0.5" />
        <line x1="290" y1="60" x2="290" y2="240" stroke="#222230" strokeWidth="0.5" />
      </motion.g>
      {/* Phase 2 — Floor */}
      <motion.g {...pv(2)}>
        <rect x="0" y="240" width="400" height="60" fill="#1c1c28" />
        <line x1="0" y1="240" x2="400" y2="240" stroke="#2a2a3a" strokeWidth="1" />
      </motion.g>
      {/* Phase 3 — Vanity & Sink */}
      <motion.g {...pv(3)}>
        <rect x="150" y="80" width="100" height="80" rx="4" fill="#1a2a3a" stroke="#3a3a4a" strokeWidth="1" />
        <rect x="155" y="85" width="90" height="70" rx="3" fill="#0d2a3a" opacity="0.4" />
        <rect x="120" y="165" width="160" height="10" rx="1" fill="#2a2a3e" />
        <rect x="120" y="175" width="160" height="55" fill="#1e1e2e" />
        <rect x="145" y="167" width="40" height="15" rx="3" fill="#1a2a3a" stroke="#3a4a5a" strokeWidth="1" />
        <path d="M165 167 L165 155 L175 155" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
      {/* Phase 4 — Toilet & Shower */}
      <motion.g {...pv(4)}>
        <rect x="280" y="180" width="55" height="40" rx="10" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="290" y="173" width="35" height="12" rx="4" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />
        <rect x="30" y="140" width="70" height="70" rx="2" fill="rgba(199,81,70,0.04)" stroke="#2a2a3a" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="65" y1="80" x2="65" y2="100" stroke="#555" strokeWidth="1.5" />
        <rect x="55" y="100" width="20" height="6" rx="3" fill="#3a3a4a" />
        <circle cx="60" cy="115" r="1" fill="#4fc3f7" opacity="0.3" />
        <circle cx="68" cy="120" r="0.8" fill="#4fc3f7" opacity="0.3" />
        <circle cx="57" cy="125" r="1" fill="#4fc3f7" opacity="0.2" />
      </motion.g>
      {/* Phase 5 — Towel Rack & Window */}
      <motion.g {...pv(5)}>
        <line x1="250" y1="80" x2="310" y2="80" stroke="#555" strokeWidth="1.5" />
        <rect x="255" y="80" width="15" height="25" rx="2" fill="#2a2a3e" opacity="0.5" />
        <rect x="310" y="85" width="45" height="40" rx="2" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="1" />
        <line x1="332" y1="85" x2="332" y2="125" stroke="#333" strokeWidth="0.5" />
        <line x1="310" y1="105" x2="355" y2="105" stroke="#333" strokeWidth="0.5" />
      </motion.g>
    </svg>
  );
}

function CommunitySVG({ phase = 5 }) {
  const pv = (p) => ({
    initial: { opacity: 0, y: 15, scale: 0.97 },
    animate: { opacity: p <= phase ? 1 : 0, y: p <= phase ? 0 : 15, scale: p <= phase ? 1 : 0.97 },
    transition: { duration: 0.7, delay: (p - 1) * 0.25, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" style={{width:'100%',height:'100%'}}>
      {/* Phase 1 — Sky & Ground */}
      <motion.g {...pv(1)}>
        <rect width="400" height="300" fill="#0d0d1a" />
        <rect width="400" height="180" fill="#0f0f1a" />
        <rect x="0" y="200" width="400" height="100" fill="#111118" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="#1a1a22" strokeWidth="1" />
      </motion.g>
      {/* Phase 2 — Houses 1 & 2 */}
      <motion.g {...pv(2)}>
        <rect x="20" y="130" width="80" height="70" rx="2" fill="#1a1a24" stroke="#2a2a3a" strokeWidth="1" />
        <polygon points="15,130 60,100 105,130" fill="#c75146" opacity="0.7" stroke="#a33d34" strokeWidth="1" />
        <rect x="35" y="145" width="18" height="25" rx="1" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="0.5" />
        <rect x="65" y="145" width="18" height="25" rx="1" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="0.5" />
        <rect x="48" y="160" width="25" height="40" rx="1" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
        <rect x="120" y="110" width="70" height="90" rx="2" fill="#1c1c26" stroke="#2a2a3a" strokeWidth="1" />
        <polygon points="115,110 155,85 195,110" fill="#c75146" opacity="0.6" stroke="#a33d34" strokeWidth="1" />
        <rect x="130" y="125" width="16" height="20" rx="1" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="0.5" />
        <rect x="165" y="125" width="16" height="20" rx="1" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="0.5" />
        <rect x="142" y="152" width="25" height="48" rx="1" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
      </motion.g>
      {/* Phase 3 — Featured House 3 */}
      <motion.g {...pv(3)}>
        <rect x="210" y="100" width="90" height="100" rx="2" fill="#1e1e28" stroke="#333" strokeWidth="1" />
        <polygon points="205,100 255,70 305,100" fill="#c75146" opacity="0.8" stroke="#a33d34" strokeWidth="1" />
        <rect x="222" y="115" width="20" height="25" rx="1" fill="#0d2a3a" opacity="0.5" stroke="#333" strokeWidth="0.5" />
        <rect x="268" y="115" width="20" height="25" rx="1" fill="#0d2a3a" opacity="0.5" stroke="#333" strokeWidth="0.5" />
        <rect x="240" y="148" width="30" height="52" rx="1" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
        <circle cx="264" cy="180" r="2" fill="#d4a373" />
        <rect x="235" y="80" width="40" height="8" rx="1" fill="#1a3a5c" opacity="0.5" />
        <rect x="315" y="125" width="65" height="75" rx="2" fill="#1a1a24" stroke="#2a2a3a" strokeWidth="1" />
        <polygon points="310,125 347,100 385,125" fill="#c75146" opacity="0.6" stroke="#a33d34" strokeWidth="1" />
        <rect x="327" y="138" width="15" height="20" rx="1" fill="#0d2a3a" opacity="0.4" stroke="#333" strokeWidth="0.5" />
        <rect x="350" y="150" width="20" height="50" rx="1" fill="#2a2a3a" stroke="#3a3a4a" strokeWidth="1" />
      </motion.g>
      {/* Phase 4 — Trees */}
      <motion.g {...pv(4)}>
        <circle cx="50" cy="180" r="18" fill="#0a2a0a" opacity="0.5" />
        <rect x="48" y="195" width="4" height="15" fill="#1a1a1a" />
        <circle cx="200" cy="190" r="15" fill="#0a2a0a" opacity="0.4" />
        <rect x="198" y="200" width="4" height="12" fill="#1a1a1a" />
        <circle cx="370" cy="185" r="14" fill="#0a2a0a" opacity="0.5" />
        <rect x="368" y="195" width="4" height="12" fill="#1a1a1a" />
      </motion.g>
      {/* Phase 5 — Road, Sidewalk, Lamps, Stars & Moon */}
      <motion.g {...pv(5)}>
        <rect x="0" y="225" width="400" height="50" fill="#14141c" />
        <line x1="0" y1="250" x2="400" y2="250" stroke="#d4a373" strokeWidth="0.5" strokeDasharray="10 10" opacity="0.3" />
        <rect x="0" y="220" width="400" height="5" fill="#1a1a24" />
        <line x1="160" y1="200" x2="160" y2="175" stroke="#3a3a4a" strokeWidth="1.5" />
        <circle cx="160" cy="173" r="4" fill="#d4a373" opacity="0.3" />
        <line x1="240" y1="200" x2="240" y2="175" stroke="#3a3a4a" strokeWidth="1.5" />
        <circle cx="240" cy="173" r="4" fill="#d4a373" opacity="0.3" />
        <circle cx="40" cy="25" r="1" fill="#fff" opacity="0.4" />
        <circle cx="150" cy="35" r="0.8" fill="#fff" opacity="0.3" />
        <circle cx="280" cy="20" r="1.2" fill="#fff" opacity="0.5" />
        <circle cx="370" cy="40" r="0.7" fill="#fff" opacity="0.3" />
        <circle cx="100" cy="50" r="0.6" fill="#fff" opacity="0.4" />
        <circle cx="350" cy="30" r="12" fill="#d4a373" opacity="0.25" />
        <circle cx="354" cy="27" r="10" fill="#0f0f1a" opacity="0.5" />
      </motion.g>
    </svg>
  );
}

const galleryItems = [
  { label: "Front Facade", svg: FrontFacadeSVG },
  { label: "Living Room", svg: LivingRoomSVG },
  { label: "Master Bedroom", svg: BedroomSVG },
  { label: "Garden & Lanai", svg: GardenSVG },
  { label: "Kitchen", svg: KitchenSVG },
  { label: "Rooftop Terrace", svg: TerraceSVG },
  { label: "Bathroom", svg: BathroomSVG },
  { label: "Community View", svg: CommunitySVG },
];

const stats = [
  { value: 50, suffix: "+", label: "Homes Built" },
  { value: 8, suffix: "", label: "Communities" },
  { value: 500, suffix: "+", label: "Happy Families" },
  { value: 4, suffix: "★", label: "Average Rating" },
];

/* ===== Testimonials Data ===== */
const testimonials = [
  {
    quote: "Our Tulay home is everything we dreamed of. The open-plan layout brings our family together, and the garden court is where our kids play every afternoon. Hindi kami nagkamali na dito tumira.",
    name: "Santos Family",
    location: "Silang, Cavite",
  },
  {
    quote: "The cross-ventilation is incredible — we barely use our air conditioning even during summer. The sliding glass doors to the lanai make our small home feel so much bigger. Sulit na sulit!",
    name: "Reyes Family",
    location: "Santa Rosa, Laguna",
  },
  {
    quote: "We chose Modern Filipino Homes because they understand how Filipinos actually live. Three generations under one roof, and everyone has their own space. The quality of construction is outstanding.",
    name: "Dela Cruz Family",
    location: "General Trias, Cavite",
  },
  {
    quote: "From the first site visit to turnover, the team was incredibly professional. Our Dakila home with the rooftop terrace is our sanctuary. Every detail — from the solar panels to the smart home features — was worth it.",
    name: "Gonzales Family",
    location: "Nuvali, Laguna",
  },
];

/* ===== Magnetic Button (cursor-following) ===== */
function MagneticButton({ children, className = "", href, onClick, style = {} }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const handleMouse = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.2, y: y * 0.2 });
  };
  const reset = () => setPos({ x: 0, y: 0 });
  const Tag = href ? 'a' : 'button';
  const props = href ? { href, target: '_blank', rel: 'noopener' } : { onClick };
  return (
    <Tag ref={ref} className={className} style={{ position: 'relative', ...style }}
      onMouseMove={handleMouse} onMouseLeave={reset}
      {...props}>
      <motion.span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}>
        {children}
      </motion.span>
    </Tag>
  );
}

/* ===== Tilt Card (3D perspective hover) ===== */
/* ===== MONO-style Word-by-Word Scrolling Text ===== */
function ScrollingText({ text, delay = 0.08 }) {
  const words = text.split(' ');
  return (
    <div className="scrolling-text">
      {words.map((word, i) => (
        <span key={i} className="scrolling-word-wrapper">
          <motion.span
            className="scrolling-word"
            initial={{ opacity: 0, y: 20, rotateX: -60 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{
              duration: 0.5,
              delay: i * delay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

/* ===== Scroll Progress Bar (MONO-inspired) ===== */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

/* ===== Parallax Background Layer ===== */
function ParallaxLayer({ children, speed = 0.5, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);
  return (
    <div ref={ref} className={`parallax-layer ${className}`}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

/* ===== Floating Architectural Words (MONO-inspired scatter) ===== */
const archWords = [
  "Modern", "Minimal", "Tropical", "Sustainable",
  "Lanai", "Bamboo", "Concrete", "Glass", "Wood",
  "Open-Plan", "Courtyard", "Terrace", "Garden",
  "Solar", "Natural", "Ventilation", "Craftsman",
];

function FloatingWords() {
  return (
    <div className="floating-words-container" aria-hidden="true">
      {archWords.map((word, i) => {
        const x = 5 + (i * 17) % 90;
        const y = 10 + (i * 23) % 80;
        const delay = i * 0.3;
        return (
          <motion.span
            key={i}
            className="floating-word"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: [0, 0.06, 0.04, 0.08, 0.03],
              scale: [0.8, 1.1, 1, 1.05, 0.9],
            }}
            transition={{
              duration: 6 + (i % 3),
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}

/* ===== Architecture Detail Section (MONO-inspired) ===== */
const archDetails = [
  { label: "Design & Sustainability", accent: true },
  { label: "Passive Energy" },
  { label: "Bio-sourced Construction" },
];

const archSpecs = [
  { value: "180m²", label: "Avg. Floor Area" },
  { value: "12kWh", label: "Energy Use /m²" },
  { value: "35m²", label: "Solar Panels" },
  { value: "-25%", label: "Carbon Footprint" },
];

function ArchitectureSection() {
  return (
    <section className="section arch-section" id="architecture">
      <FloatingWords />
      <div className="arch-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">Architecture</div>
          <h2 className="section-title">Built with <span className="accent-text">Purpose</span></h2>
          <p className="section-desc">
            Every design decision is rooted in Filipino architectural heritage and modern sustainable principles.
          </p>
        </div>

        <div className="arch-details-grid reveal reveal-delay-1">
          {archDetails.map((detail, i) => (
            <motion.div
              key={i}
              className="arch-detail-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
            >
              <span className="arch-detail-label">{detail.label}</span>
              <p className="arch-detail-desc">
                {detail.accent
                  ? "Contemporary aesthetics meet energy performance. Built with eco-friendly materials that minimize carbon footprint while offering optimal comfort."
                  : "Triple glazing, reinforced insulation and natural ventilation combine with solar panels to create an energy-autonomous home."
                }
              </p>
            </motion.div>
          ))}
        </div>

        <div className="arch-specs-grid reveal reveal-delay-2">
          {archSpecs.map((spec, i) => (
            <motion.div
              key={i}
              className="arch-spec-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="arch-spec-value">{spec.value}</span>
              <span className="arch-spec-label">{spec.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Construction Reveal: SVG builds from ground up as you scroll ===== */
function ConstructionReveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState(0);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  useEffect(() => {
    if (!isInView) return;
    const phases = [1, 2, 3, 4, 5];
    const timeouts = phases.map((p, i) =>
      setTimeout(() => setPhase(p), (i * 300) + delay * 1000)
    );
    return () => timeouts.forEach(clearTimeout);
  }, [isInView, delay]);

  const progress = isInView ? Math.min(phase / 5, 1) : 0;

  return (
    <div ref={ref} className="gallery-build-container">
      <motion.div
        className="gallery-svg-wrapper"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : { clipPath: 'inset(100% 0 0 0)' }}
        transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {cloneElement(children, { phase })}
      </motion.div>
      {/* Construction progress line */}
      <motion.div
        className="gallery-build-line"
        style={{ top: `${(1 - progress) * 100}%` }}
      />
      {/* Warm glow at build line */}
      <div className={`gallery-build-glow ${isInView ? 'active' : ''}`} />
      {/* Phase indicator */}
      {phase > 0 && (
        <div className={`gallery-build-phase ${isInView ? 'visible' : ''}`}>
          {phase < 5 ? `Phase ${phase}/5` : 'Complete'}
        </div>
      )}
    </div>
  );
}

/* ===== Animated Gallery SVG with building reveal ===== */
function AnimatedGalleryItem({ SvgComponent, label, delay }) {
  return (
    <motion.div
      className="gallery-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02 }}
    >
      <ConstructionReveal delay={delay}>
        <SvgComponent />
      </ConstructionReveal>
      <div className="gallery-label">{label}</div>
      <div className="gallery-shine" />
    </motion.div>
  );
}

/* ===== Scroll Reveal Hook ===== */
function useScrollReveal(deps = []) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-scale, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, deps);
}

/* ===== Use Count Up ===== */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime;
          const animate = (time) => {
            if (!startTime) startTime = time;
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return { count, ref };
}

/* ===== Split Text Animation (MONO-inspired) ===== */
function SplitText({ lines, className = "" }) {
  return (
    <div className={`split-text-container ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className={`split-line ${line.accent ? "accent-line" : ""}`}>
          {line.words.map((word, j) => (
            <span key={j} className="word-wrapper">
              <motion.span
                className="word"
                initial={{ y: "100%", rotateX: -90 }}
                whileInView={{ y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.8,
                  delay: j * 0.12 + i * 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}{j < line.words.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

/* ===== Navbar ===== */
function Navbar({ scrolled, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: "about", label: "About" },
    { id: "models", label: "Models" },
    { id: "features", label: "Features" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <a href="#" className="logo">
            <span className="logo-icon" />
            <span>Modern<span style={{color:"var(--accent)"}}>Filipino</span></span>
            <span style={{fontWeight:300}}>Homes</span>
          </a>
          <div style={{display:"flex",alignItems:"center"}}>
            <div className="nav-links">
              {links.map((l) => (
                <a key={l.id} href={`#${l.id}`} className={activeSection === l.id ? "active" : ""}>
                  {l.label}
                </a>
              ))}
            </div>
            <MagneticButton href="#contact" className="nav-cta">Inquire Now</MagneticButton>
            <button className="mobile-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">✕</button>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setMobileOpen(false)}>{l.label}</a>
        ))}
        <a href="#contact" className="btn btn-primary" style={{marginTop:16}} onClick={() => setMobileOpen(false)}>Inquire Now</a>
      </div>
    </>
  );
}

/* ===== Hero Section ===== */
function Hero() {
  const [houseIndex, setHouseIndex] = useState(0);
  const heroSvgs = [FrontFacadeSVG, LivingRoomSVG, TerraceSVG, GardenSVG];
  
  useEffect(() => {
    const t = setInterval(() => setHouseIndex(p => (p + 1) % heroSvgs.length), 4000);
    return () => clearInterval(t);
  }, []);

  const HouseSvg = heroSvgs[houseIndex];

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      {/* Hero accent highlights */}
      <div className="hero-accent-top" aria-hidden="true" />
      <div className="hero-accent-line" aria-hidden="true" />
      
      {/* Hero layout: text left, house carousel right */}
      <div className="hero-layout">
        <div className="hero-content">
          <motion.div
            className="hero-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-tag-dot" />
            <span className="hero-tag-icon">{Icons.diamond}</span>
            Modern Living · Philippines
          </motion.div>

          <SplitText
            lines={[
              { words: ["Minimalist", "Homes,"] },
              { words: ["Designed", "for the"], accent: false },
              { words: ["Modern", "Filipino"], accent: true },
            ]}
          />

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Thoughtfully designed homes that embrace the Filipino way of living — 
            blending contemporary minimalism with tropical warmth, sustainable 
            materials, and community-focused neighborhoods.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton href="#models" className="btn btn-primary">
              Explore Models →
            </MagneticButton>
            <MagneticButton href="#gallery" className="btn btn-ghost">
              View Gallery
            </MagneticButton>
          </motion.div>
        </div>

        {/* MONO-style house carousel */}
        <div className="hero-house-carousel">
          <div className="hero-house-frame">
            <AnimatePresence mode="wait">
              <motion.div
                key={houseIndex}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="hero-house-svg"
              >
                <HouseSvg />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hero-house-dots">
            {heroSvgs.map((_, i) => (
              <button
                key={i}
                className={`hero-house-dot ${i === houseIndex ? 'active' : ''}`}
                onClick={() => setHouseIndex(i)}
                aria-label={`View ${['Front Facade', 'Living Room', 'Terrace', 'Garden'][i]}`}
              />
            ))}
          </div>
          <div className="hero-house-label">
            {['Front Facade', 'Living Room', 'Rooftop Terrace', 'Garden & Lanai'][houseIndex]}
          </div>
        </div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span>Scroll</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
}

/* ===== About Section ===== */
function About() {
  return (
    <section className="section" id="about">
      <div className="section-header reveal">
        <div className="section-eyebrow">Our Philosophy</div>
        <h2 className="section-title">Designed for Modern Filipino Life</h2>
        <p className="section-desc">
          Every home we build is a response to how Filipinos actually live — 
          close families, indoor-outdoor connections, and communities that feel like home.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-text reveal reveal-delay-1">
          <p>
            We believe that modern Filipino homes should honor our traditions while embracing 
            contemporary design. Our homes feature open-plan layouts that bring families together, 
            large windows for natural light, and seamless transitions to outdoor spaces — 
            because the <em>lanai</em> and <em>barrio</em> spirit are part of who we are.
          </p>
          <p>
            Each design is optimized for the tropical climate: cross-ventilation keeps homes cool, 
            deep roof overhangs protect from sun and rain, and elevated structures safeguard against 
            flooding. We use locally-sourced materials wherever possible, supporting Philippine 
            craftsmanship and reducing our carbon footprint.
          </p>
          <div className="about-values">
            <div className="value-item">
              <span>Design</span>
              <strong>Minimalist</strong>
            </div>
            <div className="value-item">
              <span>Climate</span>
              <strong>Tropical Optimized</strong>
            </div>
            <div className="value-item">
              <span>Materials</span>
              <strong>Local + Sustainable</strong>
            </div>
          </div>
        </div>

        <motion.div
          className="about-visual reveal reveal-delay-2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-visual-inner">              <div className="about-visual-icon">{Icons.home}</div>
            <p>A modern Filipino home with sliding glass walls opening to a tropical garden — indoor-outdoor living, reimagined.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ===== Models / Pricing ===== */
/* ===== Surface Options (MONO-style pricing) ===== */
function Models() {
  return (
    <section className="section surface-options" id="models">
      <div className="section-header">
        <div className="section-eyebrow">Surface Options</div>
        <h2 className="section-title">Choose Your Home</h2>
        <p className="section-desc">
          Three distinct models, each crafted for modern Filipino living.
        </p>
      </div>

      <div className="surface-grid">
        {models.map((model, i) => (
          <motion.div
            key={model.id}
            className={`surface-card ${model.featured ? "featured" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="surface-label">{model.badge}</div>
            <h3 className="surface-name">{model.name}</h3>
            <p className="surface-desc">{model.desc}</p>
            <div className="surface-price-row">
              <span className="surface-price">{model.price}</span>
              <span className="surface-price-label">starting price</span>
            </div>
            <a href="#contact" className="surface-cta">Inquire →</a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ===== Features Section ===== */
function Features() {
  return (
    <section className="section" id="features">
      <div className="section-header reveal">
        <div className="section-eyebrow">Why Choose Us</div>
        <h2 className="section-title">Designed for the Tropics, Built for Life</h2>
        <p className="section-desc">
          Every detail of our homes is thoughtfully considered for the Philippine climate and Filipino lifestyle.
        </p>
      </div>

      <div className="features-grid">
        {features.map((f, i) => (            <motion.div
            key={i}
            className={`feature-card glass ${i === 0 ? 'border-glow' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
          >
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ===== Gallery Section ===== */
function Gallery() {
  return (
    <section className="section-dark" id="gallery">
      <div className="section-dark-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">Visual Tour</div>
          <h2 className="section-title">A Glimpse of Your Future Home</h2>
          <p className="section-desc">
            Browse through our design concepts and completed projects across the Philippines.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <AnimatedGalleryItem
              key={i}
              SvgComponent={item.svg}
              label={item.label}
              delay={0.05 * i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Stat Card Component (isolated hook per instance) ===== */
function StatCard({ value, suffix, label, delay }) {
  const { count, ref } = useCountUp(value);
  return (
    <motion.div
      className="stat-card reveal"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="stat-value">
        <span ref={ref}>{count}</span>{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

/* ===== Stats Section ===== */
function Stats() {
  return (
    <section className="section" id="stats" style={{ paddingBottom: 40 }}>
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <StatCard key={i} value={stat.value} suffix={stat.suffix} label={stat.label} delay={0.1 * i} />
        ))}
      </div>
    </section>
  );
}

/* ===== Testimonials Section (Premium Carousel) ===== */
function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const autoRef = useRef(null);

  const goTo = (i) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  const next = () => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-rotate every 5s
  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="section-header reveal">
        <div className="section-eyebrow">Testimonials</div>
        <h2 className="section-title">What Our <span className="accent-text">Families</span> Say</h2>
        <p className="section-desc">
          Hear from Filipino families who found their dream home with us.
        </p>
      </div>

      <div className="testimonials-container">
        <button className="testimonial-arrow testimonial-arrow-left" onClick={prev} aria-label="Previous">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>

        <div className="testimonial-track">
          <div className="testimonial-quote-mark" aria-hidden="true">"</div>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="testimonial-card"
            >
              <p className="testimonial-quote">"{testimonials[current].quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonials[current].name.charAt(0)}
                </div>
                <div>
                  <strong className="testimonial-name">{testimonials[current].name}</strong>
                  <span className="testimonial-location">{testimonials[current].location}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="testimonial-arrow testimonial-arrow-right" onClick={next} aria-label="Next">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        <div className="testimonial-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonial-dot ${i === current ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== FAQ Accordion ===== */
const faqItems = [
  { q: "How long does it take to build a home?", a: "Construction typically takes 6-8 months depending on the model and site conditions. We'll provide a detailed timeline during consultation." },
  { q: "Are the prices all-inclusive?", a: "Prices include standard finishes, roofing, plumbing, electrical, and basic landscaping. Custom upgrades and lot acquisition are quoted separately." },
  { q: "Can I customize the floor plan?", a: "Absolutely. We offer flexible modifications to suit your family's needs — from adding a bedroom to expanding the lanai. Our design team will work with you." },
  { q: "Do you offer financing assistance?", a: "Yes, we partner with major Philippine banks and Pag-IBIG to help you find the best financing options for your new home." },
];

function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="section" id="faq">
      <div className="section-header reveal">
        <div className="section-eyebrow">FAQ</div>
        <h2 className="section-title">Frequently Asked <span className="accent-text">Questions</span></h2>
      </div>
      <div className="faq-list">
        {faqItems.map((item, i) => (
          <motion.div
            key={i}
            className={`faq-item ${openIdx === i ? 'open' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="faq-question" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
              <span>{item.q}</span>
              <motion.span
                className="faq-arrow"
                animate={{ rotate: openIdx === i ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 9 6 6 6-6"/></svg>
              </motion.span>
            </button>
            <motion.div
              className="faq-answer"
              initial={false}
              animate={{
                height: openIdx === i ? 'auto' : 0,
                opacity: openIdx === i ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p>{item.a}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ===== Contact Section ===== */
function Contact() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setSubmitting(false);
  };

  return (
    <section className="section" id="contact">
      <div className="section-header reveal">
        <div className="section-eyebrow">Get in Touch</div>
        <h2 className="section-title">Start Your Journey Home</h2>
        <p className="section-desc">
          Ready to find your dream home? Reach out and our team will help you every step of the way.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info-col reveal reveal-delay-1">
          <h3>We'd Love to Hear from You</h3>
          <p>
            Whether you're ready to buy, want a tour, or just exploring options — 
            our team is here to help you find the perfect modern Filipino home.
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <div className="icon">{Icons.mapPin}</div>
              <div>
                <strong style={{color:"var(--text)",display:"block",marginBottom:2}}>Office</strong>
                <span>Metro Manila, Philippines</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="icon">{Icons.phone}</div>
              <div>
                <strong style={{color:"var(--text)",display:"block",marginBottom:2}}>Phone</strong>
                <a href="tel:+639123456789">+63 (912) 345 6789</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="icon">{Icons.mail}</div>
              <div>
                <strong style={{color:"var(--text)",display:"block",marginBottom:2}}>Email</strong>
                <a href="mailto:hello@modernfilipinohomes.com">hello@modernfilipinohomes.com</a>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="reveal reveal-delay-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <form className="contact-form" onSubmit={handleSubmit}>
            {!sent ? (
              <>
                <h3 style={{fontSize:"1.1rem",fontWeight:600,marginBottom:4}}>Send Us a Message</h3>
                <p style={{fontSize:"0.8rem",color:"var(--text-secondary)",marginBottom:8}}>
                  Fill out the form and we'll get back to you within 24 hours.
                </p>
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="Your phone number (optional)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <textarea
                  placeholder="Tell us about your dream home..."
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? "Sending..." : "Send Message →"}
                </button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", padding: "40px 20px" }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom:12}}>
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "8px" }}>Maraming Salamat!</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Thank you for your interest! Our team will reach out to you within 24 hours 
                  to discuss your dream modern Filipino home.
                </p>
                <button
                  className="btn btn-ghost"
                  style={{ marginTop: 20 }}
                  onClick={() => { setSent(false); setFormData({ name: "", email: "", message: "" }); }}
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* ===== Footer ===== */
function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-logo">
          <span className="dot" />
          Modern Filipino Homes
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#models">Models</a>
          <a href="#features">Features</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-details">
          <a href="mailto:houtaroudes@gmail.com" className="footer-contact-item">
            {Icons.mail} houtaroudes@gmail.com
          </a>
          <a href="https://github.com/houtaroudes" target="_blank" rel="noopener" className="footer-contact-item">
            {Icons.github} @houtaroudes
          </a>
        </div>
        <p>Designed & built by HoutarouDes — pushing pixels, one commit at a time.</p>
        <p style={{opacity:0.5}}>© 2026 Modern Filipino Homes</p>
      </div>
    </footer>
  );
}

/* ===== Active Section Hook ===== */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] || "");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) { setActive(entry.target.id); break; }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

/* ===== Main App ===== */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(["hero", "about", "models", "features", "gallery", "contact"]);
  useScrollReveal();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <Navbar scrolled={scrolled} activeSection={activeSection} />
      <ScrollProgress />
      <Hero />
      
      {/* MONO-style statement */}
      <section className="section mono-statement">
        <ScrollingText
          text="Sustainable Architecture. Built for the Modern Filipino."
          delay={0.08}
        />
      </section>
      
      <ParallaxLayer speed={0.3}>
        <About />
      </ParallaxLayer>
      
      {/* MONO-style statement */}
      <section className="section mono-statement mono-statement-small">
        <ScrollingText
          text="Eco-Responsible. Tropical. Designed for Life."
          delay={0.1}
        />
      </section>
      
      <ArchitectureSection />
      <Models />
      <Features />
      <Gallery />
      <Stats />
      <Testimonials />
      <FAQ />
      
      {/* MONO-style closing statement */}
      <section className="section mono-statement mono-closing">
        <ScrollingText
          text="A home that combines contemporary design with Filipino heritage — built for those who refuse to choose between modern comfort and cultural identity."
          delay={0.06}
        />
      </section>
      
      <Contact />
      <Footer />
    </>
  );
}
