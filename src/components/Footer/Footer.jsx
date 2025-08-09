import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer id="contact" className="footer-root">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo" aria-hidden="true" />
          <div className="footer-title">Cosmos</div>
          <div className="footer-text">Crafted UI, measured motion.</div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#home" className="footer-link">Home</a>
          <a href="#features" className="footer-link">Features</a>
          <a href="#showcase" className="footer-link">Showcase</a>
          <a href="#about" className="footer-link">About</a>
        </nav>
        <div className="footer-copy">© {new Date().getFullYear()} Cosmos Clone. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default Footer