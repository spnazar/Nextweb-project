import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
}
const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.13 } },
}

// Animated counter hook
function useCounter(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const isFloat = target.toString().includes('.')
    const numeric = parseFloat(target)
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(isFloat ? (eased * numeric).toFixed(1) : Math.floor(eased * numeric))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

const STATS = [
  { raw: 120,  display: (n) => `${n}K`, label: 'Ops / second' },
  { raw: 99.9, display: (n) => `${n}%`, label: 'Uptime SLA'   },
  { raw: 2,    display: (n) => `${n}M+`, label: 'Active users' },
]

const PARTICLES = [
  { size: 8,  color: '#FF2D78', left: '12%', top: '22%', delay: 0.3  },
  { size: 5,  color: '#9B4DFF', left: '22%', top: '40%', delay: 0.9  },
  { size: 10, color: '#00E5FF', left: '78%', top: '18%', delay: 1.5  },
  { size: 6,  color: '#FF2D78', left: '85%', top: '55%', delay: 0.5  },
  { size: 7,  color: '#9B4DFF', left:  '6%', top: '60%', delay: 2.0  },
  { size: 4,  color: '#00E5FF', left: '55%', top: '14%', delay: 1.2  },
  { size: 9,  color: '#FF2D78', left: '40%', top: '76%', delay: 0.7  },
  { size: 5,  color: '#9B4DFF', left: '92%', top: '30%', delay: 1.8  },
]

function StatCounter({ raw, display, label, started }) {
  const count = useCounter(raw, 1800, started)
  return (
    <div className="text-center">
      <div className="font-display text-2xl sm:text-3xl font-bold gradient-text tabular-nums">
        {display(count)}
      </div>
      <div className="font-mono text-[0.65rem] text-white/35 mt-1 uppercase tracking-widest">
        {label}
      </div>
    </div>
  )
}

export default function Hero() {
  const statsRef  = useRef(null)
  const [statsStarted, setStatsStarted] = useState(false)

  // Start counter when stats section enters viewport
  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsStarted(true) },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="hero"
      aria-label="Hero — NexAI AI platform"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid pt-20"
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full"
          style={{
            width: 600, height: 600,
            background: 'radial-gradient(circle, rgba(155,77,255,.22) 0%, transparent 70%)',
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          }}
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full"
          style={{
            width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(255,45,120,.15) 0%, transparent 70%)',
            bottom: 0, left: '30%',
          }}
        />
        <div className="absolute rounded-full" style={{
          width: 280, height: 280,
          background: 'radial-gradient(circle, rgba(0,229,255,.1) 0%, transparent 70%)',
          top: '8%', right: '8%',
        }} />
      </div>

      {/* Particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{ width: p.size, height: p.size, background: p.color, left: p.left, top: p.top }}
          animate={{ opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 3, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Main content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl w-full mx-auto"
      >
        {/* Badge */}
        <motion.div variants={fadeUp}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-brand-violet/40 bg-brand-violet/10 font-mono text-xs text-brand-violet"
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-brand-violet inline-block flex-shrink-0"
          />
          Powered by Neural Intelligence
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-3"
        >
          <span className="gradient-text-pink">THE BEST</span>{' '}
          <span className="text-white">AI PLATFORM</span>
          <br />
          <span className="text-white">EVER</span>
        </motion.h1>

        <motion.p variants={fadeUp}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white/90 mb-8 tracking-tight"
        >
          Scalable.
        </motion.p>

        <motion.p variants={fadeUp}
          className="text-white/55 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Our AI performs at 120K ops/sec with guaranteed neural security.
          Our adaptive algorithm enables unlimited intelligence, scaling with your ambitions.
        </motion.p>

        {/* CTA buttons — with glow on hover */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#cta"
            className="group relative px-8 py-3.5 rounded-full overflow-hidden border border-brand-violet/50 bg-brand-violet/10 text-white text-sm font-medium min-w-[155px] text-center transition-all duration-300 hover:border-brand-violet hover:bg-brand-violet/20 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(155,77,255,0.45)]"
          >
            Get started
          </a>
          <a
            href="#features"
            className="group px-8 py-3.5 rounded-full border border-white/20 text-white text-sm font-medium min-w-[155px] text-center transition-all duration-300 hover:border-white/40 hover:bg-white/5 hover:-translate-y-0.5"
          >
            Read more
            <span className="ml-1 inline-block group-hover:translate-x-1.5 transition-transform duration-200">→</span>
          </a>
        </motion.div>

        {/* Animated stats */}
        <motion.div
          ref={statsRef}
          variants={fadeUp}
          className="grid grid-cols-3 gap-4 sm:gap-10 max-w-sm mx-auto mt-14"
        >
          {STATS.map((s) => (
            <StatCounter key={s.label} {...s} started={statsStarted} />
          ))}
        </motion.div>
      </motion.div>

      {/* Illustration */}
      <div className="relative z-10 mt-10 w-full max-w-2xl mx-auto px-4" aria-hidden="true">
        <HeroIllustration />
      </div>

      {/* Bottom fade to next section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-36 z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, #050510)' }}
      />
    </section>
  )
}

function HeroIllustration() {
  return (
    <div className="relative w-full h-48 sm:h-64">
      {/* Infinity loop */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ filter: 'drop-shadow(0 0 32px rgba(155,77,255,.65))' }}
      >
        <svg width="280" height="120" viewBox="0 0 280 120" fill="none">
          <path d="M140 60C140 60 98 10 58 10C18 10 8 36 8 60C8 84 18 110 58 110C98 110 140 60 140 60Z"
            stroke="url(#g1)" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M140 60C140 60 182 110 222 110C262 110 272 84 272 60C272 36 262 10 222 10C182 10 140 60 140 60Z"
            stroke="url(#g2)" strokeWidth="12" fill="none" strokeLinecap="round" />
          <defs>
            <linearGradient id="g1" x1="8" y1="10" x2="140" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF2D78" /><stop offset="1" stopColor="#9B4DFF" />
            </linearGradient>
            <linearGradient id="g2" x1="140" y1="110" x2="272" y2="10" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9B4DFF" /><stop offset="1" stopColor="#00E5FF" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Robot left */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-4 sm:left-16 bottom-0"
      >
        <RobotSVG color="#9B4DFF" />
      </motion.div>

      {/* Robot right */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1.2, ease: 'easeInOut' }}
        className="absolute right-4 sm:right-16 bottom-0"
      >
        <RobotSVG color="#FF2D78" flipped />
      </motion.div>
    </div>
  )
}

function RobotSVG({ color, flipped = false }) {
  return (
    <svg
      width="76" height="100" viewBox="0 0 76 100" fill="none"
      style={{ transform: flipped ? 'scaleX(-1)' : 'none' }}
    >
      <rect x="20" y="42" width="36" height="30" rx="8" fill={color} fillOpacity=".15" stroke={color} strokeWidth="1.5" />
      <rect x="24" y="20" width="28" height="24" rx="6" fill={color} fillOpacity=".25" stroke={color} strokeWidth="1.5" />
      <circle cx="31" cy="31" r="5" fill={color} fillOpacity=".75" />
      <circle cx="45" cy="31" r="5" fill={color} fillOpacity=".75" />
      <circle cx="31" cy="31" r="2.5" fill="white" fillOpacity=".95" />
      <circle cx="45" cy="31" r="2.5" fill="white" fillOpacity=".95" />
      <line x1="38" y1="20" x2="38" y2="10" stroke={color} strokeWidth="2" />
      <circle cx="38" cy="8" r="4" fill={color} fillOpacity=".6" />
      <rect x="25" y="72" width="10" height="18" rx="5" fill={color} fillOpacity=".3" stroke={color} strokeWidth="1" />
      <rect x="41" y="72" width="10" height="18" rx="5" fill={color} fillOpacity=".3" stroke={color} strokeWidth="1" />
      <path d="M56 52Q70 42 76 38" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="76" cy="36" r="4" fill={color} fillOpacity=".5" />
    </svg>
  )
}
