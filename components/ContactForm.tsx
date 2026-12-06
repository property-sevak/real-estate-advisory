'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react'

const topics = [
  'Book Site Visit',
  'Arihant Pride',
  'Navratan Gold City',
  'Parshwanath Nath Green Patel',
  'Vinayak Grand',
]

const propertyTypes = [
  'Residential Plot',
  'Flat / Apartment',
  'Villa / House',
  'Investment / Open to Options',
]

const budgetRanges = [
  'Discuss on Call',
  'Under ₹25 Lakh',
  '₹25 Lakh – ₹50 Lakh',
  '₹50 Lakh – ₹1 Crore',
  '₹1 Crore+',
]

export function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: 'Book Site Visit',
    propertyType: 'Residential Plot',
    budget: 'Discuss on Call',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sent' | 'validation_error'>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (status !== 'idle') {
      setStatus('idle')
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.name.trim() || !form.message.trim()) {
      setStatus('validation_error')
      return
    }

    const phoneLine = form.phone.trim()
      ? `\n• *Phone:* ${form.phone.trim()}`
      : ''

    const text = [
      '*New Property Inquiry — Indore*',
      '━━━━━━━━━━━━━━━━━━━━',
      'Hello *Kapil Yaduwanshi*,',
      'I would like to connect regarding a property inquiry.',
      '',
      '*Client Details*',
      `• *Name:* ${form.name.trim()}${phoneLine}`,
      '',
      '*Inquiry Summary*',
      `• *Project / Topic:* ${form.topic}`,
      `• *Property Type:* ${form.propertyType}`,
      `• *Budget Range:* ${form.budget}`,
      '',
      '*Requirement / Notes*',
      form.message.trim(),
      '',
      '━━━━━━━━━━━━━━━━━━━━',
      '_Sent via Kapil Yaduwanshi Real Estate Website_',
    ].join('\n')

    window.open(
      `https://wa.me/917722817023?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setStatus('sent')
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-md sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">Send a WhatsApp Inquiry</h3>
        <p className="mt-1 text-xs text-slate-400">
          Share your property preferences below to send a structured inquiry directly on WhatsApp.
        </p>
      </div>

      {/* Topic selection chips */}
      <div className="mb-6">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
          Project / Topic
        </label>
        <div className="flex flex-wrap gap-2">
          {topics.map(t => (
            <button
              type="button"
              key={t}
              onClick={() => setForm({ ...form, topic: t })}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                form.topic === t
                  ? 'border border-blue-400/50 bg-blue-500/20 text-sky-200'
                  : 'border border-white/10 bg-slate-950/60 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Your Name *</span>
          <input
            name="name"
            required
            maxLength={100}
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            placeholder="e.g. Rahul Sharma"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Phone / WhatsApp (Optional)</span>
          <input
            name="phone"
            type="tel"
            maxLength={20}
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            placeholder="e.g. +91 98XXX XXXXX"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Property Type</span>
          <select
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          >
            {propertyTypes.map(type => (
              <option key={type} value={type} className="bg-slate-950 text-slate-100">
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Budget Range</span>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          >
            {budgetRanges.map(range => (
              <option key={range} value={range} className="bg-slate-950 text-slate-100">
                {range}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-slate-300">
        <span>Your Requirement *</span>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={2000}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          placeholder="Share preferred plot size, locality, or preferred day/time for a site visit..."
        />
      </label>

      {/* WhatsApp Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(59,130,246,0.28)] transition hover:brightness-110 sm:w-auto sm:text-sm"
        >
          <MessageCircle size={16} />
          Send Inquiry on WhatsApp
        </button>
      </div>

      {status === 'sent' && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
          <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
          <span>WhatsApp chat opened with your formatted property inquiry.</span>
        </div>
      )}

      {status === 'validation_error' && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-xs text-rose-200">
          <AlertCircle size={16} className="shrink-0 text-rose-400" />
          <span>Please enter your name and requirement before sending on WhatsApp.</span>
        </div>
      )}
    </motion.form>
  )
}
