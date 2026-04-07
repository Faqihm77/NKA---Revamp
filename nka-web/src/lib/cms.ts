const CMS_URL = process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:3001'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function cmsImageUrl(mediaObj: any): string | null {
  if (!mediaObj?.url) return null
  // If URL is already absolute, return as-is
  if (mediaObj.url.startsWith('http')) return mediaObj.url
  return `${CMS_URL}${mediaObj.url}`
}

export function isCmsImage(src: string): boolean {
  return src.startsWith('http://') || src.startsWith('https://')
}

export async function fetchPage(slug: string, locale: string = 'en') {
  try {
    const res = await fetch(
      `${CMS_URL}/api/pages?where[slug][equals]=${slug}&locale=${locale}&depth=1`,
      { cache: 'no-store' }
    )
    if (!res.ok) return null
    const data = await res.json()
    return data.docs?.[0] || null
  } catch {
    return null
  }
}

export async function fetchNews(locale: string = 'en', limit: number = 10) {
  try {
    const res = await fetch(
      `${CMS_URL}/api/news?locale=${locale}&depth=1&limit=${limit}&sort=-publishDate`,
      { cache: 'no-store' }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.docs || []
  } catch {
    return []
  }
}

export async function fetchTenders(locale: string = 'en') {
  try {
    const res = await fetch(
      `${CMS_URL}/api/tenders?locale=${locale}&depth=1&limit=20`,
      { cache: 'no-store' }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.docs || []
  } catch {
    return []
  }
}

export async function fetchBoardMembers(locale: string = 'en') {
  try {
    const res = await fetch(
      `${CMS_URL}/api/board-members?locale=${locale}&depth=1&sort=order`,
      { cache: 'no-store' }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.docs || []
  } catch {
    return []
  }
}

export async function fetchGlobal(slug: string, locale: string = 'en') {
  try {
    const res = await fetch(
      `${CMS_URL}/api/globals/${slug}?locale=${locale}&depth=1`,
      { cache: 'no-store' }
    )
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}
