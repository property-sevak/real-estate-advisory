'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  MapPin,
  ShieldCheck,
  Trees,
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import { sitePath } from '@/data/site-path'
import { profile } from '@/data/profile'

type ViewMode = 'showcase' | 'projects' | 'advisor'

interface PropertySpotlight {
  id: string
  title: string
  category: string
  location: string
  highlight: string
  description: string
  features: string[]
  icon: typeof Building2
}

const PROPERTY_SPOTS: PropertySpotlight[] = [
  {
    id: 'arihant-pride',
    title: 'Arihant Pride',
    category: 'Gated Residential',
    location: 'Indore, MP',
    highlight: 'Modern Homes',
    description:
      'Thoughtfully planned residential community in Indore with gated entry, landscaped gardens, and 24/7 security.',
    features: ['Gated Entry', 'Landscaped Gardens', 'Bank Loan Approved'],
    icon: Building2,
  },
  {
    id: 'navratan-gold-city',
    title: 'Navratan Gold City',
    category: 'Plotted Township',
    location: 'Indore, MP',
    highlight: 'Prime Plots',
    description:
      'Planned plotted township featuring wide concrete roads, street lighting, lush parks, and high appreciation value.',
    features: ['Wide Roads', 'Clear Title', 'Green Parks'],
    icon: MapPin,
  },
  {
    id: 'parshwanath-green-patel',
    title: 'Parshwanath Nath Green Patel',
    category: 'Green Enclave',
    location: 'Indore, MP',
    highlight: 'Eco Living',
    description:
      'Serene green residential enclave crafted around open landscapes, Vastu-friendly layouts, and peaceful family living.',
    features: ['Vastu Friendly', 'Lush Greenery', 'Family Community'],
    icon: Trees,
  },
  {
    id: 'vinayak-grand',
    title: 'Vinayak Grand',
    category: 'Grand Living',
    location: 'Indore, MP',
    highlight: 'Prime Spot',
    description:
      'Signature contemporary development in Indore offering spacious layouts, dedicated parking, and strong connectivity.',
    features: ['Modern Facade', 'Dedicated Parking', 'High ROI'],
    icon: Sparkles,
  },
]

/**
 * Interactive luxury real estate showcase card for the hero section.
 */
export function HeroArchitectureUI() {
  const [mode, setMode] = useState<ViewMode>('showcase')
  const [activeId, setActiveId] = useState<string>('arihant-pride')

  const activeProperty =
    PROPERTY_SPOTS.find((p) => p.id === activeId) ?? PROPERTY_SPOTS[0]

  return (
    <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-blue-400/20 bg-[#0e172a]/95 shadow-[0_32px_100px_rgba(4,10,24,0.65)] backdrop-blur-xl sm:rounded-[2.25rem]">
      {/* Subtle top blue ambient highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />

      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/50 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-sky-200 uppercase">
            <MapPin size={11} className="text-sky-300" />
            Indore Prime Realty
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px] font-medium">
          {(
            [
              { id: 'showcase', label: 'Showcase' },
              { id: 'projects', label: '4 Projects' },
              { id: 'advisor', label: 'Advisor' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`rounded-full px-3 py-1 transition-all sm:px-3.5 ${
                mode === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 font-bold text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Body */}
      <div className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[465px]">
        <AnimatePresence mode="wait">
          {mode === 'showcase' && (
            <motion.div
              key="showcase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative h-[380px] w-full sm:h-[430px] lg:h-[465px]"
            >
              <Image
                src={sitePath('/indore-real-estate-hero.jpg')}
                alt="Indore Premier Real Estate Developments"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 75vw, 760px"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent px-5 py-5">
                <div>
                  <p className="text-xs font-bold tracking-wide text-sky-300 uppercase">
                    Indore, Madhya Pradesh
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                    Arihant Pride • Navratan Gold City • Parshwanath Nath Green Patel • Vinayak Grand
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                  <ShieldCheck size={13} />
                  RERA &amp; Clear Title
                </span>
              </div>
            </motion.div>
          )}

          {mode === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between gap-4 p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROPERTY_SPOTS.map((item) => {
                  const Icon = item.icon
                  const isActive = activeId === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        isActive
                          ? 'border-blue-400/60 bg-blue-500/10 shadow-[0_0_25px_rgba(59,130,246,0.16)]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                            isActive
                              ? 'bg-blue-500/20 text-sky-300'
                              : 'bg-white/5 text-slate-300'
                          }`}
                        >
                          <Icon size={16} />
                        </span>
                        <span className="rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                          {item.highlight}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-400">
                        {item.category} • {item.location}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* Selected Project Details */}
              <div className="rounded-2xl border border-blue-400/20 bg-slate-950/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {activeProperty.title}
                    </h3>
                    <p className="text-xs text-sky-300">{activeProperty.category}</p>
                  </div>
                  <a
                    href={`https://wa.me/917722817023?text=${encodeURIComponent(
                      `Hi Kapil, I would like to book a site visit for ${activeProperty.title} in Indore.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-bold text-emerald-200 border border-emerald-400/30 transition hover:bg-emerald-500/30"
                  >
                    <MessageCircle size={13} />
                    Book Site Visit
                  </a>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {activeProperty.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeProperty.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-200"
                    >
                      <CheckCircle2 size={10} className="text-sky-300" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'advisor' && (
            <motion.div
              key="advisor"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between gap-4 p-5 sm:p-7"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-sky-200">
                  <Sparkles size={13} />
                  Verified Real Estate Advisor
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">{profile.name}</h3>
                  <p className="mt-1 text-sm font-medium text-sky-300">
                    {profile.role} • {profile.location}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {profile.summary}
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-slate-200 transition hover:text-sky-300"
                >
                  <Phone size={15} className="text-sky-400" />
                  <span>{profile.phone}</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2.5 text-slate-200 transition hover:text-sky-300 break-all"
                >
                  <Mail size={15} className="text-sky-400" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={profile.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-semibold text-sky-300 transition hover:text-sky-200"
                >
                  <ExternalLink size={15} />
                  <span>View Google Business Profile</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
