import { org } from '../data/contact'

export const SITE_URL = `https://${org.domain}`
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export type PageSeo = {
  path: string
  title: string
  description: string
  /** Set false for thank-you / private flows */
  index?: boolean
}

export const pages: PageSeo[] = [
  {
    path: '/',
    title: `${org.shortName} | NGO in Mumbai–Maharashtra`,
    description:
      'Swa Manjulabai Foundation — registered social & educational trust. Shelter, skills training, cancer accommodation, and community care across Maharashtra.',
  },
  {
    path: '/about',
    title: `About | ${org.shortName}`,
    description: `Learn about ${org.legalName} (${org.registration}). Registered trust serving Mumbai–Maharashtra with compassion and accountability.`,
  },
  {
    path: '/projects',
    title: `Projects | ${org.shortName}`,
    description:
      'Flagship programs: Cancer Patient Accommodation (Kharghar), Jute Skill Development, Rubber Plantation livelihood, and AASRA community support.',
  },
  {
    path: '/gallery',
    title: `Gallery | ${org.shortName}`,
    description:
      'Photos from outreach, skills training, animal care, tree planting, nutrition drives, and community gatherings by Swa Manjulabai Foundation.',
  },
  {
    path: '/donate',
    title: `Donate | ${org.shortName}`,
    description:
      'Support Swa Manjulabai Foundation. Donate securely via Razorpay or PayPal toward general funds, cancer accommodation, jute skills, rubber livelihood, or AASRA.',
  },
  {
    path: '/donate/success',
    title: `Thank you | ${org.shortName}`,
    description: 'Thank you for your donation to Swa Manjulabai Foundation.',
    index: false,
  },
  {
    path: '/contact',
    title: `Contact | ${org.shortName}`,
    description: `Contact ${org.shortName}: ${org.email}, +91 ${org.phones[0]}, +91 ${org.phones[1]}. Mumbai–Maharashtra.`,
  },
]

export function seoForPath(pathname: string): PageSeo {
  const exact = pages.find((p) => p.path === pathname)
  if (exact) return exact
  return pages[0]
}
