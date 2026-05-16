'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import Logo from './Logo'

// ─── Headline animation ──────────────────────────────────────────────────────
const HEADLINE = 'We Are Building the Future of Africa through Innovation'
const WORDS = HEADLINE.split(' ')

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.3,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
  },
})

// ─── Component ───────────────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-navy-deep"
      aria-label="Hero"
    >
      {/* ── Background texture layer (blurred independently so text stays sharp) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-6px',
          zIndex: 0,
          background: [
            'radial-gradient(ellipse 85% 70% at 12% 8%, rgba(28,30,170,0.65) 0%, transparent 55%)',
            'repeating-linear-gradient(-40deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 1px, transparent 9px)',
            'linear-gradient(148deg, #18188a 0%, #141468 40%, #0d0d52 75%, #090930 100%)',
          ].join(', '),
          filter: 'blur(2px)',
        }}
      />

      {/* ── Header / Logo ── */}
      <header className="relative z-10 px-8 md:px-12 lg:px-20 pt-10">
        <Logo theme="dark" size={168} />
      </header>

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-1 items-center w-full max-w-[1440px] mx-auto px-8 md:px-12 lg:px-20 py-16">
        <div className="w-full">

          {/* Eyebrow */}
          <motion.p
            className="eyebrow mb-8"
            style={{ fontSize: 15, letterSpacing: '0.25em' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            COMING SOON · ACCRA, GHANA
          </motion.p>

          {/* Animated headline — very large, bold, full-width */}
          <motion.h1
            className="font-heading text-white leading-[1.0] mb-10"
            style={{
              fontSize: 'clamp(52px, 8vw, 112px)',
              fontWeight: 800,
              maxWidth: '1100px',
            }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label={HEADLINE}
          >
            {WORDS.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                style={{ display: 'inline-block', marginRight: '0.22em' }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Supporting paragraph */}
          <motion.p
            className="font-body text-muted-blue leading-relaxed mb-6"
            style={{ fontSize: 'clamp(17px, 1.5vw, 22px)', maxWidth: '720px' }}
            variants={fadeUp(1.0)}
            initial="hidden"
            animate="visible"
          >
            Leoel Holdings is an innovation-driven venture studio and commercialisation
            platform. We research Africa&apos;s challenges, build market-fit solutions, and
            scale ventures designed to deliver better services, create lasting value, and
            endure across generations.
          </motion.p>

          {/* Secondary italic line */}
          <motion.p
            className="font-body italic text-sunset-gold mb-12"
            style={{ fontSize: 'clamp(15px, 1.2vw, 18px)' }}
            variants={fadeUp(1.2)}
            initial="hidden"
            animate="visible"
          >
            We are currently building, and we would like to hear from you.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeUp(1.4)} initial="hidden" animate="visible">
            <Link
              href="#contact"
              className={[
                'inline-block font-heading font-bold uppercase text-royal-blue',
                'bg-sunset-gold border-2 border-transparent',
                'px-8 py-4',
                'transition-all duration-200',
                'hover:bg-transparent hover:border-sunset-gold hover:text-sunset-gold',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset-gold focus-visible:ring-offset-2 focus-visible:ring-offset-royal-blue',
              ].join(' ')}
              style={{ letterSpacing: '0.06em', fontSize: 13 }}
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-8 w-full flex justify-center"
        aria-hidden="true"
      >
        <ChevronDown
          className="text-sunset-gold animate-bounce-y"
          width={24}
          height={24}
          strokeWidth={1.5}
        />
      </div>
    </section>
  )
}
