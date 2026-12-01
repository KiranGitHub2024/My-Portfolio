import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";

// ─── types ────────────────────────────────────────────────────────────────────
type Particle = { id: number; x: number; y: number; size: number; duration: number; delay: number };
type Shard    = {
  id: number;
  angle: number;        // direction to fly
  dist: number;         // distance to travel
  rot: number;          // extra spin during flight
  startX: number;       // starting offset from centre
  startY: number;
  w: number;            // shard width
  h: number;            // shard height
};

// ─── helpers ──────────────────────────────────────────────────────────────────
function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

// ─── Gold Particle ─────────────────────────────────────────────────────────────
function GoldParticle({ p }: { p: Particle }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: p.x + "%",
        top: "110%",
        width: p.size,
        height: p.size,
        background: "radial-gradient(circle, #f0d060 0%, #c9a227 60%, transparent 100%)",
        boxShadow: `0 0 ${p.size * 2}px rgba(201,162,39,0.6)`,
      }}
      animate={{ y: [0, -(window.innerHeight * 1.3)], opacity: [0, 0.9, 0] }}
      transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
    />
  );
}

// ─── Fog Layer ─────────────────────────────────────────────────────────────────
function FogLayer({ opacity, duration, delay, fromX, size }: {
  opacity: number; duration: number; delay: number; fromX: number; size: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width: size + "vw",
        height: size * 0.4 + "vw",
        borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(100,140,200,0.12) 0%, transparent 70%)",
        filter: "blur(40px)",
        top: rand(10, 80) + "%",
        left: fromX + "%",
      }}
      animate={{ x: ["0vw", "140vw"], opacity: [0, opacity, opacity, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    />
  );
}

// ─── Ship Wheel SVG ────────────────────────────────────────────────────────────
function ShipWheel({ rotation }: { rotation: number }) {
  const cx = 160, cy = 160, outerR = 140, innerR = 50, spokeCount = 8;

  const spokes = Array.from({ length: spokeCount }, (_, i) => {
    const a   = (i * 360) / spokeCount;
    const rad = (a * Math.PI) / 180;
    return {
      x1: cx + innerR * Math.cos(rad),
      y1: cy + innerR * Math.sin(rad),
      x2: cx + outerR * Math.cos(rad),
      y2: cy + outerR * Math.sin(rad),
    };
  });

  const rivets = Array.from({ length: spokeCount }, (_, i) => {
    const a = ((i * 360) / spokeCount) * (Math.PI / 180);
    return { x: cx + (outerR - 10) * Math.cos(a), y: cy + (outerR - 10) * Math.sin(a) };
  });

  return (
    <svg
      width="320" height="320" viewBox="0 0 320 320"
      style={{
        transform: `rotate(${rotation}deg)`,
        filter: "drop-shadow(0 0 24px rgba(201,162,39,0.5))",
      }}
    >
      <defs>
        <filter id="wood">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
          <feBlend in="SourceGraphic" in2="gray" mode="multiply" result="blend" />
          <feComposite in="blend" in2="SourceGraphic" operator="in" />
        </filter>
        <radialGradient id="brassHub" cx="40%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#f5e08a" />
          <stop offset="40%"  stopColor="#c9a227" />
          <stop offset="100%" stopColor="#6b5010" />
        </radialGradient>
        <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#f5e08a" />
          <stop offset="50%"  stopColor="#c9a227" />
          <stop offset="100%" stopColor="#8a6a10" />
        </linearGradient>
        <linearGradient id="spokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#8a6318" />
          <stop offset="50%"  stopColor="#d4a830" />
          <stop offset="100%" stopColor="#8a6318" />
        </linearGradient>
      </defs>

      {/* Outer brass ring */}
      <circle cx={cx} cy={cy} r={outerR} fill="none"
        stroke="url(#brassRing)" strokeWidth="18"
        style={{ filter: "drop-shadow(0 0 6px rgba(201,162,39,0.6))" }} />
      <circle cx={cx} cy={cy} r={outerR - 9} fill="none" stroke="rgba(255,240,150,0.25)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={outerR + 9} fill="none" stroke="rgba(255,240,150,0.15)" strokeWidth="1" />

      {/* Spokes */}
      {spokes.map((s, i) => (
        <g key={i}>
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="url(#spokeGrad)" strokeWidth="8" strokeLinecap="round" filter="url(#wood)" />
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="rgba(255,240,150,0.3)" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      {/* Rivets */}
      {rivets.map((r, i) => (
        <circle key={i} cx={r.x} cy={r.y} r={6}
          fill="url(#brassHub)" stroke="#f5e08a" strokeWidth="1" />
      ))}

      {/* Inner ring */}
      <circle cx={cx} cy={cy} r={innerR + 10} fill="none"
        stroke="url(#brassRing)" strokeWidth="6" />

      {/* Centre hub */}
      <circle cx={cx} cy={cy} r={innerR} fill="url(#brassHub)"
        stroke="#f5e08a" strokeWidth="2"
        style={{ filter: "drop-shadow(0 0 10px rgba(201,162,39,0.8))" }} />

      {/* Compass letters */}
      {["N","E","S","W"].map((dir, i) => {
        const a  = (i * 90 - 90) * (Math.PI / 180);
        const r2 = innerR - 14;
        return (
          <text key={dir}
            x={cx + r2 * Math.cos(a)} y={cy + r2 * Math.sin(a) + 4}
            textAnchor="middle" fontSize="10" fontWeight="bold"
            fill="#0a0a0f" fontFamily="serif">
            {dir}
          </text>
        );
      })}

      {/* Centre jewel */}
      <circle cx={cx} cy={cy} r={8}  fill="#0a0a0f" stroke="#f5e08a" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={4}  fill="#c9a227" />
    </svg>
  );
}

// ─── Shard (one flying piece after explosion) ─────────────────────────────────
function ShardPiece({ s }: { s: Shard }) {
  const tx = Math.cos((s.angle * Math.PI) / 180) * s.dist;
  const ty = Math.sin((s.angle * Math.PI) / 180) * s.dist;

  return (
    <motion.div
      className="absolute pointer-events-none rounded"
      style={{
        left: "50%",
        top:  "50%",
        width:  s.w,
        height: s.h,
        marginLeft:  s.startX - s.w  / 2,
        marginTop:   s.startY - s.h  / 2,
        background:  "linear-gradient(135deg, #f5e08a 0%, #c9a227 50%, #8a6318 100%)",
        boxShadow:   "0 0 10px rgba(201,162,39,0.9), 0 0 20px rgba(201,162,39,0.4)",
        transformOrigin: "center center",
      }}
      initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
      animate={{
        x: tx, y: ty,
        rotate: s.rot,
        opacity: [1, 1, 0.8, 0],
        scale:   [1, 1.2, 0.5, 0.1],
      }}
      transition={{ duration: 10, ease: [0.2, 0.8, 0.4, 1] }}
    />
  );
}

// ─── Progress Arc ──────────────────────────────────────────────────────────────
function ProgressArc({ progress }: { progress: number }) {
  const r = 165;
  const circumference = 2 * Math.PI * r;
  const dash = (progress / 100) * circumference;
  return (
    <svg width="360" height="360" viewBox="0 0 360 360"
      className="absolute top-1/2 left-1/2 pointer-events-none"
      style={{ transform: "translate(-50%,-50%) rotate(-90deg)" }}>
      <defs>
        <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#c9a227" />
          <stop offset="100%" stopColor="#f5e08a" />
        </linearGradient>
      </defs>
      <circle cx={180} cy={180} r={r} fill="none"
        stroke="rgba(201,162,39,0.1)" strokeWidth="4" />
      <circle cx={180} cy={180} r={r} fill="none"
        stroke="url(#arcGrad)" strokeWidth="4" strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        style={{
          transition: "stroke-dasharray 0.1s linear",
          filter: "drop-shadow(0 0 6px rgba(201,162,39,0.8))",
        }} />
    </svg>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function WelcomeGate({ onEnter }: { onEnter: () => void }) {
  const [rotation,    setRotation]    = useState(0);
  const [progress,    setProgress]    = useState(0);
  const [shattered,   setShattered]   = useState(false);
  const [shards,      setShards]      = useState<Shard[]>([]);
  const [exiting,     setExiting]     = useState(false);
  const [glowIntensity, setGlow]      = useState(0);
  const [audioReady,  setAudioReady]  = useState(false);

  const wheelControls  = useAnimation();
  const isDragging     = useRef(false);
  const lastAngle      = useRef(0);
  const totalRotation  = useRef(0);   // accumulated absolute degrees (always positive)
  const hasTriggered   = useRef(false);
  const audioRef       = useRef<HTMLAudioElement | null>(null);

  // ── Particles & fog (memoised constants)
  const particles: Particle[] = Array.from({ length: 28 }, (_, i) => ({
    id: i, x: rand(2, 98), y: rand(0, 100),
    size: rand(2, 6), duration: rand(5, 14), delay: rand(0, 8),
  }));
  const fogLayers = Array.from({ length: 5 }, (_, i) => ({
    id: i, opacity: rand(0.4, 0.8), duration: rand(18, 32),
    delay: rand(0, 12), fromX: rand(-40, -10), size: rand(60, 120),
  }));

  // ── Set up audio on mount
  useEffect(() => {
    const audio = new Audio("/audio/sparrow.mp3");
    audio.loop   = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    // Try to load; mark ready so we can play on first user gesture
    audio.addEventListener("canplaythrough", () => setAudioReady(true), { once: true });
    audio.load();

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // ── Auto-hint rock on mount
  useEffect(() => {
    wheelControls.start({
      rotate: [0, 15, -15, 10, -10, 0],
      transition: { duration: 2.5, ease: "easeInOut", delay: 1.2 },
    });
  }, []);

  // ── Play music on first pointer interaction (browser autoplay policy)
  function startMusic() {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {/* silently ignore if still blocked */});
    }
  }

  // ── Angle helpers
  function getAngle(e: PointerEvent | React.PointerEvent, el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    const dx   = (e as PointerEvent).clientX - (rect.left + rect.width  / 2);
    const dy   = (e as PointerEvent).clientY - (rect.top  + rect.height / 2);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (hasTriggered.current) return;
    startMusic();
    isDragging.current = true;
    lastAngle.current  = getAngle(e, e.currentTarget);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging.current || hasTriggered.current) return;

    const cur   = getAngle(e, e.currentTarget);
    let   delta = cur - lastAngle.current;

    // Normalise to –180..+180 to handle the ±180° boundary
    if (delta >  180) delta -= 360;
    if (delta < -180) delta += 360;

    lastAngle.current = cur;

    // Accumulate the ABSOLUTE amount spun (either direction counts)
    totalRotation.current = Math.max(0, totalRotation.current + Math.abs(delta));
    const pct = Math.min((totalRotation.current / 360) * 100, 100);

    setRotation(r => r + delta);   // keep actual visual rotation (bidirectional)
    setProgress(pct);
    setGlow(pct / 100);

    if (pct >= 100 && !hasTriggered.current) {
      hasTriggered.current = true;
      triggerShatter();
    }
  }

  function onPointerUp() {
    isDragging.current = false;
  }

  // ── Shatter + 10 s slow exit
  function triggerShatter() {
    // Build ~40 varied shards spread from the wheel's spokes & ring
    const newShards: Shard[] = [];

    // Spoke shards (8 spokes × 3 pieces each)
    for (let spoke = 0; spoke < 8; spoke++) {
      const baseAngle = (spoke * 360) / 8;
      for (let p = 0; p < 3; p++) {
        const spokeRad  = (baseAngle * Math.PI) / 180;
        const along     = rand(40, 130);           // position along spoke
        newShards.push({
          id:     spoke * 3 + p,
          angle:  baseAngle + rand(-35, 35),
          dist:   rand(300, 800),
          rot:    rand(-1080, 1080),
          startX: Math.cos(spokeRad) * along,
          startY: Math.sin(spokeRad) * along,
          w:      rand(4, 10),
          h:      rand(20, 60),
        });
      }
    }

    // Ring arc shards (16 fragments around the rim)
    for (let i = 0; i < 16; i++) {
      const a    = (i / 16) * 360;
      const rad  = (a * Math.PI) / 180;
      const r    = 130;
      newShards.push({
        id:     100 + i,
        angle:  a + rand(-20, 20),
        dist:   rand(400, 900),
        rot:    rand(-720, 720),
        startX: Math.cos(rad) * r,
        startY: Math.sin(rad) * r,
        w:      rand(8, 18),
        h:      rand(8, 20),
      });
    }

    setShards(newShards);
    setShattered(true);

    // Fade out music gracefully over 4 s
    if (audioRef.current) {
      const audio    = audioRef.current;
      const startVol = audio.volume;
      const steps    = 80;
      let   step     = 0;
      const id = setInterval(() => {
        step++;
        audio.volume = Math.max(0, startVol * (1 - step / steps));
        if (step >= steps) { clearInterval(id); audio.pause(); }
      }, 50);
    }

    // Portfolio appears after 10 s shatter show
    setTimeout(() => {
      setExiting(true);
      setTimeout(onEnter, 1200);
    }, 10000);
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="gate"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{
            background: "radial-gradient(ellipse at 50% 60%, #071428 0%, #050a14 50%, #020408 100%)",
          }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Ocean shimmer bottom */}
          <div className="absolute bottom-0 left-0 w-full h-32 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(10,30,80,0.6) 0%, transparent 100%)" }} />

          {/* Fog */}
          {fogLayers.map(f => <FogLayer key={f.id} {...f} />)}

          {/* Particles */}
          {particles.map(p => <GoldParticle key={p.id} p={p} />)}

          {/* Title */}
          <motion.div className="text-center mb-10 px-6 relative z-10"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}>
            <p className="text-xs tracking-[0.4em] text-primary/60 uppercase mb-3 font-medium">
              Welcome to
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Ravi Kiran{" "}
              <span className="text-primary"
                style={{ textShadow: `0 0 ${20 + glowIntensity * 40}px rgba(201,162,39,${0.4 + glowIntensity * 0.6})` }}>
                Kothapalli
              </span>
            </h1>
            <p className="text-gray-500 text-sm mt-2 tracking-widest uppercase">Portfolio</p>
          </motion.div>

          {/* Wheel area */}
          <motion.div className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, delay: 0.6, type: "spring", stiffness: 60 }}>

            {/* Glow halo */}
            <div className="absolute rounded-full pointer-events-none"
              style={{
                width: 320, height: 320,
                background: `radial-gradient(circle, rgba(201,162,39,${0.08 + glowIntensity * 0.3}) 0%, transparent 70%)`,
                filter: `blur(${20 + glowIntensity * 35}px)`,
                transform: "translate(-50%,-50%)",
                top: "50%", left: "50%",
              }} />

            <ProgressArc progress={progress} />

            {/* Draggable wheel wrapper */}
            <motion.div
              animate={wheelControls}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              className="relative cursor-grab active:cursor-grabbing"
              style={{ touchAction: "none" }}>
              {!shattered && <ShipWheel rotation={rotation} />}
            </motion.div>

            {/* Shards */}
            {shattered && shards.map(s => <ShardPiece key={s.id} s={s} />)}
          </motion.div>

          {/* Instruction (hides once spinning starts) */}
          <motion.div className="mt-8 text-center relative z-10"
            animate={{ opacity: progress > 5 ? 0 : 1 }}
            transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 justify-center text-primary/70 text-sm">
              <span>⚓</span>
              <span className="tracking-wide">
                Spin the wheel <span className="text-primary font-semibold">360°</span> to enter
              </span>
              <span>⚓</span>
            </div>
            <p className="text-gray-600 text-xs mt-1.5 tracking-wider">
              Drag left or right — either direction counts
            </p>
          </motion.div>

          {/* Live degree counter */}
          {progress > 5 && !shattered && (
            <motion.div className="mt-6 text-center relative z-10"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <span className="text-2xl font-black"
                style={{
                  color: "#c9a227",
                  textShadow: `0 0 ${10 + glowIntensity * 30}px rgba(201,162,39,0.8)`,
                }}>
                {Math.round((progress / 100) * 360)}°
              </span>
              {progress >= 80 && (
                <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  className="text-primary text-xs mt-1 font-semibold tracking-widest uppercase">
                  {progress >= 95 ? "⚡ Almost there!" : "🔥 Keep going!"}
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Post-shatter message */}
          {shattered && (
            <motion.div className="mt-8 text-center relative z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase">
                ⚓ Welcome aboard, Captain ⚓
              </p>
              <p className="text-gray-600 text-xs mt-2 tracking-wider">
                Entering portfolio…
              </p>
            </motion.div>
          )}

          {/* Music note (shows once audio is loaded) */}
          {audioReady && !shattered && (
            <motion.div
              className="absolute top-5 right-6 text-primary/40 text-xs flex items-center gap-1.5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
              <span>🎵</span>
              <span className="tracking-wider">Pirates of the Caribbean</span>
            </motion.div>
          )}

          {/* Skip */}
          <motion.button
            className="absolute bottom-6 right-6 text-xs text-gray-700 hover:text-gray-400
                       transition duration-300 tracking-widest uppercase"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
            onClick={() => {
              if (audioRef.current) audioRef.current.pause();
              setExiting(true);
              setTimeout(onEnter, 900);
            }}>
            Skip →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}