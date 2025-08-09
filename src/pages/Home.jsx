import React, { useEffect } from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Footer from '../components/Footer/Footer'
import './Home.css'

function Home() {
  useEffect(() => {
    // Reveal on scroll using IntersectionObserver
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    const sections = document.querySelectorAll('.section-observe')
    sections.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main id="home" className="home-main">
        <Hero />

        {/* Feature grid */}
        <section id="features" className="features-section section-observe">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Built for ambitious teams</h2>
              <p className="section-subtitle">Delightful interactions, cosmic performance, and a craft-focused experience.</p>
            </div>
            <div className="features-grid">
              <article className="feature-card">
                <div className="feature-card-bg" />
                <h3 className="feature-title">Design-first workflow</h3>
                <p className="feature-text">Thoughtful defaults, graceful motion, and meticulous spacing out of the box.</p>
              </article>
              <article className="feature-card">
                <div className="feature-card-bg" />
                <h3 className="feature-title">Effortless collaboration</h3>
                <p className="feature-text">Work together in real-time with dependable state and version history.</p>
              </article>
              <article className="feature-card">
                <div className="feature-card-bg" />
                <h3 className="feature-title">Scales with you</h3>
                <p className="feature-text">From concept to launch, engineered to stay fast and stable as you grow.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Showcase slider */}
        <section id="showcase" className="showcase-section section-observe">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Showcase</h2>
              <p className="section-subtitle">A few moments from the product, captured in motion.</p>
            </div>
            <ShowcaseCarousel />
          </div>
        </section>

        {/* About */}
        <section id="about" className="about-section section-observe">
          <div className="container about-container">
            <div className="about-content">
              <h2 className="about-title">A cosmic-grade experience</h2>
              <p className="about-text">We obsess over details so you can ship with confidence. Smooth edges, meaningful motion, and spacious composition come together to create a serene working environment.</p>
            </div>
            <div className="about-panels">
              <div className="about-panel">
                <h3 className="panel-title">Precision</h3>
                <p className="panel-text">Pixel-perfect layout and refined typography inspired by cosmos.so.</p>
              </div>
              <div className="about-panel">
                <h3 className="panel-title">Performance</h3>
                <p className="panel-text">Zero-dependency UI and CSS-only animations where possible.</p>
              </div>
              <div className="about-panel">
                <h3 className="panel-title">Care</h3>
                <p className="panel-text">Small interactions and micro-delights that make everyday work a joy.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ShowcaseCarousel() {
  const listRef = React.useRef(null)
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(true)

  const updateScrollButtons = React.useCallback(() => {
    const el = listRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const onScroll = () => updateScrollButtons()
    el.addEventListener('scroll', onScroll, { passive: true })
    updateScrollButtons()
    return () => el.removeEventListener('scroll', onScroll)
  }, [updateScrollButtons])

  const scrollByAmount = (dir) => {
    const el = listRef.current
    if (!el) return
    const amount = el.clientWidth * 0.9
    el.scrollTo({ left: el.scrollLeft + (dir === 'right' ? amount : -amount), behavior: 'smooth' })
  }

  return (
    <div className="carousel-root">
      <button
        type="button"
        aria-label="Previous"
        className={`carousel-button left ${canScrollLeft ? '' : 'is-disabled'}`}
        onClick={() => scrollByAmount('left')}
        disabled={!canScrollLeft}
      >
        <span className="chevron chevron-left" />
      </button>

      <div className="carousel-viewport" ref={listRef}>
        <div className="carousel-list">
          {Array.from({ length: 6 }).map((_, i) => (
            <figure className="carousel-card" key={i}>
              <div className="carousel-media">
                <div className="media-gradient" />
                <div className="media-noise" />
                <div className="media-title">Scene {i + 1}</div>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Next"
        className={`carousel-button right ${canScrollRight ? '' : 'is-disabled'}`}
        onClick={() => scrollByAmount('right')}
        disabled={!canScrollRight}
      >
        <span className="chevron chevron-right" />
      </button>
    </div>
  )
}

export default Home