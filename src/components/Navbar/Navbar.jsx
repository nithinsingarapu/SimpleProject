import React from 'react'
import './Navbar.css'

function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [activeId, setActiveId] = React.useState('home')
  const navRef = React.useRef(null)

  React.useEffect(() => {
    // Add elevated style when scrolled
    const onScroll = () => {
      const scrolled = window.scrollY > 4
      if (!navRef.current) return
      navRef.current.classList.toggle('is-scrolled', scrolled)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    // Observe sections for active nav highlighting
    const sectionIds = ['home', 'features', 'showcase', 'about', 'contact']
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 }
    )

    sections.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header ref={navRef} className="navbar-root">
      <div className="container navbar-container">
        <a className="nav-logo" href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home') }}>
          <span className="nav-logo-orb" />
          <span className="nav-logo-text">Cosmos</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {['home', 'features', 'showcase', 'about', 'contact'].map(id => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeId === id ? 'is-active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(id) }}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="button-secondary nav-cta" onClick={() => handleNavClick('features')}>Explore</button>
          <button className="nav-toggle" aria-label="Menu" aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}>
            <span className={`nav-toggle-bar ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div className={`nav-mobile ${mobileOpen ? 'open' : ''}`}>
        {['home', 'features', 'showcase', 'about', 'contact'].map(id => (
          <a
            key={id}
            href={`#${id}`}
            className={`nav-mobile-link ${activeId === id ? 'is-active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleNavClick(id) }}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </div>
    </header>
  )
}

export default Navbar