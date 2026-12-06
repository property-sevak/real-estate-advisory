export interface SkillItem {
  skill: string
  category: 'Residential' | 'Townships' | 'Investment' | 'Legal & RERA' | 'Advisory'
  description: string
  icon: string
  level: number
  experienceYears: string
  tags: string[]
}

export const skills: SkillItem[] = [
  {
    skill: 'Residential Plots & Townships',
    category: 'Townships',
    description:
      'Guidance on RERA-approved plotted developments and gated townships in Indore with wide roads, parks, and clear title.',
    icon: 'Layout',
    level: 96,
    experienceYears: 'Indore Focus',
    tags: ['Navratan Gold City', 'Gated Entry', 'Wide Roads', 'Clear Title'],
  },
  {
    skill: 'Apartments & Family Homes',
    category: 'Residential',
    description:
      'Curated selection of modern residential communities and family-friendly neighborhoods with 24/7 security and amenities.',
    icon: 'Layers',
    level: 95,
    experienceYears: 'Indore Focus',
    tags: ['Arihant Pride', 'Vinayak Grand', 'Gated Living', 'Amenities'],
  },
  {
    skill: 'Green & Vastu-Friendly Enclaves',
    category: 'Residential',
    description:
      'Peaceful, nature-integrated residential colonies designed around open green spaces, clean air, and Vastu-compliant orientations.',
    icon: 'Feather',
    level: 94,
    experienceYears: 'Indore Focus',
    tags: ['Parshwanath Nath Green Patel', 'Parks', 'Vastu', 'Family Friendly'],
  },
  {
    skill: 'Indore Micro-Market Valuation',
    category: 'Investment',
    description:
      'In-depth understanding of Indore growth corridors, upcoming infrastructure, connectivity, and long-term capital appreciation.',
    icon: 'Zap',
    level: 94,
    experienceYears: 'Indore Focus',
    tags: ['ROI Analysis', 'Growth Corridors', 'Market Trends', 'Connectivity'],
  },
  {
    skill: 'RERA & Legal Due Diligence',
    category: 'Legal & RERA',
    description:
      'Transparent verification support covering RERA registration, colony permissions, diversion, and chain-of-title checks.',
    icon: 'ShieldCheck',
    level: 95,
    experienceYears: 'Verified Process',
    tags: ['RERA Check', 'Title Verification', 'TNCP', 'Safe Buying'],
  },
  {
    skill: 'Home Loan & Registry Support',
    category: 'Legal & RERA',
    description:
      'End-to-end coordination with leading banks for home loans, valuation reports, stamp duty guidance, and property registration.',
    icon: 'Database',
    level: 93,
    experienceYears: 'End-to-End',
    tags: ['Bank Loans', 'Documentation', 'Registry', 'Smooth Handover'],
  },
  {
    skill: 'Guided Site Visits & Tours',
    category: 'Advisory',
    description:
      'Personalized on-site tours across Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
    icon: 'Rocket',
    level: 98,
    experienceYears: 'Client First',
    tags: ['Site Visits', 'Layout Review', 'Neighborhood Tour', 'Direct Support'],
  },
  {
    skill: 'Transparent Price Negotiation',
    category: 'Advisory',
    description:
      'Honest, direct pricing insights and structured payment plan comparisons with zero hidden surprises.',
    icon: 'Send',
    level: 95,
    experienceYears: 'Transparent',
    tags: ['Direct Pricing', 'Payment Plans', 'No Hidden Fees', 'Trusted Advice'],
  },
]
