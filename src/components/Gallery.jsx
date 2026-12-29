import { FaInstagram } from 'react-icons/fa'
import site from '../data/site'
import { image, instagramUrl } from '../data/derived'
import { trackExternalLink } from '../hooks/useAnalytics'
import './Gallery.css'

const Gallery = () => {
  return (
    <section id="gallery" className="gallery section">
      <div className="wrap">
        <div className="gallery-header">
          <h2 className="section-title">Products, in the middle of real life</h2>
          <a
            className="button button--outline"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLink(instagramUrl, 'Instagram Link - Gallery')}
          >
            <FaInstagram aria-hidden="true" /> View on Instagram
          </a>
        </div>
        <ul className="gallery-grid">
          {site.photos.map((photo) => (
            <li
              key={photo.image}
              className={`gallery-item ${photo.size ? `gallery-item--${photo.size}` : ''}`}
            >
              <img
                className="gallery-media"
                src={image(photo.image)}
                alt={photo.alt}
                style={{ objectPosition: photo.focus }}
                loading="lazy"
              />
              <span className="gallery-label">{photo.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Gallery
