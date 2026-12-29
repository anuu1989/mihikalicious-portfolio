import site from '../data/site'
import { image } from '../data/derived'
import { FaArrowRight } from 'react-icons/fa'
import './Brands.css'

const Brands = () => {
  return (
    <section id="brands" className="section">
      <div className="wrap">
        <h2 className="section-title">Brands we've worked with</h2>
        <ul className="brands-grid">
          {site.brands.map((brand) => (
            <li key={brand.name} className="brand-tile" style={{ background: brand.tile, borderColor: brand.tile }}>
              <img
                className={brand.square ? 'brand-logo brand-logo--square' : 'brand-logo'}
                src={image(brand.logo)}
                alt={brand.name}
                loading="lazy"
              />
            </li>
          ))}
          <li className="brand-invite">
            <a href="#contact">
              Your brand next?
              <FaArrowRight aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Brands
