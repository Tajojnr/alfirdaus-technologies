import { useEffect } from 'react'

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  element.setAttribute(attribute, value)
}

function SEO({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Al-Firdaus Technologies`
      : 'Al-Firdaus Technologies | Technology for Islamic Schools'

    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)

    setMeta('meta[property="og:title"]', 'property', 'og:title')
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', fullTitle)

    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description'
    )
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description)
  }, [title, description])

  return null
}

export default SEO