import Head from 'next/head'
import { motion } from 'framer-motion'

export const TESTIMONIALS = [
  {
    id:     'review-1',
    name:   'Sarah Chen',
    role:   'CTO at FinovaTech',
    avatar: 'SC',
    rating: 5,
    text:   'NexAI reduced our model inference costs by 73% while tripling throughput. The auto-scaling just works — we went viral overnight and nothing crashed.',
    date:   '2024-11-15',
    accent: '#9B4DFF',
    avatarBg: 'rgba(155,77,255,.18)',
    avatarBorder: 'rgba(155,77,255,.35)',
  },
  {
    id:     'review-2',
    name:   'Marcus Rivera',
    role:   'Lead Engineer at Pulseware',
    avatar: 'MR',
    rating: 5,
    text:   'I was skeptical about migrating our entire ML pipeline, but the NexAI team made it seamless. Live in 2 days, zero downtime. Genuinely shocked.',
    date:   '2024-12-03',
    accent: '#FF2D78',
    avatarBg: 'rgba(255,45,120,.15)',
    avatarBorder: 'rgba(255,45,120,.3)',
  },
  {
    id:     'review-3',
    name:   'Aisha Okonkwo',
    role:   'AI Product Manager at Luminary',
    avatar: 'AO',
    rating: 5,
    text:   'The real-time analytics dashboard alone is worth the switch. We finally understand how our models behave in production. Game-changer for our team.',
    date:   '2025-01-20',
    accent: '#00E5FF',
    avatarBg: 'rgba(0,229,255,.12)',
    avatarBorder: 'rgba(0,229,255,.25)',
  },
  {
    id:     'review-4',
    name:   'Tom Brecker',
    role:   'Founder at DataNaut',
    avatar: 'TB',
    rating: 5,
    text:   'As a tiny startup we needed enterprise-grade AI without enterprise prices. NexAI delivered exactly that. We compete with players 100× our size.',
    date:   '2025-02-08',
    accent: '#FF8C42',
    avatarBg: 'rgba(255,140,66,.12)',
    avatarBorder: 'rgba(255,140,66,.25)',
  },
]

// schema.org JSON-LD
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'NexAI Platform',
  description: 'AI infrastructure platform for scalable machine learning deployments',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: String(TESTIMONIALS.length),
    bestRating: '5',
  },
  review: TESTIMONIALS.map((t) => ({
    '@type': 'Review',
    author:       { '@type': 'Person', name: t.name, jobTitle: t.role },
    reviewRating: { '@type': 'Rating', ratingValue: t.rating, bestRating: 5 },
    reviewBody:   t.text,
    datePublished: t.date,
  })),
}

const TRUST_NAMES = ['Acme Corp', 'Vertex Labs', 'DataStream', 'PulseAI', 'NovaTech']

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#FF2D78" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="relative py-24 sm:py-32 overflow-hidden"
      >
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,45,120,.07) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block font-mono text-xs tracking-[.2em] uppercase text-brand-cyan mb-4">
              Social Proof
            </span>
            <h2 id="testimonials-heading" className="font-display text-4xl sm:text-5xl font-extrabold text-white">
              Loved by builders <span className="gradient-text">worldwide</span>
            </h2>
            <p className="mt-3 font-mono text-xs text-white/35">★ 4.9/5 average · 2,400+ reviews</p>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative flex flex-col gap-4 p-6 rounded-2xl border border-white/[0.07] bg-brand-card/80 backdrop-blur-sm"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.05)' }}
                itemScope
                itemType="https://schema.org/Review"
              >
                {/* Quote decoration */}
                <span
                  className="pointer-events-none absolute top-4 right-5 font-display text-4xl leading-none opacity-12 select-none"
                  style={{ color: t.accent }}
                  aria-hidden="true"
                >
                  "
                </span>

                <Stars />

                <p className="text-white/68 text-sm leading-relaxed flex-1" itemProp="reviewBody">
                  {t.text}
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-white/[0.07]">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                    style={{
                      background: t.avatarBg,
                      color:      t.accent,
                      border:     `1px solid ${t.avatarBorder}`,
                    }}
                    aria-hidden="true"
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-white" itemProp="author">{t.name}</div>
                    <div className="text-white/38 text-xs">{t.role}</div>
                  </div>
                </div>

                <meta itemProp="datePublished" content={t.date} />
              </motion.article>
            ))}
          </div>

          {/* Trust logos */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[.2em] text-white/25 mb-8">
              Trusted by teams at
            </p>
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 items-center">
              {TRUST_NAMES.map((name) => (
                <span key={name} className="font-display font-bold text-lg text-white/18 hover:text-white/38 transition-colors duration-200 tracking-tight">
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
