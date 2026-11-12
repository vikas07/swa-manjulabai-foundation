import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { org } from '../data/contact'
import { DEFAULT_OG_IMAGE, SITE_URL, seoForPath } from '../seo/site'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

/** Per-route title, description, canonical, Open Graph, and JSON-LD for Google. */
export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = seoForPath(pathname)
    const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`
    const robots = page.index === false ? 'noindex, nofollow' : 'index, follow'

    document.title = page.title
    upsertMeta('name', 'description', page.description)
    upsertMeta('name', 'robots', robots)
    upsertMeta('name', 'googlebot', robots)
    upsertMeta('name', 'author', org.shortName)
    upsertLink('canonical', url)

    upsertMeta('property', 'og:type', page.path === '/' ? 'website' : 'article')
    upsertMeta('property', 'og:site_name', org.shortName)
    upsertMeta('property', 'og:locale', 'en_IN')
    upsertMeta('property', 'og:title', page.title)
    upsertMeta('property', 'og:description', page.description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', page.title)
    upsertMeta('name', 'twitter:description', page.description)
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)

    upsertJsonLd('seo-org', {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: org.shortName,
      alternateName: org.legalName,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: org.email,
      telephone: org.phones.map((p) => `+91-${p}`),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      foundingDate: '2012',
      identifier: org.registration,
      sameAs: [SITE_URL],
      description: org.mission,
    })

    upsertJsonLd('seo-website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: org.shortName,
      url: SITE_URL,
      description: page.description,
      publisher: { '@type': 'NGO', name: org.shortName },
      inLanguage: 'en-IN',
    })

    upsertJsonLd('seo-webpage', {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url,
      isPartOf: { '@type': 'WebSite', url: SITE_URL },
      about: { '@type': 'NGO', name: org.shortName },
    })
  }, [pathname])

  return null
}
