import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Lightning Performance',
    desc:  'Process 120,000 operations per second with sub-millisecond latency. Our distributed neural engine never slows down, even under maximum load.',
    accent: '#FF2D78',
    lineClass: 'card-line-pink',
    num: '01',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Enterprise Security',
    desc:  'Military-grade encryption with zero-knowledge proofs. Your data never leaves your infrastructure — we guarantee it, cryptographically.',
    accent: '#9B4DFF',
    lineClass: 'card-line-violet',
    num: '02',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: 'Infinitely Scalable',
    desc:  'Auto-scales from a single prototype to millions of concurrent users. No config, no downtime, no ops team required.',
    accent: '#00E5FF',
    lineClass: 'card-line-cyan',
    num: '03',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    ),
    title: 'Global Edge Network',
    desc:  '290+ PoPs worldwide ensure under 10ms response times anywhere on the planet. Truly borderless intelligence.',
    accent: '#FF8C42',
    lineClass: 'card-line-orange',
    num: '04',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Real-time Analytics',
    desc:  'Deep observability into every inference. Dashboards refresh in milliseconds, not minutes. Know exactly what your AI is doing.',
    accent: '#9B4DFF',
    lineClass: 'card-line-violet',
    num: '05',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'No-Code Integration',
    desc:  'Connect to 400+ services via drag-and-drop workflows. REST, GraphQL, webhooks, and native SDKs for every major language.',
    accent: '#FF2D78',
    lineClass: 'card-line-pink',
    num: '06',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute rounded-full" style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(155,77,255,.1) 0%, transparent 70%)',
          top: '50%', left: -200, transform: 'translateY(-50%)',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-block font-mono text-xs tracking-[.2em] uppercase text-brand-violet mb-4">
            Why NexAI
          </span>
          <h2 id="features-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Built for the future,{' '}
            <span className="gradient-text">ready today</span>
          </h2>
          <p className="mt-5 text-white/50 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Six core advantages that make NexAI the platform of choice for teams
            building the next generation of intelligent products.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -10, transition: { duration: 0.22 } }}
              className="group relative p-6 sm:p-7 rounded-2xl border border-white/[0.07] bg-brand-card/80 backdrop-blur-sm overflow-hidden cursor-default"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.05)' }}
            >
              {/* Top accent line on hover */}
              <div className={`absolute top-0 left-6 right-6 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${f.lineClass}`} />

              {/* Card glow on hover */}
              <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 30% 20%, ${f.accent}0D 0%, transparent 60%)` }}
              />

              {/* Icon — glows on hover */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 flex-shrink-0 transition-shadow duration-300 group-hover:shadow-[0_0_18px_rgba(0,0,0,0.3)]"
                style={{
                  background: `${f.accent}18`,
                  border:     `1px solid ${f.accent}30`,
                  color:       f.accent,
                }}
              >
                {f.icon}
              </motion.div>

              <h3 className="font-display text-lg font-bold text-white mb-3">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>

              <span className="absolute top-4 right-5 font-mono text-xs opacity-[0.18]" style={{ color: f.accent }}>
                {f.num}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
