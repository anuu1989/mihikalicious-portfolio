import { useEffect, useRef, useState } from 'react'
import { FaPause, FaPlay, FaTimes } from 'react-icons/fa'
import site from '../data/site'
import { image } from '../data/derived'
import { trackEvent } from '../hooks/useAnalytics'
import './Hero.css'

const Hero = () => {
  const rowRef = useRef(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [openReel, setOpenReel] = useState(null)

  // Silent clips loop only while they are on screen and no full reel is open
  useEffect(() => {
    const clips = [...(rowRef.current?.querySelectorAll('video') ?? [])]
    if (!playing || openReel) {
      clips.forEach((clip) => clip.pause())
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {}) // Blocked by the browser: the poster stays
        else target.pause()
      })
    })
    clips.forEach((clip) => observer.observe(clip))
    return () => observer.disconnect()
  }, [playing, openReel])

  useEffect(() => {
    if (openReel) dialogRef.current.showModal()
  }, [openReel])

  const open = (reel, opener) => {
    openerRef.current = opener
    setOpenReel(reel)
    trackEvent('reel_open', { brand: reel.brand })
  }

  return (
    <section id="home" className={site.reels.length > 0 ? 'hero' : 'hero hero--plain'}>
      <div className="wrap">
        <h1 className="hero-title">{site.headline}</h1>
        <div className="hero-intro">
          <p className="hero-pitch">{site.pitch}</p>
          <div className="hero-actions">
            <a className="button" href="#contact">Work with us</a>
            {site.rates.length > 0 && (
              <a className="button button--outline" href="#rates">See rates</a>
            )}
          </div>
        </div>
      </div>

      {site.reels.length > 0 && (
        <div className="hero-stage">
          <ul className="wrap hero-reels" ref={rowRef}>
            {site.reels.map((reel) => (
              <li key={reel.file}>
                <button
                  type="button"
                  className="reel"
                  onClick={(e) => open(reel, e.currentTarget)}
                  aria-label={`Play the ${reel.brand} reel with sound: ${reel.title}`}
                >
                  <video
                    src={image(`${reel.file}-preview.mp4`)}
                    poster={image(`${reel.file}-poster.jpg`)}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                  <span className="reel-caption">
                    <span>
                      <strong>{reel.brand}</strong>
                      {reel.title}
                    </span>
                    <span className="reel-play"><FaPlay aria-hidden="true" /></span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="wrap">
            <button type="button" className="hero-toggle" onClick={() => setPlaying(!playing)}>
              {playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
              {playing ? 'Pause clips' : 'Play clips'}
            </button>
          </div>
        </div>
      )}

      {openReel && (
        <dialog
          ref={dialogRef}
          className="reel-dialog"
          aria-label={`${openReel.brand}: ${openReel.title}`}
          onClose={() => {
            setOpenReel(null)
            openerRef.current.focus({ preventScroll: true })
          }}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        >
          <video
            src={image(`${openReel.file}.mp4`)}
            poster={image(`${openReel.file}-poster.jpg`)}
            controls
            autoPlay
            playsInline
          />
          <button type="button" className="reel-close" onClick={() => dialogRef.current.close()}>
            <FaTimes aria-hidden="true" /> Close
          </button>
        </dialog>
      )}
    </section>
  )
}

export default Hero
