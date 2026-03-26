import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section
      id="cta"
      aria-label="Call to action — get started for free"
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-white/[0.1] overflow-hidden text-center px-8 py-16 sm:px-16 sm:py-20"
          style={{
            background:  'linear-gradient(135deg, rgba(155,77,255,.08), rgba(255,45,120,.05))',
            boxShadow:   '0 0 80px rgba(155,77,255,.13)',
          }}
        >
          {/* ✅ Spinning rings via Tailwind animate classes — не инлайн-стили */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 rounded-full border border-brand-violet/[0.1] animate-spin-slow" />
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-72 h-72 rounded-full border border-brand-pink/[0.1] animate-spin-slow-r" />
          </div>

          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block font-mono text-xs tracking-[.2em] uppercase text-brand-violet mb-5"
            >
              Start for free
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            >
              Ready to build{' '}
              <span className="gradient-text">the future?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-white/50 text-lg max-w-lg mx-auto mb-10 leading-relaxed"
            >
              Join 2 million developers already using NexAI. Free tier includes 10K
              requests/month. No credit card required.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="https://github.com/spnazar"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet text-white text-sm font-medium hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(155,77,255,.4)] transition-all duration-200"
              >
                Get started free →
              </a>
              <a
                href="#"
                className="px-8 py-4 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/5 hover:border-white/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                Book a demo
              </a>
            </motion.div>

            <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[.1em] text-white/20">
              No credit card · Cancel anytime · GDPR compliant
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
