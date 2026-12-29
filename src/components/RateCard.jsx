import { FaArrowRight } from 'react-icons/fa'
import site from '../data/site'
import './RateCard.css'

const RateCard = ({ onEnquire }) => {
  return (
    <section id="rates" className="rates section">
      <div className="wrap">
        <div className="rates-header">
          <h2 className="section-title">Rates</h2>
          <p className="rates-note">{site.ratesNote} Choose a service to start your message.</p>
        </div>
        <ul className="rates-list">
          {site.rates.map(({ service, price }) => (
            <li key={service}>
              <button type="button" className="rate-row" onClick={() => onEnquire(service)}>
                <span className="rate-service">{service}</span>
                <span className="rate-price">{price}</span>
                <span className="rate-arrow"><FaArrowRight aria-hidden="true" /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RateCard
