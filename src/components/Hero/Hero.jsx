import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero-section section-observe">
      {/* Background layers */}
      <div className="hero-bg">
        <div className="hero-gradient" aria-hidden="true" />
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-vignette" aria-hidden="true" />
      </div>

      <div className="container hero-container">
        <h1 className="hero-title">
          Create beautifully, at cosmic scale
        </h1>
        <p className="hero-subtitle">
          A meticulously crafted workspace that feels serene, moves with purpose, and helps your team focus.
        </p>
        <div className="button-group hero-actions">
          <a href="#features" className="button-primary">Get started</a>
          <a href="#showcase" className="button-secondary">Learn more</a>
        </div>

        <div className="scroll-indicator" aria-hidden="true">
          <span className="scroll-dot" />
        </div>
      </div>
    </section>
  )
}

export default Hero