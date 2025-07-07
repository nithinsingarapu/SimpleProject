import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [showFinalSurprise, setShowFinalSurprise] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    // Trigger confetti on page load
    setTimeout(() => setShowConfetti(true), 500)
  }, [])

  const handleFinalSurpriseClick = () => {
    setShowFinalSurprise(true)
  }

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
    // Music functionality can be added here
  }

  return (
    <div className="app">
      {/* Floating Hearts Background */}
      <div className="floating-hearts">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`heart heart-${i + 1}`}>💙</div>
        ))}
      </div>

      {/* Sparkles Effect */}
      <div className="sparkles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`sparkle sparkle-${i + 1}`}>✨</div>
        ))}
      </div>

      {/* Music Control */}
      <button className="music-control" onClick={toggleMusic}>
        {isPlaying ? '🎵' : '🎶'} {isPlaying ? 'Pause' : 'Play'} Our Song
      </button>

      {/* Confetti */}
      {showConfetti && (
        <div className="confetti">
          {[...Array(50)].map((_, i) => (
            <div key={i} className={`confetti-piece confetti-${i % 4}`}></div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="content">
        {/* Section 1: Opening Message */}
        <section className="opening-section fade-in">
          <h1 className="main-title">Happy Anniversary, My Love 💙</h1>
          <p className="subtitle">This is just a tiny piece of how much you mean to me.</p>
          <div className="heart-divider">
            <span>💖</span>
          </div>
        </section>

        {/* Section 2: Personal Note */}
        <section className="personal-note-section fade-in">
          <div className="note-container">
            <div className="note-paper">
              <div className="note-lines"></div>
              <div className="note-content">
                <h2 className="note-title">A Note From My Heart</h2>
                <div className="note-text">
                  <p>My Dearest Love,</p>
                  <br />
                  <p className="personal-message">
                    [Your personal message will go here - I'll leave this space for you to fill with your own beautiful words about your journey together, your feelings, and your love story.]
                  </p>
                  <br />
                  <p className="note-signature">Forever yours,<br />Nithin 💙</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Photo Gallery */}
        <section className="photo-gallery-section fade-in">
          <h2 className="section-title">Our Beautiful Moments 📸</h2>
          <div className="photo-gallery">
            <div className="photo-line">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div key={num} className="photo-frame">
                  <div className="polaroid">
                    <div className="photo-placeholder">
                      <span>Photo {num}</span>
                      <small>Upload your beautiful memory here</small>
                    </div>
                    <div className="photo-caption">Our Love Story ❤️</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Timeline */}
        <section className="timeline-section fade-in">
          <h2 className="section-title">Our Journey Together 🗓️</h2>
          <div className="timeline-container">
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">Day 1</div>
                <div className="timeline-content">
                  <h3>Our First Meeting ✨</h3>
                  <p>When our eyes first met and the world stopped</p>
                  <div className="timeline-photo">
                    <span>📷</span>
                  </div>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-date">First Date</div>
                <div className="timeline-content">
                  <h3>Our First Date 🍕</h3>
                  <p>Nervous butterflies and endless conversations</p>
                  <div className="timeline-photo">
                    <span>📷</span>
                  </div>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-date">Adventure Time</div>
                <div className="timeline-content">
                  <h3>That Goa Trip! 🏖️</h3>
                  <p>Sun, sand, and falling deeper in love</p>
                  <div className="timeline-photo">
                    <span>📷</span>
                  </div>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-date">Special Moment</div>
                <div className="timeline-content">
                  <h3>When I Knew 💕</h3>
                  <p>The moment I realized you were my forever</p>
                  <div className="timeline-photo">
                    <span>📷</span>
                  </div>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-date">Today</div>
                <div className="timeline-content">
                  <h3>This Beautiful Anniversary 🎉</h3>
                  <p>Celebrating our love and looking toward forever</p>
                  <div className="timeline-photo">
                    <span>📷</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Final Surprise */}
        <section className="final-surprise-section fade-in">
          <div className="surprise-container">
            <button 
              className="surprise-button" 
              onClick={handleFinalSurpriseClick}
            >
              Click for a Special Surprise 💝
            </button>
            
            {showFinalSurprise && (
              <div className="final-surprise">
                <div className="surprise-content">
                  <div className="ring-animation">💍</div>
                  <h2 className="surprise-text">I can't wait to spend forever with you 💍</h2>
                  <div className="fireworks">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className={`firework firework-${i + 1}`}>🎆</div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="footer fade-in">
          <div className="footer-content">
            <p className="footer-text">Made with all my love, forever yours</p>
            <p className="footer-signature">- Nithin 💙</p>
            <button className="replay-button" onClick={() => window.location.reload()}>
              Play Again ✨
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
