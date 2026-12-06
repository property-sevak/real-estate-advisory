import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { profile, experience } from '@/data/profile'
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  Sparkles,
  Users,
  Code2,
  Layers,
  ExternalLink,
} from 'lucide-react'

export const metadata = {
  title: 'About Kapil Yaduwanshi | Real Estate Consultant in Indore',
  description:
    'Learn about Kapil Yaduwanshi, Real Estate Consultant & Property Advisor in Indore, Madhya Pradesh, representing Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
}

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 top-80 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About & Advisory"
          title="Trusted Property Guidance in Indore."
          subtitle="Helping families and investors discover verified residential townships, plots, and homes with complete transparency."
        />

        {/* Top Profile Summary Card */}
        <div className="mb-16 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-md sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                <Sparkles size={14} />
                Real Estate Consultant & Property Advisor
              </div>

              <h2 className="text-2xl font-black text-white sm:text-3xl lg:text-4xl">
                Kapil <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">Yaduwanshi</span>
              </h2>

              <p className="text-base leading-relaxed text-slate-300">
                {profile.summary}
              </p>

              <p className="text-sm leading-relaxed text-slate-400">
                {profile.aboutLong}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1.5">
                  <MapPin size={14} className="text-cyan-400" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1.5">
                  <Calendar size={14} className="text-cyan-400" />
                  Working Area: Indore
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle size={15} />
                  Chat on WhatsApp
                </a>
                <a
                  href={profile.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-5 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  <ExternalLink size={15} />
                  Google Business Profile
                </a>
              </div>
            </div>

            {/* Quick Metrics & Pillars */}
            <div className="grid grid-cols-2 gap-4">
              {profile.metrics.map(metric => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 text-center shadow-sm"
                >
                  <p className="text-3xl font-black text-cyan-300">
                    {metric.value}
                    {metric.suffix}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              <Briefcase size={20} />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">Real Estate Focus</h2>
              <p className="text-xs text-slate-400">Delivering transparent property advisory across Indore</p>
            </div>
          </div>

          <div className="space-y-6">
            {experience.map((item, index) => (
              <article
                key={`${item.company}-${item.period}`}
                className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-md transition hover:border-cyan-400/30 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
                      {item.period}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{item.role}</h3>
                    <p className="mt-1 text-sm font-semibold text-cyan-400">
                      {item.company} <span className="text-slate-500 font-normal">· {item.location}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.details}</p>

                {item.achievements && item.achievements.length > 0 && (
                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Key Highlights & Impact:
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-1">
                      {item.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.technologies && (
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {item.technologies.map(t => (
                      <span
                        key={t}
                        className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Advisory Philosophy Cards */}
        <div>
          <h2 className="mb-8 text-xl font-bold text-white sm:text-2xl">Client-First Advisory Philosophy</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Layers size={20} />
              </div>
              <h3 className="text-base font-bold text-white">Verified Developments</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Representing trusted Indore projects with clear documentation, structured layouts, and strong neighborhood infrastructure.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                <Users size={20} />
              </div>
              <h3 className="text-base font-bold text-white">Personal Site Guidance</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Accompanying families and investors on every site visit so you can compare locations, roads, and amenities firsthand.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Code2 size={20} />
              </div>
              <h3 className="text-base font-bold text-white">End-to-End Transparency</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Clear pricing, home loan coordination, and smooth registry support from your first call to possession.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
