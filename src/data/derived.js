import site from './site'

const files = import.meta.glob(['../assets/images/*.webp', '../assets/images/{brands,work}/*'], {
  eager: true,
  import: 'default'
})

export const image = (name) => {
  const url = files[`../assets/images/${name}`]
  if (!url) throw new Error(`site.js names "${name}", which is not in src/assets/images`)
  return url
}

export const instagramUrl = `https://www.instagram.com/${site.contact.instagram}/`

export const sections = [
  { id: 'home', label: 'Home' },
  site.brands.length > 0 && { id: 'brands', label: 'Brands' },
  { id: 'gallery', label: 'Work' },
  { id: 'about', label: 'About' },
  site.rates.length > 0 && { id: 'rates', label: 'Rates' },
  { id: 'contact', label: 'Contact' }
].filter(Boolean)
