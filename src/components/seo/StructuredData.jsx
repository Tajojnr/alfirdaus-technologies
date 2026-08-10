function StructuredData() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Al-Firdaus Technologies',
    description:
      'Islamic education technology company providing Hifz management software and custom websites for Islamic schools.',
    email: 'alfirdaustechnologies@gmail.com',
    telephone: '+2348142962299',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abuja',
      addressCountry: 'NG',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
    sameAs: [
      'https://www.instagram.com/alfirdaustechnologies/',
      'https://www.youtube.com/@Alfirdaus-o5t',
      'https://www.tiktok.com/@al_firdaustechnologies',
      'https://www.facebook.com/61569029526297',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export default StructuredData