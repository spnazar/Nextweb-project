import { motion } from 'framer-motion'

const MARQUEE_ITEMS = [
  'Neural Networks', 'LLM Fine-Tuning', 'RAG Pipelines', 'Vector Search',
  'Auto-Scaling', 'Real-Time Inference', 'Model Monitoring', 'Edge Deployment',
]
const MARQUEE_DOUBLED = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

const SOLUTIONS = [
  {
    tag:   'Enterprise',
    title: 'AI at Scale',
    desc:  'Deploy production-grade models to millions of users without worrying about infrastructure. We handle the hard parts so you can focus on building.',
    accent:      '#9B4DFF',
    tagBg:       'rgba(155,77,255,.12)',
    tagBorder:   'rgba(155,77,255,.28)',
    glowColor:   'rgba(155,77,255,.12)',
  },
  {
    tag:   'Startup',
    title: 'Zero to Shipped',
    desc:  'Prototype to production in days, not months. Pre-built templates, no DevOps required — pay only for what you use.',
    accent:      '#FF2D78',
    tagBg:       'rgba(255,45,120,.12)',
    tagBorder:   'rgba(255,45,120,.28)',
    glowColor:   'rgba(255,45,120,.12)',
  },
  {
    tag:   'Research',
    title: 'Frontier Experiments',
    desc:  'Access cutting-edge compute for training and evaluation. Seamless experiment tracking and reproducibility built in.',
    accent:      '#00E5FF',
    tagBg:       'rgba(0,229,255,.1)',
    tagBorder:   'rgba(0,229,255,.22)',
    glowColor:   'rgba(0,229,255,.08)',
  },
]

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="solutions-heading"
      className="relative py-20 overflow-hidden"
    >
      {/* ── Marquee with fade edges ── */}
      <div className="overflow-hidden border-y border-white/[0.07] py-3.5 mb-24 marquee-fade" aria-hidden="true">
        <div className="flex animate-marquee gap-8 whitespace-nowrap">
          {MARQUEE_DOUBLED.map((item, i) => (
            <div key={i} className="flex items-center gap-4 flex-shrink-0">
              <span className="font-mono text-xs uppercase tracking-[.15em] text-white/28">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-violet flex-shrink-0 opacity-60" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block font-mono text-xs tracking-[.2em] uppercase text-brand-pink mb-4">
            Solutions
          </span>
          <h2
            id="solutions-heading"
            className="font-display text-4xl sm:text-5xl font-extrabold text-white"
          >
            Pick your <span className="gradient-text">growth path</span>
          </h2>
        </motion.div>

        {/* ✅ id="solutions" — якорь из navbar теперь работает */}
        <div id="solutions" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOLUTIONS.map((s, i) => (
            <motion.article
              key={s.tag}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.22 } }}
              className="group relative p-8 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-brand-card to-brand-dark overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 50% 0%, ${s.glowColor} 0%, transparent 65%)` }}
              />

              <span
                className="inline-block font-mono text-xs uppercase tracking-[.15em] px-3 py-1 rounded-full mb-6"
                style={{ background: s.tagBg, color: s.accent, border: `1px solid ${s.tagBorder}` }}
              >
                {s.tag}
              </span>

              <h3 className="font-display text-2xl font-bold text-white mb-4">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-8">{s.desc}</p>

              <a
                href="#cta"
                className="group/link flex items-center gap-2 text-sm font-medium transition-gap"
                style={{ color: s.accent }}
              >
                Learn more
                <span className="group-hover/link:translate-x-1.5 transition-transform duration-200 inline-block">→</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
