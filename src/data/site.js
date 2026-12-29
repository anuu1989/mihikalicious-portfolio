// Everything that makes this site yours lives here. Change this file, swap the
// images in src/assets/images, and the page, its metadata and its colours follow.
// Every value is needed unless it is marked optional.
export default {
  url: 'https://mihikalicious.co',
  language: 'en-AU',

  name: 'Mihikalicious',
  contactName: 'Pinaki', // Used in the greeting of messages started from the rates list
  headline: 'Your brand, in real family life',
  pitch:
    'Mihikalicious creates reels, photos and UGC with a real Melbourne family, across toys, events, restaurants, beauty and self-care.',

  // Reels in the opening screen. Each needs three files: a short silent clip that loops,
  // its first frame, and the full video with sound that opens on click
  reels: [
    { brand: 'Skechers', title: 'Shoe unboxing', file: 'work/skechers' },
    { brand: 'SuperPark', title: 'Family day out', file: 'work/superpark' },
    { brand: 'MoPA', title: 'Museum visit', file: 'work/mopa' },
    { brand: 'Starbucks', title: 'Coffee break', file: 'work/starbucks' }
  ],

  // `size` is optional: 'large' fills 2 x 2 tiles, 'tall' fills 1 x 2. `focus` is the point kept in view
  photos: [
    { image: 'work/day-trips.webp', label: 'Day trips', size: 'large', alt: 'Two girls in bright bucket hats looking out at the Twelve Apostles' },
    { image: 'work/makeup.webp', label: 'Beauty', alt: "Pinaki in red lipstick behind a row of L'Oréal Paris products" },
    { image: 'work/attractions.webp', label: 'Attractions', alt: 'Two girls in a bathtub full of yellow rubber ducks at Bubble Planet' },
    { image: 'work/travel.webp', label: 'Travel', size: 'tall', focus: '46% 50%', alt: 'Pinaki with arms raised on the deck of a cruise ship' },
    { image: 'work/toys.webp', label: 'Toys and gifts', alt: 'Smiling girl by a Christmas tree, surrounded by toys and craft sets from BIG W' },
    { image: 'work/treats.webp', label: 'Food and treats', alt: 'Two girls eating ice cream tubs in front of a Christmas tree' },
    { image: 'work/events.webp', label: 'Events', alt: "Pinaki in a pink floral dress at a L'Oréalistar party" },
    { image: 'work/hair-care.webp', label: 'Hair care', focus: '50% 70%', alt: 'Hand holding three Kérastase hair care boxes in front of a Christmas tree' }
  ],

  reasons: [
    { title: 'A real family', text: 'One mum, two girls and everyday life. Your product is shown the way people will really use it.' },
    { title: 'One creator, many categories', text: 'Toys, events, restaurants, beauty and self-care all sit naturally in the same feed.' },
    { title: 'Clear prices, rights included', text: 'Every listed rate includes usage rights, and custom packages are available.' }
  ],

  // Browser tab, search results and link previews. The preview picture is public/og-image.jpg
  meta: {
    title: 'Mihikalicious | Content Creator',
    description:
      'Mihikalicious - Melbourne Content Creator specializing in UGC, family lifestyle, toys, dining, beauty & wellness. Open to brand collaborations.',
    googleAnalyticsId: 'G-GBBKJ8XYRJ' // Optional: '' turns analytics off
  },

  colors: {
    background: '#ffffff',
    surface: '#f4f4f4',
    text: '#1b1b1b',
    muted: '#5e5e5e',
    line: '#dcdcdc',
    accent: '#b8401c', // Links and hover on light backgrounds
    highlight: '#ff6a3d', // Bright fills that carry dark text
    soft: '#ffc9e3', // Background of the reasons section
    bright: '#ffd94a' // Background of the rates section
  },

  // File names are relative to src/assets/images. `focus` is the point kept in view when cropped
  familyPhoto: {
    small: 'profilepic-800.webp',
    large: 'profilepic-1400.webp',
    focus: '50% 62%',
    alt: 'Pinaki with her daughters Mihika and Danika in matching striped jumpers, sitting in front of a ball pit'
  },

  about: {
    photo: {
      small: 'aboutme-800.webp',
      large: 'aboutme-1400.webp',
      focus: '50% 60%',
      alt: 'Pinaki smiling under a blue sky with a bunch of yellow flowers'
    },
    intro: "A proud mum of two beautiful princesses, Mihika and Danika.",
    paragraphs: [
      'Through my lens, I capture the precious moments of my girls growing from curious toddlers to confident young explorers. Every day is a new adventure as we discover the world together as a family, from playful mornings to cozy bedtime stories.',
      "My content celebrates the beautiful chaos of family life, the joy in simple moments, and the authentic experiences that shape our journey. Whether we're trying new toys, exploring local events, enjoying family dinners, or discovering beauty and self-care routines that fit into our busy lives, I share it all with honesty and heart."
    ]
  },

  // Optional: an empty list removes the section and its menu link.
  // `tile` matches a background colour baked into the logo file; `square` crops a wide file to its centre
  brands: [
    { name: 'Skechers', logo: 'brands/skechers.png' },
    { name: 'Starbucks', logo: 'brands/starbucks.png', tile: '#007042', square: true },
    { name: 'SuperPark', logo: 'brands/superpark.png' },
    { name: 'LEGOLAND Discovery Centre', logo: 'brands/lego.png', tile: '#ffcf00' },
    { name: 'NatPat', logo: 'brands/natpat.png' },
    { name: 'b.box', logo: 'brands/bbox.png', tile: '#782c6d' },
    { name: 'Dreambaby', logo: 'brands/dreambaby.png' },
    { name: 'MoPA', logo: 'brands/mopa.png', tile: '#000000' },
    { name: 'Only Organic', logo: 'brands/onlyorganics.png' },
    { name: 'Twisted Healthy Treats', logo: 'brands/twisted.png' },
    { name: "L'Oréalistar", logo: 'brands/lorealistar.png', tile: '#000000' },
    { name: 'Micador', logo: 'brands/micador.svg' },
    { name: 'BIG W', logo: 'brands/bigw.png' },
    { name: 'Bubble Planet', logo: 'brands/bubbleplanet.png', tile: '#4b3a8c' }
  ],

  // Optional: an empty list removes the section and its menu link
  rates: [
    { service: 'Instagram Post', price: '$100' },
    { service: 'Instagram Reel', price: '$150' },
    { service: 'Instagram Story', price: '$80' },
    { service: 'Carousel Post', price: '$120' },
    { service: 'Product Unboxing', price: '$120' },
    { service: 'Content Bundle', price: '$350' }
  ],
  ratesNote: 'Prices are in Australian dollars and include usage rights. Custom packages are available.',

  contact: {
    email: 'pinaki.kashyap1988@gmail.com',
    instagram: 'mihikalicious', // Handle without the @
    location: 'Melbourne, Australia',
    web3formsKey: '4773c1cb-f778-41f6-aa73-faf493d52d98' // Public by design. Get one at web3forms.com
  },

  // Optional: null removes the credit
  credit: { label: 'anuragvaidhya.com', url: 'https://anuragvaidhya.com' }
}
