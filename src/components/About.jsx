import site from '../data/site'
import Photo from './Photo'
import './About.css'

const About = () => {
  const { photo, intro, paragraphs } = site.about

  return (
    <section id="about" className="about section">
      <div className="wrap about-grid">
        <Photo
          photo={photo}
          className="about-photo"
          sizes="(max-width: 800px) 100vw, 33vw"
          loading="lazy"
        />
        <div className="about-text">
          <h2 className="section-title">Meet {site.contactName}</h2>
          <p className="about-intro">{intro}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
