'use client'

import Link from 'next/link'
import { sitePath } from '@/data/site-path'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'
import {
  ArrowRight,
  Code2,
  Database,
  Users,
  ShieldCheck,
  Server,
  Zap,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Layers,
  Award,
  ChevronRight,
} from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { ScrollToTop } from '@/components/ScrollToTop'
import { ProjectCard } from '@/components/ProjectCard'
import { HeroArchitectureUI } from '@/components/HeroArchitectureUI'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'
import { profile } from '@/data/profile'

const stats = [
  { label: 'Featured Projects', value: 4, suffix: '+' },
  { label: 'Happy Families', value: 150, suffix: '+' },
  { label: 'Site Visits Guided', value: 500, suffix: '+' },
  { label: 'Indore Localities', value: 15, suffix: '+' },
]

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let start: number | null = null
    const duration = 1400

    const tick = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setDisplay(Math.round(value * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }

    const frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}

function MagneticButton({
  href,
  children,
  className,
  target,
  rel,
  download,
}: {
  href: string
  children: React.ReactNode
  className?: string
  target?: string
  rel?: string
  download?: boolean | string
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 })

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = event.clientX - rect.left - rect.width / 2
    const offsetY = event.clientY - rect.top - rect.height / 2
    x.set(offsetX * 0.35)
    y.set(offsetY * 0.35)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href={sitePath(href)}
      target={target}
      rel={rel}
      download={download}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onMouseEnter={handleMove}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.a>
  )
}

function ParticleField() {
  const particles = Array.from({ length: 18 }, (_, index) => ({
    left: (index * 17 + 7) % 100,
    top: (index * 23 + 11) % 100,
    size: (index % 4) + 2,
    delay: index * 0.2,
    duration: 3.5 + (index % 5) * 0.7,
  }))

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white/30"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            boxShadow: '0 0 20px rgba(255,255,255,0.35)',
          }}
          animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -18, 0], x: [0, index % 2 === 0 ? 10 : -10, 0] }}
          transition={{ duration: particle.duration, repeat: Infinity, ease: 'easeInOut', delay: particle.delay }}
        />
      ))}
    </div>
  )
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      const textLines = gsap.utils.toArray<HTMLElement>('.hero-word')
      gsap.fromTo(
        textLines,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: 'power3.out' }
      )

      gsap.fromTo(
        '.hero-badge',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' }
      )

      gsap.fromTo(
        '.hero-copy',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.35, ease: 'power3.out' }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    mouseX.set(x * 18)
    mouseY.set(y * 18)
    rotateY.set(x * 10)
    rotateX.set(y * -10)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    rotateX.set(0)
    rotateY.set(0)
  }

  // Featured Indore real estate projects
  const featuredProjects = [
    projects.find(p => p.id === 'arihant-pride')!,
    projects.find(p => p.id === 'navratan-gold-city')!,
    projects.find(p => p.id === 'parshwanath-green-patel')!,
    projects.find(p => p.id === 'vinayak-grand')!,
  ].filter(Boolean)

  return (
    <div className="relative overflow-hidden bg-[#0b1324] text-white">
      {/* Background Ambience */}
      <div className="aurora-shell pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.09),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_30%)]" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-20 h-56 w-56 rounded-full border border-blue-400/15 shadow-[0_0_80px_rgba(59,130,246,0.20)]" />
      <div className="pointer-events-none absolute left-28 bottom-20 h-40 w-40 rounded-full border border-emerald-300/15 shadow-[0_0_70px_rgba(16,185,129,0.16)]" />
      <ParticleField />

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Status Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.24em] text-sky-200 sm:text-xs">
                  <Sparkles size={13} className="text-sky-300" />
                  Real Estate Advisor
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Indore, Madhya Pradesh
                </span>
              </div>

              {/* Title & Headings */}
              <div className="space-y-3 sm:space-y-4">
                <p className="text-xs uppercase tracking-[0.32em] text-sky-200/80 sm:text-sm">
                  Trusted Property Partner
                </p>
                <h1 className="text-4xl font-black leading-[0.92] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  <span className="hero-word block">Kapil</span>
                  <span className="hero-word block bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    Yaduwanshi
                  </span>
                </h1>
              </div>

              {/* Bio Summary */}
              <p className="hero-copy max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Helping families and investors find <strong>verified residential plots, gated townships, and modern homes</strong> across <strong>Indore</strong>—featuring Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.
              </p>

              {/* CTA Buttons */}
              <div className="hero-copy flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <MagneticButton
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3.5 text-xs font-bold text-white shadow-[0_20px_60px_rgba(59,130,246,0.28)] transition duration-300 hover:brightness-110 sm:px-6 sm:py-4 sm:text-sm"
                >
                  Explore Indore Projects <ArrowRight size={16} />
                </MagneticButton>

                <MagneticButton
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-3.5 text-xs font-bold text-emerald-200 shadow-[0_0_30px_rgba(16,185,129,0.25)] transition duration-300 hover:bg-emerald-500/25 sm:px-6 sm:py-4 sm:text-sm"
                >
                  <MessageCircle size={16} />
                  WhatsApp Direct
                </MagneticButton>

                <MagneticButton
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-xs font-semibold text-slate-100 transition duration-300 hover:border-blue-400/40 hover:bg-white/[0.08] sm:px-6 sm:py-4 sm:text-sm"
                >
                  Book Site Visit
                </MagneticButton>
              </div>

              {/* Stats Counters Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 + index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 shadow-glow sm:p-5"
                  >
                    <p className="text-2xl font-black text-sky-300 sm:text-3xl">
                      <CountUp value={item.value} suffix={item.suffix} />
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Interactive Backend Architecture UI */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="relative mx-auto w-full max-w-[760px]"
            >
              <div className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-violet-100/10 blur-3xl" />
              <div className="absolute -right-10 bottom-12 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl" />
              <motion.div
                style={{ x: mouseX, y: mouseY, rotateX, rotateY }}
                className="relative"
              >
                <HeroArchitectureUI />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE REAL ESTATE PILLARS */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Verified Properties. Transparent Deals. Prime Indore."
            subtitle="From first site visit to final registry, we make buying residential plots and homes in Indore simple, safe, and rewarding."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Gated Townships & Plots',
                text: 'Curated residential communities featuring wide roads, landscaped parks, 24/7 security, and strong appreciation potential.',
                icon: Code2,
                color: 'from-blue-500/20 to-indigo-500/20 text-sky-300',
              },
              {
                title: 'RERA & Clear Documentation',
                text: 'Transparent title verification, colony approvals, bank loan coordination, and smooth property registration support.',
                icon: Database,
                color: 'from-emerald-500/20 to-teal-500/20 text-emerald-300',
              },
              {
                title: 'Guided Indore Site Visits',
                text: 'Personalized property tours across Indore’s top growth corridors with honest pricing and layout comparisons.',
                icon: Users,
                color: 'from-sky-500/20 to-blue-500/20 text-blue-300',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                  className="rounded-[2rem] border border-white/10 bg-[#0e172a]/90 p-8 shadow-[0_30px_80px_rgba(4,10,24,0.35)] transition duration-300 hover:border-blue-400/35 hover:bg-[#131f38]"
                >
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg`}
                  >
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.text}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED INDORE PROJECTS SECTION */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 border-t border-white/10 bg-slate-950/40">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div>
              <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-200">
                Indore Developments
              </span>
              <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl lg:text-4xl">
                Featured Real Estate Projects
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                Explore premier residential townships, green enclaves, and plotted communities across Indore.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-slate-900 px-5 py-2.5 text-xs font-bold text-sky-200 transition hover:bg-blue-500/15"
            >
              <span>View All {projects.length} Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {featuredProjects.map(project => (
              <ProjectCard
                key={project.id || project.title}
                id={project.id}
                title={project.title}
                company={project.company}
                category={project.category}
                description={project.description}
                longDescription={project.longDescription}
                tech={project.tech}
                featured={project.featured}
                image={project.image}
                links={project.links}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL STACK HIGHLIGHT STRIP */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-slate-900/90 p-8 shadow-glow sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Indore Property Services
                </span>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  End-to-End Guidance for Homebuyers &amp; Investors
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  From shortlisting the right locality in Indore to arranging site visits, home loan coordination, and final registry, every step is handled with clarity and care.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/skills"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:text-white"
                  >
                    <span>About Kapil Yaduwanshi</span>
                  </Link>
                </div>
              </div>

              {/* Quick Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { name: 'Arihant Pride', level: 'Indore', tag: 'Residential Living' },
                  { name: 'Navratan Gold City', level: 'Indore', tag: 'Plotted Township' },
                  { name: 'Parshwanath Nath Green Patel', level: 'Indore', tag: 'Green Enclave' },
                  { name: 'Vinayak Grand', level: 'Indore', tag: 'Grand Living' },
                  { name: 'RERA & Legal', level: 'Verified', tag: 'Clear Title' },
                  { name: 'Site Visits', level: 'Daily', tag: 'Guided Tours' },
                ].map(item => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 transition hover:border-blue-400/30"
                  >
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-sky-300">{item.level}</p>
                    <p className="mt-1 text-[10px] text-slate-400">{item.tag}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-blue-400/30 bg-gradient-to-br from-blue-950/40 via-slate-900/90 to-emerald-950/30 p-8 shadow-[0_20px_80px_rgba(59,130,246,0.14)] backdrop-blur-md sm:p-14">
            <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-sky-200">
              Book a Site Visit
            </span>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl lg:text-5xl">
              Looking for Your Ideal Property in Indore?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Connect with Kapil Yaduwanshi for floor plans, plot availability, transparent pricing, and guided site visits across Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110 sm:text-sm"
              >
                <span>Schedule a Visit</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-3.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25 sm:text-sm"
              >
                <MessageCircle size={16} />
                <span>Instant WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ScrollToTop />
    </div>
  )
}
