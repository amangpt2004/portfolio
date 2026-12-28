/* eslint-disable react-refresh/only-export-components */
// premium.jsx: drop-in interaction kit for a React 19 + Motion + Lenis site.
import { useEffect, useRef, useState } from 'react';
import {
  motion, animate, useInView, useMotionValue, useMotionValueEvent, useScroll,
  useSpring, useTransform, useVelocity, useAnimationFrame,
} from 'motion/react';

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches;

/* Thin green progress bar. Mount once in <App/>. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div className="px-progress" style={{ scaleX }} />;
}

/* Capsule Cursor Follower: Dot + lagging capsule ring. Mount once in <App/>.
   - Smoothly stretches into a horizontal capsule badge on [data-cursor] elements
   - Expands on links/buttons
   - Morphs into a vertical text capsule on inputs
   - Automatically disabled on touch / coarse pointer devices and prefers-reduced-motion */
export function PremiumCursor() {
  const [active, setActive] = useState(() => finePointer() && !reduced());
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 280, damping: 26, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 280, damping: 26, mass: 0.5 });
  const [mode, setMode] = useState({ kind: '', label: '' });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePointerWake = (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        if (!reduced() && !active) {
          setActive(true);
        }
      }
    };

    const updatePointer = () => {
      const isFine = (finePointer() || active) && !reduced();
      setActive(isFine);
      if (!isFine) {
        document.documentElement.classList.remove('px-cursor');
        setVisible(false);
      }
    };

    const mediaFine = window.matchMedia('(hover:hover) and (pointer:fine)');
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaFine.addEventListener?.('change', updatePointer);
    mediaReduced.addEventListener?.('change', updatePointer);
    window.addEventListener('pointermove', handlePointerWake, { passive: true });

    return () => {
      mediaFine.removeEventListener?.('change', updatePointer);
      mediaReduced.removeEventListener?.('change', updatePointer);
      window.removeEventListener('pointermove', handlePointerWake);
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    document.documentElement.classList.add('px-cursor');

    const move = e => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      if (!visible) setVisible(true);
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = e => {
      if (e.pointerType === 'touch') return;
      const t = e.target;
      const v = t.closest?.('[data-cursor]');
      if (v) return setMode({ kind: 'view', label: v.dataset.cursor || '' });
      if (t.closest?.('input,textarea')) return setMode({ kind: 'text', label: '' });
      if (t.closest?.('a,button,[role=button],[data-magnetic]')) return setMode({ kind: 'link', label: '' });
      setMode({ kind: '', label: '' });
    };

    const leave = () => {
      setVisible(false);
      setMode({ kind: '', label: '' });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
      document.documentElement.classList.remove('px-cursor');
    };
  }, [active, visible, x, y]);

  if (!active || !visible) return null;

  return (
    <>
      <motion.div
        className={`px-dot ${mode.kind ? `is-${mode.kind}` : ''}`}
        style={{ x, y }}
      />
      <motion.div
        className={`px-ring ${mode.kind} ${mode.label ? 'has-label' : ''}`}
        style={{ x: rx, y: ry }}
      >
        {mode.label ? <span>{mode.label}</span> : null}
      </motion.div>
    </>
  );
}

/* Wrap buttons so they pull toward the pointer. <Magnetic><button/></Magnetic>
   Includes touch guard to avoid sticky drag or tap displacement on mobile devices. */
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = e => {
    if (e.pointerType === 'touch' || !finePointer() || reduced()) return;
    if (!ref.current) return;
    const b = ref.current.getBoundingClientRect();
    x.set((e.clientX - b.left - b.width / 2) * strength);
    y.set((e.clientY - b.top - b.height / 2) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      data-magnetic
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ x: sx, y: sy, display: 'inline-block' }}
    >
      {children}
    </motion.span>
  );
}

/* Card with a cursor-following spotlight. Pair with premium.css.
   Includes touch guard to prevent sticky radial gradients on tap. */
export function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const onMove = e => {
    if (e.pointerType === 'touch' || !finePointer()) return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - b.top}px`);
  };

  const onLeave = e => {
    e.currentTarget.style.removeProperty('--mx');
    e.currentTarget.style.removeProperty('--my');
  };

  return (
    <Tag
      className={`px-spot ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* 3D tilt for the profile photo, phone mockups and architecture stack.
   Includes touch guard to prevent unwanted 3D rotation during touch scroll. */
export function Tilt({ children, max = 10, className = '' }) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const move = e => {
    if (e.pointerType === 'touch' || !finePointer() || reduced()) return;
    if (!e.currentTarget) return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * max * 2);
    rx.set(-((e.clientY - b.top) / b.height - 0.5) * max * 2);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={className} style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={move}
        onPointerLeave={reset}
        onPointerCancel={reset}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Headline whose words rise through a mask when scrolled into view. */
export function SplitHeading({ children, as: Tag = 'h2', className = '', ...rest }) {
  const text = String(children);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return (
    <Tag ref={ref} className={className} aria-label={text} {...rest}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="px-w" aria-hidden="true">
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%' }}
            animate={inView || reduced() ? { y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.2, 0.7, 0.1, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* Count-up number: <Counter to={4} /> */
export function Counter({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: reduced() ? 0 : duration,
      ease: 'easeOut',
      onUpdate: v => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => c.stop();
  }, [inView, to, suffix, duration]);
  return <span ref={ref}>0{suffix}</span>;
}

/* Marquee that speeds up and reverses with scroll velocity. */
const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function VelocityMarquee({ items, speed = 4, className = '' }) {
  const x = useMotionValue(0), dir = useRef(1);
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(v, [-2500, 0, 2500], [-5, 0, 5], { clamp: false });
  const xp = useTransform(x, p => `${p}%`);
  useAnimationFrame((_, dt) => {
    if (reduced()) return;
    const b = boost.get();
    if (b < -0.05) dir.current = -1;
    else if (b > 0.05) dir.current = 1;
    x.set(wrap(-50, 0, x.get() - dir.current * speed * (1 + Math.abs(b)) * (dt / 1000)));
  });
  return (
    <div className={`px-marq ${className}`}>
      <motion.div className="px-track" style={{ x: xp }}>
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* Scroll-Velocity Skew hook: returns degrees of vertical skew based on scroll velocity.
   Momentum is smoothed with a spring and clamped to [-maxSkew, maxSkew].
   Returns 0 for prefers-reduced-motion. */
export function useScrollVelocitySkew(factor = 0.0014, maxSkew = 3.5) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 45, stiffness: 350 });
  const skewY = useTransform(smoothVelocity, v => {
    if (reduced()) return 0;
    const deg = v * factor;
    if (Math.abs(deg) < 0.01) return 0;
    return Math.max(-maxSkew, Math.min(maxSkew, deg));
  });
  return skewY;
}

/* VelocitySkew container: applies vertical skew to content driven by scroll momentum. */
export function VelocitySkew({ children, factor = 0.0014, maxSkew = 3.5, className = '' }) {
  const skewY = useScrollVelocitySkew(factor, maxSkew);
  const skewStyle = useTransform(skewY, deg => `${deg}deg`);

  if (reduced()) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      style={{
        skewY: skewStyle,
        transformOrigin: '50% 50%',
        willChange: 'transform',
      }}
    >
      {children}
    </motion.div>
  );
}

/* Hide the navbar on scroll down, show on scroll up:
   const hidden = useHideOnScroll(); <nav className={hidden ? 'nav-hidden' : ''}> */
export function useHideOnScroll(threshold = 160) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, 'change', y => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > threshold);
  });
  return hidden;
}

/* 0 to 1 progress through a tall section. Use for the Medico screens,
   the timeline line (scaleY) and the architecture stack depth. */
export function useSectionProgress(ref) {
  return useScroll({ target: ref, offset: ['start start', 'end end'] }).scrollYProgress;
}

export { HeroPortrait, CapsuleFollower } from './portrait';

