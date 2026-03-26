import Link from 'next/link'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center px-4 bg-grid">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full" style={{
          background: 'radial-gradient(circle, rgba(155,77,255,.15) 0%, transparent 70%)',
        }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center"
      >
        <div className="font-display text-[8rem] sm:text-[12rem] font-extrabold leading-none gradient-text opacity-20 select-none">
          404
        </div>

        <div className="-mt-8 sm:-mt-12">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
            Page not found
          </h1>
          <p className="text-white/50 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet text-white text-sm font-medium hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
          >
            ← Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
