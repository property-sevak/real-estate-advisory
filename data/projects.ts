export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  title: string
  company: string
  category: string
  description: string
  longDescription?: string
  tech: string[]
  featured?: boolean
  image?: string
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: 'arihant-pride',
    title: 'Arihant Pride',
    company: 'Indore, Madhya Pradesh',
    category: 'Residential',
    featured: true,
    image: '/arihant-pride.jpg',
    tech: [
      'Gated Community',
      'Modern Architecture',
      'Landscaped Gardens',
      '24/7 Security',
      'Indore Connectivity',
      'Bank Loan Approved',
    ],
    description:
      'Thoughtfully planned residential development in Indore offering modern living spaces, secure gated entry, landscaped open areas, and seamless city connectivity.',
    longDescription:
      'Arihant Pride is designed for families seeking comfort, safety, and long-term value in Indore. Featuring well-planned internal roads, green pockets, and convenient access to daily essentials, schools, and transit routes. Contact Kapil Yaduwanshi to schedule a guided site visit and explore available units.',
    links: [
      {
        label: 'Book Site Visit on WhatsApp',
        url: 'https://wa.me/917722817023?text=Hi%20Kapil,%20I%20would%20like%20details%20and%20a%20site%20visit%20for%20Arihant%20Pride%20in%20Indore.',
      },
    ],
  },
  {
    id: 'navratan-gold-city',
    title: 'Navratan Gold City',
    company: 'Indore, Madhya Pradesh',
    category: 'Township',
    featured: true,
    image: '/navratan-gold-city.jpg',
    tech: [
      'Plotted Township',
      'Wide Paved Roads',
      'Street Lighting',
      'Green Parks',
      'Underground Utilities',
      'Clear Title',
    ],
    description:
      'Premier plotted residential township in Indore featuring wide concrete roads, organized utility infrastructure, lush parks, and high investment appreciation potential.',
    longDescription:
      'Navratan Gold City brings together planned urban infrastructure and peaceful neighborhood living. Ideal for both custom home construction and strategic land investment in Indore, with clear documentation and structured township amenities. Reach out to Kapil Yaduwanshi for plot availability and layout maps.',
    links: [
      {
        label: 'Inquire on WhatsApp',
        url: 'https://wa.me/917722817023?text=Hi%20Kapil,%20I%20would%20like%20plot%20details%20and%20pricing%20for%20Navratan%20Gold%20City%20in%20Indore.',
      },
    ],
  },
  {
    id: 'parshwanath-green-patel',
    title: 'Parshwanath Nath Green Patel',
    company: 'Indore, Madhya Pradesh',
    category: 'Green Enclave',
    featured: true,
    image: '/parshwanath-green-patel.jpg',
    tech: [
      'Eco-Friendly Living',
      'Lush Green Parks',
      'Gated Entry',
      'Peaceful Surroundings',
      'Vastu Friendly',
      'Family Community',
    ],
    description:
      'Serene, green-focused residential enclave in Indore crafted around open landscapes, tree-lined avenues, and Vastu-friendly living spaces for peaceful family life.',
    longDescription:
      'Parshwanath Nath Green Patel offers a refreshing blend of nature and modern convenience within Indore. Designed with generous green zones, clean internal pathways, and secure community boundaries, it is ideal for families who value tranquility without sacrificing urban access.',
    links: [
      {
        label: 'Schedule Site Visit',
        url: 'https://wa.me/917722817023?text=Hi%20Kapil,%20please%20share%20details%20for%20Parshwanath%20Nath%20Green%20Patel%20in%20Indore.',
      },
    ],
  },
  {
    id: 'vinayak-grand',
    title: 'Vinayak Grand',
    company: 'Indore, Madhya Pradesh',
    category: 'Grand Living',
    featured: true,
    image: '/vinayak-grand.jpg',
    tech: [
      'Contemporary Facade',
      'Prime Indore Location',
      'Spacious Layouts',
      'Dedicated Parking',
      '24/7 Security',
      'High ROI Potential',
    ],
    description:
      'Signature contemporary development in Indore combining grand architectural styling, spacious layouts, dedicated parking, and strong connectivity to key city hubs.',
    longDescription:
      'Vinayak Grand stands out with modern elevation, thoughtfully proportioned spaces, and prime positioning in Indore. Built to meet the expectations of discerning homeowners and investors alike. Connect with Kapil Yaduwanshi for floor plans, current availability, and a private tour.',
    links: [
      {
        label: 'Get Brochure & Details',
        url: 'https://wa.me/917722817023?text=Hi%20Kapil,%20I%20am%20interested%20in%20Vinayak%20Grand%20in%20Indore.%20Please%20share%20details.',
      },
    ],
  },
]
