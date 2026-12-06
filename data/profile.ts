export interface ExperienceItem {
  company: string
  role: string
  period: string
  location?: string
  details: string
  achievements?: string[]
  technologies?: string[]
}

export interface EducationItem {
  degree: string
  year: string
  field: string
  institution?: string
  description?: string
}

export const profile = {
  name: 'Kapil Yaduwanshi',
  shortName: 'Kapil',
  role: 'Real Estate Advisor',
  location: 'Indore, Madhya Pradesh, India',
  email: 'realtorkapil97@gmail.com',
  phone: '+91 77228 17023',
  whatsapp:
    'https://wa.me/917722817023?text=Hi%20Kapil,%20I%20visited%20your%20website%20and%20would%20like%20to%20inquire%20about%20properties%20in%20Indore.',
  googleProfile: 'https://share.google/rZC7Qd1r5MNQqpScI',
  summary:
    'Trusted Real Estate Consultant & Property Advisor in Indore, Madhya Pradesh, specializing in verified residential townships, gated communities, plots, and modern homes across Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
  aboutLong:
    'Operating exclusively across Indore’s prime and emerging residential corridors, I guide homebuyers and investors through every step of property acquisition—from curated site visits and layout comparisons to transparent documentation, bank loan coordination, and smooth registry.',
  metrics: [
    { label: 'Featured Projects', value: 4, suffix: '+' },
    { label: 'Happy Families', value: 150, suffix: '+' },
    { label: 'Site Visits Guided', value: 500, suffix: '+' },
    { label: 'Indore Localities', value: 15, suffix: '+' },
  ],
}

export const experience: ExperienceItem[] = [
  {
    company: 'Indore Prime Properties',
    role: 'Lead Real Estate Consultant & Township Advisor',
    period: 'Active Practice',
    location: 'Indore, Madhya Pradesh',
    details:
      'Advising homebuyers, families, and long-term investors on premier residential developments and plotted townships across Indore.',
    achievements: [
      'Representing flagship Indore projects including Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
      'Conducting personalized site visits, location growth briefings, and transparent price & inventory comparisons.',
      'Supporting end-to-end documentation, legal verification coordination, and hassle-free property registration.',
    ],
    technologies: [
      'Residential Plots',
      'Gated Townships',
      'Luxury Apartments',
      'Site Visits',
      'RERA Guidance',
      'Home Loan Assistance',
    ],
  },
  {
    company: 'Residential & Investment Advisory',
    role: 'Property & Land Acquisition Specialist',
    period: 'Indore Working Area',
    location: 'Indore, Madhya Pradesh',
    details:
      'Helping clients identify high-appreciation corridors, Vastu-compliant plots, and family-friendly neighborhoods with strong connectivity.',
    achievements: [
      'Evaluating connectivity to major Indore highways, schools, hospitals, and commercial hubs.',
      'Matching buyer budgets and lifestyle preferences with ready-to-move and developing township inventory.',
      'Maintaining clear, client-first communication from first inquiry through possession.',
    ],
    technologies: [
      'Investment Planning',
      'Market Valuation',
      'Vastu Layouts',
      'Title Verification',
      'Registry Support',
    ],
  },
]

export const education: EducationItem[] = []
