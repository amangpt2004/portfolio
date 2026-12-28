// Uses the same `motion` package as premium.jsx. Styles live in premium.css.
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches;

function DepthChip({ label, pos, depth, sx, sy }) {
  const x = useTransform(sx, [0, 1], [depth, -depth]);
  const y = useTransform(sy, [0, 1], [depth, -depth]);
  return <motion.span className="px-pt-chip" style={{ ...pos, x, y, z: 70 }}>{label}</motion.span>;
}

/* Hero portrait.
   - 3D tilt and depth parallax follow the cursor
   - a "torch light" follows the cursor and brightens the sequins and the video
   - scrolling drifts and zooms the photo
   - `video` (optional): Google Flow / Veo clip layered over the photo.
       mode="loop" plays it on repeat
       mode="scrub" ties playback to scroll position (export with every frame a keyframe)
   <HeroPortrait src="/assets/profile.webp" video="/assets/hero-loop.mp4"
     chips={[{label:'Kotlin',pos:{top:'10%',right:'-5%'},depth:40}]} /> */
export function HeroPortrait({ src = '/assets/profile.webp', video, mode = 'loop', alt = 'Aman Gupta', chips = [], children }) {
  const box = useRef(null), vid = useRef(null);
  const rm = reduced();
  const mx = useMotionValue(0.5), my = useMotionValue(0.5), lit = useMotionValue(0.35);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const sl = useSpring(lit, { stiffness: 160, damping: 20 });
  const rotY = useTransform(sx, [0, 1], [-9, 9]);
  const rotX = useTransform(sy, [0, 1], [7, -7]);
  const ptrX = useTransform(sx, [0, 1], [14, -14]);
  const ptrY = useTransform(sy, [0, 1], [10, -10]);
  const light = useTransform([sx, sy, sl], ([x, y, l]) =>
    `radial-gradient(circle ${Math.max(1, l * 260)}px at ${x * 100}% ${y * 100}%, rgba(255,255,255,.85), rgba(255,255,255,0) 70%)`);

  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const zoom = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  useMotionValueEvent(scrollYProgress, 'change', p => {
    const v = vid.current;
    if (mode === 'scrub' && v && v.duration) v.currentTime = Math.min(p * 1.4, 1) * v.duration;
  });

  const move = e => {
    if (e.pointerType === 'touch') return;
    const b = e.currentTarget.getBoundingClientRect();
    if (!b.width || !b.height) return;
    mx.set(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)));
    my.set(Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)));
    lit.set(1);
  };
  const leave = () => { mx.set(0.5); my.set(0.5); lit.set(0.35); };

  return (
    <div className="px-portrait" ref={box}
      onPointerMove={rm ? undefined : move}
      onPointerEnter={rm ? undefined : () => lit.set(1)}
      onPointerLeave={rm ? undefined : leave}>
      <motion.div className="px-pt-card" style={rm ? undefined : { rotateX: rotX, rotateY: rotY }}>
        <div className="px-pt-frame">
          <motion.div className="px-pt-scroll" style={rm ? undefined : { y: drift, scale: zoom }}>
            <motion.div className="px-pt-ptr" style={rm ? undefined : { x: ptrX, y: ptrY }}>
              <img className="px-pt-img base" src={src} alt={alt} draggable="false" />
              {video && (
                <video ref={vid} className="px-pt-img" src={video} poster={src} muted playsInline preload="auto"
                  loop={mode === 'loop'} autoPlay={mode === 'loop'}
                  onCanPlay={e => { e.currentTarget.style.opacity = 1; }} />
              )}
            </motion.div>
          </motion.div>
          <div className="px-pt-shade" />
          {!rm && <motion.div className="px-pt-light" style={{ background: light }} />}
          {children}
        </div>
        {!rm && chips.map(c => <DepthChip key={c.label} sx={sx} sy={sy} {...c} />)}
      </motion.div>
    </div>
  );
}

function Pill({ x, y, i }) {
  const sx = useSpring(x, { stiffness: 150 - i * 30, damping: 15 + i * 3 });
  const sy = useSpring(y, { stiffness: 150 - i * 30, damping: 15 + i * 3 });
  const vx = useVelocity(sx), vy = useVelocity(sy), last = useRef(0);
  const rotate = useTransform([vx, vy], ([a, b]) => {
    if (Math.hypot(a, b) > 60) last.current = (Math.atan2(b, a) * 180) / Math.PI;
    return last.current;
  });
  const stretch = useTransform([vx, vy], ([a, b]) => 1 + Math.min(Math.hypot(a, b) / 1800, 0.7));
  const squash = useTransform(stretch, s => 1 / s);
  const w = 46 - i * 11, h = 20 - i * 4.5;
  return <motion.div className="px-pill" style={{ x: sx, y: sy, rotate, scaleX: stretch, scaleY: squash, width: w, height: h, opacity: 1 - i * 0.28 }} />;
}

function Burst({ x, y }) {
  return (
    <div className="px-burst" style={{ left: x, top: y }}>
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return <motion.i key={k} initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: (a * 180) / Math.PI }}
          animate={{ x: Math.cos(a) * 70, y: Math.sin(a) * 70, opacity: 0, scale: 0.3 }} transition={{ duration: 0.7, ease: 'easeOut' }} />;
      })}
    </div>
  );
}

/* A glossy medicine capsule (matches Medico Reminder) that trails the cursor with spring lag.
   It rotates toward its direction of travel and squash-stretches with speed.
   Clicking bursts small pills. Mount once in <App/> next to <PremiumCursor/>. */
export function CapsuleFollower({ count = 3 }) {
  const rm = reduced();
  const [active, setActive] = useState(() => finePointer() && !reduced());
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    if (rm) return;

    const move = e => {
      if (e.pointerType === 'touch') return;
      if (!active) setActive(true);
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const down = e => {
      if (e.pointerType === 'touch') return;
      const id = performance.now();
      setBursts(b => [...b, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setBursts(b => b.filter(p => p.id !== id)), 800);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
    };
  }, [rm, active, x, y]);

  if (rm || !active) return null;
  return (
    <>
      {Array.from({ length: count }, (_, i) => <Pill key={i} i={i} x={x} y={y} />)}
      {bursts.map(b => <Burst key={b.id} x={b.x} y={b.y} />)}
    </>
  );
}

/* Wrap a grid of cards: it skews slightly with scroll speed for a fluid feel.
   Do not wrap pinned or position:sticky sections. */
export function VelocitySkew({ children, max = 5, className = '' }) {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 40 });
  const skewY = useTransform(v, [-3000, 0, 3000], [-max, 0, max]);
  return <motion.div className={className} style={reduced() ? undefined : { skewY }}>{children}</motion.div>;
}
