import site from '../data/site'
import Photo from './Photo'
import './Reasons.css'

const Reasons = () => {
  return (
    <section className="reasons section">
      <div className="wrap">
        <h2 className="section-title">Why brands work with us</h2>
        <div className="reasons-grid">
          <div>
            <ul className="reasons-list">
              {site.reasons.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <Photo
            photo={site.familyPhoto}
            className="reasons-photo"
            sizes="(max-width: 800px) 100vw, 45vw"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default Reasons
