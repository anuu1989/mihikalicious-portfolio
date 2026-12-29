import site from '../data/site'
import { instagramUrl } from '../data/derived'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-name">
          <img src="/favicon.svg" alt="" width="36" height="36" />
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            @{site.contact.instagram}
          </a>
        </p>
        {site.credit && (
          <p>
            Created by{' '}
            <a href={site.credit.url} target="_blank" rel="noopener noreferrer">
              {site.credit.label}
            </a>
          </p>
        )}
      </div>
    </footer>
  )
}

export default Footer
