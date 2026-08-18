const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://127.0.0.1:8000'

export const VILLA_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=85'

export const FLOOR_PLAN_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=85'

export function getMediaUrl(url, fallback = VILLA_FALLBACK_IMAGE) {
  if (!url) return fallback

  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url
  }

  const normalisedPath = url.startsWith('/') ? url : `/${url}`
  return `${BACKEND_URL}${normalisedPath}`
}

export function handleImageError(event, fallback = VILLA_FALLBACK_IMAGE) {
  const image = event.currentTarget
  if (image.dataset.fallbackApplied === 'true') return
  image.dataset.fallbackApplied = 'true'
  image.src = fallback
}

export { BACKEND_URL }
