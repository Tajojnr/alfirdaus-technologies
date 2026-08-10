export const contact = {
  email: 'alfirdaustechnologies@gmail.com',

  whatsapp: {
    display: '0814 296 2299',
    international: '2348142962299',
  },

  social: {
    instagram: 'https://www.instagram.com/alfirdaustechnologies/',
    youtube: 'https://www.youtube.com/@Alfirdaus-o5t',
    tiktok: 'https://www.tiktok.com/@al_firdaustechnologies',
    facebook: 'https://www.facebook.com/61569029526297',
  },
}

export function whatsappUrl(message = '') {
  const encoded = encodeURIComponent(message)

  return `https://wa.me/${contact.whatsapp.international}${
    encoded ? `?text=${encoded}` : ''
  }`
}